"use client";

const STEPS = [
  {
    title: "The Spoke",
    body: "Each company has its own AI workforce — custom agents, brand voice, and memory rules — deployed through a white-labeled interface called the Spoke. Select a company to see its configuration.",
  },
  {
    title: "Custom Agent Roster",
    body: "Tellus configures a team of specialized agents for each client. Each agent has a fixed role and a custom system prompt tuned to the company's voice. No hallucinating outside its lane.",
  },
  {
    title: "The Hub Router",
    body: "The Hub receives the task and dispatches the right agents. For parallel workflows, all agents start simultaneously — no waiting in queue.",
  },
  {
    title: "Parallel Intelligence",
    body: "Multiple specialist agents are working at the same time — each focused on its domain. Running concurrently cuts time dramatically compared to a sequential chain.",
  },
  {
    title: "Human-in-the-Loop",
    body: "The AI pauses and hands control back to you. This is the Approval Queue — review the findings, edit any values if needed, then approve. The synthesis agent only runs after human sign-off.",
  },
  {
    title: "Synthesis Agent",
    body: "The final agent receives your approved data and assembles a complete, publication-ready deliverable. It only has access to what you approved — no raw model hallucination.",
  },
  {
    title: "Task Complete",
    body: "Enterprise-quality output, delivered in seconds. Every output reflects the company's brand voice, Memento rules, and your approved data. This is what replacing a manual workflow looks like.",
  },
];

interface GuidedModePanelProps {
  step: number;
  onClose: () => void;
  onStepChange: (step: number) => void;
}

export default function GuidedModePanel({ step, onClose, onStepChange }: GuidedModePanelProps) {
  const current = STEPS[step] ?? STEPS[0];
  const total = STEPS.length;

  return (
    <div className="fixed bottom-5 right-5 z-50 w-80 animate-fade-in">
      <div className="rounded-xl border border-violet-500/30 bg-slate-950/95 backdrop-blur-sm shadow-2xl shadow-violet-500/10 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800/60 bg-violet-500/5">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-violet-500/20 flex items-center justify-center">
              <svg className="w-3 h-3 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-violet-300">Guided Mode</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">{step + 1} / {total}</span>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Step indicator dots */}
        <div className="flex items-center gap-1 px-4 pt-3">
          {STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => onStepChange(i)}
              className={`h-1 rounded-full transition-all ${
                i === step
                  ? "bg-violet-400 w-4"
                  : i < step
                  ? "bg-violet-600/60 w-1.5"
                  : "bg-slate-700 w-1.5"
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="px-4 py-3">
          <h3 className="text-sm font-bold text-slate-100 mb-1.5">{current.title}</h3>
          <p className="text-xs text-slate-400 leading-relaxed">{current.body}</p>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-4 pb-3">
          <button
            onClick={() => onStepChange(Math.max(0, step - 1))}
            disabled={step === 0}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Prev
          </button>
          <button
            onClick={() => onStepChange(Math.min(total - 1, step + 1))}
            disabled={step === total - 1}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
