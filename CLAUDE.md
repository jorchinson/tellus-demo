# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint via next lint
```

There is no test suite. TypeScript type checking runs as part of `next build`.

## Environment

Copy `.env.local.example` to `.env.local` and set `ANTHROPIC_API_KEY`. The Pinecone and Supabase keys are optional — the app uses in-memory fallbacks for both.

## Architecture

This is a single-page Next.js 14 app that demos AI agent orchestration. All client state lives in `app/page.tsx` (no external state manager). The backend is two Next.js API routes.

### Data flow

```
config/companies.json  →  lib/utils.ts (getCompanyConfig)
config/companies.json  →  lib/prompts.ts (AGENT_DEFINITIONS, buildSystemPrompt, buildUserPrompt)
                                ↓
                    app/api/generate/route.ts   (orchestrates agents via Anthropic SDK)
                                ↓  SSE (text/event-stream)
                         app/page.tsx            (readStream → React state)
                                ↓
                         components/*            (render agent states + output)
```

### Orchestration modes

`config/companies.json` gives each company an `orchestration` field:

- **`sequential`** — agents in `agentIds` run one after another; each receives the previous agent's raw output substituted into its `userPromptTemplate` via `{agentId}` placeholders.
- **`parallel_then_sequential`** — agents in `parallelAgentIds` run concurrently via `Promise.all` (buffered, then interleaved for streaming effect); their outputs feed the single `sequentialAgentId`.

### HITL (Human-In-The-Loop)

For `parallel_then_sequential` companies, the API route normally pauses after the parallel phase and emits a `hitl_checkpoint` SSE event containing the parallel agents' outputs. The client shows `HITLStation` so the user can review before triggering phase 2. Phase 2 POSTs back to `/api/generate` with `hitlPhase: "phase2"` and `previousOutputs`, which runs only the sequential agent.

### SSE protocol

All events are `data: <JSON>\n\n` lines. The `StreamEvent` union type in `lib/types.ts` is the authoritative list:

| Event | Purpose |
|---|---|
| `agent_start` | Agent begins; client sets status → `running` |
| `agent_chunk` | Streaming text delta |
| `agent_complete` | Full output for agent |
| `parallel_phase_start/complete` | Brackets parallel execution |
| `hitl_checkpoint` | Pauses for user review; carries `outputs` map |
| `complete` | Final output for page display |
| `error` | Error message |

### Agent definitions

All agent definitions are a single `AGENT_DEFINITIONS` record in `lib/prompts.ts`. Each entry has a `systemPrompt` and a `userPromptTemplate` with `{placeholder}` variables. `buildSystemPrompt` appends active Memento rules and injected Context Vault content. `buildUserPrompt` substitutes `taskInput` fields and prior agent outputs by their `agentId`.

All agents use `claude-haiku-4-5-20251001` with `max_tokens` set per call site (1800 for streamed agents, 1200 for buffered parallel agents).

### Fallback mode

`lib/fallbacks.ts` holds pre-written static responses for every agent in every company. A "Use fallback" toggle on the UI bypasses the Anthropic API and simulates streaming character-by-character from these cached strings. This lets the demo run without an API key. The fallback runner in `app/page.tsx` mirrors the live SSE flow including the HITL checkpoint pause.

### Context Vault

Files are uploaded to `/api/upload-context`, extracted to plain text, and stored in the server-side in-memory `Map` in `lib/rag.ts` (keyed by `companyId`). The extracted content is then passed as `contextContent` in generate requests and appended to every agent's system prompt via `buildSystemPrompt`. `lib/rag.ts` also contains `extractInsights` and `extractSections` for parsing brand guideline structure into UI pills.

### Adding a new company

1. Add an entry to `config/companies.json` with the required fields (`id`, `orchestration`, `agentIds` or `parallelAgentIds`+`sequentialAgentId`, `taskInput`, `mementoRules`, `sampleFile`, `accentColor`).
2. Add agent definitions to `AGENT_DEFINITIONS` in `lib/prompts.ts` (reference them by ID in the config).
3. Optionally add fallback outputs to `FALLBACK_OUTPUTS` in `lib/fallbacks.ts`.
4. Drop a sample file into `public/sample/` and reference its filename in `sampleFile`.

`accentColor` must be one of `amber | blue | emerald | violet` — these are the only four variants wired into the Tailwind gradient/text maps in `app/page.tsx`.
