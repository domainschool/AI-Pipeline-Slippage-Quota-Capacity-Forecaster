import { useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { CopilotDrawer } from './components/CopilotDrawer';
import { DataSyncView } from './components/DataSyncView';
import { DealInspectorDrawer } from './components/DealInspectorDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ForecastWaterfallChart } from './components/ForecastWaterfallChart';
import { KpiStrip } from './components/KpiStrip';
import { LeftNavRail } from './components/LeftNavRail';
import { QuotaRampView } from './components/QuotaRampView';
import { SlippageWatchlist } from './components/SlippageWatchlist';
import { TerritoryCapacityChart } from './components/TerritoryCapacityChart';
import { TopHeader } from './components/TopHeader';
import { WhatIfTelemetryBar } from './components/WhatIfTelemetryBar';
import { useForecastSimulation } from './hooks/useForecastSimulation';
import type { NavSection } from './types/crm';

function FlightDeckApp() {
  const [activeSection, setActiveSection] = useState<NavSection>('flight-deck');
  const [copilotOpen, setCopilotOpen] = useState(false);

  const {
    params,
    summary,
    selectedDeal,
    setDecayMultiplier,
    setRegionalFilter,
    setExcludeUnrampedReps,
    resetSimulation,
    selectDealById,
  } = useForecastSimulation();

  return (
    <div className="flight-deck-canvas flex min-h-screen text-[#F4F4F5]">
      <LeftNavRail
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        zombieCount={summary.kpis.zombie_deal_count}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          onOpenCopilot={() => {
            selectDealById(null);
            setCopilotOpen(true);
          }}
          copilotOpen={copilotOpen}
        />

        <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-8 p-8">
          {/* Band 1: Always-accessible What-If Telemetry Bar on analytical views */}
          {activeSection !== 'data-sync' && activeSection !== 'about' && (
            <WhatIfTelemetryBar
              decayMultiplier={params.decayMultiplier}
              regionalFilter={params.regionalFilter}
              excludeUnrampedReps={params.excludeUnrampedReps}
              onDecayChange={setDecayMultiplier}
              onRegionalChange={setRegionalFilter}
              onExcludeUnrampedChange={setExcludeUnrampedReps}
              onReset={resetSimulation}
            />
          )}

          {activeSection === 'flight-deck' && (
            <>
              {/* Band 2: 5-Column Executive KPI Strip */}
              <KpiStrip kpis={summary.kpis} />

              {/* Band 3: Split Visualization Deck (7 cols + 5 cols) */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ForecastWaterfallChart kpis={summary.kpis} />
                </div>
                <div className="lg:col-span-5">
                  <TerritoryCapacityChart regions={summary.regionalCapacities} />
                </div>
              </div>

              {/* Band 4: Slippage Watchlist */}
              <SlippageWatchlist
                opportunities={summary.scoredOpportunities}
                selectedDealId={selectedDeal?.opportunity_id ?? null}
                onSelectDeal={(id) => {
                  setCopilotOpen(false);
                  selectDealById(id);
                }}
              />
            </>
          )}

          {activeSection === 'watchlist' && (
            <SlippageWatchlist
              opportunities={summary.scoredOpportunities}
              selectedDealId={selectedDeal?.opportunity_id ?? null}
              onSelectDeal={(id) => {
                setCopilotOpen(false);
                selectDealById(id);
              }}
              title="Full-Screen Slippage Watchlist Triage"
            />
          )}

          {activeSection === 'quota-ramp' && (
            <QuotaRampView
              regions={summary.regionalCapacities}
              reps={summary.repBenchmarks}
            />
          )}

          {activeSection === 'data-sync' && <DataSyncView />}

          {activeSection === 'about' && <AboutPage />}
        </main>
      </div>

      {/* Right Slide-Over Overlays */}
      <DealInspectorDrawer
        deal={selectedDeal}
        onClose={() => selectDealById(null)}
      />

      <CopilotDrawer
        open={copilotOpen}
        onClose={() => setCopilotOpen(false)}
        summary={summary}
        onInspectDeal={(id) => selectDealById(id)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FlightDeckApp />
    </ErrorBoundary>
  );
}

