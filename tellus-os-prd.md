# Product Requirements Document (PRD): Tellus OS

**Document Version:** 1.0
**Date:** April 2026
**Product Name:** Tellus OS
**Platform Type:** AI Architecture Agency / Enterprise B2B SaaS

---

## 1. Product Vision & Strategy

### 1.1 Executive Summary
Tellus OS is an enterprise-grade AI architecture platform that transitions businesses from renting generic, fragmented AI chatbots to owning a custom, proprietary artificial intelligence workforce. By utilizing a "Hub and Spoke" model, Tellus delivers powerful, compounding backend AI logic through beautiful, highly customized, and brand-specific frontend interfaces.

### 1.2 Core Value Proposition
Deliver "Productivity Equity." Tellus OS automates high-volume, low-value manual tasks across massive data sets, allowing human employees to focus exclusively on strategy, relationship management, and final approvals. 

### 1.3 Competitive Advantage
Traditional AI agencies deliver clunky, complex Python scripts or generic chat wrappers. Tellus OS wins through interactive design and front-end superiority. The user experience is prioritized just as highly as the foundational models, ensuring high adoption rates among non-technical client staff.

---

## 2. System Architecture: Hub & Spoke

### 2.1 The Hub (Centralized Intelligence Engine)
The proprietary backend owned and maintained by Tellus. It houses the master AI agents, orchestration logic, and routing protocols. It is completely stateless to ensure data security.

### 2.2 The Spoke (Decentralized Client Interface)
A bespoke, white-labeled web application built for each specific client. It acts as the secure entry point for client data and the delivery mechanism for the Hub's completed work. 

---

## 3. Core Features & Requirements (MVP)

### 3.1 The Spoke Dashboard (Frontend)
* **Secure Authentication:** SSO and role-based access control for client employees.
* **Context Vault UI:** Drag-and-drop zones for clients to upload brand guidelines, PDFs, and massive datasets directly to their secure vector databases.
* **Human-in-the-Loop (HITL) Station:** An "Approval Queue" where the AI submits completed work (e.g., drafted emails, generated quotes, analyzed ledgers) for human review before final execution.
* **Settings & Preferences:** A UI layer for clients to manually review or override the "Memento" memory rules.

### 3.2 The Hub Router (Middle Tier)
* **Semantic Dispatcher:** An ultra-fast, low-cost LLM (e.g., Claude 3 Haiku) that reads the incoming JSON payload from the Spoke and dynamically routes the task to the correct specialized agent.
* **Stateless Processing:** Ensures that once a task is completed and sent back to the Spoke, the processing engine drops all client data to maintain strict privacy compliance.

### 3.3 Specialized Agent Roster (Backend Services)
* **Copywriter Agent:** Master of tone, formatting, and persuasive writing.
* **Math & Logic Agent:** Deterministic agent utilizing code-execution tools to guarantee calculation accuracy (e.g., quotes, ledger balancing).
* **Multimodal Extraction Agent:** Capable of reading complex imagery, floor plans, and scanned documents to extract structured JSON data.

### 3.4 The Memento Protocol (Memory System)
* **Autonomous Read/Write:** Agents must have Function Calling capabilities to listen for user preferences (e.g., "Always use metric measurements") and autonomously trigger a Create/Update operation in the client's database.
* **Dynamic Injection:** The system must automatically append these saved rules to the system prompt every time an agent is initialized from that specific Spoke.

---

## 4. Technical Stack

| Component | Technology / Framework | Justification |
| :--- | :--- | :--- |
| **Frontend UI (Spoke)** | Next.js, Retool, or Dify | Enables rapid deployment of visually stunning, interactive dashboards tailored to specific brand guidelines. |
| **Orchestration (Hub)** | LangGraph or n8n | Provides robust, stateful logic for multi-agent workflows, API sequencing, and complex routing. |
| **Core LLM (Logic)** | Claude 3.5 Sonnet | Industry leader in following strict system prompts, formatting complex JSON, and executing coding tasks. |
| **Core LLM (Heavy Data)** | Gemini 1.5 Pro | 2M+ token context window natively built for processing massive PDFs, datasets, and multimodal inputs in a single prompt. |
| **Relational Database** | Supabase | Manages user auth, Spoke application state, and the text-based Memento rules. |
| **Vector Database** | Pinecone or Weaviate | Secure, isolated embedding storage for client-specific Retrieval-Augmented Generation (RAG). |

---

## 5. User Personas

### 5.1 The Tellus Architect (Internal)
* **Goal:** Monitor system health, build new specialized agents, and manage the orchestration layer.
* **Needs:** Deep visibility into API costs, error logging, and latency metrics.

### 5.2 The Client Manager (External Admin)
* **Goal:** Oversee their team's productivity and manage the company's "AI Employee."
* **Needs:** High-level analytics on hours saved, ability to upload new company-wide training data (context files), and control over user permissions.

### 5.3 The End-User (External Employee)
* **Goal:** Get their work done faster without fighting with technology.
* **Needs:** A frictionless, beautifully designed interface, fast response times, and an AI that remembers their preferences without needing to be retaught.

---

## 6. Go-To-Market & Monetization Strategy

* **Phase 1: The Audit (Consulting Fee):** A paid, high-level business analysis to map out the client's specific bottlenecks and design the custom Spoke architecture.
* **Phase 2: The Implementation (Project Fee):** Development and deployment of the custom Spoke, connecting it to the Tellus Hub.
* **Phase 3: The License (MRR):** A recurring monthly subscription for access to the Hub, API usage, memory storage, and ongoing optimization.
* **Phase 4: Performance Bounty (Optional Add-On):** For revenue-generating use cases (e.g., B2B Sales), a flat commission charged per successful, autonomous conversion (e.g., Pay-Per-Qualified-Meeting).

---

## 7. Key Performance Indicators (KPIs)

* **Client Automation Rate:** Percentage of tasks successfully passed through the HITL station without human edits.
* **System Latency:** Total round-trip time from Spoke request to Hub fulfillment.
* **Margin Per Request:** Revenue generated from the client MRR minus the raw API token costs.
* **Agent Compounding:** The number of universal skills added to the Tellus Hub that can be resold to future clients with zero new backend development.