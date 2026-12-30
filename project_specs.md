# Project Specifications: AI Pipeline-Slippage & Quota-Capacity Forecaster

## 1. Product Overview
**Product Name:** AI Pipeline-Slippage & Quota-Capacity Forecaster  
**Category:** B2B Revenue Operations (RevOps) Micro-SaaS  
**Core Problem:** Static CRM stage probabilities ignore rep optimism bias, deal-age decay, and new-hire ramp curves—causing late-quarter forecast misses and hidden quota-capacity deficits.  
**Core Solution:** A hybrid deterministic + generative AI forecasting engine that scores open pipeline using historical stage-conversion velocity and deal age, projects Commit vs. Best-Case ranges, highlights territory quota-capacity gaps, and uses an LLM as an executive RevOps Copilot (never letting the LLM perform arithmetic).

---

## 2. User Inputs
- **Live What-If Telemetry Controls (Tier 1+):**
  - *Decay Penalty Multiplier* slider (`0.5x` to `2.0x`) for instant stress-testing.
  - *Regional Office* segmented filter (`All`, `East`, `West`, `Central`).
  - *Exclude Unramped Reps* toggle to isolate fully ramped territory capacity.
  - Watchlist sorting, search, and risk-tier filtering (`All`, `Commit`, `Best Case`, `At-Risk`).
  - Interactive row selection to open the **Deal Inspector Drawer**.
- **Data Ingestion (Tier 2+):**
  - CSV file uploads matching the Kaggle Maven CRM Sales Opportunities schema (`sales_pipeline.csv`, `sales_teams.csv`), with a one-click fallback to the default Maven sample dataset.
  - Optional quota and ramp schedule overrides.
- **Copilot & Snapshots (Tier 2–3):**
  - "Generate Monday Morning Briefing" and "Draft Rep Check-In Email" actions.
  - "Save Weekly Snapshot" and RBAC role switcher (`CRO`, `Regional_Manager`, `Sales_Rep`).

---

## 3. Core Workflows
1. **Pipeline Ingestion → Deterministic Scoring:** Load Maven CRM opportunities, sales teams, rep quotas, and ramp schedules → compute rep historical win rates, median days-to-close, deal-age decay penalties, slippage risk scores (`0–100`), forecast buckets, and regional ramped capacity gaps.
2. **Real-Time What-If Simulation:** Adjust decay multiplier, regional filter, or unramped rep toggle → all KPIs, charts, and watchlist rows recalculate instantaneously with zero page reloads.
3. **Deal Triage & Inspection:** Scan the Slippage Watchlist using the inline Deal-Age Decay Bar and Static vs. AI-Adjusted Value Diff Cell → click any deal to inspect exact decay math and rep calibration in the slide-over Deal Inspector Drawer.
4. **AI Monday Morning Briefing (Tier 2):** Pass pre-calculated JSON summaries to the LLM Copilot to generate executive summaries, top-3 deal rescue actions, and capacity vs. pipeline diagnosis.
5. **Weekly Snapshot & Board Export (Tier 3):** Persist weekly forecast runs to Supabase/PostgreSQL and export board-ready reports.

---

## 4. Tools & Tech Stack
- **Package Manager:** `pnpm` (exclusively)
- **Frontend:** Vite + React 19 + TypeScript (strict mode, zero `any`) + Tailwind CSS v4 + Recharts + Lucide React (`1.5px` stroke)
- **Design System:** *The Revenue Flight Deck* (`instructions/design.md`) — `#0A0A0A` obsidian canvas, glassmorphic surfaces (`bg-white/[0.04] backdrop-blur-xl ring-1 ring-inset ring-white/[0.07]`), `Inter` + `JetBrains Mono` (`tabular-nums`), `shadow-none` resting elements with colored glows only on active/selected states.
- **Backend / APIs (Tier 2+):** Serverless / Node API handlers with `.env` secret management
- **AI Provider (Tier 2+):** Google Gemini (`gemini-2.5-flash`) or OpenAI (`gpt-4o-mini`) via server-side endpoint only
- **Database (Tier 3):** Supabase / PostgreSQL
- **Hosting:** Local preview (`pnpm run dev`) → GitHub Pages (`gh-pages`) after explicit user confirmation

---

## 5. Expected Outputs
- **Executive KPI Strip:** Quarterly Target, Closed-Won, AI-Adjusted Commit (with Static CRM diff), Best Case Upside, and Ramped Capacity Gap.
- **Executive Forecast Waterfall Chart:** Stacked/waterfall breakdown of Closed-Won → AI-Adjusted Commit → Best Case → Gap to Target.
- **Territory Quota-Capacity Chart & Grid:** Raw Quota vs. True Ramped Quota vs. Forecasted Revenue across `East`, `West`, and `Central`.
- **Slippage Watchlist:** Sortable table of open deals ranked by `slippage_risk_score` with inline Deal-Age Decay Bar and Static vs. AI-Adjusted Value Diff Cell.
- **Deal Inspector Drawer:** Exact decay math breakdown, rep historical win rate, and deal telemetry.
- **AI Executive Briefing (Tier 2):** Structured JSON briefing (3-bullet Executive Summary, Deal Rescue Actions, Capacity Alert).

---

## 6. Data Storage Progression
- **Tier 1 (MVP 1):** Local TypeScript mock arrays (`src/data/mockCrmData.ts`) mirroring Kaggle Maven CRM + synthetic `rep_quotas` and `rep_ramp_schedules`.
- **Tier 2 (MVP 2):** Server-side CSV ingestion & in-memory/JSON state with shimmer loading skeletons.
- **Tier 3 (Enterprise):** Supabase PostgreSQL with relational tables and `forecast_snapshots` history.

---

## 7. Deployment Target
1. Local development & testing via `pnpm run dev` and `pnpm run preview`.
2. GitHub Pages (`gh-pages` branch) with matching `base` in `vite.config.ts` — **only after explicit user confirmation**.

---

## 8. Definition of Done
- **Tier 1 (MVP 1):**
  - Clean `pnpm tsc --noEmit` and `pnpm run build` with zero errors or `any` types.
  - Deterministic `forecastEngine.ts` accurately computes win rates, median cycle, deal-age decay, slippage risk scores, forecast buckets, and regional ramped capacity gaps.
  - Complete *Revenue Flight Deck* UI adhering strictly to `design.md` tokens, typography, borders, shadows, and spacing.
  - Instant What-If simulation, interactive Recharts visualizations, Slippage Watchlist, and Deal Inspector Drawer verified locally.
- **Tier 2 (MVP 2):**
  - Working CSV upload + fallback dataset with shimmer loading skeletons and error toasts.
  - Secure LLM Copilot endpoint (no client-exposed keys, no raw CSV rows sent to LLM) rendering structured Monday Morning Briefings and rep check-in email drafts.
- **Tier 3 (Enterprise):**
  - Supabase persistence + weekly snapshots, RBAC role views, Deal-Age Decay Scatter Plot, Dark/Light mode toggle, and Board Report export.

