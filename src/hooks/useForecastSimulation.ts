import { useMemo, useState } from 'react';
import {
  DEFAULT_REFERENCE_DATE,
  REP_QUOTAS,
  REP_RAMP_SCHEDULES,
  SALES_PIPELINE,
  SALES_TEAMS,
} from '../data/mockCrmData';
import type {
  ForecastSimulationParams,
  ForecastSummary,
  RegionalFilter,
  ScoredOpportunity,
} from '../types/crm';
import { runForecastEngine } from '../utils/forecastEngine';

export interface UseForecastSimulationReturn {
  params: ForecastSimulationParams;
  summary: ForecastSummary;
  selectedDeal: ScoredOpportunity | null;
  setDecayMultiplier: (value: number) => void;
  setRegionalFilter: (office: RegionalFilter) => void;
  setExcludeUnrampedReps: (exclude: boolean) => void;
  resetSimulation: () => void;
  selectDealById: (opportunityId: string | null) => void;
}

const DEFAULT_PARAMS: ForecastSimulationParams = {
  decayMultiplier: 1.0,
  regionalFilter: 'All',
  excludeUnrampedReps: false,
  referenceDate: DEFAULT_REFERENCE_DATE,
};

export function useForecastSimulation(): UseForecastSimulationReturn {
  const [params, setParams] = useState<ForecastSimulationParams>(DEFAULT_PARAMS);
  const [selectedDealId, setSelectedDealId] = useState<string | null>(null);

  const summary = useMemo<ForecastSummary>(
    () =>
      runForecastEngine(
        SALES_PIPELINE,
        SALES_TEAMS,
        REP_QUOTAS,
        REP_RAMP_SCHEDULES,
        params
      ),
    [params]
  );

  const selectedDeal = useMemo<ScoredOpportunity | null>(() => {
    if (!selectedDealId) return null;
    return (
      summary.scoredOpportunities.find((opp) => opp.opportunity_id === selectedDealId) ??
      null
    );
  }, [selectedDealId, summary.scoredOpportunities]);

  const setDecayMultiplier = (value: number): void => {
    setParams((prev) => ({ ...prev, decayMultiplier: value }));
  };

  const setRegionalFilter = (office: RegionalFilter): void => {
    setParams((prev) => ({ ...prev, regionalFilter: office }));
  };

  const setExcludeUnrampedReps = (exclude: boolean): void => {
    setParams((prev) => ({ ...prev, excludeUnrampedReps: exclude }));
  };

  const resetSimulation = (): void => {
    setParams(DEFAULT_PARAMS);
  };

  return {
    params,
    summary,
    selectedDeal,
    setDecayMultiplier,
    setRegionalFilter,
    setExcludeUnrampedReps,
    resetSimulation,
    selectDealById: setSelectedDealId,
  };
}

