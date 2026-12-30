import type {
  RepQuota,
  RepRampSchedule,
  SalesOpportunity,
  SalesTeamMember,
} from '../types/crm';

/**
 * Deterministic reference date representing Week 12 of Q3 2026
 * so deal ages and decay calculations remain reproducible.
 */
export const DEFAULT_REFERENCE_DATE = '2026-09-22';

export const SALES_TEAMS: SalesTeamMember[] = [
  { sales_agent: 'Darcel Schlecht', manager: 'Melvin Marxen', regional_office: 'Central' },
  { sales_agent: 'Vicki Laflamme', manager: 'Celia Rouche', regional_office: 'West' },
  { sales_agent: 'Kary Hendrixson', manager: 'Summer Sewald', regional_office: 'West' },
  { sales_agent: 'Anna Snelling', manager: 'Dustin Brinkmann', regional_office: 'Central' },
  { sales_agent: 'Kami Bicknell', manager: 'Summer Sewald', regional_office: 'East' },
  { sales_agent: 'Versie Hillebrand', manager: 'Dustin Brinkmann', regional_office: 'East' },
];

export const REP_QUOTAS: RepQuota[] = [
  { sales_agent: 'Darcel Schlecht', quarterly_quota: 480000 },
  { sales_agent: 'Vicki Laflamme', quarterly_quota: 450000 },
  { sales_agent: 'Kary Hendrixson', quarterly_quota: 420000 },
  { sales_agent: 'Anna Snelling', quarterly_quota: 360000 },
  { sales_agent: 'Kami Bicknell', quarterly_quota: 440000 },
  { sales_agent: 'Versie Hillebrand', quarterly_quota: 350000 },
];

export const REP_RAMP_SCHEDULES: RepRampSchedule[] = [
  { sales_agent: 'Darcel Schlecht', hire_date: '2024-03-11', ramp_percentage: 100 },
  { sales_agent: 'Vicki Laflamme', hire_date: '2024-08-19', ramp_percentage: 100 },
  { sales_agent: 'Kary Hendrixson', hire_date: '2026-07-06', ramp_percentage: 50 },
  { sales_agent: 'Anna Snelling', hire_date: '2026-08-17', ramp_percentage: 25 },
  { sales_agent: 'Kami Bicknell', hire_date: '2025-01-13', ramp_percentage: 100 },
  { sales_agent: 'Versie Hillebrand', hire_date: '2026-09-08', ramp_percentage: 0 },
];

/**
 * Mirrors Kaggle Maven CRM Sales Opportunities schema:
 * - Historical Won/Lost deals establish rep win rates and median sales cycle (~42 days).
 * - Open deals (Engaging / Prospecting) include healthy (15–32d), aging (48–62d), and
 *   stalled "zombie" deals (78–118d).
 */
export const SALES_PIPELINE: SalesOpportunity[] = [
  // --- CLOSED-WON DEALS (Q3 2026) ---
  {
    opportunity_id: 'OPP-1001',
    sales_agent: 'Darcel Schlecht',
    product: 'GTX Plus Pro',
    account: 'Acme Global Systems',
    deal_stage: 'Won',
    engage_date: '2026-06-05',
    close_date: '2026-07-15',
    close_value: 145000,
  },
  {
    opportunity_id: 'OPP-1002',
    sales_agent: 'Darcel Schlecht',
    product: 'MG Advanced',
    account: 'Zathunicon Corp',
    deal_stage: 'Won',
    engage_date: '2026-06-22',
    close_date: '2026-08-04',
    close_value: 118000,
  },
  {
    opportunity_id: 'OPP-1003',
    sales_agent: 'Darcel Schlecht',
    product: 'GTXPro',
    account: 'Konex Logistics',
    deal_stage: 'Won',
    engage_date: '2026-07-10',
    close_date: '2026-08-19',
    close_value: 92000,
  },
  {
    opportunity_id: 'OPP-1004',
    sales_agent: 'Vicki Laflamme',
    product: 'GTX Plus Pro',
    account: 'Initech Cloud',
    deal_stage: 'Won',
    engage_date: '2026-06-14',
    close_date: '2026-07-28',
    close_value: 162000,
  },
  {
    opportunity_id: 'OPP-1005',
    sales_agent: 'Vicki Laflamme',
    product: 'GTK 500',
    account: 'Globex BioTech',
    deal_stage: 'Won',
    engage_date: '2026-07-08',
    close_date: '2026-08-21',
    close_value: 134000,
  },
  {
    opportunity_id: 'OPP-1006',
    sales_agent: 'Kami Bicknell',
    product: 'MG Advanced',
    account: 'Soylent Data',
    deal_stage: 'Won',
    engage_date: '2026-06-28',
    close_date: '2026-08-06',
    close_value: 128000,
  },
  {
    opportunity_id: 'OPP-1007',
    sales_agent: 'Kami Bicknell',
    product: 'GTXPro',
    account: 'Umbrella FinTech',
    deal_stage: 'Won',
    engage_date: '2026-07-18',
    close_date: '2026-08-29',
    close_value: 96000,
  },
  {
    opportunity_id: 'OPP-1008',
    sales_agent: 'Kary Hendrixson',
    product: 'GTX Plus Basic',
    account: 'Vehement Capital',
    deal_stage: 'Won',
    engage_date: '2026-07-12',
    close_date: '2026-08-26',
    close_value: 74000,
  },
  {
    opportunity_id: 'OPP-1009',
    sales_agent: 'Anna Snelling',
    product: 'MG Special',
    account: 'Massive Dynamic',
    deal_stage: 'Won',
    engage_date: '2026-07-20',
    close_date: '2026-09-02',
    close_value: 58000,
  },

  // --- CLOSED-LOST DEALS (Calibrates Rep Win Rates) ---
  {
    opportunity_id: 'OPP-1010',
    sales_agent: 'Darcel Schlecht',
    product: 'GTXPro',
    account: 'Hooli Manufacturing',
    deal_stage: 'Lost',
    engage_date: '2026-05-10',
    close_date: '2026-07-22',
    close_value: 85000,
  },
  {
    opportunity_id: 'OPP-1011',
    sales_agent: 'Vicki Laflamme',
    product: 'GTX Plus Pro',
    account: 'Stark Industrial',
    deal_stage: 'Lost',
    engage_date: '2026-05-18',
    close_date: '2026-08-03',
    close_value: 140000,
  },
  {
    opportunity_id: 'OPP-1012',
    sales_agent: 'Vicki Laflamme',
    product: 'MG Advanced',
    account: 'Cyberdyne Retail',
    deal_stage: 'Lost',
    engage_date: '2026-06-01',
    close_date: '2026-08-14',
    close_value: 95000,
  },
  {
    opportunity_id: 'OPP-1013',
    sales_agent: 'Kami Bicknell',
    product: 'GTK 500',
    account: 'Wonka Industries',
    deal_stage: 'Lost',
    engage_date: '2026-05-24',
    close_date: '2026-08-08',
    close_value: 112000,
  },
  {
    opportunity_id: 'OPP-1014',
    sales_agent: 'Kami Bicknell',
    product: 'GTXPro',
    account: 'Pied Piper Health',
    deal_stage: 'Lost',
    engage_date: '2026-06-12',
    close_date: '2026-08-25',
    close_value: 88000,
  },
  {
    opportunity_id: 'OPP-1015',
    sales_agent: 'Kary Hendrixson',
    product: 'GTX Plus Basic',
    account: 'Bluth Logistics',
    deal_stage: 'Lost',
    engage_date: '2026-06-15',
    close_date: '2026-08-28',
    close_value: 64000,
  },
  {
    opportunity_id: 'OPP-1016',
    sales_agent: 'Kary Hendrixson',
    product: 'MG Special',
    account: 'Dunder Analytics',
    deal_stage: 'Lost',
    engage_date: '2026-06-29',
    close_date: '2026-09-05',
    close_value: 52000,
  },
  {
    opportunity_id: 'OPP-1017',
    sales_agent: 'Anna Snelling',
    product: 'GTX Basic',
    account: 'Sterling Media',
    deal_stage: 'Lost',
    engage_date: '2026-06-20',
    close_date: '2026-09-01',
    close_value: 49000,
  },
  {
    opportunity_id: 'OPP-1018',
    sales_agent: 'Anna Snelling',
    product: 'MG Special',
    account: 'Genco Solutions',
    deal_stage: 'Lost',
    engage_date: '2026-07-01',
    close_date: '2026-09-10',
    close_value: 44000,
  },

  // --- OPEN DEALS: HEALTHY / COMMIT CANDIDATES (14–34 days old) ---
  {
    opportunity_id: 'OPP-2001',
    sales_agent: 'Darcel Schlecht',
    product: 'GTX Plus Pro',
    account: 'Northstar Aerospace',
    deal_stage: 'Engaging',
    engage_date: '2026-09-02', // 20d
    close_date: null,
    close_value: 155000,
  },
  {
    opportunity_id: 'OPP-2002',
    sales_agent: 'Darcel Schlecht',
    product: 'MG Advanced',
    account: 'Vanguard Energy',
    deal_stage: 'Engaging',
    engage_date: '2026-08-26', // 27d
    close_date: null,
    close_value: 112000,
  },
  {
    opportunity_id: 'OPP-2003',
    sales_agent: 'Vicki Laflamme',
    product: 'GTK 500',
    account: 'Helios Robotics',
    deal_stage: 'Engaging',
    engage_date: '2026-09-04', // 18d
    close_date: null,
    close_value: 138000,
  },
  {
    opportunity_id: 'OPP-2004',
    sales_agent: 'Kami Bicknell',
    product: 'GTXPro',
    account: 'Meridian Freight',
    deal_stage: 'Engaging',
    engage_date: '2026-08-30', // 23d
    close_date: null,
    close_value: 124000,
  },
  {
    opportunity_id: 'OPP-2005',
    sales_agent: 'Darcel Schlecht',
    product: 'GTXPro',
    account: 'Solstice Pharma',
    deal_stage: 'Engaging',
    engage_date: '2026-08-20', // 33d
    close_date: null,
    close_value: 98000,
  },

  // --- OPEN DEALS: MODERATE AGING / BEST CASE (45–62 days old) ---
  {
    opportunity_id: 'OPP-2006',
    sales_agent: 'Vicki Laflamme',
    product: 'GTX Plus Pro',
    account: 'Aether Telecom',
    deal_stage: 'Engaging',
    engage_date: '2026-08-03', // 50d
    close_date: null,
    close_value: 142000,
  },
  {
    opportunity_id: 'OPP-2007',
    sales_agent: 'Kami Bicknell',
    product: 'MG Advanced',
    account: 'Cobalt Security',
    deal_stage: 'Engaging',
    engage_date: '2026-07-29', // 55d
    close_date: null,
    close_value: 108000,
  },
  {
    opportunity_id: 'OPP-2008',
    sales_agent: 'Kary Hendrixson',
    product: 'GTX Plus Basic',
    account: 'Kestrel Mobility',
    deal_stage: 'Engaging',
    engage_date: '2026-08-07', // 46d
    close_date: null,
    close_value: 86000,
  },
  {
    opportunity_id: 'OPP-2009',
    sales_agent: 'Anna Snelling',
    product: 'MG Special',
    account: 'Orchid Health',
    deal_stage: 'Prospecting',
    engage_date: '2026-08-15', // 38d
    close_date: null,
    close_value: 72000,
  },
  {
    opportunity_id: 'OPP-2010',
    sales_agent: 'Versie Hillebrand',
    product: 'GTX Basic',
    account: 'Summit Retail Group',
    deal_stage: 'Prospecting',
    engage_date: '2026-09-06', // 16d
    close_date: null,
    close_value: 65000,
  },

  // --- OPEN DEALS: STALLED "ZOMBIE" DEALS (76–116 days old) ---
  {
    opportunity_id: 'OPP-2011',
    sales_agent: 'Kami Bicknell',
    product: 'GTK 500',
    account: 'Obsidian Bancorp',
    deal_stage: 'Engaging',
    engage_date: '2026-05-29', // 116d
    close_date: null,
    close_value: 185000,
  },
  {
    opportunity_id: 'OPP-2012',
    sales_agent: 'Vicki Laflamme',
    product: 'GTX Plus Pro',
    account: 'Hyperion Cloud',
    deal_stage: 'Engaging',
    engage_date: '2026-06-14', // 100d
    close_date: null,
    close_value: 164000,
  },
  {
    opportunity_id: 'OPP-2013',
    sales_agent: 'Kary Hendrixson',
    product: 'MG Advanced',
    account: 'Apex Semiconductor',
    deal_stage: 'Engaging',
    engage_date: '2026-06-20', // 94d
    close_date: null,
    close_value: 120000,
  },
  {
    opportunity_id: 'OPP-2014',
    sales_agent: 'Anna Snelling',
    product: 'GTXPro',
    account: 'Vertex Insurance',
    deal_stage: 'Prospecting',
    engage_date: '2026-06-28', // 86d
    close_date: null,
    close_value: 94000,
  },
  {
    opportunity_id: 'OPP-2015',
    sales_agent: 'Darcel Schlecht',
    product: 'GTX Plus Pro',
    account: 'Stratos Logistics',
    deal_stage: 'Engaging',
    engage_date: '2026-07-06', // 78d
    close_date: null,
    close_value: 132000,
  },
];

