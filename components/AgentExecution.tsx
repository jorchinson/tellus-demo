"use client";

import { AgentState } from "@/lib/types";

interface AgentExecutionProps {
  agents: AgentState[];
  accentColor: string;
  orchestration: string;
}

const STATUS_ICON: Record<string, React.ReactNode> = {
  idle: (
    <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeWidth={1.5} />
    </svg>
  ),
  running: (
    <div className="w-4 h-4 border-2 border-green-500/30 border-t-green-400 rounded-full animate-spin" />
  ),
  complete: (
    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
};

const AGENT_ICON: Record<string, React.ReactNode> = {
  chart: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
    </svg>
  ),
  home: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  "chart-bar": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  globe: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  user: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  pencil: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  ),
};

const ACCENT_ICON_BG: Record<string, string> = {
  amber: "bg-amber-500/15 text-amber-400",
  blue: "bg-blue-500/15 text-blue-400",
  emerald: "bg-emerald-500/15 text-emerald-400",
  violet: "bg-violet-500/15 text-violet-400",
  pink: "bg-pink-500/15 text-pink-400",
};

// Try to parse and render JSON output as a data card
function JsonOutputCard({ json, accentColor }: { json: string; accentColor: string }) {
  let parsed: Record<string, unknown> | null = null;
  try {
    parsed = JSON.parse(json.trim());
  } catch {
    // not valid JSON yet
  }

  if (!parsed) {
    return (
      <pre className="text-xs text-slate-400 whitespace-pre-wrap font-mono leading-relaxed">
        {json}
      </pre>
    );
  }

  // Flatten one level deep for display
  const entries: [string, string][] = [];
  for (const [k, v] of Object.entries(parsed)) {
    if (typeof v === "object" && v !== null) {
      for (const [subK, subV] of Object.entries(v as Record<string, unknown>)) {
        if (typeof subV === "object" && subV !== null) {
          // nested object — stringify inline
          const flat = Object.entries(subV as Record<string, unknown>)
            .map(([a, b]) => `${a}: ${b}`)
            .join(" | ");
          entries.push([subK, flat]);
        } else {
          entries.push([subK, String(subV)]);
        }
      }
    } else {
      entries.push([k, String(v)]);
    }
  }

  const accentBg = accentColor === "amber"
    ? "bg-amber-500/8 border-amber-500/20"
    : accentColor === "emerald"
    ? "bg-emerald-500/8 border-emerald-500/20"
    : "bg-blue-500/8 border-blue-500/20";

  return (
    <div className={`rounded-lg border ${accentBg} p-3 space-y-1.5`}>
      {entries.map(([key, value]) => (
        <div key={key} className="flex items-baseline gap-2 text-xs">
          <span className="text-slate-500 font-medium min-w-0 flex-shrink-0 capitalize">
            {key.replace(/_/g, " ")}:
          </span>
          <span className="text-slate-300 truncate">{value}</span>
        </div>
      ))}
    </div>
  );
}

// Streaming text output with cursor
function TextOutput({ text, isStreaming }: { text: string; isStreaming: boolean }) {
  if (!text) return null;
  return (
    <div
      className={`text-xs text-slate-400 leading-relaxed whitespace-pre-wrap ${
        isStreaming ? "streaming-cursor" : ""
      }`}
    >
      {text.slice(0, 600)}
      {text.length > 600 && (
        <span className="text-slate-600"> …{text.length - 600} more chars</span>
      )}
    </div>
  );
}

function AgentRow({
  agent,
  accentColor,
}: {
  agent: AgentState;
  accentColor: string;
}) {
  const iconBg = ACCENT_ICON_BG[accentColor] ?? ACCENT_ICON_BG.blue;
  const isRunning = agent.status === "running";
  const isComplete = agent.status === "complete";

  return (
    <div className={`space-y-2 transition-all duration-300 ${agent.status === "idle" ? "opacity-40" : "opacity-100"}`}>
      {/* Agent header row */}
      <div className="flex items-center gap-2.5">
        {STATUS_ICON[agent.status]}

        <div className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 ${iconBg}`}>
          {AGENT_ICON[agent.icon] ?? AGENT_ICON.chart}
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-xs font-mono text-slate-600 flex-shrink-0">{agent.label}</span>
          <span className="text-sm font-semibold text-slate-200 truncate">{agent.name}</span>
          {agent.isParallel && (
            <span className="text-xs text-slate-600 italic flex-shrink-0">parallel</span>
          )}
        </div>

        <span className={`text-xs font-medium flex-shrink-0 ${
          isRunning ? "text-green-400" :
          isComplete ? "text-emerald-400" :
          "text-slate-600"
        }`}>
          {isRunning ? "Running..." : isComplete ? "Complete" : "Waiting"}
        </span>
      </div>

      {/* Agent output */}
      {isComplete && agent.output && (
        <div className="ml-[3.75rem] animate-fade-in">
          {agent.outputType === "json" ? (
            <JsonOutputCard json={agent.output} accentColor={accentColor} />
          ) : (
            <TextOutput text={agent.output} isStreaming={false} />
          )}
        </div>
      )}

      {isRunning && agent.output && agent.outputType !== "json" && (
        <div className="ml-[3.75rem]">
          <TextOutput text={agent.output} isStreaming={true} />
        </div>
      )}

      {isRunning && agent.outputType === "json" && (
        <div className="ml-[3.75rem] flex items-center gap-1.5 text-xs text-slate-500">
          <div className="w-3 h-3 border border-slate-600 border-t-slate-400 rounded-full animate-spin" />
          Analyzing...
        </div>
      )}
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 py-1">
      <div className="flex-1 border-t border-dashed border-slate-800" />
      <span className="text-xs text-slate-600 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
        {label}
      </span>
      <div className="flex-1 border-t border-dashed border-slate-800" />
    </div>
  );
}

export default function AgentExecution({
  agents,
  accentColor,
  orchestration,
}: AgentExecutionProps) {
  if (agents.length === 0) return null;

  const parallelAgents = agents.filter((a) => a.isParallel);
  const sequentialAgents = agents.filter((a) => !a.isParallel);

  if (orchestration === "sequential") {
    return (
      <div className="space-y-3">
        {agents.map((agent, i) => (
          <div key={agent.id}>
            <AgentRow agent={agent} accentColor={accentColor} />
            {i < agents.length - 1 && (
              <div className="ml-[3.75rem] mt-2">
                <svg className="w-3.5 h-3.5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // parallel_then_sequential
  return (
    <div className="space-y-3">
      {parallelAgents.length > 0 && (
        <div className="space-y-3">
          {parallelAgents.map((agent) => (
            <AgentRow key={agent.id} agent={agent} accentColor={accentColor} />
          ))}
          <Divider label="outputs merged →" />
        </div>
      )}
      {sequentialAgents.map((agent) => (
        <AgentRow key={agent.id} agent={agent} accentColor={accentColor} />
      ))}
    </div>
  );
}
