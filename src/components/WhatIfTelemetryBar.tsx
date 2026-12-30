import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { RegionalFilter } from '../types/crm';

interface WhatIfTelemetryBarProps {
  decayMultiplier: number;
  regionalFilter: RegionalFilter;
  excludeUnrampedReps: boolean;
  onDecayChange: (value: number) => void;
  onRegionalChange: (office: RegionalFilter) => void;
  onExcludeUnrampedChange: (exclude: boolean) => void;
  onReset: () => void;
}

const REGIONS: RegionalFilter[] = ['All', 'East', 'West', 'Central'];

export function WhatIfTelemetryBar({
  decayMultiplier,
  regionalFilter,
  excludeUnrampedReps,
  onDecayChange,
  onRegionalChange,
  onExcludeUnrampedChange,
  onReset,
}: WhatIfTelemetryBarProps) {
  const isModified =
    decayMultiplier !== 1.0 || regionalFilter !== 'All' || excludeUnrampedReps;

  return (
    <section
      aria-label="What-If Telemetry Controls"
      className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] bg-white/[0.04] px-6 py-4 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none"
    >
      {/* Left: Title + Regional Office Segmented Pills */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#6366F1]" strokeWidth={1.5} />
          <span>What-If Telemetry</span>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-xl bg-white/[0.03] p-1 ring-1 ring-inset ring-white/[0.06]"
          role="group"
          aria-label="Filter by Regional Office"
        >
          {REGIONS.map((office) => {
            const active = regionalFilter === office;
            return (
              <button
                key={office}
                type="button"
                onClick={() => onRegionalChange(office)}
                className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-all ${
                  active
                    ? 'bg-[#6366F1] text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.5)]'
                    : 'text-[#A1A1AA] shadow-none hover:bg-white/[0.05] hover:text-[#F4F4F5]'
                }`}
              >
                {office}
              </button>
            );
          })}
        </div>
      </div>

      {/* Center: Decay Penalty Multiplier Slider */}
      <div className="flex min-w-[240px] flex-1 items-center gap-4 sm:max-w-xs">
        <div className="flex flex-col">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#A1A1AA]">
            Decay Penalty
          </span>
          <span className="font-telemetry text-[13px] font-semibold text-white">
            {decayMultiplier.toFixed(2)}x
          </span>
        </div>
        <input
          type="range"
          min={0.5}
          max={2.0}
          step={0.05}
          value={decayMultiplier}
          onChange={(e) => onDecayChange(parseFloat(e.target.value))}
          className="telemetry-slider flex-1"
          aria-label="Decay Penalty Multiplier"
        />
      </div>

      {/* Right: Exclude Unramped Reps Toggle + Reset */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          role="switch"
          aria-checked={excludeUnrampedReps}
          onClick={() => onExcludeUnrampedChange(!excludeUnrampedReps)}
          className="flex items-center gap-3 rounded-xl px-2 py-1 text-[13px] font-medium text-[#F4F4F5] transition hover:bg-white/[0.04]"
        >
          <span
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
              excludeUnrampedReps
                ? 'bg-[#6366F1] shadow-[0_0_24px_rgba(99,102,241,0.55)]'
                : 'bg-white/[0.12]'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                excludeUnrampedReps ? 'translate-x-[18px]' : 'translate-x-[3px]'
              }`}
            />
          </span>
          <span className="text-[13px] text-[#F4F4F5]">Exclude Unramped Reps</span>
        </button>

        {isModified && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-[#A1A1AA] ring-1 ring-inset ring-white/[0.07] transition hover:bg-white/[0.07] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            Reset
          </button>
        )}
      </div>
    </section>
  );
}

