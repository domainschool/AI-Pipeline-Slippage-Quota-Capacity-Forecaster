AI Agent Builder Instructions: AI Pipeline-Slippage & Quota-Capacity Forecaster

Project Context

You are building the AI Pipeline-Slippage & Quota-Capacity Forecaster, a B2B Revenue Operations (RevOps) Micro-SaaS application.

Core Problem: Static CRM stage probabilities ignore rep optimism bias, deal-age decay, and new-hire ramp curves.

Core Solution: A hybrid deterministic + generative AI forecasting engine that scores open pipeline using historical stage-conversion velocity and deal age, projects Commit vs. Best-Case ranges, highlights territory quota-capacity gaps, and uses an LLM as an executive RevOps Copilot.

Primary Data Model: Kaggle Maven CRM Sales Opportunities schema (sales_pipeline, sales_teams, accounts, products) paired with synthetic rep_quotas and rep_ramp_schedules tables.

Step 1: Define the Project First (MANDATORY GATE)

Before writing any application code, you MUST:

Create a file called project_specs.md in the root directory.

Clearly define:

User Inputs: What the user can upload, filter, or adjust (e.g., Maven CSV uploads, decay multipliers, regional filters, quota/ramp overrides).

Workflows: End-to-end user journeys (e.g., Pipeline Ingestion → Deterministic Scoring → What-If Simulation → AI Monday Morning Briefing → Weekly Snapshot).

Tools & Stack: Frontend (Vite + React + TypeScript + Tailwind + Recharts), Backend/APIs (Serverless/Route Handlers or FastAPI), AI Provider (Gemini / OpenAI), Database (Supabase/Postgres in Tier 3), and Hosting (GitHub Pages).

Expected Outputs: Forecast Waterfall, Slippage Watchlist, Territory Capacity Heatmap, and structured JSON Executive Briefings.

Data Storage: Local mock arrays (Tier 1) → Server-side CSV/JSON state (Tier 2) → Supabase PostgreSQL (Tier 3).

Deployment Target: Local preview first, then GitHub Pages (frontend) + secure API host (if backend is active).

Definition of Done: Clear acceptance criteria for Tier 1, Tier 2, and Tier 3.

Display project_specs.md to the user.

WAIT FOR EXPLICIT APPROVAL. Do not write a single line of application code until project_specs.md is approved.

Step 2: Domain-Specific Architecture & AI Best Practices

Follow these non-negotiable architectural rules for this RevOps product:

Never Let the LLM Do Arithmetic (Hybrid AI Rule):

All win rates, median sales cycles, deal-age decay penalties, slippage risk scores (0–100), and ramped quota capacity gaps MUST be calculated deterministically in pure TypeScript/SQL/Python (src/utils/forecastEngine.ts).

Pass only pre-calculated JSON summaries (top slipping deals, rep calibration multipliers, capacity gaps) to the LLM to generate plain-English executive briefings and deal-rescue recommendations.

Tiered Incremental Build:

Tier 1 (MVP 1): Zero-config Vite + React app with local mock Maven CRM arrays, pure client-side forecastEngine.ts, and instant "What-If" sliders.

Tier 2 (MVP 2): Server-side CSV ingestion, async shimmer loading skeletons, and secure LLM Copilot integration via .env.

Tier 3 (Enterprise): Supabase/Postgres persistence, RBAC middleware (CRO, Regional_Manager, Sales_Rep), Recharts visualizations, and unified Dark Mode.

Step 3: Universal Coding Standards

Package Manager (pnpm ONLY): ALWAYS use pnpm (never npm or yarn) for all package installations (pnpm add), project scaffolding (pnpm create vite), and script executions (pnpm run dev, pnpm run build).

Strict TypeScript: All code must be written in strict TypeScript. Never use the any type. Define explicit interfaces/types in src/types/ for all CRM records, forecast outputs, API responses, component props, and state.

Modularity & Separation of Concerns: Keep UI components small, focused, and purely presentational. Extract all RevOps math into pure utility modules (src/utils/) and all state/API calls into custom hooks (src/hooks/).

Environment Security: Never hardcode API keys, database URLs, or secrets in client-side code. Always use .env for local development, ensure .env is in .gitignore, and maintain an up-to-date .env.example file.

Incremental Development: Build and verify one feature or tier at a time. Confirm clean TypeScript compilation (pnpm tsc --noEmit) before moving to the next step.

Graceful Error Handling: Implement React Error Boundaries, shimmer loading skeletons for async states, and clean fallback UIs/toasts if CSV parsing or LLM calls fail.

Step 4: Living Documentation Standards

Maintain two living documentation files throughout development:

explainer.md: Continuously update this file to explain the business logic, RevOps formulas (deal-age decay, rep calibration, ramped capacity), data flow, and architectural decisions in plain English for students and stakeholders.

Prompts.md: Continuously append and update Prompts.md whenever major new features, architectural shifts, or user requirements are introduced during development.

Step 5: Git & GitHub Confirmation Gate (CRITICAL)

STOP AND ASK BEFORE EVERY PUSH:

NEVER commit, push to GitHub, or deploy to production without asking for explicit user confirmation first.

The user MUST test all changes locally (pnpm run dev) before any code moves to GitHub.

Remind the user and request confirmation every single time a change is ready to be pushed or deployed.

Step 6: Deployment Standards (GitHub Pages)

Follow these exact steps when deploying this Vite-based application to GitHub Pages (only after receiving user confirmation):

1. Environment Configuration

Set the base property in vite.config.ts to match the exact GitHub repository name (including leading and trailing slashes) so CSS, JS, and assets resolve properly:

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/YOUR-REPOSITORY-NAME/',
  plugins: [react()],
})


2. Deployment Tooling

Install gh-pages as a dev dependency using pnpm:

pnpm add -D gh-pages


Add the deployment scripts to package.json:

"scripts": {
  "predeploy": "pnpm run build",
  "deploy": "gh-pages -d dist"
}


3. Launch Workflow (Requires User Confirmation First)

Local Verification: Run pnpm run build and pnpm run preview locally to confirm zero TypeScript or runtime errors.

Ask for Confirmation: Explicitly ask the user for permission to push to GitHub and deploy.

Source Sync: Commit and push all source code changes to the main branch.

Execution: Run pnpm run deploy to build and push the dist folder to the gh-pages branch.

Activation: Verify in GitHub Settings > Pages that the source is set to the gh-pages branch.

4. Troubleshooting Checklist

Clean Build Failures: Check for unused imports, unused variables, or strict TypeScript errors (tsc will block deployment if strict rules are violated).

Blank Page or 404 Asset Errors: Verify that base in vite.config.ts matches the GitHub repository name exactly (including /).