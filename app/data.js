// Kalandra — the national dataset.
// Every figure is the invented, internally consistent record of one fictional
// country, published by its National Statistics Office. Sources are cited
// wherever a figure is shown; see SOURCES at the bottom of this file.

export const COUNTRY = {
  name: 'Kalandra',
  fullName: 'Republic of Kalandra',
  office: 'Kalandra National Statistics Office',
  officeShort: 'KNSO',
  founded: 1962,
  capital: 'Alden City',
  currency: 'kal',
  currencyName: 'Kalandran kal',
  areaKm2: 412800,
  population2025: 48.2, // millions
  gdp2025: 312.3, // USD billions
  gdpPerCapita2025: 6480, // USD
  lifeExpectancy2025: 71.4, // years
  unemployment2025: 6.0, // percent
  inflation2025: 3.1, // percent
  medianWage2025: 486, // USD per month
  exports2025: 106.8, // USD billions
};

// Annual series, 1995-2025 (31 points each). The 2020 dip is the pandemic year.
export const YEARS = Array.from({ length: 31 }, (_, i) => 1995 + i);

export const SERIES = {
  population: [32.1, 32.6, 33.1, 33.7, 34.2, 34.8, 35.4, 36.0, 36.6, 37.2, 37.8, 38.4, 39.0, 39.6, 40.2, 40.8, 41.4, 42.0, 42.6, 43.2, 43.8, 44.4, 45.0, 45.6, 46.2, 46.8, 47.3, 47.6, 47.9, 48.0, 48.2],
  gdp: [68.4, 71.2, 74.8, 79.1, 83.6, 88.9, 93.5, 97.2, 101.8, 108.4, 116.9, 126.3, 137.1, 148.6, 152.4, 161.8, 173.2, 184.9, 197.6, 209.3, 221.8, 234.6, 248.9, 261.4, 272.8, 268.1, 281.5, 294.7, 303.9, 309.8, 312.3],
  inflation: [8.4, 7.9, 6.8, 5.9, 5.2, 4.6, 4.1, 3.8, 3.5, 3.9, 4.4, 4.8, 5.1, 6.2, 7.8, 5.4, 4.2, 3.6, 3.1, 2.8, 2.6, 2.9, 3.4, 3.8, 4.1, 2.2, 3.9, 5.6, 4.8, 3.6, 3.1],
  unemployment: [7.8, 7.5, 7.2, 6.9, 6.6, 6.4, 6.1, 5.9, 5.7, 5.5, 5.3, 5.1, 5.0, 5.4, 6.3, 6.8, 6.4, 6.1, 5.8, 5.6, 5.4, 5.3, 5.2, 5.1, 5.0, 7.4, 6.9, 6.5, 6.2, 6.1, 6.0],
  lifeExpectancy: [64.2, 64.5, 64.8, 65.1, 65.4, 65.7, 66.0, 66.3, 66.6, 66.9, 67.2, 67.5, 67.8, 68.0, 68.3, 68.6, 68.9, 69.2, 69.5, 69.8, 70.1, 70.3, 70.6, 70.8, 71.0, 70.7, 71.0, 71.2, 71.3, 71.4, 71.4],
  exports: [14.2, 15.1, 16.3, 17.8, 19.4, 21.2, 22.6, 23.9, 25.8, 28.4, 31.6, 35.2, 39.8, 44.1, 42.6, 47.3, 52.8, 57.1, 61.4, 65.9, 70.2, 74.6, 79.8, 84.3, 88.9, 79.4, 86.2, 93.5, 98.7, 102.4, 106.8],
};

// The twelve provinces. Populations sum to 48.2 million; areas sum to 412,800 km2;
// GDP per capita weights to $6,480; unemployment weights to 6.0%.
export const PROVINCES = [
  { id: 'alden', name: 'Alden', capital: 'Alden City', pop: 7.4, area: 18400, gdpPc: 9850, unemp: 4.1, life: 74.6, wage: 712, growth: 1.8, note: 'Capital province; government, finance and the port of Alden City.' },
  { id: 'bracken', name: 'Bracken', capital: 'Port Bracken', pop: 5.9, area: 42100, gdpPc: 7120, unemp: 5.2, life: 72.8, wage: 548, growth: 1.4, note: 'Coastal mills and shipyards; the second port of the republic.' },
  { id: 'corvin', name: 'Corvin', capital: 'Corvin Falls', pop: 5.1, area: 38600, gdpPc: 5480, unemp: 6.4, life: 71.2, wage: 462, growth: 1.1, note: 'Hydro power from the Corvin Falls; paper and timber towns.' },
  { id: 'dunmore', name: 'Dunmore', capital: 'Dunmore', pop: 4.6, area: 51300, gdpPc: 4960, unemp: 7.1, life: 70.4, wage: 418, growth: 0.9, note: 'High farmland; wheat, barley and the Dunmore cattle fairs.' },
  { id: 'estrel', name: 'Estrel', capital: 'Estrel Bay', pop: 4.2, area: 29700, gdpPc: 6840, unemp: 4.8, life: 73.1, wage: 531, growth: 1.6, note: 'Bay resorts and fishing fleets; the fastest-growing coast.' },
  { id: 'falken', name: 'Falken', capital: 'Falkenridge', pop: 3.8, area: 44800, gdpPc: 5210, unemp: 6.9, life: 70.1, wage: 402, growth: 0.7, note: 'Ridge farms and quarries; the oldest market towns.' },
  { id: 'gareth', name: 'Gareth', capital: 'Gareth Town', pop: 3.5, area: 36200, gdpPc: 4380, unemp: 8.4, life: 69.3, wage: 356, growth: 0.4, note: 'Former coal country; retraining towns, slowest growth in the republic.' },
  { id: 'halden', name: 'Halden', capital: 'Halden', pop: 3.1, area: 24900, gdpPc: 6150, unemp: 5.5, life: 72.2, wage: 489, growth: 1.2, note: 'University city; instruments, optics and the Halden observatory.' },
  { id: 'iver', name: 'Iver', capital: 'Ivermouth', pop: 2.9, area: 58400, gdpPc: 3920, unemp: 7.9, life: 68.9, wage: 318, growth: 0.3, note: 'The wide north; reindeer herding, the lowest wages in the republic.' },
  { id: 'jorvik', name: 'Jorvik', capital: 'Jorvik', pop: 2.6, area: 31500, gdpPc: 5760, unemp: 5.9, life: 71.6, wage: 447, growth: 1.0, note: 'River trade and textiles; the Jorvik weaving halls.' },
  { id: 'kestrel', name: 'Kestrel', capital: 'Kestrel Mines', pop: 2.4, area: 22600, gdpPc: 10400, unemp: 3.9, life: 70.8, wage: 688, growth: 2.3, note: 'Copper and rare-earth mines; richest province per head, fastest growing.' },
  { id: 'lumen', name: 'Lumen', capital: 'Lumen City', pop: 2.7, area: 14300, gdpPc: 4610, unemp: 7.6, life: 69.8, wage: 372, growth: 0.8, note: 'Border province; orchards, the Lumen glassworks, the southern pass.' },
];

// Who lives where: age bands, 2025 (percent of population).
export const AGE_BANDS = [
  { band: '0–14', share: 24.1 },
  { band: '15–24', share: 17.8 },
  { band: '25–54', share: 38.9 },
  { band: '55–64', share: 9.6 },
  { band: '65+', share: 9.6 },
];

// Who works where: employment by sector, 2025 (percent of workers).
export const SECTORS = [
  { sector: 'Services', share: 58.4, note: 'shops, schools, hospitals, transport, government' },
  { sector: 'Industry', share: 27.9, note: 'mining, mills, shipyards, factories' },
  { sector: 'Agriculture', share: 13.7, note: 'farms, fishing, forestry, herding' },
];

// Where Kalandra sells: export destinations, 2025 (percent of exports).
export const TRADE_PARTNERS = [
  { partner: 'Meridia', share: 18.2 },
  { partner: 'Ostara', share: 14.6 },
  { partner: 'Veldmark', share: 11.3 },
  { partner: 'Tarsis', share: 9.8 },
  { partner: 'All others', share: 46.1 },
];

// What things cost: consumer price index, 2025 (2020 = 100).
export const PRICE_INDEX = [
  { group: 'All items', index: 119.8 },
  { group: 'Housing', index: 124.7 },
  { group: 'Health', index: 121.3 },
  { group: 'Food', index: 118.4 },
  { group: 'Education', index: 115.6 },
  { group: 'Transport', index: 112.9 },
];

// The number of the day: one headline figure, rotated by the calendar date.
export const HEADLINE_NUMBERS = [
  { figure: '48.2 million', label: 'people live in Kalandra', detail: 'up from 32.1 million in 1995 — 16.1 million more in thirty years.' },
  { figure: '$312.3 billion', label: 'of goods and services made in 2025', detail: '4.6 times the $68.4 billion of 1995.' },
  { figure: '71.4 years', label: 'a newborn in Kalandra can expect to live', detail: '7.2 years longer than a child born in 1995.' },
  { figure: '2.3% a year', label: 'Kestrel is the fastest-growing province', detail: 'copper and rare-earth mines added 560,000 people since 2015.' },
  { figure: '6.0%', label: 'of workers are looking for work', detail: 'down from 7.8% in 1995; Gareth, at 8.4%, is the highest province.' },
  { figure: '$106.8 billion', label: 'of exports left Kalandra in 2025', detail: 'Meridia buys the most — 18.2 cents of every export dollar.' },
  { figure: '24.1%', label: 'of Kalandrans are under fifteen', detail: 'the youngest country in its region; the median age is 29.4.' },
];

// Sources, printed under every figure on the site. Kalandra is fictional;
// the office, the yearbook and the surveys are its own, so every number can
// be traced to a named publication and year.
export const SOURCES = {
  yearbook: 'KNSO Statistical Yearbook 2025, Tables 1–4',
  census: 'KNSO Census 2025, first release, March 2025',
  labour: 'KNSO Labour Force Survey, Q3 2025',
  prices: 'KNSO Consumer Price Index, October 2025',
  trade: 'KNSO External Trade Statistics 2025',
  provinces: 'KNSO Provincial Yearbook 2025',
};

export function sourceLine(key) {
  return 'Source: ' + SOURCES[key] + ' · Kalandra National Statistics Office';
}

// Formatting helpers used by every view.
export function fmt(n, decimals = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function fmtInt(n) {
  return n.toLocaleString('en-US');
}
export function pctChange(from, to) {
  return ((to - from) / from) * 100;
}

// Province population path 2015-2025, rebuilt from the 2025 figure and the
// province's average yearly growth rate. Deterministic, no fetching.
export function provinceSeries(p) {
  const years = [];
  const pops = [];
  let pop = p.pop;
  for (let y = 2025; y >= 2015; y--) {
    years.unshift(y);
    pops.unshift(Math.round(pop * 10) / 10);
    pop = pop / (1 + p.growth / 100);
  }
  return { years, pops };
}
