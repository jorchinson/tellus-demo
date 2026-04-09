"use client";

import { CompanyConfig } from "@/lib/types";

interface TaskDisplayProps {
  company: CompanyConfig;
  onGenerate: () => void;
  isGenerating: boolean;
  hasGenerated: boolean;
  useFallback: boolean;
  onToggleFallback: () => void;
}

const ACCENT_BTN: Record<string, string> = {
  amber: "bg-amber-500 hover:bg-amber-400 shadow-amber-500/25",
  blue: "bg-blue-500 hover:bg-blue-400 shadow-blue-500/25",
  emerald: "bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/25",
};

export default function TaskDisplay({
  company,
  onGenerate,
  isGenerating,
  hasGenerated,
  useFallback,
  onToggleFallback,
}: TaskDisplayProps) {
  const accentBtn = ACCENT_BTN[company.accentColor] ?? ACCENT_BTN.blue;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-2">
            Task
          </div>
          <p className="text-base font-semibold text-slate-100 mb-1">
            {company.taskDescription}
          </p>

          {/* Input parameters */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {Object.entries(company.taskInput).map(([key, value]) => (
              <span
                key={key}
                className="text-xs px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-400"
              >
                <span className="text-slate-600">{key}:</span> {value}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <button
            onClick={onGenerate}
            disabled={isGenerating}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white
              transition-all duration-200 shadow-lg
              ${isGenerating ? "opacity-50 cursor-not-allowed bg-slate-700" : accentBtn}
            `}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Running...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {hasGenerated ? "Re-run Agents" : "Generate Output"}
              </>
            )}
          </button>

          {/* Fallback mode toggle */}
          <button
            onClick={onToggleFallback}
            className={`
              flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border transition-colors
              ${useFallback
                ? "bg-orange-500/10 border-orange-500/30 text-orange-400"
                : "bg-slate-800/60 border-slate-700 text-slate-500 hover:text-slate-400"
              }
            `}
            title="Use cached responses (no API required)"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
            </svg>
            {useFallback ? "Fallback ON" : "Demo mode"}
          </button>
        </div>
      </div>
    </div>
  );
}
