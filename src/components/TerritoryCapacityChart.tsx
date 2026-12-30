import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { RegionalCapacitySummary } from '../types/crm';
import { formatCurrencyCompact, formatCurrencyFull } from '../utils/formatters';

interface TerritoryCapacityChartProps {
  regions: RegionalCapacitySummary[];
}

interface TooltipEntry {
  name?: string;
  value?: number;
  color?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  label?: string;
  payload?: TooltipEntry[];
}

function TerritoryTooltip({ active, label, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="glass-overlay rounded-xl px-4 py-3 ring-1 ring-inset ring-white/[0.10]">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
        {label} Region
      </p>
      <div className="space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-5 text-[12px]">
            <span className="flex items-center gap-2 text-[#A1A1AA]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-telemetry font-medium text-white">
              {formatCurrencyFull(entry.value ?? 0)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TerritoryCapacityChart({ regions }: TerritoryCapacityChartProps) {
  const chartData = regions.map((r) => ({
    office: r.regional_office,
    'Raw Quota': r.total_raw_quota,
    'Ramped Quota': r.true_ramped_quota,
    'Forecasted (Won+Commit)': r.forecasted_revenue,
  }));

  return (
    <div className="flex h-full flex-col rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white">
            Territory Quota-Capacity
          </h2>
          <p className="mt-1 text-[13px] text-[#A1A1AA]">
            Raw vs. True Ramped Quota against Forecasted Revenue
          </p>
        </div>
      </div>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }} barGap={6}>
            <XAxis
              dataKey="office"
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
              width={60}
            />
            <Tooltip
              content={<TerritoryTooltip />}
              cursor={{ fill: 'rgba(255, 255, 255, 0.03)' }}
            />
            <Bar
              dataKey="Raw Quota"
              fill="rgba(255, 255, 255, 0.14)"
              radius={[6, 6, 0, 0]}
              maxBarSize={22}
            />
            <Bar
              dataKey="Ramped Quota"
              fill="#22D3EE"
              radius={[6, 6, 0, 0]}
              maxBarSize={22}
            />
            <Bar
              dataKey="Forecasted (Won+Commit)"
              fill="#10B981"
              radius={[6, 6, 0, 0]}
              maxBarSize={22}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Compact Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-4 pt-2 text-[11px] text-[#A1A1AA]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          Raw Quota
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
          Ramped Quota
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          Forecasted
        </span>
      </div>
    </div>
  );
}

