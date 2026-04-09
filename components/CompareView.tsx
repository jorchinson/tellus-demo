"use client";

import StreamingOutput from "./StreamingOutput";

interface CompareViewProps {
  beforeOutput: string;
  afterOutput: string;
  beforeLabel: string;
  afterLabel: string;
  isStreaming: boolean;
  accentColor: string;
  onDismiss?: () => void;
}

const ACCENT_AFTER: Record<string, { border: string; bg: string; dot: string; text: string }> = {
  amber: { border: "border-amber-500/30", bg: "bg-amber-500/5", dot: "bg-amber-400", text: "text-amber-400" },
  blue:  { border: "border-blue-500/30",  bg: "bg-blue-500/5",  dot: "bg-blue-400",  text: "text-blue-400"  },
  emerald: { border: "border-emerald-500/30", bg: "bg-emerald-500/5", dot: "bg-emerald-400", text: "text-emerald-400" },
};

export default function CompareView({
  beforeOutput,
  afterOutput,
  beforeLabel,
  afterLabel,
  isStreaming,
  accentColor,
  onDismiss,
}: CompareViewProps) {
  const after = ACCENT_AFTER[accentColor] ?? ACCENT_AFTER.blue;

  return (
    <div className="animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
          <span className="text-sm font-semibold text-slate-300">Before / After Comparison</span>
        </div>
        {onDismiss && (
          <button onClick={onDismiss} className="text-slate-600 hover:text-slate-400 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Before */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40">
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-800">
            <div className="w-2 h-2 rounded-full bg-slate-600" />
            <span className="text-xs font-semibold text-slate-400">{beforeLabel}</span>
          </div>
          <div className="p-4">
            <StreamingOutput text={beforeOutput} isStreaming={false} maxHeight="400px" />
          </div>
        </div>

        {/* After */}
        <div className={`rounded-xl border ${after.border} ${after.bg}`}>
          <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-800/40">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${after.dot} ${isStreaming ? "animate-pulse" : ""}`} />
              <span className={`text-xs font-semibold ${after.text}`}>{afterLabel}</span>
            </div>
            {isStreaming && <span className="text-xs text-slate-500">Generating...</span>}
          </div>
          <div className="p-4">
            <StreamingOutput text={afterOutput} isStreaming={isStreaming} maxHeight="400px" />
          </div>
        </div>
      </div>
    </div>
  );
}
