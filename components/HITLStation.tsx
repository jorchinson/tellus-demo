"use client";

import { useState } from "react";
import { AGENT_DEFINITIONS } from "@/lib/prompts";

interface HITLStationProps {
  agentIds: string[];
  outputs: Record<string, string>;
  onApprove: (outputs: Record<string, string>) => void;
  accentColor: string;
}

const ACCENT_BORDER: Record<string, string> = {
  amber: "border-amber-500/40",
  blue: "border-blue-500/40",
  emerald: "border-emerald-500/40",
  violet: "border-violet-500/40",
};

const ACCENT_BADGE: Record<string, string> = {
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
};

const ACCENT_BTN: Record<string, string> = {
  amber: "bg-amber-500 hover:bg-amber-400 shadow-amber-500/20",
  blue: "bg-blue-500 hover:bg-blue-400 shadow-blue-500/20",
  emerald: "bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/20",
  violet: "bg-violet-500 hover:bg-violet-400 shadow-violet-500/20",
};

const ACCENT_CARD: Record<string, string> = {
  amber: "bg-amber-500/8 border-amber-500/20",
  blue: "bg-blue-500/8 border-blue-500/20",
  emerald: "bg-emerald-500/8 border-emerald-500/20",
  violet: "bg-violet-500/8 border-violet-500/20",
};

const ACCENT_LABEL: Record<string, string> = {
  amber: "text-amber-400",
  blue: "text-blue-400",
  emerald: "text-emerald-400",
  violet: "text-violet-400",
};

function JsonCard({ json, accentColor }: { json: string; accentColor: string }) {
  let parsed: Record<string, unknown> | null = null;
  try { parsed = JSON.parse(json.trim()); } catch { /* not valid yet */ }

  const card = ACCENT_CARD[accentColor] ?? ACCENT_CARD.blue;

  if (!parsed) {
    return (
      <pre className="text-xs text-slate-400 whitespace-pre-wrap font-mono leading-relaxed p-3">
        {json}
      </pre>
    );
  }

  const entries: [string, string][] = [];
  for (const [k, v] of Object.entries(parsed)) {
    if (typeof v === "object" && v !== null) {
      for (const [subK, subV] of Object.entries(v as Record<string, unknown>)) {
        if (typeof subV === "object" && subV !== null) {
          const flat = Object.entries(subV as Record<string, unknown>)
            .map(([a, b]) => `${a}: ${b}`).join(" | ");
          entries.push([subK, flat]);
        } else {
          entries.push([subK, String(subV)]);
        }
      }
    } else {
      entries.push([k, String(v)]);
    }
  }

  return (
    <div className={`rounded-lg border ${card} p-3 space-y-1.5`}>
      {entries.map(([key, value]) => (
        <div key={key} className="flex items-baseline gap-2 text-xs">
          <span className="text-slate-500 font-medium shrink-0 capitalize">
            {key.replace(/_/g, " ")}:
          </span>
          <span className="text-slate-300">{value}</span>
        </div>
      ))}
    </div>
  );
}

export default function HITLStation({ agentIds, outputs, onApprove, accentColor }: HITLStationProps) {
  const [editedOutputs, setEditedOutputs] = useState<Record<string, string>>(outputs);
  const [editMode, setEditMode] = useState<Record<string, boolean>>({});

  const border = ACCENT_BORDER[accentColor] ?? ACCENT_BORDER.violet;
  const badge = ACCENT_BADGE[accentColor] ?? ACCENT_BADGE.violet;
  const btn = ACCENT_BTN[accentColor] ?? ACCENT_BTN.violet;
  const labelColor = ACCENT_LABEL[accentColor] ?? ACCENT_LABEL.violet;

  const hasEdits = agentIds.some((id) => editedOutputs[id] !== outputs[id]);

  const toggleEdit = (id: string) =>
    setEditMode((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className={`rounded-xl border-2 ${border} bg-slate-900/60 p-5 animate-fade-in`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <span className="text-sm font-semibold text-slate-100">HITL Station</span>
            <span className="text-xs text-slate-500 ml-2">Human-in-the-Loop Approval Queue</span>
          </div>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${badge}`}>
          Awaiting Review
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-4 leading-relaxed">
        All parallel agents have completed. Review the findings below — click <strong className="text-slate-300">Edit</strong> on any card to modify values before the synthesis agent runs.
      </p>

      {/* Agent output cards */}
      <div className="space-y-3 mb-5">
        {agentIds.map((agentId) => {
          const def = AGENT_DEFINITIONS[agentId];
          const isEditing = !!editMode[agentId];
          const isJson = def?.outputType === "json";
          const isEdited = editedOutputs[agentId] !== outputs[agentId];

          return (
            <div key={agentId} className="rounded-lg border border-slate-700/60 bg-slate-900/80 overflow-hidden">
              {/* Agent card header */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700/60 bg-slate-800/40">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono font-semibold ${labelColor}`}>{def?.label}</span>
                  <span className="text-xs font-semibold text-slate-200">{def?.name ?? agentId}</span>
                  {isEdited && (
                    <span className="flex items-center gap-1 text-xs text-amber-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
                      Edited
                    </span>
                  )}
                </div>
                <button
                  onClick={() => toggleEdit(agentId)}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 transition-colors px-2 py-0.5 rounded border border-slate-700 hover:border-slate-600"
                >
                  {isEditing ? (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Done
                    </>
                  ) : (
                    <>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                      Edit
                    </>
                  )}
                </button>
              </div>

              {/* Output body */}
              <div className="p-3">
                {isEditing ? (
                  <textarea
                    className="w-full bg-transparent text-xs font-mono text-slate-300 resize-none focus:outline-none focus:ring-1 focus:ring-slate-600 leading-relaxed"
                    rows={isJson ? 10 : 6}
                    value={editedOutputs[agentId] ?? ""}
                    onChange={(e) =>
                      setEditedOutputs((prev) => ({ ...prev, [agentId]: e.target.value }))
                    }
                  />
                ) : isJson ? (
                  <JsonCard json={editedOutputs[agentId] ?? ""} accentColor={accentColor} />
                ) : (
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {editedOutputs[agentId]}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {hasEdits
            ? "Your edits will be passed directly into the synthesis prompt."
            : "No edits — original findings will be passed through."}
        </p>
        <button
          onClick={() => onApprove(editedOutputs)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white shadow-lg transition-all ${btn}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Approve & Continue
        </button>
      </div>
    </div>
  );
}
