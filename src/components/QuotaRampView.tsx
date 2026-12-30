import type { RegionalCapacitySummary, RepBenchmark } from '../types/crm';
import {
  formatCurrencyFull,
  formatPercent,
  formatSignedCurrencyCompact,
} from '../utils/formatters';

interface QuotaRampViewProps {
  regions: RegionalCapacitySummary[];
  reps: RepBenchmark[];
}

export function QuotaRampView({ regions, reps }: QuotaRampViewProps) {
  return (
    <div className="space-y-8">
      {/* Regional Capacity Matrix */}
      <section className="rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
        <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white">
          Regional Quota-Capacity Matrix
        </h2>
        <p className="mt-1 text-[13px] text-[#A1A1AA]">
          Comparing raw headcount quota against true ramped capacity and forecasted revenue.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                <th className="px-5 py-3">Regional Office</th>
                <th className="px-5 py-3">Ramped Reps</th>
                <th className="px-5 py-3 text-right">Raw Quota</th>
                <th className="px-5 py-3 text-right">True Ramped Quota</th>
                <th className="px-5 py-3 text-right">Forecast (Won + Commit)</th>
                <th className="px-5 py-3 text-right">Capacity Gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {regions.map((r) => {
                const isDeficit = r.capacity_gap < 0;
                return (
                  <tr key={r.regional_office} className="hover:bg-white/[0.05]">
                    <td className="px-5 py-3.5 text-[14px] font-medium text-white">
                      {r.regional_office}
                    </td>
                    <td className="font-telemetry px-5 py-3.5 text-[13px] text-[#F4F4F5]">
                      {r.ramped_rep_count} / {r.rep_count}
                    </td>
                    <td className="font-telemetry px-5 py-3.5 text-right text-[13px] text-[#A1A1AA]">
                      {formatCurrencyFull(r.total_raw_quota)}
                    </td>
                    <td className="font-telemetry px-5 py-3.5 text-right text-[13px] font-medium text-[#22D3EE]">
                      {formatCurrencyFull(r.true_ramped_quota)}
                    </td>
                    <td className="font-telemetry px-5 py-3.5 text-right text-[13px] font-medium text-[#10B981]">
                      {formatCurrencyFull(r.forecasted_revenue)}
                    </td>
                    <td
                      className={`font-telemetry px-5 py-3.5 text-right text-[13px] font-semibold ${
                        isDeficit ? 'text-[#F43F5E]' : 'text-[#10B981]'
                      }`}
                    >
                      {formatSignedCurrencyCompact(r.capacity_gap)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Rep Ramp & Calibration Table */}
      <section className="rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
        <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white">
          Rep Ramp &amp; Optimism Calibration
        </h2>
        <p className="mt-1 text-[13px] text-[#A1A1AA]">
          Historical win rates and ramp curves applied to each sales agent&apos;s open pipeline.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
                <th className="px-5 py-3">Sales Agent</th>
                <th className="px-5 py-3">Office</th>
                <th className="px-5 py-3 text-right">Ramp %</th>
                <th className="px-5 py-3 text-right">Historical Win Rate</th>
                <th className="px-5 py-3 text-right">Ramped Quota</th>
                <th className="px-5 py-3 text-right">Closed-Won</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {reps.map((rep) => (
                <tr key={rep.sales_agent} className="hover:bg-white/[0.05]">
                  <td className="px-5 py-3.5">
                    <p className="text-[14px] font-medium text-white">{rep.sales_agent}</p>
                    <p className="text-[12px] text-[#A1A1AA]">Mgr: {rep.manager}</p>
                  </td>
                  <td className="px-5 py-3.5 text-[13px] text-[#F4F4F5]">
                    {rep.regional_office}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span
                      className={`font-telemetry rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        rep.ramp_percentage === 100
                          ? 'bg-[#10B981]/15 text-[#10B981]'
                          : rep.ramp_percentage > 0
                            ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
                            : 'bg-[#F43F5E]/15 text-[#F43F5E]'
                      }`}
                    >
                      {rep.ramp_percentage}%
                    </span>
                  </td>
                  <td className="font-telemetry px-5 py-3.5 text-right text-[13px] text-[#F4F4F5]">
                    {formatPercent(rep.historical_win_rate)}{' '}
                    <span className="text-[11px] text-[#52525B]">
                      ({rep.won_count}W/{rep.lost_count}L)
                    </span>
                  </td>
                  <td className="font-telemetry px-5 py-3.5 text-right text-[13px] text-[#22D3EE]">
                    {formatCurrencyFull(rep.ramped_quota)}
                  </td>
                  <td className="font-telemetry px-5 py-3.5 text-right text-[13px] font-medium text-[#10B981]">
                    {formatCurrencyFull(rep.closed_won_value)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

