import type {
  ForecastBucket,
  ForecastKPIs,
  ForecastSimulationParams,
  ForecastSummary,
  RegionalCapacitySummary,
  RegionalOffice,
  RepBenchmark,
  RepQuota,
  RepRampSchedule,
  SalesOpportunity,
  SalesTeamMember,
  ScoredOpportunity,
} from '../types/crm';

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const STATIC_STAGE_PROBABILITIES: Record<'Prospecting' | 'Engaging', number> = {
  Prospecting: 0.25,
  Engaging: 0.65,
};

const ALL_REGIONS: RegionalOffice[] = ['East', 'West', 'Central'];

export function diffDays(startIso: string, endIso: string): number {
  const start = new Date(`${startIso}T00:00:00Z`).getTime();
  const end = new Date(`${endIso}T00:00:00Z`).getTime();
  return Math.max(0, Math.round((end - start) / MS_PER_DAY));
}

export function computeMedian(values: number[]): number {
  if (values.length === 0) return 42;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Math.round((sorted[mid - 1] + sorted[mid]) / 2);
  }
  return sorted[mid];
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Pure deterministic RevOps forecasting engine.
 * Never delegates arithmetic to an LLM.
 */
export function runForecastEngine(
  pipeline: SalesOpportunity[],
  teams: SalesTeamMember[],
  quotas: RepQuota[],
  ramps: RepRampSchedule[],
  params: ForecastSimulationParams
): ForecastSummary {
  const teamMap = new Map<string, SalesTeamMember>();
  teams.forEach((t) => teamMap.set(t.sales_agent, t));

  const quotaMap = new Map<string, number>();
  quotas.forEach((q) => quotaMap.set(q.sales_agent, q.quarterly_quota));

  const rampMap = new Map<string, RepRampSchedule>();
  ramps.forEach((r) => rampMap.set(r.sales_agent, r));

  // 1. Company-wide median days_to_close for Won deals
  const wonDurations: number[] = [];
  for (const opp of pipeline) {
    if (opp.deal_stage === 'Won' && opp.close_date) {
      wonDurations.push(diffDays(opp.engage_date, opp.close_date));
    }
  }
  const medianSalesCycle = computeMedian(wonDurations);

  // 2. Rep-level historical win rates and avg cycle
  const repStatsMap = new Map<
    string,
    { won: number; lost: number; totalDays: number; closedWonValue: number }
  >();

  for (const teamMember of teams) {
    repStatsMap.set(teamMember.sales_agent, {
      won: 0,
      lost: 0,
      totalDays: 0,
      closedWonValue: 0,
    });
  }

  for (const opp of pipeline) {
    const stat = repStatsMap.get(opp.sales_agent);
    if (!stat) continue;
    if (opp.deal_stage === 'Won') {
      stat.won += 1;
      stat.closedWonValue += opp.close_value;
      if (opp.close_date) {
        stat.totalDays += diffDays(opp.engage_date, opp.close_date);
      }
    } else if (opp.deal_stage === 'Lost') {
      stat.lost += 1;
    }
  }

  // Company fallback win rate for brand-new reps with 0 closed deals
  let totalWonAll = 0;
  let totalClosedAll = 0;
  repStatsMap.forEach((s) => {
    totalWonAll += s.won;
    totalClosedAll += s.won + s.lost;
  });
  const companyAvgWinRate = totalClosedAll > 0 ? totalWonAll / totalClosedAll : 0.5;

  // Filter active reps based on What-If controls
  const activeTeams = teams.filter((member) => {
    if (params.regionalFilter !== 'All' && member.regional_office !== params.regionalFilter) {
      return false;
    }
    if (params.excludeUnrampedReps) {
      const ramp = rampMap.get(member.sales_agent)?.ramp_percentage ?? 0;
      if (ramp < 100) return false;
    }
    return true;
  });

  const activeAgentSet = new Set(activeTeams.map((t) => t.sales_agent));

  // 3. Score every open opportunity (Prospecting / Engaging)
  const scoredOpportunities: ScoredOpportunity[] = [];

  for (const opp of pipeline) {
    if (opp.deal_stage !== 'Prospecting' && opp.deal_stage !== 'Engaging') {
      continue;
    }
    if (!activeAgentSet.has(opp.sales_agent)) {
      continue;
    }

    const member = teamMap.get(opp.sales_agent);
    if (!member) continue;

    const repStat = repStatsMap.get(opp.sales_agent);
    const closedCount = repStat ? repStat.won + repStat.lost : 0;
    const repWinRate =
      closedCount > 0 && repStat ? repStat.won / closedCount : companyAvgWinRate;

    const rampPct = rampMap.get(opp.sales_agent)?.ramp_percentage ?? 100;
    const currentDealAge = diffDays(opp.engage_date, params.referenceDate);
    const ageRatio = medianSalesCycle > 0 ? currentDealAge / medianSalesCycle : 1;

    const staticStageProb = STATIC_STAGE_PROBABILITIES[opp.deal_stage];
    const staticWeightedValue = Math.round(opp.close_value * staticStageProb);

    // Deal-Age Decay Penalty:
    // Healthy (<= 1.0x median): no decay (1.0)
    // Aging (1.0x to 1.5x): mild linear decay
    // Zombie (> 1.5x): steep decay scaled by params.decayMultiplier
    let decayPenaltyFactor = 1;
    if (ageRatio > 1.5) {
      const excessRatio = ageRatio - 1.5;
      const rawPenalty = (0.28 + excessRatio * 0.42) * params.decayMultiplier;
      decayPenaltyFactor = clamp(1 - rawPenalty, 0.12, 0.85);
    } else if (ageRatio > 1.0) {
      const mildExcess = ageRatio - 1.0;
      const rawPenalty = mildExcess * 0.35 * params.decayMultiplier;
      decayPenaltyFactor = clamp(1 - rawPenalty, 0.65, 1.0);
    }

    // Adjusted probability blends stage, rep calibration, and deal-age decay
    const adjustedProbability = clamp(
      staticStageProb * (0.45 + 0.55 * repWinRate) * decayPenaltyFactor,
      0.05,
      0.92
    );

    // Slippage Risk Score (0-100): higher = more likely to slip
    const ageRiskComponent =
      ageRatio <= 1.0
        ? ageRatio * 18
        : ageRatio <= 1.5
          ? 18 + (ageRatio - 1.0) * 58 * params.decayMultiplier
          : 47 + (ageRatio - 1.5) * 42 * params.decayMultiplier;

    const repRiskComponent = (1 - repWinRate) * 26;
    const stageRiskComponent = opp.deal_stage === 'Prospecting' ? 14 : 0;

    const slippageRiskScore = Math.round(
      clamp(ageRiskComponent + repRiskComponent + stageRiskComponent, 6, 98)
    );

    const forecastBucket: ForecastBucket =
      slippageRiskScore < 30
        ? 'Commit'
        : slippageRiskScore <= 65
          ? 'Best Case'
          : 'At-Risk';

    const adjustedExpectedValue = Math.round(opp.close_value * adjustedProbability);
    const valueDeltaPercent =
      opp.close_value > 0
        ? Math.round(((adjustedExpectedValue - opp.close_value) / opp.close_value) * 100)
        : 0;

    scoredOpportunities.push({
      ...opp,
      regional_office: member.regional_office,
      manager: member.manager,
      current_deal_age: currentDealAge,
      median_sales_cycle: medianSalesCycle,
      age_ratio: Number(ageRatio.toFixed(2)),
      static_stage_probability: staticStageProb,
      static_weighted_value: staticWeightedValue,
      rep_win_rate: Number(repWinRate.toFixed(2)),
      decay_penalty_factor: Number(decayPenaltyFactor.toFixed(2)),
      adjusted_probability: Number(adjustedProbability.toFixed(2)),
      slippage_risk_score: slippageRiskScore,
      adjusted_expected_value: adjustedExpectedValue,
      value_delta_percent: valueDeltaPercent,
      forecast_bucket: forecastBucket,
      ramp_percentage: rampPct,
    });
  }

  // Sort watchlist by highest slippage_risk_score descending
  scoredOpportunities.sort((a, b) => b.slippage_risk_score - a.slippage_risk_score);

  // 4. Build Rep Benchmarks
  const repBenchmarks: RepBenchmark[] = activeTeams.map((member) => {
    const stat = repStatsMap.get(member.sales_agent) ?? {
      won: 0,
      lost: 0,
      totalDays: 0,
      closedWonValue: 0,
    };
    const closedTotal = stat.won + stat.lost;
    const rawQuota = quotaMap.get(member.sales_agent) ?? 0;
    const rampPct = rampMap.get(member.sales_agent)?.ramp_percentage ?? 100;
    const rampedQuota = Math.round(rawQuota * (rampPct / 100));

    const repOpenDeals = scoredOpportunities.filter(
      (d) => d.sales_agent === member.sales_agent
    );
    const openStatic = repOpenDeals.reduce((sum, d) => sum + d.close_value, 0);
    const openAdjusted = repOpenDeals.reduce((sum, d) => sum + d.adjusted_expected_value, 0);

    return {
      sales_agent: member.sales_agent,
      manager: member.manager,
      regional_office: member.regional_office,
      won_count: stat.won,
      lost_count: stat.lost,
      historical_win_rate:
        closedTotal > 0 ? Number((stat.won / closedTotal).toFixed(2)) : Number(companyAvgWinRate.toFixed(2)),
      avg_days_to_close: stat.won > 0 ? Math.round(stat.totalDays / stat.won) : medianSalesCycle,
      raw_quota: rawQuota,
      ramp_percentage: rampPct,
      ramped_quota: rampedQuota,
      closed_won_value: stat.closedWonValue,
      open_pipeline_static: openStatic,
      open_pipeline_adjusted: openAdjusted,
    };
  });

  // 5. Regional Ramped Quota Capacity Summary
  const visibleRegions =
    params.regionalFilter === 'All' ? ALL_REGIONS : [params.regionalFilter];

  const regionalCapacities: RegionalCapacitySummary[] = visibleRegions.map((office) => {
    const regionReps = repBenchmarks.filter((r) => r.regional_office === office);
    const regionDeals = scoredOpportunities.filter((d) => d.regional_office === office);

    const totalRawQuota = regionReps.reduce((sum, r) => sum + r.raw_quota, 0);
    const trueRampedQuota = regionReps.reduce((sum, r) => sum + r.ramped_quota, 0);
    const closedWon = regionReps.reduce((sum, r) => sum + r.closed_won_value, 0);

    const commitValue = regionDeals
      .filter((d) => d.forecast_bucket === 'Commit')
      .reduce((sum, d) => sum + d.adjusted_expected_value, 0);
    const bestCaseValue = regionDeals
      .filter((d) => d.forecast_bucket === 'Best Case')
      .reduce((sum, d) => sum + d.adjusted_expected_value, 0);
    const atRiskValue = regionDeals
      .filter((d) => d.forecast_bucket === 'At-Risk')
      .reduce((sum, d) => sum + d.adjusted_expected_value, 0);

    const forecastedRevenue = closedWon + commitValue;
    const capacityGap = forecastedRevenue - trueRampedQuota;
    const coverageRatio = trueRampedQuota > 0 ? forecastedRevenue / trueRampedQuota : 0;

    return {
      regional_office: office,
      rep_count: regionReps.length,
      ramped_rep_count: regionReps.filter((r) => r.ramp_percentage === 100).length,
      total_raw_quota: totalRawQuota,
      true_ramped_quota: trueRampedQuota,
      closed_won: closedWon,
      commit_value: commitValue,
      best_case_value: bestCaseValue,
      at_risk_value: atRiskValue,
      forecasted_revenue: forecastedRevenue,
      capacity_gap: capacityGap,
      quota_coverage_ratio: Number(coverageRatio.toFixed(2)),
    };
  });

  // 6. Top-level Executive KPIs
  const totalRawQuota = regionalCapacities.reduce((sum, r) => sum + r.total_raw_quota, 0);
  const quarterlyTarget = regionalCapacities.reduce((sum, r) => sum + r.true_ramped_quota, 0);
  const closedWon = regionalCapacities.reduce((sum, r) => sum + r.closed_won, 0);
  const aiAdjustedCommit = regionalCapacities.reduce((sum, r) => sum + r.commit_value, 0);
  const bestCaseUpside = regionalCapacities.reduce((sum, r) => sum + r.best_case_value, 0);
  const atRiskPipeline = regionalCapacities.reduce((sum, r) => sum + r.at_risk_value, 0);
  const staticOpenPipeline = scoredOpportunities.reduce((sum, d) => sum + d.close_value, 0);
  const forecastedRevenue = closedWon + aiAdjustedCommit;
  const totalCapacityGap = forecastedRevenue - quarterlyTarget;
  const zombieDealCount = scoredOpportunities.filter((d) => d.age_ratio > 1.5).length;

  const kpis: ForecastKPIs = {
    quarterly_target: quarterlyTarget,
    total_raw_quota: totalRawQuota,
    closed_won: closedWon,
    static_open_pipeline: staticOpenPipeline,
    ai_adjusted_commit: aiAdjustedCommit,
    best_case_upside: bestCaseUpside,
    at_risk_pipeline: atRiskPipeline,
    forecasted_revenue: forecastedRevenue,
    total_capacity_gap: totalCapacityGap,
    median_sales_cycle: medianSalesCycle,
    open_deal_count: scoredOpportunities.length,
    zombie_deal_count: zombieDealCount,
  };

  return {
    kpis,
    scoredOpportunities,
    regionalCapacities,
    repBenchmarks,
  };
}

