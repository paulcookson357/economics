import { DataPoint, SeriesConfig, StatCallout } from '../components/MacroChart';

/**
 * HOME / ORIGIN: The 1971 Pivot
 * US Net Productivity vs Real Hourly Compensation (1948–2024)
 * Source: Economic Policy Institute (EPI) & Bureau of Labor Statistics (BLS)
 */
export const productivityWageDecouplingData: DataPoint[] = [
  { label: '1948', productivity: 100, compensation: 100 },
  { label: '1952', productivity: 112, compensation: 110 },
  { label: '1956', productivity: 125, compensation: 124 },
  { label: '1960', productivity: 139, compensation: 136 },
  { label: '1964', productivity: 158, compensation: 154 },
  { label: '1968', productivity: 178, compensation: 173 },
  { label: '1971', productivity: 196, compensation: 191, annotation: '1971: Gold Standard Severed' },
  { label: '1975', productivity: 209, compensation: 198 },
  { label: '1980', productivity: 224, compensation: 202 },
  { label: '1985', productivity: 247, compensation: 207 },
  { label: '1990', productivity: 268, compensation: 212 },
  { label: '1995', productivity: 292, compensation: 216 },
  { label: '2000', productivity: 334, compensation: 229 },
  { label: '2005', productivity: 375, compensation: 236 },
  { label: '2010', productivity: 412, compensation: 242 },
  { label: '2015', productivity: 435, compensation: 248 },
  { label: '2020', productivity: 472, compensation: 256 },
  { label: '2024', productivity: 495, compensation: 262 },
];

export const productivityWageSeries: SeriesConfig[] = [
  { key: 'productivity', name: 'Net Productivity (+295%)', color: '#06b6d4', unit: '' },
  { key: 'compensation', name: 'Real Hourly Compensation (+162%)', color: '#f43f5e', unit: '' },
];

export const productivityWageStats: StatCallout[] = [
  { label: '1948–1971 Tracking', value: '98.2%', change: 'Lockstep', trend: 'neutral' },
  { label: 'Post-1971 Decoupling', value: '+133%', change: 'Extraction Gap', trend: 'down' },
  { label: 'Real Wage Stagnation', value: '0.4%/yr', change: 'Since 1973', trend: 'down' },
  { label: 'Capital vs Labor Shift', value: '+$5.4T', change: 'Annual Redirection', trend: 'up' },
];

/**
 * MODULE 01: The Productivity Mirage
 * Share of Zombie Firms (% of Listed Non-Financial Firms) vs Fed Funds Rate (%)
 * Source: Bank for International Settlements (BIS) Working Paper No. 882 & Federal Reserve
 */
export const zombieFirmsData: DataPoint[] = [
  { label: '1988', zombieRate: 2.1, fedFundsRate: 7.6 },
  { label: '1991', zombieRate: 3.4, fedFundsRate: 5.7 },
  { label: '1994', zombieRate: 4.1, fedFundsRate: 4.2 },
  { label: '1998', zombieRate: 5.6, fedFundsRate: 5.4 },
  { label: '2001', zombieRate: 7.2, fedFundsRate: 3.9, annotation: 'Dot-Com Easing' },
  { label: '2004', zombieRate: 7.9, fedFundsRate: 1.4 },
  { label: '2007', zombieRate: 8.6, fedFundsRate: 5.0 },
  { label: '2009', zombieRate: 10.4, fedFundsRate: 0.16, annotation: 'ZIRP Initiated' },
  { label: '2012', zombieRate: 12.1, fedFundsRate: 0.14 },
  { label: '2015', zombieRate: 13.8, fedFundsRate: 0.13 },
  { label: '2018', zombieRate: 15.2, fedFundsRate: 1.8 },
  { label: '2020', zombieRate: 18.6, fedFundsRate: 0.09, annotation: 'COVID Emergency Cuts' },
  { label: '2022', zombieRate: 19.4, fedFundsRate: 1.7 },
  { label: '2024', zombieRate: 18.1, fedFundsRate: 5.3 },
];

export const zombieFirmsSeries: SeriesConfig[] = [
  { key: 'zombieRate', name: 'Zombie Firms (% of Total Listed)', color: '#818cf8', unit: '%' },
  { key: 'fedFundsRate', name: 'Fed Policy Rate (Cost of Capital)', color: '#fbbf24', unit: '%', dashed: true },
];

export const zombieFirmsStats: StatCallout[] = [
  { label: 'Zombie Share (1990)', value: '2.8%', change: 'Healthy Baseline', trend: 'neutral' },
  { label: 'Zombie Share (2022)', value: '19.4%', change: '7x Surge', trend: 'up' },
  { label: 'Capital Locked in Zombies', value: '$2.1T', change: 'OECD Estimate', trend: 'up' },
  { label: 'TFP Drag', value: '-0.9%', change: 'Annual Headwind', trend: 'down' },
];

/**
 * MODULE 02: The Debt Cycle Necessity
 * Marginal Real GDP per $1 of New Debt ($) vs Total US Debt-to-GDP (%)
 * Source: Federal Reserve Flow of Funds (Z.1) & US Bureau of Economic Analysis (BEA)
 */
export const marginalDebtData: DataPoint[] = [
  { label: '1965', marginalGdp: 0.86, debtToGdp: 142 },
  { label: '1970', marginalGdp: 0.74, debtToGdp: 152 },
  { label: '1975', marginalGdp: 0.65, debtToGdp: 161 },
  { label: '1980', marginalGdp: 0.54, debtToGdp: 168 },
  { label: '1985', marginalGdp: 0.44, debtToGdp: 195 },
  { label: '1990', marginalGdp: 0.38, debtToGdp: 231 },
  { label: '1995', marginalGdp: 0.34, debtToGdp: 254 },
  { label: '2000', marginalGdp: 0.31, debtToGdp: 268 },
  { label: '2005', marginalGdp: 0.24, debtToGdp: 308 },
  { label: '2008', marginalGdp: 0.21, debtToGdp: 352, annotation: 'GFC Debt Peak' },
  { label: '2012', marginalGdp: 0.19, debtToGdp: 345 },
  { label: '2016', marginalGdp: 0.18, debtToGdp: 348 },
  { label: '2020', marginalGdp: 0.14, debtToGdp: 382, annotation: 'Stimulus Injection' },
  { label: '2024', marginalGdp: 0.16, debtToGdp: 366 },
];

export const marginalDebtSeries: SeriesConfig[] = [
  { key: 'marginalGdp', name: 'Marginal GDP Yield per $1 New Debt ($)', color: '#c084fc', unit: '$' },
  { key: 'debtToGdp', name: 'Total US Debt % of GDP (System Leverage)', color: '#34d399', unit: '%', dashed: true },
];

export const marginalDebtStats: StatCallout[] = [
  { label: '1965 Debt Efficiency', value: '$0.86', change: 'Productive Capex', trend: 'up' },
  { label: '2024 Debt Efficiency', value: '$0.16', change: '-81% Collapse', trend: 'down' },
  { label: 'Total US Debt', value: '$98.4T', change: '366% of GDP', trend: 'up' },
  { label: 'Borrowing Needed for $1 GDP', value: '$6.25', change: 'Exponential Law', trend: 'down' },
];

/**
 * MODULE 03: The Housing Debt Vessel
 * Median Home Price to Median Household Income Ratio (US & UK)
 * Source: US Census Bureau, HUD, Harvard JCHS, UK ONS
 */
export const housingAffordabilityData: DataPoint[] = [
  { label: '1970', usRatio: 2.4, ukRatio: 3.4 },
  { label: '1975', usRatio: 2.8, ukRatio: 3.6 },
  { label: '1980', usRatio: 3.5, ukRatio: 4.1 },
  { label: '1985', usRatio: 3.6, ukRatio: 4.2 },
  { label: '1990', usRatio: 3.9, ukRatio: 4.5 },
  { label: '1995', usRatio: 3.8, ukRatio: 4.2 },
  { label: '2000', usRatio: 4.1, ukRatio: 4.9 },
  { label: '2005', usRatio: 5.3, ukRatio: 6.8, annotation: 'Pre-2008 Housing Bubble' },
  { label: '2010', usRatio: 4.5, ukRatio: 6.9 },
  { label: '2015', usRatio: 4.7, ukRatio: 7.6 },
  { label: '2020', usRatio: 4.8, ukRatio: 7.9 },
  { label: '2022', usRatio: 5.8, ukRatio: 8.8, annotation: 'Historic Record High' },
  { label: '2024', usRatio: 5.7, ukRatio: 8.4 },
];

export const housingAffordabilitySeries: SeriesConfig[] = [
  { key: 'usRatio', name: 'US Home Price-to-Income Multiple', color: '#10b981', unit: 'x' },
  { key: 'ukRatio', name: 'UK Home Price-to-Income Multiple', color: '#f59e0b', unit: 'x' },
];

export const housingAffordabilityStats: StatCallout[] = [
  { label: '1970 US Multiple', value: '2.4x', change: 'Affordable Benchmark', trend: 'neutral' },
  { label: '2024 US Multiple', value: '5.7x', change: '+138% Surge', trend: 'up' },
  { label: '2024 UK Multiple', value: '8.4x', change: 'London: >12.5x', trend: 'up' },
  { label: 'Median Income Pmt Share', value: '38.8%', change: 'Highest since 1982', trend: 'down' },
];

/**
 * MODULE 04: The GDP Deception
 * The Cantillon Wedge: Asset Inflation vs Official CPI vs Real Median Weekly Wages (2000–2024)
 * Index: 2000 = 100
 * Source: Federal Reserve FRED, S&P Dow Jones, BLS
 */
export const cantillonWedgeData: DataPoint[] = [
  { label: '2000', sp500: 100, housing: 100, cpi: 100, realWage: 100 },
  { label: '2003', sp500: 89, housing: 128, cpi: 107, realWage: 102 },
  { label: '2006', sp500: 122, housing: 182, cpi: 117, realWage: 102 },
  { label: '2008', sp500: 86, housing: 155, cpi: 124, realWage: 103, annotation: 'GFC Shock' },
  { label: '2010', sp500: 114, housing: 138, cpi: 126, realWage: 104 },
  { label: '2013', sp500: 172, housing: 154, cpi: 134, realWage: 103 },
  { label: '2016', sp500: 218, housing: 179, cpi: 139, realWage: 107 },
  { label: '2019', sp500: 312, housing: 208, cpi: 147, realWage: 110 },
  { label: '2021', sp500: 448, housing: 254, cpi: 161, realWage: 114, annotation: 'M2 Stimulus Wave' },
  { label: '2023', sp500: 465, housing: 310, cpi: 188, realWage: 112 },
  { label: '2024', sp500: 565, housing: 332, cpi: 194, realWage: 114 },
];

export const cantillonWedgeSeries: SeriesConfig[] = [
  { key: 'sp500', name: 'S&P 500 Equities (+465%)', color: '#f43f5e', unit: '' },
  { key: 'housing', name: 'Case-Shiller Home Prices (+232%)', color: '#fb923c', unit: '' },
  { key: 'cpi', name: 'Official CPI Basket (+94%)', color: '#a1a1aa', unit: '', dashed: true },
  { key: 'realWage', name: 'Real Median Weekly Wages (+14%)', color: '#38bdf8', unit: '' },
];

export const cantillonWedgeStats: StatCallout[] = [
  { label: 'Equity Gain (2000–24)', value: '+465%', change: 'Top 10% Captured', trend: 'up' },
  { label: 'Housing Gain (2000–24)', value: '+232%', change: 'Asset Owner Windfall', trend: 'up' },
  { label: 'Real Wage Growth', value: '+14%', change: '0.55%/yr Stagnation', trend: 'down' },
  { label: 'Top 1% Wealth Share', value: '32.1%', change: 'Up from 23% in 1989', trend: 'up' },
];

/**
 * MODULE 05: The Generational Betrayal
 * Wealth Share by Generation at Age 35 (%)
 * Source: Federal Reserve Distributional Financial Accounts (DFA)
 */
export const generationalWealthData: DataPoint[] = [
  { label: 'Baby Boomers (Age 35 in 1989)', wealthShare: 21.3, homeOwnership: 54 },
  { label: 'Generation X (Age 35 in 2008)', wealthShare: 8.9, homeOwnership: 41 },
  { label: 'Millennials (Age 35 in 2023)', wealthShare: 5.1, homeOwnership: 34 },
];

export const generationalWealthSeries: SeriesConfig[] = [
  { key: 'wealthShare', name: 'Share of Total US Wealth Held at Age 35 (%)', color: '#f59e0b', unit: '%' },
  { key: 'homeOwnership', name: 'Homeownership Rate at Age 35 (%)', color: '#8b5cf6', unit: '%' },
];

export const generationalWealthStats: StatCallout[] = [
  { label: 'Boomer Share at Age 35', value: '21.3%', change: '1989 Fed DFA', trend: 'up' },
  { label: 'Millennial Share at 35', value: '5.1%', change: '-76% Deficit', trend: 'down' },
  { label: 'Boomer Current Wealth', value: '50.2%', change: '$78.1 Trillion', trend: 'up' },
  { label: 'Median Inheritance Age', value: '61 Yrs', change: 'Too Late to Launch', trend: 'neutral' },
];

/**
 * MODULE 05 Part 2: Demographic Toll
 * Housing Price-to-Income vs Total Fertility Rate (1970–2024)
 * Source: CDC National Vital Statistics & US Census
 */
export const fertilityHousingData: DataPoint[] = [
  { label: '1970', fertilityRate: 2.48, priceMultiple: 2.4 },
  { label: '1978', fertilityRate: 1.76, priceMultiple: 3.2 },
  { label: '1985', fertilityRate: 1.84, priceMultiple: 3.6 },
  { label: '1990', fertilityRate: 2.08, priceMultiple: 3.9 },
  { label: '1998', fertilityRate: 2.00, priceMultiple: 3.9 },
  { label: '2007', fertilityRate: 2.12, priceMultiple: 5.1, annotation: 'Pre-GFC Fertility Peak' },
  { label: '2012', fertilityRate: 1.88, priceMultiple: 4.5 },
  { label: '2016', fertilityRate: 1.82, priceMultiple: 4.8 },
  { label: '2020', fertilityRate: 1.64, priceMultiple: 4.8 },
  { label: '2024', fertilityRate: 1.55, priceMultiple: 5.7, annotation: 'Record Low Fertility' },
];

export const fertilityHousingSeries: SeriesConfig[] = [
  { key: 'fertilityRate', name: 'Total Fertility Rate (Births per Woman)', color: '#ec4899', unit: '' },
  { key: 'priceMultiple', name: 'Home Price-to-Income Multiple (x)', color: '#10b981', unit: 'x', dashed: true },
];

/**
 * MODULE 06: The Defenses
 * Patient Capital Awaiting Clearing: Berkshire Hathaway Cash ($B) vs Global Private Equity Dry Powder ($B)
 * Source: Berkshire SEC 10-K Filings & Bain & Company Global Private Equity Report
 */
export const patientCapitalData: DataPoint[] = [
  { label: '2004', berkshireCash: 43, peDryPowder: 450 },
  { label: '2007', berkshireCash: 44, peDryPowder: 780 },
  { label: '2009', berkshireCash: 31, peDryPowder: 890, annotation: 'GFC Capital Deployment' },
  { label: '2012', berkshireCash: 47, peDryPowder: 1050 },
  { label: '2015', berkshireCash: 72, peDryPowder: 1350 },
  { label: '2018', berkshireCash: 112, peDryPowder: 1980 },
  { label: '2020', berkshireCash: 138, peDryPowder: 2200 },
  { label: '2022', berkshireCash: 128, peDryPowder: 2450 },
  { label: '2024', berkshireCash: 325, peDryPowder: 2620, annotation: 'All-Time Record Cash Hoard' },
];

export const patientCapitalSeries: SeriesConfig[] = [
  { key: 'berkshireCash', name: 'Berkshire Hathaway Cash Reserves ($B)', color: '#3b82f6', unit: '$B' },
  { key: 'peDryPowder', name: 'Global Private Equity Dry Powder ($B / 10)', color: '#10b981', unit: '$100M', dashed: true },
];

export const patientCapitalStats: StatCallout[] = [
  { label: 'Berkshire Cash Hoard', value: '$325.2B', change: 'Record High (Q3 2024)', trend: 'up' },
  { label: 'PE Sidelined Dry Powder', value: '$2.62T', change: 'Waiting for Discount', trend: 'up' },
  { label: 'Total Private Buffer', value: '>$4.5T', change: 'Organic Market Floor', trend: 'neutral' },
  { label: 'Keynesian "Void" Claim', value: 'Refuted', change: 'Capital Has Capacity', trend: 'neutral' },
];

/**
 * MODULE 07: The Transition
 * Sovereign Debt-to-GDP (%) vs Extreme Political Polarization / Populist Vote Share (%)
 * Source: Funke, Schularick & Trebesch (AER) & Jordà-Schularick-Taylor Macrohistory Database
 */
export const polarizationDebtData: DataPoint[] = [
  { label: '1975', debtToGdp: 35, populistVote: 4.8 },
  { label: '1982', debtToGdp: 42, populistVote: 6.2 },
  { label: '1990', debtToGdp: 56, populistVote: 7.9 },
  { label: '1998', debtToGdp: 62, populistVote: 9.4 },
  { label: '2005', debtToGdp: 64, populistVote: 11.8 },
  { label: '2009', debtToGdp: 86, populistVote: 15.6, annotation: 'GFC Debt Surge' },
  { label: '2013', debtToGdp: 102, populistVote: 20.4 },
  { label: '2016', debtToGdp: 105, populistVote: 26.2, annotation: 'Populist Electoral Wave' },
  { label: '2020', debtToGdp: 128, populistVote: 31.8, annotation: 'Pandemic Sovereign Spike' },
  { label: '2024', debtToGdp: 124, populistVote: 34.6 },
];

export const polarizationDebtSeries: SeriesConfig[] = [
  { key: 'debtToGdp', name: 'Advanced Economy Sovereign Debt % of GDP', color: '#ef4444', unit: '%' },
  { key: 'populistVote', name: 'Populist & Radical Party Vote Share (%)', color: '#f59e0b', unit: '%', dashed: true },
];

export const polarizationDebtStats: StatCallout[] = [
  { label: '1980 Populist Share', value: '5.8%', change: 'Centrist Stability', trend: 'neutral' },
  { label: '2024 Populist Share', value: '34.6%', change: '6x Rise in Advanced West', trend: 'up' },
  { label: 'Sovereign Debt Burden', value: '124% GDP', change: 'Post-WWII Record', trend: 'up' },
  { label: 'Polarization Index', value: 'Highest', change: 'Since 1933', trend: 'down' },
];

/**
 * MODULE 08: The Decentralized Escape
 * Public Trust in Federal Government (%) vs Non-Affiliated / Independent Voters (%)
 * Source: Pew Research Center & Gallup Historical Governance Surveys
 */
export const institutionalTrustData: DataPoint[] = [
  { label: '1964', trustInGov: 77, independentVoters: 22, annotation: 'Peak Public Confidence' },
  { label: '1972', trustInGov: 53, independentVoters: 28 },
  { label: '1980', trustInGov: 27, independentVoters: 31, annotation: '1970s Stagflation Collapse' },
  { label: '1990', trustInGov: 44, independentVoters: 34 },
  { label: '2001', trustInGov: 54, independentVoters: 32 },
  { label: '2008', trustInGov: 30, independentVoters: 37, annotation: 'Financial Crisis Shock' },
  { label: '2014', trustInGov: 19, independentVoters: 43 },
  { label: '2018', trustInGov: 18, independentVoters: 44 },
  { label: '2021', trustInGov: 24, independentVoters: 42 },
  { label: '2024', trustInGov: 16, independentVoters: 49, annotation: 'Record High Alienation' },
];

export const institutionalTrustSeries: SeriesConfig[] = [
  { key: 'trustInGov', name: 'Trust in Federal Government (%)', color: '#14b8a6', unit: '%' },
  { key: 'independentVoters', name: 'Electorate Identifying as Independent (%)', color: '#8b5cf6', unit: '%', dashed: true },
];

export const institutionalTrustStats: StatCallout[] = [
  { label: '1964 Government Trust', value: '77%', change: 'Post-WWII Consensus', trend: 'up' },
  { label: '2024 Government Trust', value: '16%', change: '-79% Institutional Erosion', trend: 'down' },
  { label: 'Independent Electorate', value: '49%', change: 'Record Disaffiliation', trend: 'up' },
  { label: 'Algorithmic Concentration', value: '3 Platforms', change: 'Control 82% Traffic', trend: 'neutral' },
];

/**
 * DISPATCH 02: Output vs Productivity
 * UK Headline GDP vs Hours Worked vs Output Per Hour (2007–2024, Base 2007 = 100)
 * Source: UK Office for National Statistics (ONS)
 */
export const ukProductivityPuzzleData: DataPoint[] = [
  { label: '2007', headlineGdp: 100, hoursWorked: 100, outputPerHour: 100 },
  { label: '2009', headlineGdp: 95, hoursWorked: 96, outputPerHour: 99, annotation: 'GFC Slump' },
  { label: '2012', headlineGdp: 99, hoursWorked: 99, outputPerHour: 100 },
  { label: '2015', headlineGdp: 107, hoursWorked: 105, outputPerHour: 102 },
  { label: '2018', headlineGdp: 114, hoursWorked: 110, outputPerHour: 103 },
  { label: '2021', headlineGdp: 116, hoursWorked: 112, outputPerHour: 104 },
  { label: '2024', headlineGdp: 122, hoursWorked: 117, outputPerHour: 104, annotation: 'Productivity Flatline' },
];

export const ukProductivityPuzzleSeries: SeriesConfig[] = [
  { key: 'headlineGdp', name: 'Headline GDP Output (+22%)', color: '#f97316', unit: '' },
  { key: 'hoursWorked', name: 'Total Labor Hours Input (+17%)', color: '#a1a1aa', unit: '', dashed: true },
  { key: 'outputPerHour', name: 'True Productivity / Hr (+4%)', color: '#06b6d4', unit: '' },
];

export const ukProductivityPuzzleStats: StatCallout[] = [
  { label: 'Headline GDP Growth', value: '+22%', change: 'Input Driven (Population/Debt)', trend: 'up' },
  { label: 'True Hourly Productivity', value: '+4.1%', change: '17-Year Stagnation', trend: 'down' },
  { label: 'Real Median Wage (UK)', value: '-1.8%', change: 'Below 2007 Peak', trend: 'down' },
  { label: 'Output Illusion', value: '82%', change: 'Of Growth was Brute Inputs', trend: 'neutral' },
];

