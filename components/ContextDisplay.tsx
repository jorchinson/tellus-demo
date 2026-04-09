"use client";

import { CompanyConfig } from "@/lib/types";
import { AGENT_DEFINITIONS } from "@/lib/prompts";

interface ContextDisplayProps {
  company: CompanyConfig;
}

const ACCENT_TEXT: Record<string, string> = {
  amber: "gradient-text-amber",
  blue: "gradient-text-blue",
  emerald: "gradient-text-emerald",
  violet: "gradient-text-violet",
};

const ACCENT_BADGE: Record<string, string> = {
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
};

const ACCENT_CARD: Record<string, string> = {
  amber: "border-amber-500/20 bg-amber-500/5",
  blue: "border-blue-500/20 bg-blue-500/5",
  emerald: "border-emerald-500/20 bg-emerald-500/5",
  violet: "border-violet-500/20 bg-violet-500/5",
};

const ACCENT_LABEL: Record<string, string> = {
  amber: "text-amber-400",
  blue: "text-blue-400",
  emerald: "text-emerald-400",
  violet: "text-violet-400",
};

function AgentCard({ agentId, accentColor, isParallel }: { agentId: string; accentColor: string; isParallel?: boolean }) {
  const def = AGENT_DEFINITIONS[agentId];
  if (!def) return null;
  const card = ACCENT_CARD[accentColor] ?? ACCENT_CARD.blue;
  const label = ACCENT_LABEL[accentColor] ?? ACCENT_LABEL.blue;

  return (
    <div className={`rounded-lg border ${card} px-3 py-2.5 flex-1 min-w-0`}>
      <div className="flex items-center gap-1.5 mb-1">
        <span className={`text-xs font-mono font-semibold ${label}`}>{def.label}</span>
        <span className="text-xs font-semibold text-slate-200 truncate">{def.name}</span>
        {isParallel && (
          <span className="text-xs text-slate-500 italic ml-auto shrink-0">parallel</span>
        )}
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">{def.description}</p>
    </div>
  );
}

export default function ContextDisplay({ company }: ContextDisplayProps) {
  const accentText = ACCENT_TEXT[company.accentColor] ?? ACCENT_TEXT.blue;
  const accentBadge = ACCENT_BADGE[company.accentColor] ?? ACCENT_BADGE.blue;

  const parallelIds = company.parallelAgentIds ?? [];
  const sequentialIds = company.agentIds ?? [];
  const seqId = company.sequentialAgentId;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-4">
      <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-3">
        Company Context
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <div className="text-xs text-slate-500 mb-1">Name</div>
          <div className={`text-sm font-bold ${accentText}`}>{company.name}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500 mb-1">Industry</div>
          <div className="text-sm font-medium text-slate-200">{company.industry}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500 mb-1">Voice</div>
          <div className="text-sm text-slate-300">{company.voice}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500 mb-1">Expertise</div>
          <div className="text-sm text-slate-300">{company.expertise}</div>
        </div>
      </div>

      {/* Agent pipeline — card view */}
      <div className="mt-4 pt-4 border-t border-slate-800/60">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Agent Pipeline</span>
          {company.orchestration === "parallel_then_sequential" && (
            <span className={`text-xs px-2 py-0.5 rounded-full border ${accentBadge}`}>
              parallel → sequential
            </span>
          )}
        </div>

        {company.orchestration === "sequential" ? (
          <div className="flex items-start gap-2">
            {sequentialIds.map((id, i) => (
              <div key={id} className="flex items-start gap-2 flex-1">
                <AgentCard agentId={id} accentColor={company.accentColor} />
                {i < sequentialIds.length - 1 && (
                  <svg className="w-4 h-4 text-slate-600 mt-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {/* Parallel agents row */}
            <div className="flex items-start gap-2">
              {parallelIds.map((id, i) => (
                <div key={id} className="flex items-start gap-2 flex-1">
                  <AgentCard agentId={id} accentColor={company.accentColor} isParallel />
                  {i < parallelIds.length - 1 && (
                    <span className="text-slate-600 mt-3 text-xs shrink-0">‖</span>
                  )}
                </div>
              ))}
            </div>
            {/* Arrow + sequential agent */}
            {seqId && (
              <div className="flex items-start gap-2">
                <div className="flex items-center gap-1.5 pt-2.5 shrink-0">
                  <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  <span className="text-xs text-slate-500">synthesize</span>
                </div>
                <div className="flex-1">
                  <AgentCard agentId={seqId} accentColor={company.accentColor} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
