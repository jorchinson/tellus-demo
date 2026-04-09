"use client";

import { CompanyConfig } from "@/lib/types";

interface CompanySelectorProps {
  companies: CompanyConfig[];
  selected: string;
  onChange: (id: string) => void;
  disabled?: boolean;
}

const ICONS: Record<string, React.ReactNode> = {
  "summit-realty": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  "wealth-compass": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  "studio-arch": (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
    </svg>
  ),
};

const ACCENT: Record<string, {
  active: string; hover: string; dot: string; badge: string;
}> = {
  amber: {
    active: "bg-amber-500/10 border-amber-500/50 text-amber-300",
    hover: "hover:bg-amber-500/5 hover:border-amber-500/25",
    dot: "bg-amber-400",
    badge: "bg-amber-500/20 text-amber-300",
  },
  blue: {
    active: "bg-blue-500/10 border-blue-500/50 text-blue-300",
    hover: "hover:bg-blue-500/5 hover:border-blue-500/25",
    dot: "bg-blue-400",
    badge: "bg-blue-500/20 text-blue-300",
  },
  emerald: {
    active: "bg-emerald-500/10 border-emerald-500/50 text-emerald-300",
    hover: "hover:bg-emerald-500/5 hover:border-emerald-500/25",
    dot: "bg-emerald-400",
    badge: "bg-emerald-500/20 text-emerald-300",
  },
};

export default function CompanySelector({
  companies,
  selected,
  onChange,
  disabled,
}: CompanySelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {companies.map((company) => {
        const isSelected = company.id === selected;
        const style = ACCENT[company.accentColor] ?? ACCENT.blue;

        return (
          <button
            key={company.id}
            onClick={() => !disabled && onChange(company.id)}
            disabled={disabled}
            className={`
              flex items-center gap-2.5 px-4 py-3 rounded-xl border transition-all duration-200
              ${isSelected
                ? `${style.active} shadow-md`
                : `bg-slate-900/50 border-slate-800 text-slate-400 ${style.hover}`
              }
              ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            `}
          >
            <div className={isSelected ? "" : "opacity-50"}>
              {ICONS[company.id]}
            </div>
            <div className="text-left">
              <div className={`text-sm font-semibold ${isSelected ? "" : "text-slate-300"}`}>
                {company.name}
              </div>
              <div className={`text-xs ${isSelected ? "opacity-60" : "text-slate-500"}`}>
                {company.industry}
              </div>
            </div>
            {isSelected && (
              <div className={`ml-1 w-1.5 h-1.5 rounded-full ${style.dot} animate-pulse`} />
            )}
          </button>
        );
      })}
    </div>
  );
}
