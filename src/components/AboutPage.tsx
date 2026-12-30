import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DOMAIN_TERMS,
  STAKEHOLDER_PERSONAS,
  VALUATION_PHASES,
  VIBE_CODING_PROMPTS,
} from '../data/aboutSlidesData';

type SlideId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuation'
  | 'career'
  | 'prompts'
  | 'enhancements';

interface SlideTab {
  id: SlideId;
  number: string;
  label: string;
  icon: typeof Compass;
}

const SLIDES: SlideTab[] = [
  { id: 'problem', number: '1', label: 'Problem & Core Concept', icon: Compass },
  { id: 'domain', number: '2', label: 'Required Domain Knowledge', icon: Award },
  { id: 'architecture', number: '3', label: 'Data Flow & Architecture', icon: Database },
  { id: 'stakeholders', number: '4', label: 'Stakeholders & Personas', icon: Users },
  { id: 'valuation', number: '5', label: 'Commercial Valuations', icon: DollarSign },
  { id: 'career', number: '6', label: 'College & Resume Strategy', icon: Briefcase },
  { id: 'prompts', number: '7', label: 'AI Vibe-Coding Prompts', icon: Code2 },
  { id: 'enhancements', number: '8', label: 'Further Enhancements', icon: Sparkles },
];

export function AboutPage() {
  const [activeSlideId, setActiveSlideId] = useState<SlideId>('problem');
  const [expandedPromptId, setExpandedPromptId] = useState<string | null>('1.1');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const activeIndex = SLIDES.findIndex((s) => s.id === activeSlideId);
  const activeSlide = SLIDES[activeIndex];

  const handleCopyPrompt = (id: string, text: string): void => {
    void navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 1800);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Slides Tab Rail */}
      <aside className="lg:col-span-3" aria-label="Educational Slides Navigation">
        <div className="sticky top-24 space-y-2 rounded-[20px] bg-white/[0.04] p-4 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl">
          <div className="px-2 pb-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
              Interactive Playbook
            </p>
            <p className="mt-0.5 text-[12px] text-[#52525B]">
              8-Slide Domain &amp; Build Guide
            </p>
          </div>

          {SLIDES.map((slide) => {
            const Icon = slide.icon;
            const isActive = slide.id === activeSlideId;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlideId(slide.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-[#6366F1] text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.5)]'
                    : 'bg-white/[0.02] text-[#A1A1AA] ring-1 ring-inset ring-white/[0.05] hover:bg-white/[0.06] hover:text-[#F4F4F5]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#A1A1AA]'}`}
                  strokeWidth={1.5}
                />
                <span className="truncate">
                  {slide.number}. {slide.label}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Active Slide Canvas */}
      <section className="lg:col-span-9">
        <div className="flex min-h-[640px] flex-col justify-between rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
          <div>
            {/* Slide 1: Problem & Core Concept */}
            {activeSlideId === 'problem' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6366F1]/15 text-[#6366F1] ring-1 ring-inset ring-[#6366F1]/30">
                    <Compass className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                      Slide 1 of 8 · The Business Problem
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      Why Static CRM Forecasts Lie (The $10M Surprise)
                    </h2>
                  </div>
                </div>

                <p className="text-[14px] leading-relaxed text-[#F4F4F5]">
                  Chief Revenue Officers (CROs) and RevOps leaders routinely miss quarterly revenue
                  targets—not from a lack of leads, but from{' '}
                  <strong className="text-white">forecasting blindness</strong>. Standard CRMs like
                  Salesforce and HubSpot weight pipeline using arbitrary static stage percentages
                  (e.g., Discovery 20%, Proposal 60%, Negotiation 80%), completely ignoring{' '}
                  <strong className="text-white">time-in-stage</strong>,{' '}
                  <strong className="text-white">rep optimism bias</strong>, and{' '}
                  <strong className="text-white">new-hire ramp curves</strong>.
                </p>

                {/* Problem Flow Visual */}
                <div className="rounded-[16px] bg-white/[0.03] p-6 ring-1 ring-inset ring-white/[0.07]">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                    The Failure Cascade
                  </p>
                  <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
                    <div className="flex-1 rounded-xl bg-[#F59E0B]/10 px-4 py-3.5 text-center ring-1 ring-inset ring-[#F59E0B]/25">
                      <p className="text-[13px] font-semibold text-[#F59E0B]">
                        Static CRM Math &amp; &ldquo;Happy Ears&rdquo;
                      </p>
                      <p className="mt-1 text-[11px] text-[#A1A1AA]">
                        90-day zombie deals weighted same as 14-day deals
                      </p>
                    </div>
                    <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-[#52525B] md:rotate-0" />
                    <div className="flex-1 rounded-xl bg-[#F43F5E]/10 px-4 py-3.5 text-center ring-1 ring-inset ring-[#F43F5E]/25">
                      <p className="text-[13px] font-semibold text-[#F43F5E]">
                        Hidden Slippage &amp; Phantom Quota
                      </p>
                      <p className="mt-1 text-[11px] text-[#A1A1AA]">
                        Unramped reps counted at 100% capacity
                      </p>
                    </div>
                    <ArrowRight className="mx-auto h-4 w-4 shrink-0 rotate-90 text-[#52525B] md:rotate-0" />
                    <div className="flex-1 rounded-xl bg-[#F43F5E]/15 px-4 py-3.5 text-center ring-1 ring-inset ring-[#F43F5E]/35">
                      <p className="text-[13px] font-semibold text-[#F43F5E]">
                        Week-12 Forecast Miss
                      </p>
                      <p className="mt-1 text-[11px] text-[#A1A1AA]">
                        Board trust eroded &amp; valuation compressed
                      </p>
                    </div>
                  </div>
                </div>

                {/* Solution Callout */}
                <div className="rounded-[16px] bg-[#10B981]/[0.07] p-5 ring-1 ring-inset ring-[#10B981]/20">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#10B981]">
                    The Solution: Hybrid Deterministic + Generative AI
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#F4F4F5]">
                    The <strong className="text-white">AI Pipeline-Slippage &amp; Quota-Capacity Forecaster</strong>{' '}
                    replaces static CRM math with a deterministic scoring engine that penalizes
                    aging deals, calibrates each rep by their historical win rate, and measures true
                    ramped territory capacity—then passes pre-calculated JSON telemetry to an AI
                    RevOps Copilot for Monday Morning executive briefings.
                  </p>
                </div>
              </div>
            )}

            {/* Slide 2: Required Domain Knowledge */}
            {activeSlideId === 'domain' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#22D3EE]/15 text-[#22D3EE] ring-1 ring-inset ring-[#22D3EE]/30">
                    <Award className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#22D3EE]">
                      Slide 2 of 8 · Core RevOps Concepts
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      Required Domain Knowledge &amp; Key Formulas
                    </h2>
                  </div>
                </div>

                <p className="text-[14px] leading-relaxed text-[#A1A1AA]">
                  Code syntax is a commodity—domain knowledge is your superpower. Master these six
                  B2B Revenue Operations concepts to design and defend this forecasting engine:
                </p>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {DOMAIN_TERMS.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]"
                    >
                      <span className="rounded-full bg-[#6366F1]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                        {item.category}
                      </span>
                      <h3 className="mt-2.5 text-[15px] font-semibold text-white">
                        {item.term}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A1AA]">
                        {item.definition}
                      </p>
                      {item.formula && (
                        <p className="font-telemetry mt-3 rounded-lg bg-[#0A0A0A]/80 px-3 py-2 text-[11px] text-[#22D3EE] ring-1 ring-inset ring-white/[0.06]">
                          {item.formula}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 3: Data Flow & Architecture */}
            {activeSlideId === 'architecture' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A78BFA]/15 text-[#A78BFA] ring-1 ring-inset ring-[#A78BFA]/30">
                    <Database className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                      Slide 3 of 8 · System Blueprint
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      High-Level Data Flow &amp; Hybrid AI Architecture
                    </h2>
                  </div>
                </div>

                {/* 4-Stage Pipeline */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  {[
                    {
                      step: '01 · Ingest',
                      title: 'CRM + HRIS Tables',
                      desc: 'sales_pipeline, sales_teams, rep_quotas, rep_ramp_schedules',
                      color: '#22D3EE',
                    },
                    {
                      step: '02 · Score',
                      title: 'Deterministic Engine',
                      desc: 'Pure TS/SQL computes win rates, median cycle, decay & risk (0–100)',
                      color: '#10B981',
                    },
                    {
                      step: '03 · Simulate',
                      title: 'Flight Deck UI',
                      desc: 'Instant What-If sliders, Recharts waterfall, & Slippage Watchlist',
                      color: '#6366F1',
                    },
                    {
                      step: '04 · Narrate',
                      title: 'AI RevOps Copilot',
                      desc: 'Receives pre-calculated JSON only → writes CRO Monday Briefing',
                      color: '#A78BFA',
                    },
                  ].map((stage) => (
                    <div
                      key={stage.step}
                      className="rounded-[16px] bg-white/[0.03] p-4 ring-1 ring-inset ring-white/[0.07]"
                    >
                      <p
                        className="font-telemetry text-[11px] font-semibold uppercase"
                        style={{ color: stage.color }}
                      >
                        {stage.step}
                      </p>
                      <h3 className="mt-2 text-[14px] font-semibold text-white">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#A1A1AA]">
                        {stage.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Relational Joins & Production Equivalence */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]">
                    <h3 className="text-[14px] font-semibold text-white">
                      Primary Keys &amp; Table Joins
                    </h3>
                    <ul className="mt-3 space-y-2 text-[12px] text-[#A1A1AA]">
                      <li>
                        <code className="font-telemetry text-[#22D3EE]">sales_pipeline.sales_agent</code>{' '}
                        → joins <code className="font-telemetry text-white">sales_teams</code> (Regional Office &amp; Manager)
                      </li>
                      <li>
                        <code className="font-telemetry text-[#22D3EE]">sales_teams.sales_agent</code>{' '}
                        → joins <code className="font-telemetry text-white">rep_quotas</code> (Quarterly Target)
                      </li>
                      <li>
                        <code className="font-telemetry text-[#22D3EE]">sales_teams.sales_agent</code>{' '}
                        → joins <code className="font-telemetry text-white">rep_ramp_schedules</code> (0–100% Ramp)
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]">
                    <h3 className="text-[14px] font-semibold text-white">
                      Enterprise Production Equivalence
                    </h3>
                    <ul className="mt-3 space-y-2 text-[12px] text-[#A1A1AA]">
                      <li>
                        <strong className="text-[#F4F4F5]">CRM Data:</strong> Salesforce Bulk/REST API
                        or HubSpot CRM API (<code className="font-telemetry">OpportunityFieldHistory</code>)
                      </li>
                      <li>
                        <strong className="text-[#F4F4F5]">Quota &amp; Ramp:</strong> Workday,
                        Rippling, CaptivateIQ, or Spiff
                      </li>
                      <li>
                        <strong className="text-[#F4F4F5]">Persistence:</strong> Supabase / PostgreSQL
                        with weekly <code className="font-telemetry">forecast_snapshots</code>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Slide 4: Stakeholders & Personas */}
            {activeSlideId === 'stakeholders' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#10B981] ring-1 ring-inset ring-[#10B981]/30">
                    <Users className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#10B981]">
                      Slide 4 of 8 · End Users
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      Stakeholders, Personas &amp; Weekly Workflows
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {STAKEHOLDER_PERSONAS.map((persona) => (
                    <div
                      key={persona.role}
                      className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[15px] font-semibold text-white">
                          {persona.role}
                        </h3>
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: persona.accent }}
                        />
                      </div>
                      <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.05em] text-[#A1A1AA]">
                        {persona.cadence}
                      </p>
                      <p className="mt-3 text-[13px] text-[#A1A1AA]">
                        <strong className="text-[#F43F5E]">Pain:</strong> {persona.painPoint}
                      </p>
                      <p className="mt-2 text-[13px] text-[#F4F4F5]">
                        <strong className="text-[#10B981]">Usage:</strong> {persona.howTheyUseApp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 5: Commercial Valuations */}
            {activeSlideId === 'valuation' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B] ring-1 ring-inset ring-[#F59E0B]/30">
                    <DollarSign className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F59E0B]">
                      Slide 5 of 8 · Consulting Economics
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      External Consulting Cost to Design, Build &amp; Deploy
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                      Estimated Agency Budget
                    </p>
                    <p className="font-telemetry mt-2 text-[26px] font-semibold tracking-[-0.03em] text-white">
                      $88K – $145K
                    </p>
                  </div>
                  <div className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                      Typical Delivery Timeline
                    </p>
                    <p className="font-telemetry mt-2 text-[26px] font-semibold tracking-[-0.03em] text-[#22D3EE]">
                      10 – 14 Weeks
                    </p>
                  </div>
                  <div className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                      Enterprise SaaS Equivalent
                    </p>
                    <p className="font-telemetry mt-2 text-[26px] font-semibold tracking-[-0.03em] text-[#10B981]">
                      $60K – $120K/yr
                    </p>
                    <p className="mt-1 text-[11px] text-[#A1A1AA]">e.g., Clari, Gong Forecast</p>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-[16px] bg-white/[0.02] ring-1 ring-inset ring-white/[0.06]">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/[0.06] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                        <th className="px-4 py-3">Phase</th>
                        <th className="px-4 py-3">Timeline</th>
                        <th className="px-4 py-3">Team</th>
                        <th className="px-4 py-3 text-right">Est. Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-[13px]">
                      {VALUATION_PHASES.map((p) => (
                        <tr key={p.phase}>
                          <td className="px-4 py-3">
                            <p className="font-medium text-white">{p.phase}</p>
                            <p className="mt-0.5 text-[11px] text-[#A1A1AA]">{p.deliverables}</p>
                          </td>
                          <td className="font-telemetry px-4 py-3 text-[#F4F4F5]">
                            {p.duration}
                          </td>
                          <td className="px-4 py-3 text-[#A1A1AA]">{p.team}</td>
                          <td className="font-telemetry px-4 py-3 text-right font-medium text-[#10B981]">
                            {p.costRange}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Slide 6: College & Resume Strategy */}
            {activeSlideId === 'career' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6366F1]/15 text-[#6366F1] ring-1 ring-inset ring-[#6366F1]/30">
                    <Briefcase className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                      Slide 6 of 8 · Career Differentiation
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      How This App Sets You Apart on Resumes &amp; Applications
                    </h2>
                  </div>
                </div>

                <p className="text-[14px] leading-relaxed text-[#F4F4F5]">
                  Most student portfolios feature generic to-do apps, weather widgets, or ChatGPT
                  wrappers. Building an enterprise B2B RevOps forecaster signals{' '}
                  <strong className="text-white">business acumen, statistical discipline, and production AI architecture</strong>.
                </p>

                <div className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#22D3EE]">
                    Ready-to-Use Resume Bullet Points
                  </h3>
                  <ul className="mt-3 space-y-3 text-[13px] leading-relaxed text-[#F4F4F5]">
                    <li>
                      • Architected an <strong className="text-white">AI Pipeline-Slippage &amp; Quota-Capacity Forecaster</strong>{' '}
                      (React, TypeScript, Recharts) implementing a hybrid deterministic + LLM pattern
                      that eliminates hallucinated revenue math by separating statistical scoring from
                      executive narrative generation.
                    </li>
                    <li>
                      • Engineered a pure TypeScript forecasting engine modeling{' '}
                      <strong className="text-white">deal-age decay curves, rep win-rate calibration, and ramped quota capacity</strong>{' '}
                      across regional territories with real-time What-If stress testing.
                    </li>
                    <li>
                      • Designed an executive dark-mode telemetry UI featuring inline deal-age decay
                      bars, static-vs-adjusted value diffs, and a slide-over Deal Inspector to surface
                      stalled &ldquo;zombie&rdquo; deals (&gt;1.5x median cycle) in under 2 seconds.
                    </li>
                  </ul>
                </div>

                <div className="rounded-[16px] bg-[#6366F1]/[0.08] p-5 ring-1 ring-inset ring-[#6366F1]/25">
                  <h3 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                    Interview &amp; College Essay Talking Point
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#F4F4F5]">
                    Emphasize <strong className="text-white">why you refused to let the LLM do arithmetic</strong>.
                    Admissions committees and hiring managers at top tech/fintech firms love hearing
                    that you understood the failure modes of generative AI in financial forecasting
                    and engineered a deterministic guardrail around it.
                  </p>
                </div>
              </div>
            )}

            {/* Slide 7: AI Vibe-Coding Prompts */}
            {activeSlideId === 'prompts' && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6366F1]/15 text-[#6366F1] ring-1 ring-inset ring-[#6366F1]/30">
                    <Code2 className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                      Slide 7 of 8 · Exact Build Sequence
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      AI Vibe-Coding Prompt Runway
                    </h2>
                  </div>
                </div>

                <p className="text-[13px] text-[#A1A1AA]">
                  Click any prompt block below to inspect or copy the exact sequential prompts from{' '}
                  <code className="font-telemetry text-[#F4F4F5]">prompts.md</code> used to build
                  Tiers 1–3.
                </p>

                <div className="space-y-2.5">
                  {VIBE_CODING_PROMPTS.map((item) => {
                    const isOpen = expandedPromptId === item.id;
                    const isCopied = copiedPromptId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-[14px] bg-white/[0.03] ring-1 ring-inset ring-white/[0.07]"
                      >
                        <div className="flex items-center justify-between gap-3 px-4 py-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPromptId(isOpen ? null : item.id)
                            }
                            className="flex min-w-0 flex-1 items-center gap-3 text-left"
                          >
                            <span className="font-telemetry shrink-0 rounded-md bg-[#6366F1]/20 px-2 py-0.5 text-[11px] font-semibold text-[#A78BFA]">
                              {item.id}
                            </span>
                            <span className="truncate text-[13px] font-medium text-white">
                              {item.title}
                            </span>
                            <span className="hidden shrink-0 rounded-full bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-[#A1A1AA] sm:inline">
                              {item.tier}
                            </span>
                          </button>

                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleCopyPrompt(item.id, item.prompt)}
                              className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] px-2.5 py-1.5 text-[11px] font-medium text-[#F4F4F5] ring-1 ring-inset ring-white/[0.08] transition hover:bg-white/[0.10]"
                              title="Copy prompt"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                                  <span className="text-[#10B981]">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5 text-[#A1A1AA]" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedPromptId(isOpen ? null : item.id)
                              }
                              className="rounded-lg p-1.5 text-[#A1A1AA] hover:bg-white/[0.06] hover:text-white"
                              aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                            >
                              {isOpen ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="border-t border-white/[0.06] bg-[#060608] p-4">
                            <pre className="font-telemetry whitespace-pre-wrap text-[12px] leading-relaxed text-[#E4E4E7]">
                              {item.prompt}
                            </pre>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Slide 8: Further Enhancements */}
            {activeSlideId === 'enhancements' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#A78BFA]/15 text-[#A78BFA] ring-1 ring-inset ring-[#A78BFA]/30">
                    <Sparkles className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                      Slide 8 of 8 · Product Roadmap
                    </p>
                    <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-white">
                      Further Enhancements &amp; Enterprise Extensions
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {[
                    {
                      title: 'Live Salesforce & HubSpot OAuth Sync',
                      desc: 'Ingest OpportunityFieldHistory timestamps automatically so deal-age decay measures time-in-current-stage, not just total deal age.',
                    },
                    {
                      title: 'Monte Carlo Revenue Simulation',
                      desc: 'Run 10,000 probabilistic simulations on open deals to output P10 / P50 / P90 confidence intervals for the Board of Directors.',
                    },
                    {
                      title: 'Automated Slack / Teams Monday Bot',
                      desc: 'Deliver the AI Monday Morning CRO Briefing and top-3 slipping deal alerts directly to #revenue-leadership every Monday at 7:30 AM.',
                    },
                    {
                      title: 'Weekly Snapshot Accuracy Tracker',
                      desc: 'Compare Week-4 vs. Week-12 forecasts stored in Supabase to measure whether the AI Commit beat human rep judgment over time.',
                    },
                    {
                      title: 'Attrition & Hiring Plan Modeling',
                      desc: 'Factor historical AE turnover and recruiting lead time (45–60 days) into multi-quarter capacity planning.',
                    },
                    {
                      title: 'Multi-Threading & Email Activity Signals',
                      desc: 'Combine CRM stage age with calendar/email engagement velocity (Gong/Clari style) to detect ghosted champions even earlier.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]"
                    >
                      <h3 className="text-[14px] font-semibold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A1AA]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Slide Pagination Controls */}
          <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveSlideId(SLIDES[activeIndex - 1].id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.04] px-4 py-2 text-[13px] font-medium text-[#F4F4F5] ring-1 ring-inset ring-white/[0.07] transition hover:bg-white/[0.08] disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              Previous
            </button>

            <span className="font-telemetry text-[12px] text-[#A1A1AA]">
              Slide {activeSlide.number} / {SLIDES.length}
            </span>

            <button
              type="button"
              disabled={activeIndex === SLIDES.length - 1}
              onClick={() => setActiveSlideId(SLIDES[activeIndex + 1].id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6366F1] px-4 py-2 text-[13px] font-medium text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.45)] transition hover:bg-[#5558E6] disabled:pointer-events-none disabled:opacity-35 disabled:shadow-none"
            >
              Next Slide
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

