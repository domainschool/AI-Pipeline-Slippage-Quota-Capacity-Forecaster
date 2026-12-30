import { AlertCircle, CheckCircle2, Sparkles, X } from 'lucide-react';
import type { ForecastSummary } from '../types/crm';
import {
  formatCurrencyCompact,
  formatCurrencyFull,
  formatSignedCurrencyCompact,
} from '../utils/formatters';

interface CopilotDrawerProps {
  open: boolean;
  onClose: () => void;
  summary: ForecastSummary;
  onInspectDeal: (opportunityId: string) => void;
}

export function CopilotDrawer({
  open,
  onClose,
  summary,
  onInspectDeal,
}: CopilotDrawerProps) {
  if (!open) return null;

  const { kpis, scoredOpportunities, regionalCapacities } = summary;
  const topSlipping = scoredOpportunities.slice(0, 3);
  const worstRegion = [...regionalCapacities].sort(
    (a, b) => a.capacity_gap - b.capacity_gap
  )[0];

  const rampLoss = kpis.total_raw_quota - kpis.quarterly_target;
  const isCapacityProblem = rampLoss > Math.abs(kpis.total_capacity_gap) * 0.5;

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/50 backdrop-blur-sm">
      <div
        className="glass-overlay flex h-full w-full max-w-[420px] flex-col justify-between overflow-y-auto p-8 ring-1 ring-inset ring-white/[0.08]"
        role="dialog"
        aria-label="AI RevOps Copilot Briefing"
      >
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A78BFA]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA] ring-1 ring-inset ring-[#A78BFA]/30">
                <Sparkles className="h-3 w-3" strokeWidth={1.5} />
                AI RevOps Copilot
              </div>
              <h2 className="mt-2 text-[20px] font-semibold tracking-[-0.03em] text-white">
                Monday Morning CRO Briefing
              </h2>
              <p className="mt-1 text-[12px] text-[#A1A1AA]">
                Synthesized strictly from deterministic JSON telemetry (zero LLM arithmetic).
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-white/[0.05] p-2 text-[#A1A1AA] ring-1 ring-inset ring-white/[0.08] transition hover:bg-white/[0.09] hover:text-white"
              aria-label="Close Copilot Briefing"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* 3-Bullet Executive Summary */}
          <div className="mt-6 rounded-[16px] bg-white/[0.04] p-5 ring-1 ring-inset ring-white/[0.07]">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
              Executive Summary
            </h3>
            <ul className="mt-3 space-y-3 text-[13px] leading-relaxed text-[#F4F4F5]">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981]" />
                <span>
                  Closed-Won + AI Commit projects{' '}
                  <span className="font-telemetry font-semibold text-white">
                    {formatCurrencyCompact(kpis.forecasted_revenue)}
                  </span>{' '}
                  against a ramped target of{' '}
                  <span className="font-telemetry font-semibold text-white">
                    {formatCurrencyCompact(kpis.quarterly_target)}
                  </span>{' '}
                  ({formatSignedCurrencyCompact(kpis.total_capacity_gap)}).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F43F5E]" />
                <span>
                  <span className="font-telemetry font-semibold text-[#F43F5E]">
                    {kpis.zombie_deal_count} zombie deals
                  </span>{' '}
                  exceed 1.5x the{' '}
                  <span className="font-telemetry">{kpis.median_sales_cycle}d</span> median
                  cycle, putting{' '}
                  <span className="font-telemetry font-semibold text-[#F43F5E]">
                    {formatCurrencyCompact(kpis.at_risk_pipeline)}
                  </span>{' '}
                  of adjusted pipeline at high slippage risk.
                </span>
              </li>
              {worstRegion && (
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F59E0B]" />
                  <span>
                    <span className="font-semibold text-white">
                      {worstRegion.regional_office}
                    </span>{' '}
                    carries the steepest regional deficit at{' '}
                    <span className="font-telemetry font-semibold text-[#F43F5E]">
                      {formatSignedCurrencyCompact(worstRegion.capacity_gap)}
                    </span>{' '}
                    with {worstRegion.ramped_rep_count}/{worstRegion.rep_count} fully ramped reps.
                  </span>
                </li>
              )}
            </ul>
          </div>

          {/* Capacity Alert */}
          <div className="mt-5 rounded-[16px] bg-[#F59E0B]/[0.07] p-5 ring-1 ring-inset ring-[#F59E0B]/20">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F59E0B]">
              <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
              Capacity Diagnosis
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-[#F4F4F5]">
              {isCapacityProblem ? (
                <>
                  <strong>Hiring &amp; Ramp Bottleneck:</strong>{' '}
                  <span className="font-telemetry text-white">
                    {formatCurrencyCompact(rampLoss)}
                  </span>{' '}
                  of raw quota is currently offline due to unramped headcount. Prioritize
                  enablement acceleration alongside late-stage deal rescue.
                </>
              ) : (
                <>
                  <strong>Pipeline Velocity Bottleneck:</strong> Ramped capacity is largely
                  online, but late-stage deal-age decay is eroding Commit coverage. Enforce
                  mutual action plans on stalled Engaging deals.
                </>
              )}
            </p>
          </div>

          {/* Top 3 Deal Rescue Actions */}
          <div className="mt-5">
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
              Top 3 Deal Rescue Actions
            </h3>
            <div className="space-y-2.5">
              {topSlipping.map((deal) => (
                <button
                  key={deal.opportunity_id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onInspectDeal(deal.opportunity_id);
                  }}
                  className="w-full rounded-[14px] bg-white/[0.04] p-4 text-left ring-1 ring-inset ring-white/[0.07] transition hover:bg-white/[0.07]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-white">
                      {deal.account}
                    </span>
                    <span className="font-telemetry text-[11px] font-semibold text-[#F43F5E]">
                      Risk {deal.slippage_risk_score}/100
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-[#A1A1AA]">
                    {deal.sales_agent} ·{' '}
                    <span className="font-telemetry text-[#F4F4F5]">
                      {deal.current_deal_age}d
                    </span>{' '}
                    old · CRM{' '}
                    <span className="font-telemetry">
                      {formatCurrencyFull(deal.close_value)}
                    </span>
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-[11px] text-[#A1A1AA] ring-1 ring-inset ring-white/[0.06]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" strokeWidth={1.5} />
          <span>MVP 1 deterministic brief active. Tier 2 unlocks live Gemini/OpenAI streaming.</span>
        </div>
      </div>
    </div>
  );
}

