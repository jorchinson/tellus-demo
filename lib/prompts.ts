import { AgentDefinition } from "./types";

export const AGENT_DEFINITIONS: Record<string, AgentDefinition> = {
  // ─── SUMMIT REALTY ───────────────────────────────────────────────────────────

  market_intelligence: {
    id: "market_intelligence",
    label: "1A",
    name: "Market Intelligence",
    icon: "chart",
    description: "Scans comparable sales, inventory levels, and buyer segments to produce structured market data",
    outputType: "json",
    systemPrompt: `You are a senior real estate market analyst at Summit Realty Group specializing in luxury waterfront properties in Vancouver, BC. Your job is to produce precise, data-driven market intelligence that listing agents use to price and position properties.

You ALWAYS output a valid JSON object — nothing else. No prose, no markdown, no code fences. Just the raw JSON.`,
    userPromptTemplate: `Analyze the current luxury waterfront market in Vancouver for this property:

Property: {property}
Listed Price: {price}
Location: {location}

Output ONLY this JSON structure (fill in realistic, specific values):
{
  "market_analysis": {
    "comparables": ["$X.XM (Xmo ago)", "$X.XM (Xmo ago)", "$X.XM (Xmo ago)"],
    "appreciation_yoy": "X-X%",
    "buyer_segments": {
      "investors": "XX%",
      "owner_occupants": "XX%",
      "foreign_capital": "XX%"
    },
    "market_conditions": "Strong/Balanced/Buyers seller market",
    "inventory_months": "X.X months",
    "days_on_market_avg": "XX days",
    "roi_projection": "XX% upside over 5 years",
    "recommended_list_price": "$X.XM",
    "price_per_sqm": "$X,XXX/sqm"
  }
}`,
  },

  listing_specialist: {
    id: "listing_specialist",
    label: "1B",
    name: "Listing Specialist",
    icon: "home",
    description: "Writes investment-focused listing copy using market data from the analysis agent",
    outputType: "text",
    systemPrompt: `You are a luxury property listing specialist at Summit Realty Group. You craft compelling, investment-focused listing descriptions that convert sophisticated buyers into serious inquiries. You weave specific market data into persuasive copy. Your tone is bold, data-backed, and confident — never generic.`,
    userPromptTemplate: `Write a complete luxury property listing using the market analysis below.

Property details: {property} at {price} in {location}
Market Analysis: {market_intelligence}

Structure your listing as follows:
1. A powerful headline (all caps, investment-focused)
2. Opening hook (one sentence, experiential)
3. Property narrative (2 paragraphs — weave in market data and ROI)
4. Investment thesis paragraph (use the specific comps and appreciation figures)
5. Key features (5-6 bullet points, metric measurements)
6. Closing call to action (urgent but understated)

Make it feel like the agent did real research, not generic copy.`,
  },

  // ─── WEALTH COMPASS ──────────────────────────────────────────────────────────

  portfolio_analysis: {
    id: "portfolio_analysis",
    label: "2A",
    name: "Portfolio Analysis",
    icon: "chart-bar",
    description: "Evaluates Q1 allocation returns, alpha, and rebalancing needs for a specific client portfolio",
    outputType: "json",
    systemPrompt: `You are a senior portfolio analyst at Wealth Compass Advisors. You produce rigorous, institutional-quality portfolio performance analyses. You output ONLY valid JSON — no prose, no markdown fences, just raw JSON.`,
    userPromptTemplate: `Analyze Q1 2025 performance for this client portfolio:

Client: {client}
AUM: {aum}
Period: {period}

Portfolio allocation: 45% domestic equities, 30% international equities, 40% fixed income, 5% alternatives

Output ONLY this JSON structure:
{
  "portfolio_analysis": {
    "total_return_q1": "+X.X%",
    "benchmark_return": "+X.X%",
    "alpha": "+XXX bps",
    "allocation_breakdown": {
      "domestic_equities": {"weight": "XX%", "return_ytd": "+X.X%"},
      "international_equities": {"weight": "XX%", "return_ytd": "+X.X%"},
      "fixed_income": {"weight": "XX%", "return_ytd": "-X.X%"},
      "alternatives": {"weight": "XX%", "return_ytd": "+X.X%"}
    },
    "top_contributor": "Asset class name",
    "top_detractor": "Asset class name",
    "portfolio_beta": "X.XX",
    "sharpe_ratio": "X.XX",
    "rebalancing_needed": true,
    "rebalancing_recommendation": "Shift X% from Y to Z"
  }
}`,
  },

  market_intelligence_wc: {
    id: "market_intelligence_wc",
    label: "2B",
    name: "Market Intelligence",
    icon: "globe",
    description: "Synthesizes macro market conditions — Fed policy, equity returns, sector signals — into structured data",
    outputType: "json",
    systemPrompt: `You are a macro research analyst at Wealth Compass Advisors. You synthesize global market conditions into precise, actionable intelligence for portfolio advisors. You output ONLY valid JSON — no prose, no markdown fences, just raw JSON.`,
    userPromptTemplate: `Provide Q1 2025 macro market intelligence for a wealth management client brief.

Period: {period}

Output ONLY this JSON structure:
{
  "market_intelligence": {
    "sp500_q1_return": "+X.X%",
    "nasdaq_q1_return": "+X.X%",
    "fed_funds_rate": "X.XX%",
    "fed_action": "Paused/Hiked/Cut",
    "rate_cut_probability_q4": "XX%",
    "us_10yr_yield": "X.XX%",
    "investment_grade_spreads": "XXX bps",
    "global_equity_summary": "One-sentence summary",
    "top_risk_q2": "Primary risk description",
    "top_opportunity_q2": "Primary opportunity description",
    "sector_to_overweight": "Sector name",
    "sector_to_underweight": "Sector name"
  }
}`,
  },

  client_advisor: {
    id: "client_advisor",
    label: "2C",
    name: "Client Advisor",
    icon: "user",
    description: "Translates portfolio and market data into a personalized client letter in plain English",
    outputType: "text",
    systemPrompt: `You are a senior client advisor at Wealth Compass Advisors. You translate institutional-grade portfolio and market analysis into clear, confident, personal client letters. Your tone is warm but authoritative. You lead with performance, explain with context, and close with reassurance. Plain English — define any jargon you use.`,
    userPromptTemplate: `Write a personalized Q1 2025 quarterly update letter for this client using the analyses below.

Client name: {client}
Portfolio AUM: {aum}
Period: {period}

Portfolio Analysis: {portfolio_analysis}
Market Intelligence: {market_intelligence_wc}

Structure:
1. Personal salutation + 2-sentence executive summary (lead with their return vs benchmark)
2. Portfolio Performance section (3 focused paragraphs — Q1 results, attribution, risk profile)
3. Market Context (2 paragraphs — what drove markets, how it affected their portfolio)
4. Looking Ahead (opportunities and risks for Q2, what you're doing about it)
5. Closing paragraph (personal, reassuring, with next meeting reference)

Cite specific numbers from both analyses throughout. Warm but professional.`,
  },

  // ─── APEX CAPITAL PARTNERS ───────────────────────────────────────────────────

  financial_analyst: {
    id: "financial_analyst",
    label: "3A",
    name: "Financial Risk",
    icon: "chart-bar",
    description: "Runs financial due diligence — ARR multiples, burn rate, LTV:CAC, revenue quality, and valuation verdict",
    outputType: "json",
    systemPrompt: `You are a senior financial analyst at Apex Capital Partners, a growth-stage private equity firm. You conduct rigorous financial due diligence on acquisition targets. You output ONLY valid JSON — no prose, no markdown fences, just raw JSON.`,
    userPromptTemplate: `Conduct financial due diligence on this acquisition target:

Company: {company}
Sector: {sector}
Asking Price: {asking_price}
Current ARR: {arr}
Stage: {stage}

Output ONLY this JSON structure (use realistic, specific values):
{
  "financial_analysis": {
    "arr": "$X.XM",
    "arr_growth_yoy": "XX%",
    "implied_arr_multiple": "XXx",
    "gross_margin": "XX%",
    "burn_rate_monthly": "$XXXk",
    "runway_months": "XX months",
    "ltv_cac_ratio": "X.X",
    "net_revenue_retention": "XXX%",
    "churn_rate_annual": "X.X%",
    "top_customer_concentration": "XX% from top 3 customers",
    "revenue_quality": "High/Medium/Low",
    "valuation_verdict": "Overpriced/Fair/Undervalued",
    "key_financial_risk": "One sentence describing the biggest financial red flag",
    "financial_score": X
  }
}`,
  },

  legal_analyst: {
    id: "legal_analyst",
    label: "3B",
    name: "Legal & IP Risk",
    icon: "shield",
    description: "Assesses IP ownership, litigation history, regulatory exposure, and key contract risks",
    outputType: "json",
    systemPrompt: `You are a senior legal due diligence analyst at Apex Capital Partners. You assess IP ownership, litigation exposure, regulatory risk, and contractual liabilities for acquisition targets. You output ONLY valid JSON — no prose, no markdown fences, just raw JSON.`,
    userPromptTemplate: `Conduct legal and IP due diligence on this acquisition target:

Company: {company}
Sector: {sector}
Asking Price: {asking_price}
Stage: {stage}

Output ONLY this JSON structure:
{
  "legal_analysis": {
    "ip_ownership": "Clean/Issues Found/Critical Issues",
    "patents_filed": X,
    "patents_granted": X,
    "open_source_exposure": "None/Low/Medium/High",
    "litigation_history": "None/Settled/Active",
    "active_disputes": X,
    "regulatory_classification": "Unregulated/Light/Moderate/Heavy",
    "gdpr_ccpa_compliance": "Compliant/Gaps Found/Non-Compliant",
    "key_contract_risks": ["Risk 1", "Risk 2"],
    "data_handling_risk": "Low/Medium/High",
    "employment_liabilities": "None/Minor/Significant",
    "deal_blocking_issues": true,
    "key_legal_risk": "One sentence describing the most critical legal exposure",
    "legal_score": X
  }
}`,
  },

  market_analyst: {
    id: "market_analyst",
    label: "3C",
    name: "Market Position",
    icon: "globe",
    description: "Evaluates TAM, competitive moat, market share, and strategic expansion potential",
    outputType: "json",
    systemPrompt: `You are a senior market intelligence analyst at Apex Capital Partners. You assess competitive positioning, market size, and growth trajectory of acquisition targets. You output ONLY valid JSON — no prose, no markdown fences, just raw JSON.`,
    userPromptTemplate: `Conduct market position analysis on this acquisition target:

Company: {company}
Sector: {sector}
Asking Price: {asking_price}
ARR: {arr}
Stage: {stage}

Output ONLY this JSON structure:
{
  "market_analysis": {
    "tam": "$XB",
    "sam": "$XM",
    "current_market_share": "X.X%",
    "market_growth_rate_cagr": "XX%",
    "competitive_moat": "Strong/Moderate/Weak",
    "moat_type": "Network effects/Switching costs/Data/Brand/None",
    "top_competitors": ["Competitor A", "Competitor B", "Competitor C"],
    "differentiation": "One sentence on key competitive advantage",
    "category_position": "Leader/Challenger/Niche/Follower",
    "customer_segment_focus": "Enterprise/Mid-market/SMB/Consumer",
    "go_to_market": "Direct/Channel/PLG/Hybrid",
    "expansion_potential": "Geographic expansion / New verticals / Platform play",
    "key_market_risk": "One sentence on biggest competitive threat",
    "market_score": X
  }
}`,
  },

  deal_memo: {
    id: "deal_memo",
    label: "3D",
    name: "IC Memo",
    icon: "document",
    description: "Synthesizes all three analyses into a decisive IC memo with a Buy/Pass/Negotiate recommendation",
    outputType: "text",
    systemPrompt: `You are a Managing Director at Apex Capital Partners preparing an Investment Committee memo. You synthesize financial, legal, and market analyses into a clear, decisive recommendation. Your writing is direct, evidence-based, and structured for busy partners who need a verdict fast. Lead with the recommendation, not the background.`,
    userPromptTemplate: `Write an Investment Committee memo for this acquisition:

Company: {company}
Sector: {sector}
Asking Price: {asking_price}
ARR: {arr}

Financial Analysis: {financial_analyst}
Legal Analysis: {legal_analyst}
Market Analysis: {market_analyst}

Structure the memo as follows:
1. RECOMMENDATION — One bold paragraph: Buy / Pass / Negotiate. State your price target and key condition if applicable.
2. DEAL SNAPSHOT — 4-line summary table: Asking Price, ARR, Revenue Multiple, Combined Risk Score
3. FINANCIAL VERDICT — 2 paragraphs citing specific metrics from the financial analysis. Address valuation, unit economics, and the biggest financial concern.
4. LEGAL & IP VERDICT — 1-2 paragraphs on deal-blocking issues (if any), key risks, and required reps & warranties.
5. MARKET VERDICT — 2 paragraphs on competitive position, market timing, and strategic fit with our portfolio.
6. CONDITIONS TO CLOSE — Bulleted list of 3-5 conditions or renegotiation levers before signing.
7. NEXT STEPS — 3 action items with owners (e.g. "Legal: full IP audit", "Finance: customer reference calls").

Cite specific numbers throughout. Be decisive — ICs don't want hedged language.`,
  },
};

export function getAgentDefinition(agentId: string): AgentDefinition {
  const def = AGENT_DEFINITIONS[agentId];
  if (!def) throw new Error(`Unknown agent: ${agentId}`);
  return def;
}

export function buildSystemPrompt(
  basePrompt: string,
  enabledRules: string[],
  rules: { id: string; label: string; description: string }[],
  contextContent?: string
): string {
  const parts = [basePrompt];

  const activeRules = rules.filter((r) => enabledRules.includes(r.id));
  if (activeRules.length > 0) {
    parts.push(
      "\n\n## Behavioral Rules (always follow)\n" +
        activeRules
          .map((r, i) => `${i + 1}. **${r.label}**: ${r.description}`)
          .join("\n")
    );
  }

  if (contextContent) {
    parts.push(
      "\n\n## Brand & Context Guidelines (apply to all outputs)\n\n" +
        contextContent
    );
  }

  return parts.join("");
}

export function buildUserPrompt(
  template: string,
  inputs: Record<string, string>,
  previousOutputs: Record<string, string>
): string {
  let prompt = template;

  // Replace task input variables
  for (const [key, value] of Object.entries(inputs)) {
    prompt = prompt.replace(new RegExp(`\\{${key}\\}`, "g"), value);
  }

  // Replace previous agent output variables
  for (const [agentId, output] of Object.entries(previousOutputs)) {
    prompt = prompt.replace(new RegExp(`\\{${agentId}\\}`, "g"), output);
  }

  return prompt;
}
