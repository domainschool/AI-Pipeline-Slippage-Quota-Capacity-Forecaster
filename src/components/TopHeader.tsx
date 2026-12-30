import { Calendar, Sparkles } from 'lucide-react';

interface TopHeaderProps {
  onOpenCopilot: () => void;
  copilotOpen: boolean;
}

export function TopHeader({ onOpenCopilot, copilotOpen }: TopHeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between bg-[#0A0A0A]/75 px-8 ring-1 ring-inset ring-white/[0.06] backdrop-blur-xl">
      <div className="flex min-w-0 items-center gap-4">
        <h1 className="truncate text-[18px] font-semibold tracking-[-0.03em] text-white">
          AI Pipeline-Slippage &amp; Quota-Capacity Forecaster
        </h1>

        <div className="hidden items-center gap-2.5 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] px-3 py-1 text-[12px] font-medium text-[#F4F4F5] ring-1 ring-inset ring-white/[0.07]">
            <Calendar className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.5} />
            <span className="font-telemetry">Q3 2026</span>
          </span>

          <span className="inline-flex items-center gap-2 rounded-full bg-[#10B981]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#10B981] ring-1 ring-inset ring-[#10B981]/25">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            Maven CRM Synced
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenCopilot}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-medium transition-all ${
            copilotOpen
              ? 'bg-[#6366F1] text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.6)]'
              : 'bg-[#6366F1] text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.45)] hover:bg-[#5558E6]'
          }`}
        >
          <Sparkles className="h-4 w-4" strokeWidth={1.5} />
          <span>AI Monday Briefing</span>
        </button>
      </div>
    </header>
  );
}

