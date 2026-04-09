# Tellus OS — Agent Demo

A production-ready Next.js demo showcasing AI agent orchestration with real Claude API streaming, Context Vault file injection, and Memento rule management.

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set your API key

```bash
cp .env.local.example .env.local
# Edit .env.local and add your Anthropic API key
```

Your `.env.local` should contain:
```
ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Features

### Company Workspaces
Toggle between two companies, each with distinct agent pipelines:

| Company | Pipeline | Task |
|---|---|---|
| Summit Realty Group | Market Intelligence → Listing Specialist (sequential) | Luxury waterfront listing |
| Wealth Compass Advisors | Portfolio Analysis + Market Intelligence → Client Advisor (parallel → sequential) | Quarterly market update |

### Agent Orchestration
- Live agent status (idle → running → complete)
- Per-agent streaming output
- Parallel agents run concurrently; output is interleaved in real-time
- Sequential agents receive prior agent output as context

### Context Vault
- Drag-and-drop file upload (.txt, .md, .pdf, .doc)
- Automatic content extraction
- Section detection and preview
- **"Regenerate with Context"** — runs agents again with file content injected into system prompt
- Before/after comparison view

### Memento Rules
- Per-company behavioral rules with checkboxes
- Toggle rules on/off between generations
- Dirty state detection (orange indicator when rules differ from last run)
- **"Apply Rule Changes"** — regenerates and shows before/after comparison

### Streaming
- Server-Sent Events (SSE) from Next.js API route
- Word-by-word display via `ReadableStream`
- Auto-scroll during streaming
- Streaming cursor indicator

---

## Project Structure

```
tellus-demo/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main demo page (all state management)
│   ├── globals.css             # Global styles + streaming cursor
│   └── api/
│       ├── generate/route.ts   # Agent orchestration + SSE streaming
│       └── extract/route.ts    # File content extraction
├── components/
│   ├── CompanySelector.tsx     # Company toggle buttons
│   ├── AgentOrchestration.tsx  # Agent pipeline visualization
│   ├── StreamingOutput.tsx     # Word-by-word text renderer
│   ├── ContextVault.tsx        # File upload + extraction UI
│   ├── MementoPanel.tsx        # Rule checkboxes
│   └── ComparisonView.tsx      # Before/after side-by-side
├── config/
│   ├── summit-realty.json      # Summit Realty agents, prompts, rules
│   └── wealth-compass.json     # Wealth Compass agents, prompts, rules
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   └── utils.ts                # Config loader, prompt builders
└── public/
    └── sample/
        └── brand_guidelines.md # Sample file for Context Vault demo
```

---

## Demo Script

### Basic flow
1. Select **Summit Realty Group**
2. Click **Generate Output** — watch Market Intelligence run, then Listing Specialist receive its output
3. Switch to **Wealth Compass Advisors** — observe Portfolio Analysis and Market Intelligence run in parallel, then Client Advisor synthesizes both

### Context Vault demo
1. After generating output, drag `public/sample/brand_guidelines.md` into the Context Vault
2. Click **Regenerate with Context**
3. See side-by-side comparison — the new output applies brand voice, vocabulary rules, and formatting standards from the guidelines

### Memento demo
1. After generating output, uncheck **"Metric measurements only"** in the Memento panel
2. Orange indicator appears: "Rules changed"
3. Click **Apply Rule Changes**
4. Compare — the new output uses imperial measurements

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
# Set ANTHROPIC_API_KEY as an environment variable in the Vercel dashboard
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build
EXPOSE 3000
ENV NODE_ENV=production
CMD ["npm", "start"]
```

```bash
docker build -t tellus-demo .
docker run -p 3000:3000 -e ANTHROPIC_API_KEY=sk-ant-... tellus-demo
```

---

## Configuration

To add a new company or agent, edit the JSON files in `config/`. Each config supports:

- `orchestration: "sequential"` — agents run one after another, each receiving prior output
- `orchestration: "parallel_then_sequential"` — `parallelAgents` run concurrently, then `sequentialAgent` receives all outputs

The `mementoRules` array supports `defaultEnabled: true/false` to set initial rule state.
