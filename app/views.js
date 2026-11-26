// Views: one render function per page of the site. Every page is reached by
// a link in the masthead, shows real figures with their source and year, and
// every control on it does what it says.
import { COUNTRY, YEARS, SERIES, PROVINCES, AGE_BANDS, SECTORS, TRADE_PARTNERS, PRICE_INDEX, HEADLINE_NUMBERS, provinceSeries, sourceLine, fmt, fmtInt, pctChange } from './data.js';
import { lineChart, hbars, vbars, pyramid, sparkline } from './charts.js';

const PYRAMID = [
  { band: '0–14', men: 12.3, women: 11.8 },
  { band: '15–24', men: 9.1, women: 8.7 },
  { band: '25–54', men: 19.7, women: 19.2 },
  { band: '55–64', men: 4.6, women: 5.0 },
  { band: '65+', men: 4.1, women: 5.5 },
];

function keyFigure(value, label, sub) {
  return `<div class="kf"><div class="kf-value">${value}</div><div class="kf-label">${label}</div><div class="kf-sub">${sub}</div></div>`;
}

function sectionHead(title, intro) {
  return `<h2>${title}</h2><p class="lede">${intro}</p>`;
}

function sourceNote(key) {
  return `<p class="source">${sourceLine(key)}</p>`;
}

function provinceRow(p) {
  const s = provinceSeries(p);
  return `<tr data-province="${p.id}">
    <td><a href="#regions/${p.id}">${p.name}</a></td>
    <td class="num">${fmt(p.pop)}</td>
    <td class="num">${fmtInt(p.area)}</td>
    <td class="num">$${fmtInt(p.gdpPc)}</td>
    <td class="num">${fmt(p.unemp)}%</td>
    <td class="num">${fmt(p.life)}</td>
    <td>${sparkline(s.pops, p.growth >= 1.5 ? '#0e6b5c' : '#c2401a')}</td>
  </tr>`;
}

export function viewOverview() {
  const day = HEADLINE_NUMBERS[new Date().getDate() % HEADLINE_NUMBERS.length];
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <h1>Every number<br>of one country.</h1>
    <p class="hero-sub">Kalandra, counted. Population, work, prices and trade for all 12 provinces — thirty years of figures, published by the National Statistics Office, free for anyone to read.</p>
    <div class="headline-number">
      <div class="hn-figure">${day.figure}</div>
      <div class="hn-label">${day.label}</div>
      <p>${day.detail}</p>
    </div>
    <div class="key-figures">
      ${keyFigure('48.2M', 'People', 'Census 2025 · +0.4% on 2024')}
      ${keyFigure('$312.3B', 'Economy (GDP)', '2025 · +0.8% on 2024')}
      ${keyFigure('71.4 yrs', 'Life expectancy', 'at birth, 2025')}
      ${keyFigure('6.0%', 'Unemployment', 'Q3 2025 labour survey')}
    </div>
  </section>

  <section class="block">
    ${sectionHead('Thirty years, one line', 'Pick a measure and watch Kalandra change from 1995 to 2025. The 2020 dip is the pandemic year — the only fall in GDP in the whole series.')}
    <div class="chart-tabs" role="group" aria-label="Choose a measure">
      <button data-metric="population" class="tab active" type="button">Population</button>
      <button data-metric="gdp" class="tab" type="button">GDP</button>
      <button data-metric="exports" class="tab" type="button">Exports</button>
      <button data-metric="lifeExpectancy" class="tab" type="button">Life expectancy</button>
    </div>
    <div id="hero-chart">${lineChart(SERIES.population, YEARS, { label: 'Population of Kalandra 1995 to 2025', unit: 'M' })}</div>
    ${sourceNote('yearbook')}
  </section>

  <section class="block">
    ${sectionHead('Twelve provinces, one table', 'Alden holds the capital and 7.4 million people; Iver holds the wide north and 2.9 million. Sort the table, or open any province to read its whole story.')}
    <table class="data-table" id="province-table">
      <thead><tr><th>Province</th><th class="num">People (M)</th><th class="num">Area (km²)</th><th class="num">GDP per head</th><th class="num">Jobless</th><th class="num">Lives to</th><th>2015–25</th></tr></thead>
      <tbody>${top.map(provinceRow).join('')}</tbody>
    </table>
    <p><a class="button" href="#regions">See all twelve provinces →</a></p>
    ${sourceNote('provinces')}
  </section>

  <section class="block">
    ${sectionHead('How Kalandra changed', 'Four facts from thirty years of counting. Each one is a figure you can check in the yearbook.')}
    <ol class="fact-list">
      <li><strong>16.1 million more people.</strong> Population grew from 32.1 million in 1995 to 48.2 million in 2025 — half as fast again, in one generation.</li>
      <li><strong>Life got 7.2 years longer.</strong> A newborn in 2025 can expect 71.4 years, against 64.2 in 1995.</li>
      <li><strong>Prices calmed.</strong> Inflation ran at 8.4% in 1995 and 3.1% in 2025; the worst year of the series was 2009, at 7.8%.</li>
      <li><strong>Work moved indoors.</strong> Services now employ 58.4% of workers; farming, which employed a third of workers in 1995, employs 13.7%.</li>
    </ol>
    ${sourceNote('yearbook')}
  </section>`;
}

export function viewPopulation() {
  return `
  <section class="block">
    ${sectionHead('People', '48.2 million Kalandrans, counted in the Census of 2025. The pyramid below is the shape of the country: wide at the bottom, narrow at the top — a young country, still growing.')}
    <div class="key-figures">
      ${keyFigure('48.2M', 'Population', 'Census 2025')}
      ${keyFigure('29.4', 'Median age', 'years, 2025')}
      ${keyFigure('24.1%', 'Under fifteen', '11.6 million children')}
      ${keyFigure('+0.4%', 'Growth in 2025', 'slowest since 1998')}
    </div>
    ${pyramid(PYRAMID)}
    <p class="source">Source: KNSO Census 2025, first release, March 2025 · Kalandra National Statistics Office</p>
  </section>

  <section class="block">
    ${sectionHead('Growth, year by year', 'Population rose every year of the series — but the pace halved. The 1990s added 600,000 people a year; the 2020s add about 200,000.')}
    ${lineChart(SERIES.population, YEARS, { label: 'Population 1995 to 2025', unit: 'M', color: '#0e6b5c' })}
    ${sourceNote('yearbook')}
  </section>

  <section class="block">
    ${sectionHead('Who lives here', 'Five age bands, as shares of the whole population. The 25–54 band — the working years — is the biggest single slice of Kalandra.')}
    ${hbars(AGE_BANDS.map((a) => ({ label: 'Age ' + a.band, value: a.share, text: fmt(a.share) + '%' })), { label: 'Age structure 2025' })}
    ${sourceNote('census')}
  </section>

  <section class="block">
    ${sectionHead('Where growth lives', 'Kestrel grows fastest, at 2.3% a year — copper money brings workers. Iver grows slowest, at 0.3%. The gap between them is the story of the last decade.')}
    ${hbars([...PROVINCES].sort((a, b) => b.growth - a.growth).map((p) => ({ label: p.name, value: p.growth, text: fmt(p.growth) + '%/yr', color: p.growth >= 1.5 ? '#0e6b5c' : '#c2401a' })), { label: 'Average yearly population growth 2015 to 2025' })}
    ${sourceNote('provinces')}
  </section>`;
}

export function viewEconomy() {
  return `
  <section class="block">
    ${sectionHead('Economy', 'Kalandra made $312.3 billion of goods and services in 2025 — $6,480 for every person. Exports were worth $106.8 billion, a third of everything the country makes.')}
    <div class="key-figures">
      ${keyFigure('$312.3B', 'GDP, 2025', '+0.8% on 2024')}
      ${keyFigure('$6,480', 'GDP per person', 'Kestrel $10,400 · Iver $3,920')}
      ${keyFigure('$106.8B', 'Exports, 2025', '34.2% of GDP')}
      ${keyFigure('58.4%', 'Work in services', '27.9% industry · 13.7% farming')}
    </div>
    ${lineChart(SERIES.gdp, YEARS, { label: 'GDP 1995 to 2025 in billion US dollars', unit: '' })}
    ${sourceNote('yearbook')}
  </section>

  <section class="block">
    ${sectionHead('What Kalandra sells', 'Copper and timber first, then machines and food. Exports grew sevenfold since 1995 — faster than the economy itself.')}
    ${lineChart(SERIES.exports, YEARS, { label: 'Exports 1995 to 2025 in billion US dollars', color: '#0e6b5c' })}
    ${sourceNote('trade')}
  </section>

  <section class="block">
    ${sectionHead('Who buys it', 'Meridia is the biggest customer, taking 18.2 cents of every export dollar. No single buyer takes more than a fifth — the trade book is spread wide on purpose.')}
    ${hbars(TRADE_PARTNERS.map((t) => ({ label: t.partner, value: t.share, text: fmt(t.share) + '%' })), { label: 'Export destinations 2025' })}
    ${sourceNote('trade')}
  </section>

  <section class="block">
    ${sectionHead('Who does the work', 'Services employ nearly three in five workers. Industry — mining, mills, shipyards — employs just over one in four; farming one in seven.')}
    ${vbars(SECTORS.map((s) => ({ label: s.sector, value: s.share, text: fmt(s.share) + '%' })), { label: 'Employment by sector 2025', unit: '%' })}
    <ul class="note-list">${SECTORS.map((s) => `<li><strong>${s.sector} — ${fmt(s.share)}%:</strong> ${s.note}.</li>`).join('')}</ul>
    ${sourceNote('labour')}
  </section>`;
}

export function viewPrices() {
  return `
  <section class="block">
    ${sectionHead('Prices & work', 'Prices rose 3.1% in 2025 and pay rose faster: the median wage is $486 a month, up 4.2% on the year. Six in every hundred workers are looking for work.')}
    <div class="key-figures">
      ${keyFigure('3.1%', 'Inflation, 2025', 'was 8.4% in 1995')}
      ${keyFigure('$486', 'Median wage', 'per month, 2025')}
      ${keyFigure('6.0%', 'Unemployment', 'Q3 2025 survey')}
      ${keyFigure('119.8', 'Price level', '2020 = 100')}
    </div>
    ${lineChart(SERIES.inflation, YEARS, { label: 'Inflation 1995 to 2025, percent per year', unit: '%' })}
    ${sourceNote('prices')}
  </section>

  <section class="block">
    ${sectionHead('What costs more', 'Housing has risen fastest since 2020 — the price index stands at 124.7 against 119.8 for all items. Transport rose slowest, at 112.9.')}
    ${hbars([...PRICE_INDEX].sort((a, b) => b.index - a.index).map((p) => ({ label: p.group, value: p.index - 100, text: fmt(p.index) })), { label: 'Consumer price index 2025, 2020 equals 100' })}
    ${sourceNote('prices')}
  </section>

  <section class="block">
    ${sectionHead('Work, province by province', 'Kestrel has the least joblessness (3.9%) and the highest pay ($688 a month). Gareth has the most joblessness (8.4%) and Iver the lowest pay ($318).')}
    <table class="data-table">
      <thead><tr><th>Province</th><th class="num">Jobless</th><th class="num">Median wage / month</th><th class="num">Life expectancy</th></tr></thead>
      <tbody>${[...PROVINCES].sort((a, b) => a.unemp - b.unemp).map((p) => `<tr><td><a href="#regions/${p.id}">${p.name}</a></td><td class="num">${fmt(p.unemp)}%</td><td class="num">$${fmtInt(p.wage)}</td><td class="num">${fmt(p.life)} yrs</td></tr>`).join('')}</tbody>
    </table>
    ${sourceNote('labour')}
  </section>

  <section class="block">
    ${sectionHead('Joblessness over thirty years', 'The rate fell from 7.8% in 1995 to 5.0% in 2019, jumped to 7.4% in the pandemic year, and has fallen every year since — to 6.0% in 2025.')}
    ${lineChart(SERIES.unemployment, YEARS, { label: 'Unemployment 1995 to 2025, percent', unit: '%', color: '#0e6b5c' })}
    ${sourceNote('labour')}
  </section>`;
}

export function viewRegions(filter = '', sortKey = 'pop') {
  const q = filter.trim().toLowerCase();
  const rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const sorted = [...rows].sort((a, b) => {
    if (sortKey === 'name') return a.name.localeCompare(b.name);
    if (sortKey === 'gdpPc') return b.gdpPc - a.gdpPc;
    if (sortKey === 'unemp') return a.unemp - b.unemp;
    return b.pop - a.pop;
  });
  return `
  <section class="block">
    ${sectionHead('Regions', 'Twelve provinces, 412,800 square kilometres, 48.2 million people. Search the table, sort it by any column, or open a province to read its whole story.')}
    <div class="toolbar">
      <label>Search <input id="region-search" type="search" placeholder="Province or capital…" value="${filter.replace(/"/g, '&quot;')}" aria-label="Search provinces"></label>
      <label>Sort by
        <select id="region-sort" aria-label="Sort provinces">
          <option value="pop"${sortKey === 'pop' ? ' selected' : ''}>Most people</option>
          <option value="gdpPc"${sortKey === 'gdpPc' ? ' selected' : ''}>Richest per head</option>
          <option value="unemp"${sortKey === 'unemp' ? ' selected' : ''}>Least jobless</option>
          <option value="name"${sortKey === 'name' ? ' selected' : ''}>Name A–Z</option>
        </select>
      </label>
      <a class="button" href="#compare">Compare two provinces →</a>
    </div>
    <table class="data-table" id="province-table">
      <thead><tr><th>Province</th><th class="num">People (M)</th><th class="num">Area (km²)</th><th class="num">GDP per head</th><th class="num">Jobless</th><th class="num">Lives to</th><th>2015–25</th></tr></thead>
      <tbody>${sorted.map(provinceRow).join('') || '<tr><td colspan="7">No province matches that search.</td></tr>'}</tbody>
    </table>
    ${sourceNote('provinces')}
  </section>`;
}

export function viewProvince(id) {
  const p = PROVINCES.find((x) => x.id === id);
  if (!p) return `<section class="block"><h2>No such province</h2><p class="lede">Kalandra has twelve provinces. <a href="#regions">See them all</a>.</p></section>`;
  const s = provinceSeries(p);
  const density = Math.round((p.pop * 1000000) / p.area);
  const rank = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.id === id) + 1;
  return `
  <section class="block">
    <p class="crumb"><a href="#regions">← All provinces</a></p>
    <h1>${p.name}</h1>
    <p class="lede">${p.note} Its capital is ${p.capital}. It is the ${rank === 1 ? 'largest' : ordinal(rank) + ' largest'} province of Kalandra, with ${fmt(p.pop)} million people on ${fmtInt(p.area)} square kilometres — ${fmtInt(density)} people per square kilometre.</p>
    <div class="key-figures">
      ${keyFigure(fmt(p.pop) + 'M', 'People', 'Census 2025')}
      ${keyFigure('$' + fmtInt(p.gdpPc), 'GDP per head', 'national $6,480')}
      ${keyFigure(fmt(p.unemp) + '%', 'Jobless', 'national 6.0%')}
      ${keyFigure(fmt(p.life) + ' yrs', 'Life expectancy', 'national 71.4 yrs')}
    </div>
    ${lineChart(s.pops, s.years, { label: 'Population of ' + p.name + ' 2015 to 2025', unit: 'M', color: '#0e6b5c' })}
    <p class="source">Source: KNSO Provincial Yearbook 2025 · Kalandra National Statistics Office</p>
    <p><a class="button" href="#compare?a=${p.id}">Compare ${p.name} with another province →</a></p>
  </section>`;
}

function ordinal(n) {
  return n + (n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
}

export function viewCompare(aId = 'alden', bId = 'kestrel') {
  const a = PROVINCES.find((x) => x.id === aId) || PROVINCES[0];
  const b = PROVINCES.find((x) => x.id === bId) || PROVINCES[10];
  const opts = (sel) => PROVINCES.map((p) => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${p.name}</option>`).join('');
  const rows = [
    { label: 'People (millions)', av: a.pop, bv: b.pop, text: (v) => fmt(v) + 'M' },
    { label: 'GDP per head (USD)', av: a.gdpPc, bv: b.gdpPc, text: (v) => '$' + fmtInt(v) },
    { label: 'Jobless (%)', av: a.unemp, bv: b.unemp, text: (v) => fmt(v) + '%', lowerBetter: true },
    { label: 'Life expectancy (yrs)', av: a.life, bv: b.life, text: (v) => fmt(v) },
    { label: 'Median wage (USD/mo)', av: a.wage, bv: b.wage, text: (v) => '$' + fmtInt(v) },
    { label: 'Growth 2015–25 (%/yr)', av: a.growth, bv: b.growth, text: (v) => fmt(v) + '%' },
  ];
  const wins = rows.reduce((acc, r) => {
    const aw = r.lowerBetter ? r.av < r.bv : r.av > r.bv;
    return acc + (aw ? 1 : 0);
  }, 0);
  const verdict = wins >= 4 ? `${a.name} leads on ${wins} of 6 measures.` : wins <= 2 ? `${b.name} leads on ${6 - wins} of 6 measures.` : 'Dead even — three measures each.';
  return `
  <section class="block">
    ${sectionHead('Compare two provinces', 'Pick any two of the twelve and put them side by side. The richer province is not always the healthier one — check the numbers before you decide.')}
    <div class="toolbar">
      <label>First <select id="cmp-a" aria-label="First province">${opts(a.id)}</select></label>
      <label>Second <select id="cmp-b" aria-label="Second province">${opts(b.id)}</select></label>
      <button class="button" id="cmp-swap" type="button">Swap</button>
    </div>
    <p class="verdict">${verdict}</p>
    <table class="data-table compare-table">
      <thead><tr><th>Measure</th><th class="num">${a.name}</th><th class="num">${b.name}</th><th class="num">Difference</th></tr></thead>
      <tbody>${rows.map((r) => {
        const d = pctChange(r.bv, r.av);
        return `<tr><td>${r.label}</td><td class="num"><strong>${r.text(r.av)}</strong></td><td class="num"><strong>${r.text(r.bv)}</strong></td><td class="num">${d >= 0 ? '+' : ''}${fmt(d)}%</td></tr>`;
      }).join('')}</tbody>
    </table>
    <p class="lede">${a.name}: ${a.note}</p>
    <p class="lede">${b.name}: ${b.note}</p>
    ${sourceNote('provinces')}
  </section>`;
}

export function viewMethods() {
  return `
  <section class="block">
    ${sectionHead('Methods & sources', 'How every figure on this site was made, and where to check it. Nothing here is estimated in secret: the office publishes its methods with its numbers.')}
    <h3>Where the numbers come from</h3>
    <ul class="note-list">
      <li><strong>Statistical Yearbook 2025</strong> — the office's annual record: population, GDP, prices and trade, 1995–2025.</li>
      <li><strong>Census 2025</strong> — every household counted in March 2025; the first release gives population by province and age.</li>
      <li><strong>Labour Force Survey, Q3 2025</strong> — 42,000 households interviewed; unemployment and wages come from it.</li>
      <li><strong>Consumer Price Index, October 2025</strong> — prices collected in 38 towns, 2020 = 100.</li>
      <li><strong>Provincial Yearbook 2025</strong> — each province's own tables, checked against the national yearbook.</li>
    </ul>
    <h3>How to read the figures</h3>
    <ul class="note-list">
      <li>GDP is in US dollars at current prices; GDP per head divides it by the census population.</li>
      <li>Unemployment counts people without work who looked for work in the last four weeks.</li>
      <li>The median wage is the middle wage: half of workers earn more, half earn less.</li>
      <li>Life expectancy is the years a newborn can expect to live at 2025 death rates.</li>
    </ul>
    <h3>Take the data with you</h3>
    <p class="lede">The whole dataset behind this site — all twelve provinces, all thirty years — as one file you can open in a spreadsheet.</p>
    <p><button class="button" id="download-csv" type="button">Download the dataset (CSV)</button></p>
    <p class="source">Kalandra National Statistics Office, founded 1962 · Alden City · This site works offline: every figure, chart and word is in its own files.</p>
  </section>`;
}

// Page titles, one per route, so the browser tab and the dossier both name
// the page the visitor is on.
export const PAGE_TITLES = {
  overview: 'Kalandra — National Statistics Office',
  population: 'People — Kalandra National Statistics Office',
  economy: 'Economy — Kalandra National Statistics Office',
  prices: 'Prices & Work — Kalandra National Statistics Office',
  regions: 'Regions — Kalandra National Statistics Office',
  compare: 'Compare Provinces — Kalandra National Statistics Office',
  methods: 'Methods & Sources — Kalandra National Statistics Office',
};

export function viewNotFound() {
  return `<section class="block"><h2>That page is not in the atlas</h2><p class="lede">The site has seven pages: overview, people, economy, prices and work, regions, compare, and methods. <a href="#overview">Start at the overview</a>.</p></section>`;
}

export function csvText() {
  const head = 'province,capital,population_millions_2025,area_km2,gdp_per_head_usd,unemployment_pct,life_expectancy_yrs,median_wage_usd_month,growth_pct_per_year\n';
  return head + PROVINCES.map((p) => [p.name, p.capital, p.pop, p.area, p.gdpPc, p.unemp, p.life, p.wage, p.growth].join(',')).join('\n');
}
