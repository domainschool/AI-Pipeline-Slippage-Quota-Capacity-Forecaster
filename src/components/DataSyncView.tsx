import { CheckCircle2, Database, UploadCloud } from 'lucide-react';
import {
  DEFAULT_REFERENCE_DATE,
  REP_QUOTAS,
  REP_RAMP_SCHEDULES,
  SALES_PIPELINE,
  SALES_TEAMS,
} from '../data/mockCrmData';

export function DataSyncView() {
  const tables = [
    {
      name: 'sales_pipeline',
      rows: SALES_PIPELINE.length,
      description: 'Maven CRM opportunities (Won, Lost, Engaging, Prospecting)',
    },
    {
      name: 'sales_teams',
      rows: SALES_TEAMS.length,
      description: 'Sales agents mapped to managers and regional offices',
    },
    {
      name: 'rep_quotas',
      rows: REP_QUOTAS.length,
      description: 'Synthetic quarterly revenue targets per sales agent',
    },
    {
      name: 'rep_ramp_schedules',
      rows: REP_RAMP_SCHEDULES.length,
      description: 'Hire dates and monthly ramp percentages (0%–100%)',
    },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[18px] font-medium tracking-[-0.02em] text-white">
              Maven CRM Dataset &amp; Schema Verification
            </h2>
            <p className="mt-1 text-[13px] text-[#A1A1AA]">
              Active deterministic snapshot as of{' '}
              <span className="font-telemetry text-[#F4F4F5]">{DEFAULT_REFERENCE_DATE}</span>.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#10B981] ring-1 ring-inset ring-[#10B981]/30">
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.5} />
            Tier 1 Local Dataset Active
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tables.map((t) => (
            <div
              key={t.name}
              className="rounded-[16px] bg-white/[0.03] p-5 ring-1 ring-inset ring-white/[0.07]"
            >
              <div className="flex items-center justify-between">
                <span className="font-telemetry text-[12px] font-medium text-[#22D3EE]">
                  {t.name}
                </span>
                <Database className="h-4 w-4 text-[#A1A1AA]" strokeWidth={1.5} />
              </div>
              <p className="font-telemetry mt-3 text-[28px] font-semibold tracking-[-0.04em] text-white">
                {t.rows}
              </p>
              <p className="mt-1.5 text-[12px] text-[#A1A1AA]">{t.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[20px] bg-white/[0.04] p-8 ring-1 ring-inset ring-white/[0.07] backdrop-blur-xl shadow-none">
        <div className="flex items-center gap-3">
          <UploadCloud className="h-5 w-5 text-[#6366F1]" strokeWidth={1.5} />
          <h3 className="text-[16px] font-medium text-white">
            Live CSV Ingestion (Scheduled for Tier 2)
          </h3>
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
          After MVP 1 verification, Tier 2 will unlock drag-and-drop CSV upload for{' '}
          <code className="font-telemetry text-[#F4F4F5]">sales_pipeline.csv</code> and{' '}
          <code className="font-telemetry text-[#F4F4F5]">sales_teams.csv</code> with
          shimmer loading skeletons and server-side LLM Copilot briefings.
        </p>
      </section>
    </div>
  );
}

