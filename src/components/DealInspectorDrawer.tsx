import { useState } from 'react';
import { Check, Copy, Mail, Sparkles, X } from 'lucide-react';
import type { ScoredOpportunity } from '../types/crm';
import { formatCurrencyFull, formatPercent } from '../utils/formatters';

interface DealInspectorDrawerProps {
  deal: ScoredOpportunity | null;
  onClose: () => void;
}

export function DealInspectorDrawer({ deal, onClose }: DealInspectorDrawerProps) {
  const [showDraft, setShowDraft] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!deal) return null;

  const emailDraft = `Subject: Quick check-in on ${deal.account} (${deal.opportunity_id})

Hi ${deal.sales_agent.split(' ')[0]},

Looking at our Q3 telemetry, ${deal.account} (${formatCurrencyFull(deal.close_value)}) has been open for ${deal.current_deal_age} days—which is ${deal.age_ratio.toFixed(1)}x our ${deal.median_sales_cycle}-day median sales cycle.

Before Monday's forecast call, can you share:
1. Who is the economic buyer and when was our last verified touchpoint?
2. What specific procurement or technical blocker is holding this in ${deal.deal_stage}?
3. Is this a realistic Q3 close, or should we re-forecast it to Q4?

Thanks,
CRO / RevOps`;

  const handleCopy = (): void => {
    void navigator.clipboard.writeText(emailDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/50 backdrop-blur-sm">
      <div
        className="glass-overlay flex h-full w-full max-w-[420px] flex-col justify-between overflow-y-auto p-8 ring-1 ring-inset ring-white/[0.08]"
        role="dialog"
        aria-label="Deal Inspector Drawer"
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                Deal Inspector · {deal.opportunity_id}
              </p>
              <h2 className="mt-1 text-[20px] font-semibold tracking-[-0.03em] text-white">
                {deal.account}
              </h2>
              <p className="mt-1 text-[13px] text-[#A1A1AA]">
                {deal.product} · {deal.sales_agent} ({deal.regional_office})
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-white/[0.05] p-2 text-[#A1A1AA] ring-1 ring-inset ring-white/[0.08] transition hover:bg-white/[0.09] hover:text-white"
              aria-label="Close Deal Inspector"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Value Comparison Card */}
          <div className="mt-6 rounded-[16px] bg-white/[0.04] p-5 ring-1 ring-inset ring-white/[0.07]">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                AI-Adjusted Value
              </span>
              <span className="font-telemetry text-[12px] text-[#52525B] line-through">
                CRM: {formatCurrencyFull(deal.close_value)}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-telemetry text-[32px] font-semibold tracking-[-0.04em] text-white">
                {formatCurrencyFull(deal.adjusted_expected_value)}
              </span>
              <span className="font-telemetry rounded-full bg-[#F43F5E]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F43F5E]">
                {deal.value_delta_percent}%
              </span>
            </div>
          </div>

          {/* Deterministic Decay Math Breakdown */}
          <div className="mt-6 space-y-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
              Deterministic Scoring Factors
            </h3>

            <div className="space-y-2.5 rounded-[16px] bg-white/[0.03] p-4 ring-1 ring-inset ring-white/[0.06]">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#A1A1AA]">Slippage Risk Score</span>
                <span
                  className={`font-telemetry font-semibold ${
                    deal.slippage_risk_score > 65
                      ? 'text-[#F43F5E]'
                      : deal.slippage_risk_score >= 30
                        ? 'text-[#F59E0B]'
                        : 'text-[#10B981]'
                  }`}
                >
                  {deal.slippage_risk_score} / 100 ({deal.forecast_bucket})
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#A1A1AA]">Deal Age vs. Median</span>
                <span className="font-telemetry text-[#F4F4F5]">
                  {deal.current_deal_age}d / {deal.median_sales_cycle}d ({deal.age_ratio}x)
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#A1A1AA]">Age Decay Multiplier</span>
                <span className="font-telemetry text-[#F4F4F5]">
                  {deal.decay_penalty_factor.toFixed(2)}x
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#A1A1AA]">Rep Historical Win Rate</span>
                <span className="font-telemetry text-[#F4F4F5]">
                  {formatPercent(deal.rep_win_rate)}
                </span>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <span className="text-[#A1A1AA]">Static Stage Probability</span>
                <span className="font-telemetry text-[#52525B]">
                  {formatPercent(deal.static_stage_probability)}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.06] pt-2.5 text-[13px]">
                <span className="font-medium text-[#F4F4F5]">AI-Adjusted Probability</span>
                <span className="font-telemetry font-semibold text-[#A78BFA]">
                  {formatPercent(deal.adjusted_probability)}
                </span>
              </div>
            </div>
          </div>

          {/* Rep Check-In Email Action */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowDraft((prev) => !prev)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-4 py-2.5 text-[13px] font-medium text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.45)] transition hover:bg-[#5558E6]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              <span>{showDraft ? 'Hide Rep Check-In Draft' : 'Draft Rep Check-In Email'}</span>
            </button>

            {showDraft && (
              <div className="mt-4 rounded-[16px] bg-white/[0.04] p-4 ring-1 ring-inset ring-white/[0.08]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
                    <Sparkles className="h-3 w-3" strokeWidth={1.5} />
                    MVP 1 Telemetry Draft
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-2 py-1 text-[11px] font-medium text-[#F4F4F5] hover:bg-white/[0.10]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#10B981]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-[12px] leading-relaxed text-[#F4F4F5]">
                  {emailDraft}
                </pre>
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-[11px] text-[#52525B]">
          Tier 2 connects this drawer to a live LLM endpoint using pre-calculated JSON telemetry.
        </p>
      </div>
    </div>
  );
}

