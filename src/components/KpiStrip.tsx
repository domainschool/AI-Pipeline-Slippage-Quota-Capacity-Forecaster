import { ArrowDownRight, ArrowUpRight, ShieldCheck, Target, TrendingUp } from 'lucide-react';
import type { ForecastKPIs } from '../types/crm';
import {
  formatCurrencyCompact,
  formatSignedCurrencyCompact,
} from '../utils/formatters';

interface KpiStripProps {
  kpis: ForecastKPIs;
}

export function KpiStrip({ kpis }: KpiStripProps) {
  const isDeficit = kpis.total_capacity_gap < 0;
  const commitVsStaticPct =
    kpis.static_open_pipeline > 0
      ? Math.round(
          ((kpis.ai_adjusted_commit - kpis.static_open_pipeline) /
            kpis.static_open_pipeline) *
            100
        )
      : 0;
  const attainmentPct =
    kpis.quarterly_target > 0
      ? Math.round((kpis.closed_won / kpis.quarterly_target) * 100)
      : 0;

  return (
    <section
      aria-label="Executive Forecast KPIs"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5"
    >
      {/* 1. Quarterly Target (True Ramped) */}
      <div className="rounded-[20px] bg-white/[0.04] p-6 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none transition-colors hover:bg-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
            Ramped Target
          </span>
          <Target className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.5} />
        </div>
        <p className="font-telemetry mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.04em] text-white">
          {formatCurrencyCompact(kpis.quarterly_target)}
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#A1A1AA]">
          <span>Raw Quota:</span>
          <span className="font-telemetry text-[#F4F4F5]">
            {formatCurrencyCompact(kpis.total_raw_quota)}
          </span>
        </p>
      </div>

      {/* 2. Closed-Won */}
      <div className="rounded-[20px] bg-white/[0.04] p-6 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none transition-colors hover:bg-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
            Closed-Won
          </span>
          <ShieldCheck className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
        </div>
        <p className="font-telemetry mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.04em] text-[#10B981]">
          {formatCurrencyCompact(kpis.closed_won)}
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#A1A1AA]">
          <span className="font-telemetry text-[#10B981]">{attainmentPct}%</span>
          <span>of ramped target banked</span>
        </p>
      </div>

      {/* 3. AI-Adjusted Commit */}
      <div className="rounded-[20px] bg-white/[0.04] p-6 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none transition-colors hover:bg-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
            AI-Adjusted Commit
          </span>
          <span className="font-telemetry rounded-full bg-[#A78BFA]/15 px-2 py-0.5 text-[10px] font-semibold text-[#A78BFA] ring-1 ring-inset ring-[#A78BFA]/30">
            {commitVsStaticPct}% vs CRM
          </span>
        </div>
        <p className="font-telemetry mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.04em] text-white">
          {formatCurrencyCompact(kpis.ai_adjusted_commit)}
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#A1A1AA]">
          <span>Static Open:</span>
          <span className="font-telemetry text-[#52525B] line-through">
            {formatCurrencyCompact(kpis.static_open_pipeline)}
          </span>
        </p>
      </div>

      {/* 4. Best Case Upside */}
      <div className="rounded-[20px] bg-white/[0.04] p-6 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none transition-colors hover:bg-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
            Best Case Upside
          </span>
          <TrendingUp className="h-4 w-4 text-[#F59E0B]" strokeWidth={1.5} />
        </div>
        <p className="font-telemetry mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.04em] text-[#F59E0B]">
          {formatCurrencyCompact(kpis.best_case_upside)}
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#A1A1AA]">
          <span>At-Risk Slipped:</span>
          <span className="font-telemetry text-[#F43F5E]">
            {formatCurrencyCompact(kpis.at_risk_pipeline)}
          </span>
        </p>
      </div>

      {/* 5. Ramped Capacity Gap */}
      <div className="rounded-[20px] bg-white/[0.04] p-6 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none transition-colors hover:bg-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
            Capacity Gap
          </span>
          {isDeficit ? (
            <ArrowDownRight className="h-4 w-4 text-[#F43F5E]" strokeWidth={1.5} />
          ) : (
            <ArrowUpRight className="h-4 w-4 text-[#10B981]" strokeWidth={1.5} />
          )}
        </div>
        <p
          className={`font-telemetry mt-3 text-[34px] font-semibold leading-[1.1] tracking-[-0.04em] ${
            isDeficit ? 'text-[#F43F5E]' : 'text-[#10B981]'
          }`}
        >
          {formatSignedCurrencyCompact(kpis.total_capacity_gap)}
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#A1A1AA]">
          <span>Forecast (Won+Commit):</span>
          <span className="font-telemetry text-[#F4F4F5]">
            {formatCurrencyCompact(kpis.forecasted_revenue)}
          </span>
        </p>
      </div>
    </section>
  );
}

