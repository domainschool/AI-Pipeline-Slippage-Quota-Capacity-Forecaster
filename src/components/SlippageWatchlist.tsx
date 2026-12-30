import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpDown,
  CheckCircle2,
  Clock,
  Search,
} from 'lucide-react';
import type { ForecastBucket, ScoredOpportunity } from '../types/crm';
import { formatCurrencyFull, formatPercent } from '../utils/formatters';

interface SlippageWatchlistProps {
  opportunities: ScoredOpportunity[];
  selectedDealId: string | null;
  onSelectDeal: (opportunityId: string) => void;
  title?: string;
}

type SortKey =
  | 'slippage_risk_score'
  | 'current_deal_age'
  | 'close_value'
  | 'adjusted_expected_value';

type BucketFilter = 'All' | ForecastBucket;

const BUCKET_FILTERS: BucketFilter[] = ['All', 'At-Risk', 'Best Case', 'Commit'];

function RiskBadge({
  bucket,
  score,
}: {
  bucket: ForecastBucket;
  score: number;
}) {
  if (bucket === 'At-Risk') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F43F5E]/15 px-2.5 py-1 text-[11px] font-semibold text-[#F43F5E] ring-1 ring-inset ring-[#F43F5E]/30">
        <AlertTriangle className="h-3 w-3" strokeWidth={1.75} />
        <span>At-Risk</span>
        <span className="font-telemetry ml-0.5 text-[11px]">{score}/100</span>
      </span>
    );
  }
  if (bucket === 'Best Case') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B]/15 px-2.5 py-1 text-[11px] font-semibold text-[#F59E0B] ring-1 ring-inset ring-[#F59E0B]/30">
        <Clock className="h-3 w-3" strokeWidth={1.75} />
        <span>Best Case</span>
        <span className="font-telemetry ml-0.5 text-[11px]">{score}/100</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-2.5 py-1 text-[11px] font-semibold text-[#10B981] ring-1 ring-inset ring-[#10B981]/30">
      <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} />
      <span>Commit</span>
      <span className="font-telemetry ml-0.5 text-[11px]">{score}/100</span>
    </span>
  );
}

/**
 * Signature Component 1: Deal-Age Decay Bar (Inline Slippage Telemetry)
 */
function DealAgeDecayBar({
  age,
  median,
  ageRatio,
  decayFactor,
  isSelected,
}: {
  age: number;
  median: number;
  ageRatio: number;
  decayFactor: number;
  isSelected: boolean;
}) {
  const maxScaleDays = Math.max(median * 2.5, 110);
  const fillPct = Math.min(100, Math.round((age / maxScaleDays) * 100));
  const medianTickPct = Math.min(90, Math.round((median / maxScaleDays) * 100));

  const barColor =
    ageRatio > 1.5
      ? 'bg-[#F43F5E] animate-slippage-pulse'
      : ageRatio > 1.0
        ? 'bg-[#F59E0B]'
        : 'bg-[#10B981]';

  const decayPct = Math.round((1 - decayFactor) * 100);

  return (
    <div
      className="group relative flex items-center gap-3"
      title={
        decayPct > 0
          ? `-${decayPct}% probability decay applied (${age}d vs ${median}d median)`
          : `Healthy velocity (${age}d vs ${median}d median)`
      }
    >
      <div
        className={`relative h-2 w-[120px] shrink-0 overflow-hidden rounded-full bg-white/[0.08] ${
          isSelected ? 'ring-1 ring-[#6366F1]/50' : ''
        }`}
      >
        <div
          className={`h-full rounded-full opacity-90 transition-all duration-200 ${barColor}`}
          style={{ width: `${fillPct}%` }}
        />
        {/* Median Sales Cycle Tick Mark */}
        <div
          className="absolute top-0 h-full w-[1.5px] bg-white/60"
          style={{ left: `${medianTickPct}%` }}
        />
      </div>
      <span className="font-telemetry whitespace-nowrap text-[12px] text-[#A1A1AA]">
        <span className={ageRatio > 1.5 ? 'font-semibold text-[#F43F5E]' : 'text-[#F4F4F5]'}>
          {age}d
        </span>
        <span className="text-[#52525B]"> / {median}d avg</span>
      </span>
    </div>
  );
}

/**
 * Signature Component 2: Static vs. AI-Adjusted Value Diff Cell
 */
function ValueDiffCell({
  staticValue,
  adjustedValue,
  deltaPercent,
  repWinRate,
  decayFactor,
  isSelected,
}: {
  staticValue: number;
  adjustedValue: number;
  deltaPercent: number;
  repWinRate: number;
  decayFactor: number;
  isSelected: boolean;
}) {
  return (
    <div className="group relative inline-flex flex-col items-end">
      <span className="font-telemetry text-[11px] text-[#52525B] line-through">
        {formatCurrencyFull(staticValue)}
      </span>
      <div className="mt-0.5 flex items-center gap-1.5">
        <span
          className={`font-telemetry text-[14px] font-semibold ${
            isSelected ? 'text-white' : 'text-[#F4F4F5]'
          }`}
        >
          {formatCurrencyFull(adjustedValue)}
        </span>
        <span className="font-telemetry rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-[#A1A1AA]">
          {deltaPercent}%
        </span>
      </div>

      {/* Hover Breakdown Popover */}
      <div className="glass-overlay pointer-events-none absolute right-0 top-full z-20 mt-2 hidden w-56 rounded-xl p-3 text-left ring-1 ring-inset ring-white/[0.12] group-hover:block">
        <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#A78BFA]">
          AI Calibration Breakdown
        </p>
        <div className="mt-2 space-y-1 text-[12px]">
          <div className="flex justify-between">
            <span className="text-[#A1A1AA]">Rep Win-Rate Factor</span>
            <span className="font-telemetry text-[#F4F4F5]">{formatPercent(repWinRate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#A1A1AA]">Age Decay Factor</span>
            <span className="font-telemetry text-[#F4F4F5]">{decayFactor.toFixed(2)}x</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SlippageWatchlist({
  opportunities,
  selectedDealId,
  onSelectDeal,
  title = 'Slippage Watchlist',
}: SlippageWatchlistProps) {
  const [bucketFilter, setBucketFilter] = useState<BucketFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('slippage_risk_score');
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (key: SortKey): void => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return opportunities
      .filter((opp) => {
        if (bucketFilter !== 'All' && opp.forecast_bucket !== bucketFilter) {
          return false;
        }
        if (q) {
          return (
            opp.account.toLowerCase().includes(q) ||
            opp.sales_agent.toLowerCase().includes(q) ||
            opp.product.toLowerCase().includes(q) ||
            opp.opportunity_id.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        const diff = a[sortKey] - b[sortKey];
        return sortAsc ? diff : -diff;
      });
  }, [opportunities, bucketFilter, searchQuery, sortKey, sortAsc]);

  return (
    <section className="rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
      {/* Header & Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white">
            {title}
          </h2>
          <p className="mt-1 text-[13px] text-[#A1A1AA]">
            Open pipeline ranked by deterministic slippage risk. Click any row to inspect decay math.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A1A1AA]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search account, rep..."
              className="w-48 rounded-xl bg-white/[0.04] py-2 pl-9 pr-3 text-[13px] text-[#F4F4F5] placeholder-[#52525B] ring-1 ring-inset ring-white/[0.07] focus:outline-none focus:ring-[#6366F1]/60"
            />
          </div>

          {/* Risk Bucket Filter Pills */}
          <div className="inline-flex items-center gap-1 rounded-xl bg-white/[0.03] p-1 ring-1 ring-inset ring-white/[0.06]">
            {BUCKET_FILTERS.map((bucket) => {
              const active = bucketFilter === bucket;
              const isCritical = bucket === 'At-Risk' && active;
              return (
                <button
                  key={bucket}
                  type="button"
                  onClick={() => setBucketFilter(bucket)}
                  className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-all ${
                    isCritical
                      ? 'bg-[#F43F5E] text-white shadow-[0_0_40px_-8px_rgba(244,63,94,0.45)]'
                      : active
                        ? 'bg-[#6366F1] text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.45)]'
                        : 'text-[#A1A1AA] shadow-none hover:bg-white/[0.05] hover:text-[#F4F4F5]'
                  }`}
                >
                  {bucket}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.06] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
              <th className="px-5 py-3">Account &amp; Product</th>
              <th className="px-5 py-3">Sales Rep</th>
              <th className="px-5 py-3">Stage</th>
              <th className="px-5 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('current_deal_age')}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Deal-Age Decay
                  <ArrowUpDown className="h-3 w-3" strokeWidth={1.5} />
                </button>
              </th>
              <th className="px-5 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('adjusted_expected_value')}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Static vs. AI-Adjusted
                  <ArrowUpDown className="h-3 w-3" strokeWidth={1.5} />
                </button>
              </th>
              <th className="px-5 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('slippage_risk_score')}
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Risk Tier
                  <ArrowUpDown className="h-3 w-3" strokeWidth={1.5} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-[13px] text-[#A1A1AA]">
                  No open opportunities match the current telemetry filters.
                </td>
              </tr>
            ) : (
              filtered.map((opp) => {
                const isSelected = opp.opportunity_id === selectedDealId;
                return (
                  <tr
                    key={opp.opportunity_id}
                    onClick={() => onSelectDeal(opp.opportunity_id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#6366F1]/[0.10] shadow-[0_0_40px_-8px_rgba(99,102,241,0.35)]'
                        : 'hover:bg-white/[0.06]'
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <p className="text-[14px] font-medium text-[#F4F4F5]">{opp.account}</p>
                      <p className="mt-0.5 text-[12px] text-[#A1A1AA]">
                        {opp.product} ·{' '}
                        <span className="font-telemetry text-[11px] text-[#52525B]">
                          {opp.opportunity_id}
                        </span>
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-[13px] text-[#F4F4F5]">{opp.sales_agent}</p>
                      <p className="mt-0.5 text-[11px] text-[#A1A1AA]">
                        {opp.regional_office} ·{' '}
                        <span className="font-telemetry">{opp.ramp_percentage}% ramped</span>
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#F4F4F5] ring-1 ring-inset ring-white/[0.08]">
                        {opp.deal_stage}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <DealAgeDecayBar
                        age={opp.current_deal_age}
                        median={opp.median_sales_cycle}
                        ageRatio={opp.age_ratio}
                        decayFactor={opp.decay_penalty_factor}
                        isSelected={isSelected}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <ValueDiffCell
                        staticValue={opp.close_value}
                        adjustedValue={opp.adjusted_expected_value}
                        deltaPercent={opp.value_delta_percent}
                        repWinRate={opp.rep_win_rate}
                        decayFactor={opp.decay_penalty_factor}
                        isSelected={isSelected}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <RiskBadge
                        bucket={opp.forecast_bucket}
                        score={opp.slippage_risk_score}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

