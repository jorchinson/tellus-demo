// Cached fallback responses for demo reliability
// Used when API is slow or unavailable

export const FALLBACK_OUTPUTS: Record<string, Record<string, string>> = {
  "summit-realty": {
    market_intelligence: JSON.stringify(
      {
        market_analysis: {
          comparables: [
            "$1.1M (6mo ago)",
            "$1.15M (3mo ago)",
            "$1.3M (1mo ago)",
          ],
          appreciation_yoy: "7-10%",
          buyer_segments: {
            investors: "40%",
            owner_occupants: "35%",
            foreign_capital: "25%",
          },
          market_conditions: "Strong seller market",
          inventory_months: "2.1 months",
          days_on_market_avg: "18 days",
          roi_projection: "15% upside over 5 years",
          recommended_list_price: "$1.28M",
          price_per_sqm: "$6,900/sqm",
        },
      },
      null,
      2
    ),

    listing_specialist: `RARE WATERFRONT INVESTMENT OPPORTUNITY

Imagine waking to unobstructed Pacific views, the gentle lap of the inlet against your private dock — and knowing this moment is also a sound financial decision.

Pacific Heights Luxury Waterfront. 3 bedrooms, 2 bathrooms, 185 sq metres with direct bay views, private dock access, and smart-home integration throughout. This is not merely a residence — it is a position in one of Vancouver's most supply-constrained luxury segments.

**Market positioning:** Recent comparable sales tell a clear story: $1.1M six months ago, $1.15M three months ago, $1.3M last month. This is a segment with momentum. Our analysis indicates sustained 7–10% year-over-year appreciation driven by persistent supply constraints (2.1 months of inventory) and expanding institutional buyer participation.

**Investment thesis:** The waterfront category attracts three distinct buyer profiles — 40% investment-focused HNW buyers, 35% owner-occupants seeking a primary or vacation residence, and 25% foreign capital treating Vancouver waterfront as a stable store of value. With our recommended list price of $1.28M and current appreciation trajectory, conservative modelling projects 15% total upside on a 5-year hold. That's before accounting for rental income potential on this category.

- 185 sq metres of interior living space
- Private dock + 42 metres of water frontage
- Smart-home integration (lighting, climate, security)
- Chef's kitchen with premium European appliances
- Building amenities: concierge, gym, rooftop terrace
- Walk Score 94 — steps from Pacific Heights dining and transit

Private showings available this week. Inventory in this segment moves in under three weeks — serious inquiries only.`,
  },

  "wealth-compass": {
    portfolio_analysis: JSON.stringify(
      {
        portfolio_analysis: {
          total_return_q1: "+4.2%",
          benchmark_return: "+2.6%",
          alpha: "+160 bps",
          allocation_breakdown: {
            domestic_equities: { weight: "45%", return_ytd: "+6.8%" },
            international_equities: { weight: "30%", return_ytd: "+1.2%" },
            fixed_income: { weight: "40%", return_ytd: "-1.2%" },
            alternatives: { weight: "5%", return_ytd: "+2.4%" },
          },
          top_contributor: "Domestic Equities",
          top_detractor: "Fixed Income",
          portfolio_beta: "0.82",
          sharpe_ratio: "1.34",
          rebalancing_needed: true,
          rebalancing_recommendation:
            "Shift 5% from fixed income into domestic growth equities",
        },
      },
      null,
      2
    ),

    market_intelligence_wc: JSON.stringify(
      {
        market_intelligence: {
          sp500_q1_return: "+10.2%",
          nasdaq_q1_return: "+9.3%",
          fed_funds_rate: "5.25%",
          fed_action: "Paused",
          rate_cut_probability_q4: "68%",
          us_10yr_yield: "4.21%",
          investment_grade_spreads: "112 bps",
          global_equity_summary:
            "US equities led global markets on AI-driven earnings strength; EM underperformed on dollar pressure",
          top_risk_q2:
            "Sticky inflation delaying Fed cuts, extending rate pressure on growth multiples",
          top_opportunity_q2:
            "Rate-sensitive sectors (REITs, utilities) positioned to rally on first cut signal",
          sector_to_overweight: "Technology / AI infrastructure",
          sector_to_underweight: "Consumer Discretionary",
        },
      },
      null,
      2
    ),

    client_advisor: `Dear Michael,

Your portfolio returned +4.2% in Q1 2025, outpacing our risk-adjusted benchmark by 160 basis points (1.6 percentage points) — a strong result in a market that rewarded conviction and penalized drift.

**Portfolio Performance**

The headline result was driven by your domestic equity allocation, which returned +6.8% YTD as technology and AI-adjacent holdings captured the quarter's primary narrative. Your international equity sleeve delivered a more modest +1.2%, reflecting the dollar strength that pressured emerging market returns. Fixed income — which we deliberately kept at 40% through the rate hike cycle — detracted 1.2%, though it served its primary purpose: cushioning the two equity selloffs in February and March.

On a risk-adjusted basis, your Sharpe ratio (a measure of return earned per unit of risk taken) came in at 1.34, well above the 0.95 category average. Your portfolio beta of 0.82 confirms you're capturing roughly 82 cents of market upside for every dollar of market move — consistent with your moderate growth mandate.

One modest rebalancing action is warranted: a 5% shift from fixed income into domestic growth equities, bringing you back to your target allocation as we enter what we expect to be a rate-easing environment.

**Market Context**

Q1 was defined by two forces pulling in opposite directions. The S&P 500 returned +10.2% and NASDAQ +9.3%, powered by stronger-than-expected corporate earnings and AI-infrastructure spending momentum. At the same time, the Federal Reserve held rates steady at 5.25%, and sticky inflation in the services sector pushed the 10-year Treasury yield to 4.21% — maintaining pressure on fixed income and long-duration assets.

For your portfolio, this dynamic played out as expected. The rate-hedge we built during 2023 protected you from the worst of the bond volatility, and your domestic equity overweight captured the AI-driven rally. The 160 bps of alpha you generated this quarter came not from making a big bet — it came from staying disciplined when others didn't.

**Looking Ahead to Q2**

Markets are currently pricing a 68% probability of a Fed rate cut by Q4 2025. If that materializes — and our base case is that it will — rate-sensitive sectors like REITs and utilities are positioned for a meaningful rally. We're watching this closely and will rotate selectively.

The primary risk we're monitoring: inflation proving stickier than expected, forcing the Fed to delay. Should that happen, growth equity multiples come under pressure. Your 0.82 beta and diversified allocation provide meaningful buffer.

**Bottom Line**

You remain on track for your $8M retirement goal by age 65. Market volatility is the price of admission for long-term returns — your disciplined allocation and long-term horizon are your structural advantages. Stay the course.

Our next quarterly review is scheduled for July 15th. In the meantime, please don't hesitate to reach out.

Warm regards,
The Wealth Compass Team`,
  },

  "apex-capital": {
    financial_analyst: JSON.stringify(
      {
        financial_analysis: {
          arr: "$3.2M",
          arr_growth_yoy: "74%",
          implied_arr_multiple: "14.7x",
          gross_margin: "71%",
          burn_rate_monthly: "$420k",
          runway_months: "14 months",
          ltv_cac_ratio: "3.4",
          net_revenue_retention: "118%",
          churn_rate_annual: "6.2%",
          top_customer_concentration: "34% from top 3 customers",
          revenue_quality: "Medium",
          valuation_verdict: "Overpriced",
          key_financial_risk: "Customer concentration risk is material — top 3 accounts represent 34% of ARR, creating significant churn exposure at this asking price.",
          financial_score: 6,
        },
      },
      null,
      2
    ),

    legal_analyst: JSON.stringify(
      {
        legal_analysis: {
          ip_ownership: "Issues Found",
          patents_filed: 4,
          patents_granted: 1,
          open_source_exposure: "Medium",
          litigation_history: "Settled",
          active_disputes: 0,
          regulatory_classification: "Moderate",
          gdpr_ccpa_compliance: "Gaps Found",
          key_contract_risks: [
            "3 enterprise contracts contain uncapped liability clauses",
            "2 customer MSAs include source code escrow requirements not currently fulfilled",
          ],
          data_handling_risk: "Medium",
          employment_liabilities: "Minor",
          deal_blocking_issues: false,
          key_legal_risk: "Two of three founding engineers have non-compete agreements expiring in 8 months — retention risk is high if acquisition closes near expiry.",
          legal_score: 6,
        },
      },
      null,
      2
    ),

    market_analyst: JSON.stringify(
      {
        market_analysis: {
          tam: "$18B",
          sam: "$2.1B",
          current_market_share: "0.15%",
          market_growth_rate_cagr: "31%",
          competitive_moat: "Moderate",
          moat_type: "Switching costs",
          top_competitors: ["Dataiku", "H2O.ai", "Weights & Biases"],
          differentiation: "Helix AI's automated feature engineering pipeline reduces model deployment time by 60% vs incumbents, creating strong workflow lock-in.",
          category_position: "Challenger",
          customer_segment_focus: "Mid-market",
          go_to_market: "Direct",
          expansion_potential: "Enterprise upmarket / Financial services vertical",
          key_market_risk: "Well-funded incumbents (Dataiku raised $400M Series F) are adding similar automation features; differentiation window is 12–18 months.",
          market_score: 7,
        },
      },
      null,
      2
    ),

    deal_memo: `**RECOMMENDATION: NEGOTIATE — Counter at $38M, contingent on customer concentration remedy and IP clean-up**

---

**DEAL SNAPSHOT**

| | |
|---|---|
| Asking Price | $47M |
| ARR | $3.2M |
| Revenue Multiple | 14.7x ARR |
| Combined Risk Score | 6.3 / 10 |

---

**FINANCIAL VERDICT**

At 14.7x ARR, Helix AI is priced for perfection in a business that isn't there yet. The 74% YoY growth rate and 118% Net Revenue Retention are genuinely strong signals — this is a product customers value and expand into. The 71% gross margin is acceptable but below our 75% threshold for AI infrastructure plays at this price point.

**The blocker is concentration risk.** Three customers represent 34% of ARR. At $3.2M ARR, that means losing one anchor account wipes out $500k+ in revenue. Combined with a 14-month runway and $420k monthly burn, there is limited buffer if a key account churns during integration. Our financial model supports a $36–39M valuation at current metrics, assuming NRR holds.

**LEGAL & IP VERDICT**

No deal-blocking issues identified, but three items require remediation before close. First, two enterprise MSAs contain source code escrow requirements the company is not currently fulfilling — a straightforward but time-sensitive fix. Second, GDPR/CCPA gaps need a documented remediation plan with timeline; our legal team estimates 60–90 days to close. Third, **the founding engineer non-competes expire in 8 months.** This is the most significant legal risk: if acquisition closes without a retention package in place, we risk losing core IP custodians shortly after close. Require 3-year retention agreements as a condition of signing.

**MARKET VERDICT**

The $18B TAM is real, and Helix AI has found a genuine wedge: automated feature engineering that demonstrably cuts deployment time. The 31% CAGR in AI infrastructure validates the timing. At 0.15% market share in a fragmented mid-market segment, the upside is meaningful — particularly given the enterprise upmarket opportunity and clear financial services vertical where we have existing portfolio relationships (Meridian FS, Crestline Capital).

The competitive risk is the clock ticking. Dataiku's $400M war chest is being deployed into exactly this feature set. Helix AI's differentiation window is 12–18 months — enough time if we accelerate enterprise sales post-acquisition, not enough time if we spend 6 months in integration drift.

**CONDITIONS TO CLOSE**

- **Price**: Counter at $38M (11.9x ARR), with $4M earnout tied to 24-month NRR ≥ 115%
- **Concentration remedy**: Seller must not renew any single customer contract >15% of ARR without board approval for 12 months post-close
- **IP clean-up**: Source code escrow obligations fulfilled prior to close; IP ownership memo from counsel
- **Retention packages**: 3-year retention agreements for 3 founding engineers, signed before LOI
- **GDPR/CCPA remediation plan**: Written plan with milestones delivered within 30 days of LOI

**NEXT STEPS**

1. **Finance** (Lead: Sarah K.): Run customer reference calls on top 3 accounts — validate contract renewal likelihood and expansion intent
2. **Legal** (Lead: Apex Legal + outside counsel): Full IP audit and non-compete review; draft retention agreement term sheets
3. **BD** (Lead: Marcus T.): Validate enterprise upmarket thesis with Meridian FS and Crestline Capital — confirm appetite for Helix AI tooling`,
  },

  "studio-arch": {
    project_proposal: `PROJECT PROPOSAL
Gastown Office Renewal — Studio Architecture

**PROJECT VISION**

This renovation reimagines a 223 sq metre open-plan office in Gastown as a model of regenerative workplace design — a space that reduces its operational carbon footprint by 40% while elevating the quality of focus, collaboration, and human connection. Every material choice carries a sustainability credential; every spatial decision serves a documented human need.

**SPACE ALLOCATION**

Total area: 223 sq metres

| Zone | Area | Purpose |
|------|------|---------|
| Collaborative Hub | 65 sqm | Team meetings, whiteboard sessions, casual standups |
| Focus Studio | 55 sqm | Deep work, single-occupancy pods, acoustic dampening |
| Social Commons | 40 sqm | Kitchen, informal seating, biophilic breakout |
| Private Suites | 35 sqm | 3 enclosed offices for leadership + confidential calls |
| Entry & Services | 28 sqm | Reception, storage, server/utilities |

**MATERIALS & SPECIFICATIONS**

1. **Cross-Laminated Timber (CLT) partitions** — FSC-certified BC spruce. Embodied carbon: 0.4 kg CO₂/kg vs 2.1 kg for steel. Cost: ~$28,000
2. **Reclaimed Douglas Fir flooring** — Salvaged from industrial demolition within 50 km. Zero virgin timber. Cost: ~$18,500
3. **Mycelium acoustic panels** — Grown-to-form, fully compostable sound absorption. 0.95 NRC rating. Cost: ~$8,200
4. **Triple-glazed partitions** — Kawneer 350 series, thermally broken. 42% better than code U-value. Cost: ~$22,000
5. **LED biodynamic lighting system** — Circadian-tuned Ketra N3 fixtures, smart-controlled. 62% energy reduction vs existing. Cost: ~$14,500
6. **Living moss wall (18 sqm)** — Low-maintenance preserved moss; zero irrigation required. Biophilic index improvement: +35 points. Cost: ~$9,800

**BUDGET BREAKDOWN**

| Category | Amount (CAD) |
|----------|-------------|
| Materials (as specified) | $101,000 |
| Labour (demolition, carpentry, electrical, HVAC) | $54,000 |
| Furniture & fixtures | $14,000 |
| AV / technology infrastructure | $4,500 |
| Contingency (5%) | $8,750 |
| **Total** | **$182,250** |

Note: $2,250 over base budget; recommend removing one private suite door (save $2,400) to maintain contingency buffer.

**DELIVERY TIMELINE — 16 WEEKS**

- Weeks 1–2: Demolition, structural assessment, permit finalization
- Weeks 3–6: Structural work, CLT installation, electrical rough-in
- Weeks 7–10: Partitions, glazing, HVAC, flooring installation
- Weeks 11–13: Finishes, moss wall installation, lighting commissioning
- Weeks 14–15: Furniture installation, AV setup, snag list
- Week 16: Client walkthrough, deficiency resolution, handover

**SUSTAINABILITY CREDENTIALS**

- Estimated LEED Gold certification (72 projected points)
- Embodied carbon reduction: 38% vs conventional materials specification
- Operational energy reduction: 42% (lighting + improved envelope)
- Material waste diversion: 94% of demolition materials recycled or resold
- All specified materials sourced within 500 km of site`,
  },
};

export function getFallbackOutput(companyId: string, agentId: string): string {
  return FALLBACK_OUTPUTS[companyId]?.[agentId] ?? "";
}

export function getFallbackFinalOutput(companyId: string): string {
  const outputs = FALLBACK_OUTPUTS[companyId];
  if (!outputs) return "";

  // Return the last text-type output as the "final" output
  const textOutputs = ["listing_specialist", "client_advisor", "project_proposal", "deal_memo"];
  for (const key of textOutputs) {
    if (outputs[key]) return outputs[key];
  }
  return "";
}
