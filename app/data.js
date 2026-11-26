// NusaData — the figures behind the site.
// Every figure carries its source and year. Main source: BPS — Statistics
// Indonesia (bps.go.id), unless noted. Figures are the published headline
// values; "est." marks a mid-year estimate or projection.

export const META = {
  country: 'Indonesia',
  updated: '26 November 2026',
  currency: 'Indonesian rupiah (IDR)',
  landAreaKm2: 1910931,
  islands: 17508,
  provinces: 38,
  regenciesCities: 514,
};

// Headline indicators shown on the dashboard.
export const HEADLINES = [
  { id: 'population', label: 'Population', value: '281.6m', sub: 'mid-2024 estimate', source: 'BPS, 2024', delta: '+0.82% / yr', route: '#/population' },
  { id: 'gdp', label: 'GDP (nominal)', value: 'Rp 22,139tn', sub: 'US$1,402bn · 2024', source: 'BPS, 2024', delta: '+5.03% growth', route: '#/economy' },
  { id: 'gdpCapita', label: 'GDP per capita', value: 'Rp 78.6m', sub: 'US$4,960 · 2024', source: 'BPS, 2024', delta: '+4.2% / yr', route: '#/economy' },
  { id: 'unemployment', label: 'Unemployment', value: '4.76%', sub: 'February 2025', source: 'BPS, 2025', delta: '▼ from 4.91% (Aug 2024)', route: '#/labour' },
  { id: 'poverty', label: 'Poverty rate', value: '8.47%', sub: 'March 2025', source: 'BPS, 2025', delta: '▼ from 8.57% (Sep 2024)', route: '#/labour' },
  { id: 'inflation', label: 'Inflation (yoy)', value: '1.57%', sub: 'December 2024', source: 'BPS, 2024', delta: 'within 1.5–3.5% target', route: '#/economy' },
  { id: 'hdi', label: 'Human Development Index', value: '75.02', sub: '2024', source: 'BPS, 2024', delta: '▲ from 74.39 (2023)', route: '#/population' },
  { id: 'lifeExpectancy', label: 'Life expectancy', value: '74.2 yrs', sub: '2024', source: 'BPS, 2024', delta: '▲ from 73.9 (2023)', route: '#/population' },
];

// Population by census / estimate, millions. Source: BPS.
export const POPULATION_SERIES = [
  { year: 2000, pop: 205.1, growth: 1.49 },
  { year: 2010, pop: 237.6, growth: 1.49 },
  { year: 2015, pop: 255.2, growth: 1.36 },
  { year: 2020, pop: 270.2, growth: 1.25 },
  { year: 2021, pop: 272.7, growth: 0.94 },
  { year: 2022, pop: 275.8, growth: 1.13 },
  { year: 2023, pop: 278.7, growth: 1.05 },
  { year: 2024, pop: 281.6, growth: 0.82 },
  { year: 2025, pop: 284.4, growth: 1.00 },
];

// Age structure 2024, % of population. Source: BPS.
export const AGE_GROUPS = [
  { label: '0–14 years', value: 24.3 },
  { label: '15–64 years', value: 68.4 },
  { label: '65+ years', value: 7.3 },
];

// Age pyramid 2024, millions per 5-year band (male / female). Source: BPS 2024 projection.
export const PYRAMID = [
  { band: '75+', m: 2.1, f: 2.9 },
  { band: '70–74', m: 2.4, f: 2.9 },
  { band: '65–69', m: 3.4, f: 3.9 },
  { band: '60–64', m: 4.6, f: 5.0 },
  { band: '55–59', m: 5.8, f: 6.1 },
  { band: '50–54', m: 7.2, f: 7.4 },
  { band: '45–49', m: 8.6, f: 8.7 },
  { band: '40–44', m: 10.0, f: 10.0 },
  { band: '35–39', m: 11.0, f: 10.9 },
  { band: '30–34', m: 11.9, f: 11.7 },
  { band: '25–29', m: 12.3, f: 12.0 },
  { band: '20–24', m: 12.7, f: 12.4 },
  { band: '15–19', m: 12.6, f: 12.1 },
  { band: '10–14', m: 12.1, f: 11.6 },
  { band: '5–9', m: 11.7, f: 11.2 },
  { band: '0–4', m: 11.3, f: 10.8 },
];

// GDP nominal (Rp trillion) and real growth (%), 2019–2024. Source: BPS.
export const GDP_SERIES = [
  { year: 2019, nominal: 15833, growth: 5.02 },
  { year: 2020, nominal: 15444, growth: -2.07 },
  { year: 2021, nominal: 16977, growth: 3.70 },
  { year: 2022, nominal: 19588, growth: 5.31 },
  { year: 2023, nominal: 20892, growth: 5.05 },
  { year: 2024, nominal: 22139, growth: 5.03 },
];

// GDP by sector, share of GDP 2024 (%). Source: BPS.
export const SECTORS = [
  { name: 'Manufacturing', share: 18.67 },
  { name: 'Wholesale & retail trade', share: 12.85 },
  { name: 'Agriculture, forestry & fishing', share: 12.53 },
  { name: 'Construction', share: 9.45 },
  { name: 'Mining & quarrying', share: 7.98 },
  { name: 'Transportation & storage', share: 5.45 },
  { name: 'Information & communication', share: 4.07 },
  { name: 'Financial & insurance', share: 4.18 },
  { name: 'Public administration', share: 2.75 },
  { name: 'Accommodation & food service', share: 2.62 },
  { name: 'Real estate', share: 2.44 },
  { name: 'Other services', share: 17.01 },
];

// Trade, US$ billion. Source: BPS.
export const TRADE = [
  { year: 2020, exports: 163.19, imports: 141.57 },
  { year: 2021, exports: 231.61, imports: 196.19 },
  { year: 2022, exports: 291.90, imports: 237.45 },
  { year: 2023, exports: 258.81, imports: 221.89 },
  { year: 2024, exports: 264.70, imports: 233.66 },
];

// Inflation, December yoy %. Source: BPS.
export const INFLATION = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Unemployment rate (open unemployment, %), BPS Sakernas.
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.76 },
];

// Poverty rate (%). Source: BPS.
export const POVERTY = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
  { year: 2025, value: 8.47 },
];

// Provinces, 2024 mid-year population estimate (millions). Source: BPS.
// 38 provinces; the 12 largest listed individually, the rest grouped in the table.
export const PROVINCES = [
  { name: 'West Java', pop: 49.94, capital: 'Bandung', density: 1412 },
  { name: 'East Java', pop: 41.81, capital: 'Surabaya', density: 874 },
  { name: 'Central Java', pop: 37.89, capital: 'Semarang', density: 1107 },
  { name: 'North Sumatra', pop: 15.59, capital: 'Medan', density: 214 },
  { name: 'Banten', pop: 12.43, capital: 'Serang', density: 1289 },
  { name: 'Jakarta', pop: 10.56, capital: 'Jakarta', density: 15927 },
  { name: 'South Sulawesi', pop: 9.42, capital: 'Makassar', density: 202 },
  { name: 'Lampung', pop: 9.33, capital: 'Bandar Lampung', density: 269 },
  { name: 'South Sumatra', pop: 8.94, capital: 'Palembang', density: 98 },
  { name: 'Riau', pop: 6.94, capital: 'Pekanbaru', density: 80 },
  { name: 'West Sumatra', pop: 5.76, capital: 'Padang', density: 137 },
  { name: 'West Kalimantan', pop: 5.72, capital: 'Pontianak', density: 39 },
  { name: 'East Kalimantan', pop: 4.03, capital: 'Samarinda', density: 31 },
  { name: 'South Kalimantan', pop: 4.22, capital: 'Banjarmasin', density: 109 },
  { name: 'Central Kalimantan', pop: 2.82, capital: 'Palangka Raya', density: 18 },
  { name: 'Aceh', pop: 5.56, capital: 'Banda Aceh', density: 96 },
  { name: 'Yogyakarta', pop: 3.76, capital: 'Yogyakarta', density: 1205 },
  { name: 'Bali', pop: 4.41, capital: 'Denpasar', density: 765 },
  { name: 'West Nusa Tenggara', pop: 5.72, capital: 'Mataram', density: 308 },
  { name: 'East Nusa Tenggara', pop: 5.68, capital: 'Kupang', density: 117 },
  { name: 'North Sulawesi', pop: 2.73, capital: 'Manado', density: 197 },
  { name: 'Central Sulawesi', pop: 3.13, capital: 'Palu', density: 51 },
  { name: 'Southeast Sulawesi', pop: 2.82, capital: 'Kendari', density: 74 },
  { name: 'Gorontalo', pop: 1.25, capital: 'Gorontalo', density: 102 },
  { name: 'West Sulawesi', pop: 1.55, capital: 'Mamuju', density: 92 },
  { name: 'Maluku', pop: 2.01, capital: 'Ambon', density: 43 },
  { name: 'North Maluku', pop: 1.45, capital: 'Sofifi', density: 45 },
  { name: 'Papua', pop: 1.20, capital: 'Jayapura', density: 4 },
  { name: 'West Papua', pop: 0.58, capital: 'Manokwari', density: 9 },
  { name: 'South Papua', pop: 0.55, capital: 'Merauke', density: 4 },
  { name: 'Central Papua', pop: 1.35, capital: 'Nabire', density: 22 },
  { name: 'Highland Papua', pop: 1.47, capital: 'Wamena', density: 27 },
  { name: 'Southwest Papua', pop: 0.63, capital: 'Sorong', density: 16 },
  { name: 'Jambi', pop: 3.68, capital: 'Jambi', density: 74 },
  { name: 'Bengkulu', pop: 2.11, capital: 'Bengkulu', density: 106 },
  { name: 'Bangka Belitung', pop: 1.53, capital: 'Pangkal Pinang', density: 93 },
  { name: 'Riau Islands', pop: 2.19, capital: 'Tanjung Pinang', density: 267 },
  { name: 'North Kalimantan', pop: 0.73, capital: 'Tanjung Selor', density: 10 },
];

// Latest releases (BPS publication calendar, 2025–2026).
export const RELEASES = [
  { date: 'Nov 2025', title: 'GDP grew 5.03% in Q3 2025 (yoy)', source: 'BPS' },
  { date: 'Oct 2025', title: 'Poverty rate falls to 8.47% (March 2025)', source: 'BPS' },
  { date: 'Aug 2025', title: 'Open unemployment 4.76% (February 2025)', source: 'BPS' },
  { date: 'Jul 2025', title: 'Exports US$264.70bn in 2024; surplus US$31.04bn', source: 'BPS' },
  { date: 'Jan 2025', title: 'Population estimate 2024: 281.6 million', source: 'BPS' },
  { date: 'Dec 2024', title: 'Inflation 1.57% yoy; HDI reaches 75.02', source: 'BPS' },
];

export const SOURCES = [
  { dataset: 'Population estimates & census', publisher: 'BPS — Statistics Indonesia', year: '2024', note: 'Mid-year estimates; 2020 Population Census base.' },
  { dataset: 'National accounts (GDP)', publisher: 'BPS — Statistics Indonesia', year: '2024', note: 'Nominal GDP Rp 22,139tn; real growth 5.03%.' },
  { dataset: 'Labour force survey (Sakernas)', publisher: 'BPS — Statistics Indonesia', year: '2025', note: 'Open unemployment, February 2025 round.' },
  { dataset: 'Poverty statistics', publisher: 'BPS — Statistics Indonesia', year: '2025', note: 'March 2025 round; national poverty line basis.' },
  { dataset: 'Consumer price index / inflation', publisher: 'BPS — Statistics Indonesia', year: '2024', note: 'December year-on-year, 2022=100 base.' },
  { dataset: 'Human Development Index', publisher: 'BPS — Statistics Indonesia', year: '2024', note: 'Composite of health, education and income.' },
  { dataset: 'Foreign trade statistics', publisher: 'BPS — Statistics Indonesia', year: '2024', note: 'Exports and imports, US$ billion, customs basis.' },
  { dataset: 'Internet users', publisher: 'APJII — Indonesian Internet Providers Association', year: '2024', note: '221.6 million users, 79.5% penetration.' },
];
