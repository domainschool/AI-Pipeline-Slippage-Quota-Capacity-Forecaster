export type DealStage = 'Prospecting' | 'Engaging' | 'Won' | 'Lost';

export type RegionalOffice = 'East' | 'West' | 'Central';

export type RegionalFilter = 'All' | RegionalOffice;

export type ForecastBucket = 'Commit' | 'Best Case' | 'At-Risk';

export type RampPercentage = 0 | 25 | 50 | 100;

export type NavSection = 'flight-deck' | 'watchlist' | 'quota-ramp' | 'data-sync' | 'about';

export interface SalesOpportunity {
  opportunity_id: string;
  sales_agent: string;
  product: string;
  account: string;
  deal_stage: DealStage;
  engage_date: string; // ISO YYYY-MM-DD
  close_date: string | null; // null if open
  close_value: number;
}

export interface SalesTeamMember {
  sales_agent: string;
  manager: string;
  regional_office: RegionalOffice;
}

export interface RepQuota {
  sales_agent: string;
  quarterly_quota: number;
}

export interface RepRampSchedule {
  sales_agent: string;
  hire_date: string; // ISO YYYY-MM-DD
  ramp_percentage: RampPercentage;
}

export interface RepBenchmark {
  sales_agent: string;
  manager: string;
  regional_office: RegionalOffice;
  won_count: number;
  lost_count: number;
  historical_win_rate: number; // 0 to 1
  avg_days_to_close: number;
  raw_quota: number;
  ramp_percentage: RampPercentage;
  ramped_quota: number;
  closed_won_value: number;
  open_pipeline_static: number;
  open_pipeline_adjusted: number;
}

export interface ScoredOpportunity extends SalesOpportunity {
  regional_office: RegionalOffice;
  manager: string;
  current_deal_age: number;
  median_sales_cycle: number;
  age_ratio: number; // current_deal_age / median_sales_cycle
  static_stage_probability: number; // 0 to 1
  static_weighted_value: number;
  rep_win_rate: number; // 0 to 1
  decay_penalty_factor: number; // 0 to 1 (1 = no decay, lower = steeper penalty)
  adjusted_probability: number; // 0 to 1
  slippage_risk_score: number; // 0 to 100
  adjusted_expected_value: number;
  value_delta_percent: number; // e.g., -55 for -55% vs static close_value
  forecast_bucket: ForecastBucket;
  ramp_percentage: RampPercentage;
}

export interface RegionalCapacitySummary {
  regional_office: RegionalOffice;
  rep_count: number;
  ramped_rep_count: number;
  total_raw_quota: number;
  true_ramped_quota: number;
  closed_won: number;
  commit_value: number;
  best_case_value: number;
  at_risk_value: number;
  forecasted_revenue: number; // closed_won + commit_value
  capacity_gap: number; // forecasted_revenue - true_ramped_quota (negative = deficit)
  quota_coverage_ratio: number; // forecasted_revenue / true_ramped_quota
}

export interface ForecastSimulationParams {
  decayMultiplier: number; // 0.5 to 2.0
  regionalFilter: RegionalFilter;
  excludeUnrampedReps: boolean;
  referenceDate: string; // ISO YYYY-MM-DD
}

export interface ForecastKPIs {
  quarterly_target: number; // sum of true_ramped_quota
  total_raw_quota: number;
  closed_won: number;
  static_open_pipeline: number;
  ai_adjusted_commit: number;
  best_case_upside: number;
  at_risk_pipeline: number;
  forecasted_revenue: number; // closed_won + ai_adjusted_commit
  total_capacity_gap: number; // forecasted_revenue - quarterly_target
  median_sales_cycle: number;
  open_deal_count: number;
  zombie_deal_count: number; // age > 1.5x median
}

export interface ForecastSummary {
  kpis: ForecastKPIs;
  scoredOpportunities: ScoredOpportunity[];
  regionalCapacities: RegionalCapacitySummary[];
  repBenchmarks: RepBenchmark[];
}

