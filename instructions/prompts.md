# Vibe Coding Prompt Playbook: AI Pipeline-Slippage & Quota-Capacity Forecaster

Use these prompts sequentially in **Cursor, Lovable, Claude, or Antigravity**. Always verify that the app compiles and renders cleanly after each prompt before moving to the next.

---

## Tier 1: MVP 1 (Zero-Config, Local Mock Data & Instant UI Logic)

*Goal: Build a working, interactive frontend prototype with zero backend setup or API keys to validate the RevOps math and UI workflows.*

### Prompt 1.1: Project Setup & Maven CRM Mock Data Layer

> Act as a Senior Frontend Engineer. Initialize a clean React + TypeScript + Tailwind CSS application (using Vite or Next.js App Router) with Lucide icons.
> Create a local mock data file (`src/data/mockCrmData.ts`) that mirrors the **Kaggle Maven CRM Sales Opportunities** schema plus two synthetic RevOps tables:
> 1. `sales_pipeline`: 25 realistic B2B opportunities with `opportunity_id`, `sales_agent`, `product`, `account`, `deal_stage` (`Prospecting`, `Engaging`, `Won`, `Lost`), `engage_date`, `close_date` (null if open), and `close_value`. Include a mix of healthy open deals (15–30 days old) and stalled "zombie" deals (75–120 days old).
> 2. `sales_teams`: 6 sales agents mapped to `manager` and `regional_office` (`East`, `West`, `Central`).
> 3. `rep_quotas`: Quarterly revenue targets per `sales_agent`.
> 4. `rep_ramp_schedules`: `hire_date` and current `ramp_percentage` (`0`, `25`, `50`, `100`) per agent.
> 
> 
> Do not build the full UI yet—just create the TypeScript interfaces, export the mock arrays, and render a simple verification screen showing row counts for each table.

### Prompt 1.2: Client-Side Deterministic Scoring Engine

> Create a pure TypeScript utility module (`src/utils/forecastEngine.ts`) that performs all RevOps calculations deterministically on the mock data—no AI or backend yet. Implement these exact functions:
> 1. **Historical Benchmarks:** Calculate each `sales_agent`'s historical win rate (`Won / (Won + Lost)`) and the overall median `days_to_close` for `Won` deals.
> 2. **Deal-Age Decay & Slippage Score:** For every open deal (`Prospecting` or `Engaging`), calculate `current_deal_age` in days. If `current_deal_age` exceeds `1.5x` the median sales cycle, apply a decay penalty to the deal's base probability. Output a `slippage_risk_score` (0–100) and an `adjusted_expected_value` (weighted by both the decay penalty and the rep's historical win rate).
> 3. **Forecast Bucketing:** Categorize open deals into `Commit` (risk score < 30), `Best Case` (risk score 30–65), and `At-Risk / Slipped` (risk score > 65).
> 4. **Ramped Quota Capacity:** For each `regional_office`, calculate `total_raw_quota`, `true_ramped_quota` (`quota * ramp_percentage`), `forecasted_revenue` (`Won + Commit`), and `capacity_gap`.
> 
> 
> Add unit-testable console outputs or a debug panel so I can verify the math immediately.

### Prompt 1.3: Core Dashboard UI & Interactive "What-If" Controls

> Build the main **RevOps Forecasting Dashboard** UI using the outputs from `forecastEngine.ts`. Keep the layout clean, executive, and high-contrast:
> 1. **Top KPI Strip:** Display Quarterly Target, Closed-Won, AI-Adjusted Commit, Best Case, and Total Capacity Gap.
> 2. **Slippage Watchlist Table:** A sortable, filterable table of open deals sorted by highest `slippage_risk_score`. Show Deal Name, Rep, Stage, Age vs. Benchmark (e.g., `94d vs 42d avg`), Static Value, Adjusted Value, and a color-coded Risk Badge (`Commit`, `Best Case`, `At-Risk`).
> 3. **Territory Capacity Grid:** A table comparing `East`, `West`, and `Central` offices on Raw Quota, Ramped Quota, and Capacity Gap.
> 4. **Interactive What-If Sidebar:** Add sliders that immediately update React state without reloading:
> * *Decay Penalty Multiplier* (0.5x to 2.0x)
> * *Filter by Regional Office*
> * *Toggle: Include/Exclude Unramped Reps*
> 
> 
> 
> 

---

## Tier 2: MVP 2 (Server-Side APIs, Live Dataset Ingestion & LLM Copilot)

*Goal: Transition from static mock arrays to a real server-side environment with CSV/API ingestion, loading skeletons, and an LLM-powered RevOps Copilot.*

### Prompt 2.1: Server-Side Ingestion & Async Loading Skeletons

> Refactor the application to use a server-side API layer (Next.js Route Handlers or a FastAPI backend).
> 1. Create a `/api/pipeline/upload` endpoint that accepts uploaded CSV files matching the **Kaggle Maven CRM Sales Opportunities** format (`sales_pipeline.csv`, `sales_teams.csv`) and parses them server-side (using `papaparse` or `csv-parse`). Keep a fallback button to "Load Default Maven Sample Dataset."
> 2. Move the deterministic scoring logic from `forecastEngine.ts` to a server-side endpoint (`GET /api/forecast/summary`) that returns the computed KPIs, Slippage Watchlist, and Territory Capacity Gaps as structured JSON.
> 3. On the frontend, replace synchronous mock imports with async data fetching (`fetch` or React Query). Add polished **shimmer loading skeletons** for the KPI strip, Watchlist table, and Capacity grid while data is computing, plus clean error toast notifications.
> 
> 

### Prompt 2.2: Secure LLM Integration (AI RevOps Copilot)

> Integrate an LLM (OpenAI `gpt-4o-mini` or Google Gemini `gemini-2.5-flash`) via a secure server-side endpoint (`POST /api/copilot/briefing`) using environment variables stored in `.env` (`GEMINI_API_KEY` or `OPENAI_API_KEY`). Never expose API keys to the client.
> **Critical Architectural Rule:** Do NOT pass raw CSV rows to the LLM. Pass *only* the pre-calculated JSON summary from `/api/forecast/summary` (top 10 slipping deals, rep optimism multipliers, and regional capacity gaps).
> Instruct the LLM via a strict system prompt to act as a **VP of Revenue Operations** and return a structured JSON response containing:
> 1. `executive_summary`: A 3-bullet "Monday Morning CRO Briefing."
> 2. `deal_rescue_actions`: Specific coaching actions for the top 3 at-risk deals (referencing their exact deal age and rep).
> 3. `capacity_alert`: A plain-English diagnosis of whether the company has a *pipeline problem* or a *hiring/ramp problem*.
> 
> 

### Prompt 2.3: Copilot UI Panel & Interactive Deal Inspector

> Add a collapsible **AI RevOps Copilot** panel to the right side of the dashboard:
> 1. Include a **"Generate Monday Morning Briefing"** button that calls `/api/copilot/briefing`, displays a streaming or skeleton loading state, and renders the structured briefing cards cleanly.
> 2. Make every row in the **Slippage Watchlist Table** clickable. Clicking a deal opens a slide-over **Deal Inspector Drawer** showing the deal's exact decay math, the rep's historical win rate, and a button to **"Draft Rep Check-In Email"** via the LLM endpoint so the CRO can immediately ask the rep why the deal is stalled.
> 
> 

---

## Tier 3: Scaling for Enterprises (Postgres/Supabase, Auth Middleware, Recharts & UX)

*Goal: Harden the prototype into a production-ready, multi-user enterprise SaaS with persistent storage, role-based access, executive data visualization, and Dark Mode.*

### Prompt 3.1: Persistent Database Layer (Supabase / PostgreSQL)

> Replace in-memory CSV state with a persistent PostgreSQL database using **Supabase** (configure `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env`).
> 1. Write a SQL migration script (`supabase/migrations/001_init.sql`) creating relational tables for `organizations`, `sales_teams`, `sales_pipeline`, `rep_quotas`, `rep_ramp_schedules`, and `forecast_snapshots` (to store weekly historical forecast runs so CROs can track forecast accuracy over time).
> 2. Write a seed script (`scripts/seed.ts`) that imports the Kaggle Maven CRM dataset and synthetic quota/ramp tables into Supabase.
> 3. Update `/api/forecast/summary` and `/api/pipeline/upload` to read from and write to Supabase using parameterized queries, and add a **"Save Weekly Snapshot"** button on the dashboard.
> 
> 

### Prompt 3.2: Enterprise Auth & Role-Based Middleware Guards

> Implement authentication and Role-Based Access Control (RBAC) using Supabase Auth (or Clerk):
> 1. Create a `/login` page and protect all dashboard and `/api/*` routes using Next.js **Middleware route guards** (`middleware.ts`) that redirect unauthenticated users to `/login` and return `401 Unauthorized` on protected API endpoints.
> 2. Support three user roles stored in user metadata/profiles:
> * `CRO` (Admin): Sees all regional offices, can upload CSVs, and can edit rep quotas/ramp schedules.
> * `Regional_Manager`: Automatically filtered to only see deals and capacity gaps for their assigned `regional_office`.
> * `Sales_Rep`: Sees only their own open deals, personal slippage warnings, and personal ramp/quota progress.
> 
> 
> 3. Add a role-switcher banner in development mode so I can easily demo all three enterprise views.
> 
> 

### Prompt 3.3: Executive Data Visualizations (Recharts) & Dark Mode Polish

> Upgrade the dashboard from tables to an executive-grade analytics suite using **Recharts**:
> 1. **Executive Forecast Waterfall Chart:** Visualize `Closed-Won` → `AI-Adjusted Commit` → `Best Case` → `Gap to Quarterly Target` as a responsive stacked/waterfall bar chart with custom hover tooltips.
> 2. **Territory Quota-Capacity Chart:** A grouped bar chart comparing `Raw Quota`, `True Ramped Quota`, and `Forecasted Revenue` across `East`, `West`, and `Central` regions.
> 3. **Deal-Age Decay Scatter Plot:** Plot open deals with `Deal Age (Days)` on the X-axis and `Deal Value ($)` on the Y-axis, color-coded by risk tier (`Commit`, `Best Case`, `At-Risk`), with a vertical reference line showing the company's median sales cycle.
> 4. **Enterprise UX Polish:** Implement a unified **Dark Mode / Light Mode toggle** (persisted in `localStorage` using Tailwind `dark:` classes and synced with Recharts axis/tooltip colors), plus a **"Export Board Report (CSV/Print)"** button.
> 
>