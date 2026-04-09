"use client";

import { useRef, useState } from "react";
import { ExtractedContext, ContextInsight } from "@/lib/types";

interface ContextVaultProps {
  companyId: string;
  onContextChange: (content: string) => void;
  extractedContext: ExtractedContext | null;
  setExtractedContext: (ctx: ExtractedContext | null) => void;
  onRegenerate: () => void;
  hasOutput: boolean;
  isGenerating: boolean;
  accentColor: string;
  sampleFile?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  Voice: "bg-violet-500/15 text-violet-300 border-violet-500/25",
  Messaging: "bg-sky-500/15 text-sky-300 border-sky-500/25",
  Pattern: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
  Style: "bg-rose-500/15 text-rose-300 border-rose-500/25",
};

function InsightPill({ insight }: { insight: ContextInsight }) {
  const style = CATEGORY_COLORS[insight.category] ?? "bg-slate-700 text-slate-300 border-slate-600";
  return (
    <div className={`flex items-start gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs ${style}`}>
      <span className="font-semibold flex-shrink-0">{insight.category}:</span>
      <span className="opacity-80">{insight.value}</span>
    </div>
  );
}

export default function ContextVault({
  companyId,
  onContextChange,
  extractedContext,
  setExtractedContext,
  onRegenerate,
  hasOutput,
  isGenerating,
  accentColor,
  sampleFile,
}: ContextVaultProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const accent = {
    amber: { btn: "bg-amber-500 hover:bg-amber-400", border: "border-amber-500/30", bg: "bg-amber-500/8", dot: "bg-amber-400" },
    blue: { btn: "bg-blue-500 hover:bg-blue-400", border: "border-blue-500/30", bg: "bg-blue-500/8", dot: "bg-blue-400" },
    emerald: { btn: "bg-emerald-500 hover:bg-emerald-400", border: "border-emerald-500/30", bg: "bg-emerald-500/8", dot: "bg-emerald-400" },
  }[accentColor] ?? { btn: "bg-blue-500 hover:bg-blue-400", border: "border-blue-500/30", bg: "bg-blue-500/8", dot: "bg-blue-400" };

  const uploadFile = async (file: File) => {
    if (!file.name.match(/\.(txt|md|pdf|docx?)$/i)) {
      setError("Supported formats: .txt, .md, .pdf, .doc");
      return;
    }
    setError(null);
    setIsExtracting(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("companyId", companyId);

      const res = await fetch("/api/upload-context", { method: "POST", body: formData });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setExtractedContext(data);
      onContextChange(data.content);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Extraction failed");
    } finally {
      setIsExtracting(false);
    }
  };

  const loadSampleFile = async () => {
    if (!sampleFile) return;
    setIsExtracting(true);
    setError(null);
    try {
      const res = await fetch(`/sample/${sampleFile}`);
      const text = await res.text();
      const file = new File([text], sampleFile, { type: "text/markdown" });
      await uploadFile(file);
    } catch {
      setError("Failed to load sample file");
    } finally {
      setIsExtracting(false);
    }
  };

  const clear = () => {
    setExtractedContext(null);
    onContextChange("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-violet-500/15 flex items-center justify-center">
            <svg className="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-200">Context Vault</div>
            <div className="text-xs text-slate-500">Upload brand & style guidelines</div>
          </div>
        </div>
        {extractedContext && (
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${accent.dot} animate-pulse`} />
            <span className="text-xs text-violet-400 font-medium">Active</span>
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        {!extractedContext ? (
          /* Upload zone */
          <div className="space-y-2">
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-200
                ${isDragging
                  ? "border-violet-500 bg-violet-500/5"
                  : "border-slate-700 hover:border-slate-600 hover:bg-slate-800/20"
                }
              `}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".txt,.md,.pdf,.doc,.docx"
                onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0])}
              />
              {isExtracting ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-7 h-7 border-2 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                  <span className="text-xs text-slate-400">Extracting insights...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5">
                  <svg className="w-7 h-7 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <div className="text-xs text-slate-400">
                    <span className="font-medium text-slate-300">Drop file here</span> or click to upload
                  </div>
                  <div className="text-xs text-slate-600">.txt, .md, .pdf, .doc</div>
                </div>
              )}
            </div>

            {sampleFile && (
              <button
                onClick={loadSampleFile}
                disabled={isExtracting}
                className="w-full py-2 rounded-lg border border-slate-700 text-xs text-slate-400 hover:text-slate-300 hover:border-slate-600 transition-colors"
              >
                Upload sample: {sampleFile}
              </button>
            )}
          </div>
        ) : (
          /* Extracted context view */
          <div className="space-y-3 animate-fade-in">
            {/* File header */}
            <div className={`flex items-center justify-between p-3 rounded-lg border ${accent.border} ${accent.bg}`}>
              <div className="flex items-center gap-2.5 min-w-0">
                <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-200 truncate">
                    {extractedContext.filename}
                  </div>
                  <div className="text-xs text-slate-500">
                    {extractedContext.wordCount} words · {extractedContext.sections.length} sections
                  </div>
                </div>
              </div>
              <button onClick={clear} className="text-slate-600 hover:text-slate-400 ml-2 flex-shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Extracted insights */}
            {extractedContext.insights.length > 0 && (
              <div>
                <div className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-2">
                  Extracted insights
                </div>
                <div className="space-y-1.5">
                  {extractedContext.insights.map((insight, i) => (
                    <InsightPill key={i} insight={insight} />
                  ))}
                </div>
              </div>
            )}

            {/* Sections detected */}
            {extractedContext.sections.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {extractedContext.sections.slice(0, 6).map((s, i) => (
                  <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-500">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        {/* Regenerate button */}
        {extractedContext && hasOutput && (
          <button
            onClick={onRegenerate}
            disabled={isGenerating}
            className={`
              w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-all
              ${isGenerating ? "opacity-50 cursor-not-allowed bg-slate-700" : `${accent.btn} shadow-lg`}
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
                Regenerate with Context
              </span>
            )}
          </button>
        )}

        {extractedContext && !hasOutput && (
          <p className="text-xs text-slate-600 text-center">
            Generate output first, then regenerate with context applied.
          </p>
        )}
      </div>
    </div>
  );
}
