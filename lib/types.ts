export type Orchestration = "sequential" | "parallel_then_sequential";

export interface MementoRule {
  id: string;
  label: string;
  description: string;
  defaultEnabled: boolean;
}

export interface CompanyConfig {
  id: string;
  name: string;
  industry: string;
  voice: string;
  expertise: string;
  accentColor: string;
  orchestration: Orchestration;
  taskDescription: string;
  taskInput: Record<string, string>;
  // sequential
  agentIds?: string[];
  // parallel_then_sequential
  parallelAgentIds?: string[];
  sequentialAgentId?: string;
  sampleFile: string;
  mementoRules: MementoRule[];
}

export interface AgentDefinition {
  id: string;
  label: string;
  name: string;
  icon: string;
  description: string;
  outputType: "json" | "text";
  systemPrompt: string;
  userPromptTemplate: string;
}

export type AgentStatus = "idle" | "running" | "complete" | "error";

export interface AgentState {
  id: string;
  label: string;
  name: string;
  icon: string;
  outputType: "json" | "text";
  status: AgentStatus;
  output: string;
  isParallel: boolean;
}

export interface ContextInsight {
  category: string;
  value: string;
}

export interface ExtractedContext {
  filename: string;
  content: string;
  wordCount: number;
  sections: string[];
  insights: ContextInsight[];
  preview: string;
}

export type StreamEvent =
  | { type: "agent_start"; agentId: string; agentName: string; isParallel?: boolean }
  | { type: "agent_chunk"; agentId: string; content: string }
  | { type: "agent_complete"; agentId: string; output: string }
  | { type: "parallel_phase_start" }
  | { type: "parallel_phase_complete" }
  | { type: "hitl_checkpoint"; outputs: Record<string, string> }
  | { type: "complete"; finalOutput: string }
  | { type: "error"; message: string };
