import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { getCompanyConfig } from "@/lib/utils";
import {
  getAgentDefinition,
  buildSystemPrompt,
  buildUserPrompt,
} from "@/lib/prompts";

interface GenerateRequest {
  companyId: string;
  enabledRules: string[];
  contextContent?: string;
  hitlPhase?: "phase1" | "phase2";
  previousOutputs?: Record<string, string>;
}

async function streamAgent(
  anthropic: Anthropic,
  agentId: string,
  systemPrompt: string,
  userPrompt: string,
  controller: ReadableStreamDefaultController<Uint8Array>,
  encoder: TextEncoder
): Promise<string> {
  const send = (data: object) =>
    controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));

  const def = getAgentDefinition(agentId);
  send({ type: "agent_start", agentId, agentName: def.name });

  let output = "";
  const stream = anthropic.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1800,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta.type === "text_delta"
    ) {
      output += event.delta.text;
      send({ type: "agent_chunk", agentId, content: event.delta.text });
    }
  }

  send({ type: "agent_complete", agentId, output });
  return output;
}

async function runAgentBuffered(
  anthropic: Anthropic,
  agentId: string,
  systemPrompt: string,
  userPrompt: string
): Promise<{ agentId: string; output: string; chunks: string[] }> {
  const chunks: string[] = [];
  let output = "";

  const stream = anthropic.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1200,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta.type === "text_delta"
    ) {
      output += event.delta.text;
      chunks.push(event.delta.text);
    }
  }

  return { agentId, output, chunks };
}

export async function POST(req: NextRequest) {
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const body: GenerateRequest = await req.json();
  const { companyId, enabledRules, contextContent, hitlPhase, previousOutputs } = body;

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (data: object) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));

      try {
        const config = getCompanyConfig(companyId);

        if (config.orchestration === "sequential") {
          const agentIds = config.agentIds ?? [];
          const previousOutputs: Record<string, string> = {};

          for (const agentId of agentIds) {
            const def = getAgentDefinition(agentId);
            const sysPrompt = buildSystemPrompt(
              def.systemPrompt,
              enabledRules,
              config.mementoRules,
              contextContent
            );
            const userPrompt = buildUserPrompt(
              def.userPromptTemplate,
              config.taskInput,
              previousOutputs
            );

            const output = await streamAgent(
              anthropic,
              agentId,
              sysPrompt,
              userPrompt,
              controller,
              encoder
            );
            previousOutputs[agentId] = output;
          }

          const lastAgentId = agentIds[agentIds.length - 1];
          send({ type: "complete", finalOutput: previousOutputs[lastAgentId] });
        } else if (config.orchestration === "parallel_then_sequential") {
          const parallelIds = config.parallelAgentIds ?? [];
          const finalId = config.sequentialAgentId!;

          if (hitlPhase === "phase2" && previousOutputs) {
            // Phase 2: user has approved — run only the sequential agent
            const finalDef = getAgentDefinition(finalId);
            const finalSys = buildSystemPrompt(
              finalDef.systemPrompt,
              enabledRules,
              config.mementoRules,
              contextContent
            );
            const finalUser = buildUserPrompt(
              finalDef.userPromptTemplate,
              config.taskInput,
              previousOutputs
            );
            const finalOutput = await streamAgent(
              anthropic,
              finalId,
              finalSys,
              finalUser,
              controller,
              encoder
            );
            send({ type: "complete", finalOutput });
          } else {
            // Phase 1 (or non-HITL full run): run parallel agents
            send({ type: "parallel_phase_start" });

            for (const agentId of parallelIds) {
              const def = getAgentDefinition(agentId);
              send({ type: "agent_start", agentId, agentName: def.name, isParallel: true });
            }

            const parallelResults = await Promise.all(
              parallelIds.map((agentId) => {
                const def = getAgentDefinition(agentId);
                const sysPrompt = buildSystemPrompt(
                  def.systemPrompt,
                  enabledRules,
                  config.mementoRules,
                  contextContent
                );
                const userPrompt = buildUserPrompt(
                  def.userPromptTemplate,
                  config.taskInput,
                  {}
                );
                return runAgentBuffered(anthropic, agentId, sysPrompt, userPrompt);
              })
            );

            const maxChunks = Math.max(...parallelResults.map((r) => r.chunks.length));
            for (let i = 0; i < maxChunks; i++) {
              for (const result of parallelResults) {
                if (result.chunks[i]) {
                  send({ type: "agent_chunk", agentId: result.agentId, content: result.chunks[i] });
                }
              }
            }

            const collectedOutputs: Record<string, string> = {};
            for (const result of parallelResults) {
              send({ type: "agent_complete", agentId: result.agentId, output: result.output });
              collectedOutputs[result.agentId] = result.output;
            }

            send({ type: "parallel_phase_complete" });

            if (hitlPhase === "phase1") {
              // HITL mode: stop here and hand control back to the user
              send({ type: "hitl_checkpoint", outputs: collectedOutputs });
            } else {
              // Non-HITL: continue straight to sequential agent
              const finalDef = getAgentDefinition(finalId);
              const finalSys = buildSystemPrompt(
                finalDef.systemPrompt,
                enabledRules,
                config.mementoRules,
                contextContent
              );
              const finalUser = buildUserPrompt(
                finalDef.userPromptTemplate,
                config.taskInput,
                collectedOutputs
              );
              const finalOutput = await streamAgent(
                anthropic,
                finalId,
                finalSys,
                finalUser,
                controller,
                encoder
              );
              send({ type: "complete", finalOutput });
            }
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ type: "error", message })}\n\n`)
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
