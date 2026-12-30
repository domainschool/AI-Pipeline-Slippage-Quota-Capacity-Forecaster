import {
  Bar,
  BarChart,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ForecastKPIs } from '../types/crm';
import { formatCurrencyCompact, formatCurrencyFull } from '../utils/formatters';

interface ForecastWaterfallChartProps {
  kpis: ForecastKPIs;
}

interface WaterfallDatum {
  name: string;
  base: number;
  value: number;
  fill: string;
  description: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: WaterfallDatum }>;
}

function WaterfallTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="glass-overlay rounded-xl px-4 py-3 ring-1 ring-inset ring-white/[0.10]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
        {item.name}
      </p>
      <p className="font-telemetry mt-1 text-[16px] font-semibold text-white">
        {formatCurrencyFull(item.value)}
      </p>
      <p className="mt-1 text-[12px] text-[#A1A1AA]">{item.description}</p>
    </div>
  );
}

export function ForecastWaterfallChart({ kpis }: ForecastWaterfallChartProps) {
  const gapAmount = Math.max(0, kpis.quarterly_target - kpis.forecasted_revenue);

  const data: WaterfallDatum[] = [
    {
      name: 'Closed-Won',
      base: 0,
      value: kpis.closed_won,
      fill: '#10B981',
      description: 'Banked Q3 revenue already signed.',
    },
    {
      name: 'AI Commit',
      base: kpis.closed_won,
      value: kpis.ai_adjusted_commit,
      fill: '#6366F1',
      description: 'Low-risk open pipeline (<30 slippage score).',
    },
    {
      name: 'Best Case',
      base: kpis.closed_won + kpis.ai_adjusted_commit,
      value: kpis.best_case_upside,
      fill: '#F59E0B',
      description: 'Moderate-risk upside (30–65 slippage score).',
    },
    {
      name: gapAmount > 0 ? 'Gap to Target' : 'Target Surplus',
      base:
        gapAmount > 0
          ? kpis.forecasted_revenue
          : kpis.quarterly_target,
      value:
        gapAmount > 0
          ? gapAmount
          : kpis.forecasted_revenue - kpis.quarterly_target,
      fill: gapAmount > 0 ? '#F43F5E' : '#22D3EE',
      description:
        gapAmount > 0
          ? 'Shortfall between Won + AI Commit and Ramped Target.'
          : 'Surplus above Ramped Target from Won + AI Commit.',
    },
  ];

  return (
    <div className="flex h-full flex-col rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white">
            Executive Forecast Waterfall
          </h2>
          <p className="mt-1 text-[13px] text-[#A1A1AA]">
            Trajectory from Closed-Won through decay-adjusted Commit &amp; Best Case vs. Ramped Target
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#A1A1AA] ring-1 ring-inset ring-white/[0.07]">
          <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
          <span>Target:</span>
          <span className="font-telemetry text-white">
            {formatCurrencyCompact(kpis.quarterly_target)}
          </span>
        </div>
      </div>

      <div className="h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 16, right: 16, left: 4, bottom: 4 }}>
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#A1A1AA', fontSize: 12, fontFamily: 'Inter, sans-serif' }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => formatCurrencyCompact(v)}
              tick={{ fill: '#A1A1AA', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}
              width={64}
            />
            <Tooltip
              content={<WaterfallTooltip />}
              cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }}
            />
            <ReferenceLine
              y={kpis.quarterly_target}
              stroke="#22D3EE"
              strokeDasharray="4 4"
              strokeOpacity={0.75}
            />
            <Bar dataKey="base" stackId="waterfall" fill="transparent" isAnimationActive={false} />
            <Bar dataKey="value" stackId="waterfall" radius={[8, 8, 8, 8]} maxBarSize={56}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} fillOpacity={0.9} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

