"use client";

import { useState, useCallback, useEffect } from "react";
import CompanySelector from "@/components/CompanySelector";
import ContextDisplay from "@/components/ContextDisplay";
import TaskDisplay from "@/components/TaskDisplay";
import AgentExecution from "@/components/AgentExecution";
import OutputDisplay from "@/components/OutputDisplay";
import ContextVault from "@/components/ContextVault";
import MementoPanel from "@/components/MementoPanel";
import CompareView from "@/components/CompareView";
import HITLStation from "@/components/HITLStation";
import GuidedModePanel from "@/components/GuidedModePanel";
import { CompanyConfig, AgentState, ExtractedContext, StreamEvent } from "@/lib/types";
import { getAllCompanies } from "@/lib/utils";
import { getFallbackOutput, getFallbackFinalOutput } from "@/lib/fallbacks";
import { AGENT_DEFINITIONS } from "@/lib/prompts";

const COMPANIES = getAllCompanies();

// Build initial agent states for a given company config
function initAgentStates(config: CompanyConfig): AgentState[] {
  if (config.orchestration === "sequential") {
    return (config.agentIds ?? []).map((id) => {
      const def = AGENT_DEFINITIONS[id];
      return {
        id,
        label: def?.label ?? "",
        name: def?.name ?? id,
        icon: def?.icon ?? "chart",
        outputType: def?.outputType ?? "text",
        status: "idle",
        output: "",
        isParallel: false,
      };
    });
  } else {
    const parallel = (config.parallelAgentIds ?? []).map((id) => {
      const def = AGENT_DEFINITIONS[id];
      return {
        id,
        label: def?.label ?? "",
        name: def?.name ?? id,
        icon: def?.icon ?? "chart",
        outputType: def?.outputType ?? "json",
        status: "idle" as const,
        output: "",
        isParallel: true,
      };
    });
    const seqId = config.sequentialAgentId;
    const seq = seqId
      ? (() => {
          const def = AGENT_DEFINITIONS[seqId];
          return [{
            id: seqId,
            label: def?.label ?? "",
            name: def?.name ?? seqId,
            icon: def?.icon ?? "user",
            outputType: (def?.outputType ?? "text") as "json" | "text",
            status: "idle" as const,
            output: "",
            isParallel: false,
          }];
        })()
      : [];
    return [...parallel, ...seq];
  }
}

function defaultEnabledRules(config: CompanyConfig): Set<string> {
  return new Set(config.mementoRules.filter((r) => r.defaultEnabled).map((r) => r.id));
}

export default function Home() {
  const [companyId, setCompanyId] = useState(COMPANIES[0].id);
  const config = COMPANIES.find((c) => c.id === companyId)!;

  const [agentStates, setAgentStates] = useState<AgentState[]>([]);
  const [finalOutput, setFinalOutput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  // Context Vault
  const [extractedContext, setExtractedContext] = useState<ExtractedContext | null>(null);
  const [contextContent, setContextContent] = useState("");

  // Memento
  const [enabledRules, setEnabledRules] = useState<Set<string>>(() => defaultEnabledRules(COMPANIES[0]));
  const [lastAppliedRules, setLastAppliedRules] = useState<Set<string>>(() => defaultEnabledRules(COMPANIES[0]));
  const [isMementoDirty, setIsMementoDirty] = useState(false);

  // HITL
  const [hitlPending, setHitlPending] = useState(false);
  const [hitlOutputs, setHitlOutputs] = useState<Record<string, string>>({});

  // Guided mode
  const [guidedMode, setGuidedMode] = useState(false);
  const [guideStep, setGuideStep] = useState(0);

  // Comparison
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonBefore, setComparisonBefore] = useState("");
  const [comparisonAfter, setComparisonAfter] = useState("");
  const [comparisonBeforeLabel, setComparisonBeforeLabel] = useState("");
  const [comparisonAfterLabel, setComparisonAfterLabel] = useState("");
  const [isComparisonStreaming, setIsComparisonStreaming] = useState(false);

  // Auto-advance guide steps based on workflow state
  useEffect(() => {
    if (!guidedMode) return;
    if (hasGenerated) { setGuideStep(6); return; }
    if (hitlPending) { setGuideStep(4); return; }
    if (isGenerating) {
      const anyParallelRunning = agentStates.some((a) => a.isParallel && a.status === "running");
      const anySequentialRunning = agentStates.some((a) => !a.isParallel && a.status === "running");
      if (anySequentialRunning && agentStates.some((a) => a.isParallel && a.status === "complete")) {
        setGuideStep(5); return;
      }
      if (anyParallelRunning) { setGuideStep(3); return; }
      setGuideStep(2);
    }
  }, [guidedMode, isGenerating, hitlPending, hasGenerated, agentStates]);

  const setsEqual = (a: Set<string>, b: Set<string>) => {
    if (a.size !== b.size) return false;
    for (const item of Array.from(a)) if (!b.has(item)) return false;
    return true;
  };

  const toggleRule = (id: string) => {
    setEnabledRules((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      setIsMementoDirty(!setsEqual(next, lastAppliedRules));
      return next;
    });
  };

  const handleCompanyChange = (id: string) => {
    if (isGenerating) return;
    const newConfig = COMPANIES.find((c) => c.id === id)!;
    setCompanyId(id);
    setAgentStates([]);
    setFinalOutput("");
    setHasGenerated(false);
    setShowComparison(false);
    setHitlPending(false);
    setHitlOutputs({});
    if (guidedMode) setGuideStep(1);
    setExtractedContext(null);
    setContextContent("");
    const rules = defaultEnabledRules(newConfig);
    setEnabledRules(rules);
    setLastAppliedRules(rules);
    setIsMementoDirty(false);
  };

  // Simulate streaming a single agent's fallback output
  const streamFallbackAgent = useCallback(async (agentId: string, output: string) => {
    setAgentStates((prev) => prev.map((a) => a.id === agentId ? { ...a, status: "running" } : a));
    let streamed = "";
    const chars = output.split("");
    for (let i = 0; i < chars.length; i += 8) {
      const chunk = chars.slice(i, i + 8).join("");
      streamed += chunk;
      const snap = streamed;
      setAgentStates((prev) => prev.map((a) => a.id === agentId ? { ...a, output: snap } : a));
      await new Promise((r) => setTimeout(r, 12));
    }
    setAgentStates((prev) => prev.map((a) => a.id === agentId ? { ...a, status: "complete", output } : a));
  }, []);

  // Fallback generation — plays back cached responses with simulated streaming
  const runFallback = useCallback(async (opts: {
    isComparison?: boolean;
    comparisonLabel?: string;
    rules?: Set<string>;
    previousOutputs?: Record<string, string>;
  } = {}) => {
    const { isComparison = false, comparisonLabel = "Updated", rules = enabledRules, previousOutputs } = opts;

    const isPhase2 = !!previousOutputs;

    if (!isPhase2) {
      setIsGenerating(true);
      setHitlPending(false);
      setHitlOutputs({});
      setAgentStates(initAgentStates(config));
      if (isComparison) {
        setComparisonAfter("");
        setIsComparisonStreaming(true);
        setComparisonAfterLabel(comparisonLabel);
      } else {
        setFinalOutput("");
      }
    }

    const parallelIds = config.parallelAgentIds ?? [];
    const seqId = config.sequentialAgentId;
    const sequentialIds = config.agentIds ?? [];

    if (isPhase2 && seqId) {
      // Phase 2: just stream the final agent
      const fallbackOutput = getFallbackOutput(companyId, seqId);
      if (fallbackOutput) await streamFallbackAgent(seqId, fallbackOutput);
      const finalText = getFallbackFinalOutput(companyId) || fallbackOutput;
      setFinalOutput(finalText);
      setHasGenerated(true);
      setLastAppliedRules(new Set(rules));
      setIsMementoDirty(false);
      setIsGenerating(false);
      return;
    }

    // Run sequential agents (Summit Realty style)
    for (const agentId of sequentialIds) {
      const fallbackOutput = getFallbackOutput(companyId, agentId);
      if (!fallbackOutput) continue;
      await streamFallbackAgent(agentId, fallbackOutput);
    }

    // Run parallel agents, then pause for HITL if applicable
    if (parallelIds.length > 0) {
      await Promise.all(
        parallelIds.map(async (agentId) => {
          const fallbackOutput = getFallbackOutput(companyId, agentId);
          if (fallbackOutput) await streamFallbackAgent(agentId, fallbackOutput);
        })
      );

      if (config.orchestration === "parallel_then_sequential" && !isComparison) {
        // Pause for HITL
        const collectedOutputs: Record<string, string> = {};
        for (const agentId of parallelIds) {
          collectedOutputs[agentId] = getFallbackOutput(companyId, agentId);
        }
        setHitlOutputs(collectedOutputs);
        setHitlPending(true);
        setIsGenerating(false);
        return;
      }

      // No HITL (comparison mode): stream the final agent too
      if (seqId) {
        const fallbackOutput = getFallbackOutput(companyId, seqId);
        if (fallbackOutput) await streamFallbackAgent(seqId, fallbackOutput);
      }
    }

    const finalText = getFallbackFinalOutput(companyId);

    if (isComparison) {
      setComparisonAfter(finalText);
      setIsComparisonStreaming(false);
    } else {
      setFinalOutput(finalText);
      setHasGenerated(true);
      setLastAppliedRules(new Set(rules));
      setIsMementoDirty(false);
    }

    setIsGenerating(false);
  }, [config, companyId, enabledRules, streamFallbackAgent]);

  const useHitl = config.orchestration === "parallel_then_sequential";

  // Shared SSE stream reader
  const readStream = useCallback(async (
    res: Response,
    opts: { rules: Set<string>; isComparison: boolean; onCheckpoint?: (outputs: Record<string, string>) => void }
  ) => {
    const { rules, isComparison, onCheckpoint } = opts;
    if (!res.body) return;
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const raw = line.slice(6).trim();
        if (!raw) continue;
        let event: StreamEvent;
        try { event = JSON.parse(raw); } catch { continue; }

        if (event.type === "agent_start") {
          setAgentStates((prev) =>
            prev.map((a) => a.id === event.agentId ? { ...a, status: "running" } : a)
          );
        } else if (event.type === "agent_chunk") {
          setAgentStates((prev) =>
            prev.map((a) => a.id === event.agentId ? { ...a, output: a.output + event.content } : a)
          );
        } else if (event.type === "agent_complete") {
          setAgentStates((prev) =>
            prev.map((a) => a.id === event.agentId ? { ...a, status: "complete", output: event.output } : a)
          );
        } else if (event.type === "hitl_checkpoint") {
          onCheckpoint?.(event.outputs);
        } else if (event.type === "complete") {
          if (isComparison) {
            setComparisonAfter(event.finalOutput);
            setIsComparisonStreaming(false);
          } else {
            setFinalOutput(event.finalOutput);
            setHasGenerated(true);
            setLastAppliedRules(new Set(rules));
            setIsMementoDirty(false);
          }
        } else if (event.type === "error") {
          console.error("Stream error:", event.message);
        }
      }
    }
  }, []);

  // Live generation via Claude API
  const runLive = useCallback(async (opts: {
    ctx?: string;
    rules?: Set<string>;
    isComparison?: boolean;
    comparisonLabel?: string;
  } = {}) => {
    const { ctx = contextContent, rules = enabledRules, isComparison = false, comparisonLabel = "" } = opts;

    setIsGenerating(true);
    setHitlPending(false);
    setHitlOutputs({});
    setAgentStates(initAgentStates(config));

    if (isComparison) {
      setComparisonAfter("");
      setIsComparisonStreaming(true);
      setComparisonAfterLabel(comparisonLabel);
    } else {
      setFinalOutput("");
    }

    let checkpointed = false;
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId,
          enabledRules: Array.from(rules),
          contextContent: ctx,
          hitlPhase: useHitl && !isComparison ? "phase1" : undefined,
        }),
      });

      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

      await readStream(res, {
        rules,
        isComparison,
        onCheckpoint: (outputs) => {
          checkpointed = true;
          setHitlOutputs(outputs);
          setHitlPending(true);
          setIsGenerating(false);
        },
      });
    } catch (err) {
      console.error("Generation failed:", err);
    } finally {
      if (!checkpointed) setIsGenerating(false);
      setIsComparisonStreaming(false);
    }
  }, [config, companyId, contextContent, enabledRules, useHitl, readStream]);

  // Phase 2: resume after HITL approval
  const runPhase2 = useCallback(async (approvedOutputs: Record<string, string>) => {
    setHitlPending(false);
    setIsGenerating(true);

    // Mark the sequential agent as starting
    const seqId = config.sequentialAgentId;
    if (seqId) {
      setAgentStates((prev) =>
        prev.map((a) => a.id === seqId ? { ...a, status: "idle", output: "" } : a)
      );
    }

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId,
          enabledRules: Array.from(enabledRules),
          contextContent,
          hitlPhase: "phase2",
          previousOutputs: approvedOutputs,
        }),
      });

      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

      await readStream(res, { rules: enabledRules, isComparison: false });
    } catch (err) {
      console.error("Phase 2 failed:", err);
    } finally {
      setIsGenerating(false);
    }
  }, [config, companyId, contextContent, enabledRules, readStream]);

  const run = useCallback((opts: Parameters<typeof runLive>[0] = {}) => {
    if (useFallback) {
      return runFallback({ ...opts, rules: opts.rules ?? enabledRules });
    }
    return runLive(opts);
  }, [useFallback, runLive, runFallback, enabledRules]);

  const handleHitlApprove = useCallback((approvedOutputs: Record<string, string>) => {
    if (useFallback) {
      setIsGenerating(true);
      setHitlPending(false);
      return runFallback({ previousOutputs: approvedOutputs });
    }
    return runPhase2(approvedOutputs);
  }, [useFallback, runFallback, runPhase2]);

  const handleGenerate = () => run();

  const handleRegenerateWithContext = () => {
    if (!extractedContext) return;
    setShowComparison(true);
    setComparisonBefore(finalOutput);
    setComparisonBeforeLabel("Without Context");
    run({ ctx: extractedContext.content, isComparison: true, comparisonLabel: `With ${extractedContext.filename}` });
  };

  const handleRegenerateWithRules = () => {
    setShowComparison(true);
    setComparisonBefore(finalOutput);
    setComparisonBeforeLabel("Previous Rules");
    run({ isComparison: true, comparisonLabel: "Updated Rules", rules: enabledRules });
    setLastAppliedRules(new Set(enabledRules));
    setIsMementoDirty(false);
  };

  const accentGradient = {
    amber: "from-amber-500/20 to-transparent",
    blue: "from-blue-500/20 to-transparent",
    emerald: "from-emerald-500/20 to-transparent",
    violet: "from-violet-500/20 to-transparent",
  }[config.accentColor] ?? "from-blue-500/20 to-transparent";

  const accentText = {
    amber: "gradient-text-amber",
    blue: "gradient-text-blue",
    emerald: "gradient-text-emerald",
    violet: "gradient-text-violet",
  }[config.accentColor] ?? "gradient-text-blue";

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-slate-100 tracking-tight">Tellus OS</span>
              <span className="text-xs text-slate-500 font-medium">Agent Demo</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-slate-400">Claude 3.5 Sonnet</span>
            </div>
            <button
              onClick={() => {
                setGuidedMode((v) => {
                  if (!v) setGuideStep(0);
                  return !v;
                });
              }}
              className={`flex items-center gap-1.5 text-xs px-2 py-1 rounded-md border transition-colors ${
                guidedMode
                  ? "border-violet-500/40 text-violet-400 bg-violet-500/10"
                  : "border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Guide
            </button>
            <a
              href="/sample/summit_brand_guidelines.md"
              download
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors px-2 py-1 rounded-md border border-slate-800 hover:border-slate-700"
            >
              Sample files
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className={`border-b border-slate-800/40 bg-gradient-to-r ${accentGradient} transition-all duration-500`}>
        <div className="max-w-5xl mx-auto px-6 py-8 text-center">
          <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-2">
            Tellus Agent Demo
          </div>
          <h1 className="text-3xl font-bold text-slate-100 mb-1">
            One Platform.{" "}
            <span className={accentText}>Three Companies.</span>
          </h1>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Watch specialized AI agents collaborate, learn from your context, and apply your preferences — live.
          </p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-5">
        {/* Company selector */}
        <div>
          <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-2.5">
            Select Company
          </div>
          <CompanySelector
            companies={COMPANIES}
            selected={companyId}
            onChange={handleCompanyChange}
            disabled={isGenerating}
          />
        </div>

        {/* Company context */}
        <ContextDisplay company={config} />

        {/* Task + generate */}
        <TaskDisplay
          company={config}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          hasGenerated={hasGenerated}
          useFallback={useFallback}
          onToggleFallback={() => setUseFallback((v) => !v)}
        />

        {/* Agent execution */}
        {(agentStates.length > 0) && (
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-slate-800 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-slate-200">Agent Execution</span>
                {isGenerating && !showComparison && (
                  <span className="flex items-center gap-1.5 text-xs text-green-400 ml-1">
                    <div className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                    Live
                  </span>
                )}
              </div>

              {config.orchestration === "parallel_then_sequential" && (
                <span className="text-xs text-slate-500 italic">parallel → sequential</span>
              )}
            </div>

            <AgentExecution
              agents={agentStates}
              accentColor={config.accentColor}
              orchestration={config.orchestration}
            />
          </div>
        )}

        {/* HITL Station */}
        {hitlPending && !showComparison && (
          <HITLStation
            agentIds={config.parallelAgentIds ?? []}
            outputs={hitlOutputs}
            onApprove={handleHitlApprove}
            accentColor={config.accentColor}
          />
        )}

        {/* Final output */}
        {!showComparison && (
          <OutputDisplay
            output={finalOutput}
            isStreaming={isGenerating && agentStates.some((a) => a.status === "running" && a.outputType === "text")}
            accentColor={config.accentColor}
          />
        )}

        {/* Comparison view */}
        {showComparison && (comparisonBefore || comparisonAfter || isComparisonStreaming) && (
          <CompareView
            beforeOutput={comparisonBefore}
            afterOutput={comparisonAfter}
            beforeLabel={comparisonBeforeLabel}
            afterLabel={comparisonAfterLabel}
            isStreaming={isComparisonStreaming}
            accentColor={config.accentColor}
            onDismiss={() => { setShowComparison(false); }}
          />
        )}

        {/* Empty state */}
        {!hasGenerated && !isGenerating && agentStates.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-800 py-14 text-center animate-fade-in">
            <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-sm font-semibold text-slate-500 mb-1">No output yet</div>
            <div className="text-xs text-slate-600">
              Click <strong className="text-slate-500">Generate Output</strong> above to run the agent pipeline
            </div>
          </div>
        )}

        {/* Context Vault + Memento — side by side */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <ContextVault
            companyId={companyId}
            onContextChange={setContextContent}
            extractedContext={extractedContext}
            setExtractedContext={(ctx) => {
              setExtractedContext(ctx);
              if (!ctx) setContextContent("");
            }}
            onRegenerate={handleRegenerateWithContext}
            hasOutput={hasGenerated}
            isGenerating={isGenerating}
            accentColor={config.accentColor}
            sampleFile={config.sampleFile}
          />

          <MementoPanel
            rules={config.mementoRules}
            enabledRules={enabledRules}
            onToggle={toggleRule}
            onRegenerate={handleRegenerateWithRules}
            hasOutput={hasGenerated}
            isGenerating={isGenerating}
            accentColor={config.accentColor}
            isDirty={isMementoDirty}
          />
        </div>
      </main>

      {/* Guided mode panel */}
      {guidedMode && (
        <GuidedModePanel
          step={guideStep}
          onClose={() => setGuidedMode(false)}
          onStepChange={setGuideStep}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/60 mt-8 py-5">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="text-xs text-slate-600">
            Tellus OS Agent Demo · Built with Claude 3.5 Sonnet
          </div>
          <div className="text-xs text-slate-700">
            {COMPANIES.length} companies · {COMPANIES.reduce((n, c) => n + (c.mementoRules?.length ?? 0), 0)} Memento rules
          </div>
        </div>
      </footer>
    </div>
  );
}
