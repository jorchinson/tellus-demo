"use client";

import StreamingOutput from "./StreamingOutput";

interface OutputDisplayProps {
  output: string;
  isStreaming: boolean;
  accentColor: string;
}

const ACCENT_BADGE: Record<string, string> = {
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

const ACCENT_DOT: Record<string, string> = {
  amber: "bg-amber-400",
  blue: "bg-blue-400",
  emerald: "bg-emerald-400",
};

export default function OutputDisplay({
  output,
  isStreaming,
  accentColor,
}: OutputDisplayProps) {
  const badgeStyle = ACCENT_BADGE[accentColor] ?? ACCENT_BADGE.blue;
  const dotColor = ACCENT_DOT[accentColor] ?? ACCENT_DOT.blue;

  if (!output && !isStreaming) return null;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 animate-slide-up">
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span className="text-sm font-semibold text-slate-200">AI-Generated Output</span>
        </div>

        {isStreaming ? (
          <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full border ${badgeStyle}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${dotColor} animate-pulse`} />
            Streaming
          </span>
        ) : output ? (
          <span className="flex items-center gap-1.5 text-xs text-emerald-400">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Complete
          </span>
        ) : null}
      </div>

      <div className="p-5">
        <StreamingOutput
          text={output}
          isStreaming={isStreaming}
          maxHeight="520px"
        />
      </div>
    </div>
  );
}
