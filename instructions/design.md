Design System Specification: AI Pipeline-Slippage & Quota-Capacity Forecaster

1. Design Concept & Philosophy

Core Metaphor: The Revenue Flight Deck

Executive revenue forecasting is not a spreadsheet exercise—it is high-stakes telemetry. Inspired by modern aerospace avionics and cinematic dark-mode interfaces, the Revenue Flight Deck strips away noisy CRM clutter to surface only three things: trajectory (Commit vs. Target), drag (Deal-Age Decay & Slippage), and thrust (Ramped Quota Capacity).

Designer Calibration on Reference: We embrace the hyper-minimalist #0A0A0A obsidian canvas, aggressive glassmorphism, tight display tracking, and generous outer breathing room (p-8). However, to ensure executive financial tables remain effortlessly scannable during Monday morning board calls, we refine pure #FFFFFF body text to a soft luminous #F4F4F5 (preventing dark-mode halation) and replace heavy borders with whisper-thin 1px specular highlights (rgba(255, 255, 255, 0.06)).

3 Foundational UX Principles

Truth Over Optimism (Signal-First Hierarchy): Static CRM numbers are muted; AI-adjusted, decay-penalized reality is illuminated. Risk and slippage must be legible within 2 seconds of landing on the screen.

Zero-Friction Simulation: CROs think in "What-Ifs." Adjusting a decay multiplier or toggling unramped reps must update the entire canvas instantaneously with fluid numeric transitions—never behind a "Submit" button.

Deterministic Math, Ambient AI: Numbers live in crisp, tabular monospace layouts. Narrative AI insights (the RevOps Copilot) sit in a calm, glassmorphic ambient layer that never obscures the underlying data.

2. Color System & Semantic Tokens

Surface & Backgrounds

Use subtle ambient radial gradients behind the canvas (radial-gradient(circle at 15% 0%, rgba(99, 102, 241, 0.08), transparent 45%) and radial-gradient(circle at 85% 100%, rgba(16, 185, 129, 0.05), transparent 45%)) to give glassmorphic cards authentic depth.

Token

Value (Hex / RGBA)

HSL

Usage Role

--bg-canvas

#0A0A0A

0 0% 4%

Root application background (Obsidian).

--surface-glass

rgba(255, 255, 255, 0.04)

0 0% 100% / 4%

Primary cards, KPI tiles, and navigation panels (backdrop-blur-xl).

--surface-glass-hover

rgba(255, 255, 255, 0.07)

0 0% 100% / 7%

Hover state for interactive cards and table rows.

--surface-overlay

rgba(14, 14, 18, 0.82)

240 13% 6% / 82%

Slide-over Deal Inspector drawer & AI Copilot panel (backdrop-blur-2xl).

--stroke-specular

rgba(255, 255, 255, 0.07)

0 0% 100% / 7%

Ultra-subtle hairline edge definition (replaces solid borders).

Brand Primary & Secondary

Token

Value (Hex)

HSL

Usage Role

--brand-primary

#6366F1

239 84% 67%

Primary actions, active toggles, and AI Copilot accents (Electric Indigo).

--brand-primary-glow

rgba(99, 102, 241, 0.35)

239 84% 67% / 35%

Expansive soft drop-shadow applied only to active interactive elements.

--brand-secondary

#22D3EE

189 86% 53%

Secondary data series (e.g., Ramped Quota Capacity lines, Cyan Telemetry).

Semantic Signals (RevOps-Calibrated)

Tailored away from harsh generic Bootstrap/Tailwind alerts toward refined, luminous telemetry signals:

Token

Value (Hex)

HSL

RevOps Meaning & Usage

--signal-commit

#10B981

160 84% 39%

Commit / Healthy: Low slippage risk (<30), Closed-Won, or fully ramped territory.

--signal-best-case

#F59E0B

38 92% 50%

Best Case / Caution: Moderate slippage risk (30–65) or partially ramped rep (25–50%).

--signal-slippage

#F43F5E

350 89% 60%

At-Risk / Decay: High slippage risk (>65), zombie deals (>1.5x median age), or capacity deficit.

--signal-ai

#A78BFA

255 92% 76%

AI Insight / Calibration: LLM-generated briefings, rep optimism multipliers, and recommendations.

Text Hierarchy

Token

Value (Hex)

HSL

Usage Role

--text-hero

#FFFFFF

0 0% 100%

Hero KPI figures ($4.2M) and primary page headings only.

--text-primary

#F4F4F5

240 5% 96%

Primary body copy, deal names, and table values.

--text-secondary

#A1A1AA

240 5% 65%

Column headers, subtitles, and metadata labels.

--text-muted

#52525B

240 5% 34%

Disabled states, struck-through static CRM values, and timestamps.

--text-inverse

#0A0A0A

0 0% 4%

Text on high-contrast solid white or bright semantic pill buttons.

Contrast & Accessibility Rationale

WCAG AAA (18.9:1 & 17.5:1): --text-hero (#FFFFFF) and --text-primary (#F4F4F5) against #0A0A0A exceed AAA standards, ensuring crisp legibility in dimmed boardrooms.

WCAG AA (7.4:1): --text-secondary (#A1A1AA) against #0A0A0A comfortably exceeds AA for small metadata.

Color-Blind Safe Telemetry: Semantic signals (Commit, Best Case, At-Risk) are never conveyed by color alone; they always pair with explicit numeric scores (e.g., 84/100), directional icons, and text labels.

3. Typography & Scale

Font Families

Primary Interface & Display: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif (with OpenType features cv02, cv03, cv04, cv11 enabled for clean numerals).

Financial & Telemetry Monospace: 'JetBrains Mono', 'Geist Mono', monospace — MANDATORY for all dollar amounts, percentages, deal ages (94d), and slippage scores, always styled with font-variant-numeric: tabular-nums so columns align vertically.

Type Scale Hierarchy

Role

Size

Weight

Line Height

Letter Spacing (Tracking)

Font Family

Display / Hero KPI

2.5rem (40px)

600 (SemiBold)

1.1

-0.04em (Tight)

JetBrains Mono

H1 (Page Title)

1.75rem (28px)

600 (SemiBold)

1.2

-0.03em (Tight)

Inter

H2 (Section Header)

1.125rem (18px)

500 (Medium)

1.3

-0.02em

Inter

H3 (Card Title)

0.875rem (14px)

500 (Medium)

1.4

-0.01em

Inter

Body (Default)

0.875rem (14px)

400 (Regular)

1.5

-0.005em

Inter

Data Cell (Table)

0.8125rem (13px)

500 (Medium)

1.4

-0.01em

JetBrains Mono

Caption / Micro Label

0.6875rem (11px)

600 (SemiBold)

1.2

+0.06em (Uppercase)

Inter

4. Spatial System & Elevation

Grid & Base Unit

Base Unit: 4px incremental scale.

Layout Grid: 12-column fluid CSS grid with a max container width of 1600px and 24px (gap-6) gutters between major glassmorphic panels.

Component Spacing & Padding

Shell & Hero Cards: Generous 32px (p-8) internal padding on primary dashboard cards, the Executive Waterfall container, and the AI Copilot drawer to preserve the hyper-minimalist luxury aesthetic.

KPI Strip Tiles: 24px (p-6) internal padding.

Watchlist Table Rows: 14px 20px (py-3.5 px-5) cell padding—tight enough to scan 10+ slipping deals at once without losing breathing room.

Section Vertical Rhythm: 32px (space-y-8) between major vertical bands.

Elevation, Depth & Glassmorphism

Strip away all heavy solid borders (border-gray-800, etc.) and drop-shadows on resting elements. Depth is achieved purely through luminance layering and backdrop blur:

Border Radius Scale:

Primary Glass Panels / Modals: 20px (rounded-2xl / rounded-[20px])

Interactive Controls / Inputs / Buttons: 12px (rounded-xl)

Semantic Badges / Pills: 9999px (rounded-full)

Glass Surface Recipe: bg-white/[0.04] backdrop-blur-xl ring-1 ring-inset ring-white/[0.07]

Active Glow Shadows (ONLY on Active/Focused/Selected States):

Active Primary Action / Selected Deal: shadow-[0_0_40px_-8px_rgba(99,102,241,0.45)]

Active Critical Slippage Filter: shadow-[0_0_40px_-8px_rgba(244,63,94,0.40)]

Resting elements: shadow-none

5. Signature UI Components (Tailored to RevOps)

Component 1: The Deal-Age Decay Bar (Inline Slippage Telemetry)

Solves the core problem of making "zombie deals" visually unmistakable at a glance.

Anatomy: A compact 120px-wide horizontal progress track inside each Slippage Watchlist row.

Displays a subtle vertical tick mark representing the company's Median Sales Cycle (e.g., 42d).

The filled bar represents the deal's current_deal_age. Up to the median tick, the bar glows --signal-commit (#10B981); between 1.0x–1.5x median, it transitions to --signal-best-case (#F59E0B); past 1.5x, it pulses --signal-slippage (#F43F5E).

Right-aligned monospace label: 94d / 42d avg.

States:

Default: Crisp bar with 0.85 opacity.

Hover: Expands tooltip showing exact decay math (-48% probability decay applied).

Active (Row Selected): Soft crimson or indigo ambient glow behind the bar.

Disabled (Closed Deals): Flat --text-muted bar.

UX Impact: Eliminates mental math. A CRO can scan 20 deals in 3 seconds and immediately spot which reps are harboring stalled pipeline.

Component 2: The Static vs. AI-Adjusted Value Diff Cell

Exposes rep optimism bias directly inside the Watchlist and KPI strip.

Anatomy: A stacked two-line monospace cell:

Top line (Muted, struck-through): $120,000 (--text-muted, line-through, 11px) — what the CRM claims.

Bottom line (Luminous): $54,200 (--text-primary, 14px, font-semibold) paired with a micro delta pill (-55%).

States:

Default: Clean typographic contrast.

Hover: Reveals a glassmorphic popover breaking down the two penalties: Rep Win-Rate Factor (0.62x) and Age Decay Factor (0.73x).

Active: Highlights the bottom adjusted figure in pure #FFFFFF.

UX Impact: Builds instant trust in the AI engine by showing why the forecast is lower than Salesforce, turning skepticism into accountability.

Component 3: The What-If Telemetry Control Rail (Live Simulation)

Allows CROs to stress-test the quarter in real time.

Anatomy: A floating glassmorphic horizontal bar (or collapsible left rail) containing custom-styled minimalist range sliders (Decay Penalty Multiplier: 0.5x – 2.0x), segmented office pills (All, East, West, Central), and a tactile toggle (Exclude Unramped Reps).

States:

Default: Subtle bg-white/[0.04] track with a #F4F4F5 thumb.

Hover: Thumb scales 1.15x.

Active (Dragging): Thumb emits --brand-primary-glow (shadow-[0_0_24px_rgba(99,102,241,0.6)]) and KPI numbers smoothly animate in real time.

Disabled: opacity-40 pointer-events-none during CSV ingestion.

UX Impact: Replaces static quarterly spreadsheets with an interactive executive war-room tool.

6. Layout Architecture & Screen Flow Blueprint

Main Shell Structure

Left Navigation Rail (Collapsed-First, 72px wide, expandable to 240px): Glassmorphic vertical rail (bg-white/[0.03] backdrop-blur-xl) with Lucide icons (1.5px stroke weight):

Flight Deck (Main Forecast Dashboard)

Slippage Watchlist (Full-screen Deal Triage)

Quota & Ramp (Territory Capacity Matrix)

Data & CSV Sync (Maven Dataset Upload / Snapshots)

Top Utility Header (64px height, transparent with blur on scroll):

Left: Quarter selector pill (Q3 2026) + Live Data status dot (Maven CRM Synced).

Right: Role Switcher (Dev/Enterprise RBAC), Dark/Light Mode Toggle (Dark default), and the glowing primary CTA button: ✦ AI Monday Briefing.

Right Slide-Over Overlay (420px wide): Houses either the AI RevOps Copilot Briefing or the Deal Inspector Drawer (when clicking a row in the Watchlist), sliding smoothly over the canvas with backdrop-blur-2xl.

Key Screen Walkthrough: The Revenue Flight Deck

Band 1 — The What-If Telemetry Bar: Full-width glassmorphic strip (p-4) housing the Regional Office filter pills, Decay Multiplier slider, and Unramped Rep toggle.

Band 2 — Executive KPI Strip (5-Column Grid): Five generous (p-6) glass cards displaying:

Quarterly Target

Closed-Won (--signal-commit)

AI-Adjusted Commit (with Static CRM diff)

Best Case Upside (--signal-best-case)

Ramped Capacity Gap (--signal-slippage if negative)

Band 3 — Split Visualization Deck (12-Column Grid, p-8 cards):

Left (7 cols): Executive Forecast Waterfall (Recharts stacked/waterfall bar comparing Closed-Won + Commit + Best Case against Target, using custom dark glass tooltips and zero heavy gridlines).

Right (5 cols): Territory Quota-Capacity Chart (Grouped bars comparing Raw Quota vs. True Ramped Quota vs. Forecasted Revenue across East, West, Central).

Band 4 — The Slippage Watchlist (Full-Width p-8 Glass Panel):

Sortable, high-clarity table of open deals ranked by slippage_risk_score.

Features the Deal-Age Decay Bar and Static vs. AI-Adjusted Diff Cell on every row.

Clicking any row opens the Deal Inspector Drawer on the right with one-click "Draft Rep Check-In Email".

7. Design Rule (Strict Enforcement)

CRITICAL CONSTRAINT FOR AI BUILDER:
Do NOT use default Shadcn/UI styles, default Tailwind gray borders (border-slate-800, border-gray-700), or stock Recharts styling.

You MUST strictly adhere to the tokens in this design.md file:

Surfaces: Every card, modal, and panel must use #0A0A0A canvas depth with bg-white/[0.04] backdrop-blur-xl ring-1 ring-inset ring-white/[0.07].

Typography: Enforce tight tracking (-0.03em to -0.04em) on all headings and KPIs, and JetBrains Mono with tabular-nums on every financial figure, percentage, and day count.

Shadows: Keep all resting elements completely flat (shadow-none). Apply soft, expansive colored drop-shadows (shadow-[0_0_40px_-8px_...]) exclusively to active/selected interactive states and the primary AI Copilot CTA.

Spacing: Maintain generous p-8 padding on primary containers and gap-6 / space-y-8 breathing room across the layout.