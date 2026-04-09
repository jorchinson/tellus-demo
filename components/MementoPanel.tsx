"use client";

import { MementoRule } from "@/lib/types";

interface MementoPanelProps {
  rules: MementoRule[];
  enabledRules: Set<string>;
  onToggle: (id: string) => void;
  onRegenerate: () => void;
  hasOutput: boolean;
  isGenerating: boolean;
  accentColor: string;
  isDirty: boolean;
}

const ACCENT = {
  amber: { check: "bg-amber-500 border-amber-500", active: "bg-amber-500/8 border-amber-500/25", text: "text-amber-400", btn: "bg-amber-500 hover:bg-amber-400" },
  blue:  { check: "bg-blue-500 border-blue-500",   active: "bg-blue-500/8 border-blue-500/25",   text: "text-blue-400",   btn: "bg-blue-500 hover:bg-blue-400"   },
  emerald: { check: "bg-emerald-500 border-emerald-500", active: "bg-emerald-500/8 border-emerald-500/25", text: "text-emerald-400", btn: "bg-emerald-500 hover:bg-emerald-400" },
};

export default function MementoPanel({
  rules,
  enabledRules,
  onToggle,
  onRegenerate,
  hasOutput,
  isGenerating,
  accentColor,
  isDirty,
}: MementoPanelProps) {
  const style = ACCENT[accentColor as keyof typeof ACCENT] ?? ACCENT.blue;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center">
            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-200">Memento</div>
            <div className="text-xs text-slate-500">Learned preferences</div>
          </div>
        </div>
        <div className="text-xs text-slate-500">{enabledRules.size}/{rules.length} active</div>
      </div>

      <div className="p-4 space-y-2">
        {rules.map((rule) => {
          const on = enabledRules.has(rule.id);
          return (
            <button
              key={rule.id}
              onClick={() => onToggle(rule.id)}
              className={`
                w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all duration-150
                ${on ? `${style.active}` : "bg-slate-800/40 border-slate-800 hover:border-slate-700"}
              `}
            >
              <div className={`
                w-4 h-4 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border transition-all
                ${on ? style.check : "border-slate-600 bg-slate-900"}
              `}>
                {on && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div>
                <div className={`text-xs font-semibold ${on ? style.text : "text-slate-400"}`}>
                  {rule.label}
                </div>
                <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  {rule.description}
                </div>
              </div>
            </button>
          );
        })}

        {hasOutput && (
          <div className="pt-1 space-y-2">
            {isDirty && (
              <div className="flex items-center gap-1.5 px-1">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                <span className="text-xs text-orange-400">Rules changed — regenerate to apply</span>
              </div>
            )}
            <button
              onClick={onRegenerate}
              disabled={isGenerating || !isDirty}
              className={`
                w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-all
                ${isGenerating ? "opacity-50 cursor-not-allowed bg-slate-700"
                  : isDirty ? `${style.btn} shadow-lg`
                  : "bg-slate-800 text-slate-500 cursor-not-allowed"
                }
              `}
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-3.5 h-3.5 border border-white/30 border-t-white rounded-full animate-spin" />
                  Regenerating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Toggle &amp; Regenerate
                </span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
