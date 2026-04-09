"use client";

import { useEffect, useRef } from "react";

interface StreamingOutputProps {
  text: string;
  isStreaming: boolean;
  maxHeight?: string;
  compact?: boolean;
  className?: string;
}

// Minimal markdown renderer for output
function renderMarkdown(text: string): string {
  return text
    // Bold
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    // Italic
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // H3
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    // H2
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    // H1
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    // Bullet list items
    .replace(/^[-•] (.+)$/gm, "<li>$1</li>")
    // Numbered list items
    .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
    // Wrap consecutive <li> items in <ul>
    .replace(/(<li>[^]*?<\/li>\n?)+/gm, (match) => `<ul>${match}</ul>`)
    // Double newlines → paragraphs
    .split("\n\n")
    .map((para) => {
      if (para.startsWith("<h") || para.startsWith("<ul")) return para;
      if (!para.trim()) return "";
      return `<p>${para.replace(/\n/g, " ")}</p>`;
    })
    .join("\n");
}

export default function StreamingOutput({
  text,
  isStreaming,
  maxHeight = "400px",
  compact = false,
  className = "",
}: StreamingOutputProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isStreaming && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [text, isStreaming]);

  if (!text && !isStreaming) return null;

  const html = renderMarkdown(text);

  return (
    <div
      className={`overflow-y-auto ${className}`}
      style={{ maxHeight }}
    >
      <div
        className={`output-prose ${compact ? "text-xs" : "text-sm"} ${isStreaming ? "streaming-cursor" : ""}`}
        dangerouslySetInnerHTML={{ __html: html || (isStreaming ? "" : "") }}
      />
      {!text && isStreaming && (
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <span className="streaming-cursor" />
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
