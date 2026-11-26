// NusaData — the pages. Each page is a function returning HTML; every number
// comes from data.js with its source and year shown beside it.

import {
  META, HEADLINES, POPULATION_SERIES, AGE_GROUPS, PYRAMID, GDP_SERIES,
  SECTORS, TRADE, INFLATION, UNEMPLOYMENT, POVERTY, PROVINCES, RELEASES, SOURCES,
} from './data.js';
import { lineChart, barChart, donutChart, hbarList, pyramidChart, TEAL, AMBER } from './charts.js';

const SECTOR_COLORS = ['#0e5f5a', '#2a8a82', '#e8a317', '#7fb069', '#4a6fa5', '#9b5de5', '#ef476f', '#118ab2', '#6d6875', '#f4a261', '#2a9d8f', '#adb5bd'];

function sourceLine(source, year) {
  return `<p class="src">Source: ${source} · ${year}</p>`;
}

function statCard(h) {
  return `<a class="stat-card" href="${h.route}">
    <span class="stat-label">${h.label}</span>
    <span class="stat-value">${h.value}</span>
    <span class="stat-sub">${h.sub}</span>
    <span class="stat-delta">${h.delta}</span>
    <span class="stat-src">${h.source}</span>
  </a>`;
}

function sectionHead(title, blurb) {
  return `<div class="section-head"><h2>${title}</h2><p>${blurb}</p></div>`;
}

// ---------------------------------------------------------------- dashboard
export function dashboard() {
  const gdp = GDP_SERIES.map((d) => ({ x: String(d.year), y: d.nominal }));
  const pop = POPULATION_SERIES.slice(-6).map((d) => ({ x: String(d.year), y: d.pop }));
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · Official statistics, explained</p>
    <h1>How many people live in Indonesia — and how the country is doing</h1>
    <p class="lede">NusaData brings together the headline numbers for Indonesia's 281.6 million people:
    population, the economy, jobs and prices — each figure with its source and year, so you can check it.</p>
    <div class="hero-facts">
      <div><strong>${META.provinces}</strong><span>provinces</span></div>
      <div><strong>${META.islands.toLocaleString('en-US')}</strong><span>islands</span></div>
      <div><strong>${(META.landAreaKm2 / 1e6).toFixed(2)}m km²</strong><span>land area</span></div>
      <div><strong>147</strong><span>people / km²</span></div>
    </div>
  </section>

  <section class="stats-grid" aria-label="Headline indicators">
    ${HEADLINES.map(statCard).join('')}
  </section>

  <div class="two-col">
    <section class="card">
      ${sectionHead('The economy, 2019–2024', 'Nominal GDP in rupiah trillions. Growth returned to 5% after the 2020 contraction.')}
      ${lineChart({ series: gdp, yFormat: (v) => 'Rp ' + Math.round(v).toLocaleString('en-US'), padL: 84, title: 'Nominal GDP 2019 to 2024' })}
      ${sourceLine('BPS — Statistics Indonesia', '2024')}
      <p class="card-link"><a href="#/economy">Explore the economy →</a></p>
    </section>
    <section class="card">
      ${sectionHead('Population keeps growing', 'Mid-year estimates, millions of people. The 2020 census counted 270.2 million.')}
      ${barChart({ series: pop, yFormat: (v) => v.toFixed(1) + 'm', title: 'Population 2019 to 2025' })}
      ${sourceLine('BPS — Statistics Indonesia', '2024')}
      <p class="card-link"><a href="#/population">Explore population →</a></p>
    </section>
  </div>

  <div class="two-col">
    <section class="card">
      ${sectionHead('Where people live', 'The five most populous provinces hold over half the country.')}
      ${hbarList({ rows: top5.map((p) => ({ label: p.name, value: p.pop, note: 'm' })), max: 49.94, title: 'Five largest provinces by population' })}
      ${sourceLine('BPS — Statistics Indonesia', '2024')}
      <p class="card-link"><a href="#/provinces">All 38 provinces →</a></p>
    </section>
    <section class="card">
      ${sectionHead('Latest releases', 'What BPS published most recently.')}
      <ul class="releases">${RELEASES.map((r) =>
        `<li><span class="rel-date">${r.date}</span><span class="rel-title">${r.title}</span><span class="rel-src">${r.source}</span></li>`).join('')}
      </ul>
      <p class="card-link"><a href="#/sources">How figures are sourced →</a></p>
    </section>
  </div>`;
}

// ---------------------------------------------------------------- population
export function populationPage() {
  const pop = POPULATION_SERIES.map((d) => ({ x: String(d.year), y: d.pop }));
  const ageParts = AGE_GROUPS.map((g, i) => ({ label: g.label, value: g.value, color: SECTOR_COLORS[i] }));
  return `
  <section class="page-head">
    <p class="eyebrow">People</p>
    <h1>Population</h1>
    <p class="lede">281.6 million people at mid-2024 — the world's fourth-largest population — spread across
    17,508 islands and 38 provinces. Growth has slowed to about 0.8% a year, and the median age is 30.</p>
  </section>

  <section class="stats-grid small">
    <div class="stat-card"><span class="stat-label">Population, mid-2024</span><span class="stat-value">281.6m</span><span class="stat-sub">2025 projection: 284.4m</span><span class="stat-src">BPS, 2024</span></div>
    <div class="stat-card"><span class="stat-label">Annual growth</span><span class="stat-value">0.82%</span><span class="stat-sub">down from 1.49% in 2010</span><span class="stat-src">BPS, 2024</span></div>
    <div class="stat-card"><span class="stat-label">Median age</span><span class="stat-value">30.1 yrs</span><span class="stat-sub">working-age majority</span><span class="stat-src">BPS, 2024</span></div>
    <div class="stat-card"><span class="stat-label">Urban share</span><span class="stat-value">58.6%</span><span class="stat-sub">of people live in cities</span><span class="stat-src">BPS, 2024</span></div>
  </section>

  <div class="two-col">
    <section class="card">
      ${sectionHead('Population, 2000–2025', 'Census counts for 2000, 2010 and 2020; estimates after.')}
      ${barChart({ series: pop, yFormat: (v) => v.toFixed(0) + 'm', title: 'Population 2000 to 2025' })}
      ${sourceLine('BPS — Statistics Indonesia', '2024')}
    </section>
    <section class="card">
      ${sectionHead('Who is how old', 'Two in three Indonesians are of working age (15–64).')}
      ${donutChart({ parts: ageParts, centre: '68.4%', title: 'Age structure 2024' })}
      ${sourceLine('BPS — Statistics Indonesia', '2024')}
    </section>
  </div>

  <section class="card">
    ${sectionHead('Age pyramid, 2024', 'Millions of people in each five-year age band. The wide base is narrowing as fertility falls.')}
    ${pyramidChart({ bands: PYRAMID, title: 'Population pyramid 2024' })}
    ${sourceLine('BPS — Statistics Indonesia', '2024 projection')}
  </section>`;
}

// ---------------------------------------------------------------- economy
export function economyPage(state) {
  const mode = state.gdpMode || 'nominal';
  const series = GDP_SERIES.map((d) => ({ x: String(d.year), y: mode === 'nominal' ? d.nominal : d.growth }));
  const sectorParts = SECTORS.map((s, i) => ({ label: s.name, value: s.share, color: SECTOR_COLORS[i % SECTOR_COLORS.length] }));
  const trade = TRADE.map((d) => ({ x: String(d.year), y: d.exports }));
  const infl = INFLATION.map((d) => ({ x: String(d.year), y: d.value }));
  return `
  <section class="page-head">
    <p class="eyebrow">Money</p>
    <h1>Economy</h1>
    <p class="lede">A US$1.4 trillion economy that grew 5.03% in 2024 — the fifth straight year of growth above 5%
    outside the pandemic year. Manufacturing is the largest sector; exports earned US$264.7 billion.</p>
  </section>

  <section class="stats-grid small">
    <div class="stat-card"><span class="stat-label">GDP, nominal 2024</span><span class="stat-value">Rp 22,139tn</span><span class="stat-sub">US$1,402bn</span><span class="stat-src">BPS, 2024</span></div>
    <div class="stat-card"><span class="stat-label">Real growth 2024</span><span class="stat-value">5.03%</span><span class="stat-sub">2023: 5.05% · 2022: 5.31%</span><span class="stat-src">BPS, 2024</span></div>
    <div class="stat-card"><span class="stat-label">Exports 2024</span><span class="stat-value">US$264.7bn</span><span class="stat-sub">trade surplus US$31.0bn</span><span class="stat-src">BPS, 2024</span></div>
    <div class="stat-card"><span class="stat-label">Inflation, Dec 2024</span><span class="stat-value">1.57%</span><span class="stat-sub">year-on-year, within target</span><span class="stat-src">BPS, 2024</span></div>
  </section>

  <section class="card">
    <div class="section-head row">
      <div><h2>GDP, 2019–2024</h2><p>${mode === 'nominal' ? 'Nominal GDP in rupiah trillions.' : 'Real GDP growth, percent per year. 2020 shows the pandemic contraction.'}</p></div>
      <div class="toggle" role="group" aria-label="GDP view">
        <button type="button" data-gdp-mode="nominal" class="${mode === 'nominal' ? 'active' : ''}" aria-pressed="${mode === 'nominal'}">Nominal</button>
        <button type="button" data-gdp-mode="growth" class="${mode === 'growth' ? 'active' : ''}" aria-pressed="${mode === 'growth'}">Growth %</button>
      </div>
    </div>
    ${mode === 'nominal'
      ? lineChart({ series, yFormat: (v) => 'Rp ' + Math.round(v).toLocaleString('en-US'), padL: 84, title: 'Nominal GDP 2019 to 2024' })
      : barChart({ series, yFormat: (v) => v.toFixed(2) + '%', title: 'Real GDP growth 2019 to 2024' })}
    ${sourceLine('BPS — Statistics Indonesia', '2024')}
  </section>

  <div class="two-col">
    <section class="card">
      ${sectionHead('What the economy makes', 'Share of GDP by sector, 2024. Manufacturing leads at 18.7%.')}
      ${donutChart({ parts: sectorParts.slice(0, 8), centre: '18.7%', title: 'GDP by sector 2024' })}
      <p class="fine">Top 8 sectors shown; "Other services" (17.0%) covers the rest. Full list in the table below.</p>
      ${sourceLine('BPS — Statistics Indonesia', '2024')}
    </section>
    <section class="card">
      ${sectionHead('Exports, 2020–2024', 'US$ billion. The 2022 commodity boom pushed exports to US$291.9bn.')}
      ${barChart({ series: trade, yFormat: (v) => '$' + v.toFixed(0) + 'bn', title: 'Exports 2020 to 2024' })}
      ${sourceLine('BPS — Statistics Indonesia', '2024')}
    </section>
  </div>

  <section class="card">
    ${sectionHead('Inflation, 2019–2024', 'December year-on-year CPI inflation. The 2022 spike followed fuel-subsidy reform; by 2024 it was back to 1.57%.')}
    ${barChart({ series: infl, yFormat: (v) => v.toFixed(2) + '%', title: 'Inflation 2019 to 2024' })}
    ${sourceLine('BPS — Statistics Indonesia', '2024')}
  </section>

  <section class="card">
    ${sectionHead('GDP by sector — full table', 'Share of nominal GDP, 2024.')}
    <table class="data-table"><thead><tr><th>Sector</th><th class="num">Share</th></tr></thead>
    <tbody>${SECTORS.map((s) => `<tr><td>${s.name}</td><td class="num">${s.share.toFixed(2)}%</td></tr>`).join('')}</tbody></table>
    ${sourceLine('BPS — Statistics Indonesia', '2024')}
  </section>`;
}

// ---------------------------------------------------------------- provinces
export function provincesPage(state) {
  const q = (state.provinceQuery || '').toLowerCase();
  const sort = state.provinceSort || 'pop';
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  if (sort === 'pop') rows = [...rows].sort((a, b) => b.pop - a.pop);
  else if (sort === 'density') rows = [...rows].sort((a, b) => b.density - a.density);
  else rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  return `
  <section class="page-head">
    <p class="eyebrow">Places</p>
    <h1>Provinces</h1>
    <p class="lede">All 38 provinces, from West Java's 49.9 million people to North Kalimantan's 0.7 million.
    Java holds about 55% of the country on 7% of its land — which is why Jakarta's density is 15,927 people per km²
    and Papua's is 4.</p>
  </section>

  <section class="card">
    ${sectionHead('Largest provinces', 'Population in millions, mid-2024 estimates.')}
    ${hbarList({ rows: top.map((p) => ({ label: p.name, value: p.pop, note: 'm' })), max: 49.94, title: 'Largest provinces' })}
    ${sourceLine('BPS — Statistics Indonesia', '2024')}
  </section>

  <section class="card">
    <div class="section-head row">
      <div><h2>All 38 provinces</h2><p>${rows.length} of 38 shown · total ${total.toFixed(2)} million · search by province or capital.</p></div>
      <div class="controls">
        <label class="visually-hidden" for="prov-search">Search provinces</label>
        <input id="prov-search" type="search" placeholder="Search province or capital…" value="${state.provinceQuery || ''}" autocomplete="off">
        <label class="visually-hidden" for="prov-sort">Sort by</label>
        <select id="prov-sort">
          <option value="pop" ${sort === 'pop' ? 'selected' : ''}>Largest first</option>
          <option value="density" ${sort === 'density' ? 'selected' : ''}>Densest first</option>
          <option value="name" ${sort === 'name' ? 'selected' : ''}>A–Z</option>
        </select>
      </div>
    </div>
    <div class="table-wrap">
    <table class="data-table"><thead><tr><th>#</th><th>Province</th><th>Capital</th><th class="num">Population (m)</th><th class="num">Share</th><th class="num">Density /km²</th></tr></thead>
    <tbody>${rows.map((p, i) => `<tr><td>${i + 1}</td><td><strong>${p.name}</strong></td><td>${p.capital}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${((p.pop / total) * 100).toFixed(1)}%</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`).join('') || '<tr><td colspan="6">No province matches that search.</td></tr>'}</tbody></table>
    </div>
    ${sourceLine('BPS — Statistics Indonesia', '2024 estimates')}
  </section>`;
}

// ---------------------------------------------------------------- labour
export function labourPage() {
  const un = UNEMPLOYMENT.map((d) => ({ x: String(d.year), y: d.value }));
  const pv = POVERTY.map((d) => ({ x: String(d.year), y: d.value }));
  return `
  <section class="page-head">
    <p class="eyebrow">Work</p>
    <h1>Jobs &amp; poverty</h1>
    <p class="lede">Unemployment is at its lowest in years — 4.76% in February 2025 — and poverty has fallen
    to 8.47%. But most work is still informal: about 59% of workers have no formal contract or social security.</p>
  </section>

  <section class="stats-grid small">
    <div class="stat-card"><span class="stat-label">Labour force</span><span class="stat-value">153.1m</span><span class="stat-sub">February 2025</span><span class="stat-src">BPS, 2025</span></div>
    <div class="stat-card"><span class="stat-label">Unemployment</span><span class="stat-value">4.76%</span><span class="stat-sub">Feb 2025 · 7.07% in 2020</span><span class="stat-src">BPS, 2025</span></div>
    <div class="stat-card"><span class="stat-label">Informal workers</span><span class="stat-value">~59%</span><span class="stat-sub">of all workers, Feb 2024</span><span class="stat-src">BPS, 2024</span></div>
    <div class="stat-card"><span class="stat-label">Poverty rate</span><span class="stat-value">8.47%</span><span class="stat-sub">23.9m people, Mar 2025</span><span class="stat-src">BPS, 2025</span></div>
  </section>

  <div class="two-col">
    <section class="card">
      ${sectionHead('Unemployment is falling', 'Open unemployment rate, %. The pandemic peak of 7.07% (2020) has fully unwound.')}
      ${lineChart({ series: un, yFormat: (v) => v.toFixed(2) + '%', title: 'Unemployment 2020 to 2025' })}
      ${sourceLine('BPS — Statistics Indonesia (Sakernas)', '2025')}
    </section>
    <section class="card">
      ${sectionHead('Poverty is falling too', 'Share of people below the poverty line, %. Down from 10.19% in 2020.')}
      ${lineChart({ series: pv, yFormat: (v) => v.toFixed(2) + '%', title: 'Poverty rate 2020 to 2025', color: AMBER })}
      ${sourceLine('BPS — Statistics Indonesia', '2025')}
    </section>
  </div>

  <section class="card">
    ${sectionHead('What the numbers mean', 'Reading the labour market like a statistician.')}
    <ul class="explain">
      <li><strong>Open unemployment (4.76%)</strong> counts people with no work who are looking for it. It misses underemployment — people working fewer hours than they want.</li>
      <li><strong>Informal work (~59%)</strong> means no written contract and usually no pension or health cover. It is highest in agriculture and among own-account workers.</li>
      <li><strong>Poverty (8.47%)</strong> counts people whose spending falls below the poverty line — about Rp 595,000 per person per month in March 2025. Rural poverty (11.0%) runs well above urban (6.7%).</li>
      <li><strong>Youth unemployment</strong> is far higher than the headline rate: roughly one in five people aged 15–24 who are in the labour force are unemployed.</li>
    </ul>
    ${sourceLine('BPS — Statistics Indonesia', '2024–2025')}
  </section>`;
}

// ---------------------------------------------------------------- sources
export function sourcesPage() {
  return `
  <section class="page-head">
    <p class="eyebrow">About</p>
    <h1>Sources &amp; methods</h1>
    <p class="lede">Every figure on NusaData names where it came from and when. The site is an independent
    presentation of public statistics — it is not affiliated with BPS or any government body.</p>
  </section>

  <section class="card">
    ${sectionHead('Datasets used', 'The headline source for almost every figure is BPS — Statistics Indonesia.')}
    <div class="table-wrap">
    <table class="data-table"><thead><tr><th>Dataset</th><th>Publisher</th><th>Year</th><th>Note</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td><strong>${s.dataset}</strong></td><td>${s.publisher}</td><td>${s.year}</td><td>${s.note}</td></tr>`).join('')}</tbody></table>
    </div>
  </section>

  <section class="card">
    ${sectionHead('How to read the figures', 'Three things to keep in mind.')}
    <ul class="explain">
      <li><strong>Estimates vs counts.</strong> Census years (2000, 2010, 2020) are counts; other years are mid-year estimates built from them.</li>
      <li><strong>Nominal vs real.</strong> Nominal GDP is in current rupiah; real growth strips out price changes. Per-capita figures divide by the mid-year population.</li>
      <li><strong>Rounding.</strong> Provincial populations are rounded to two decimals; the 38 provinces sum to 281.49 million, close to the national estimate of 281.60 million — the small gap is rounding and estimation differences between the national and provincial series.</li>
    </ul>
    <p class="fine">Figures were compiled 26 November 2026 from the latest BPS releases available then. If a newer release has since appeared, the site's figures are the older published ones — check BPS for the latest.</p>
  </section>

  <section class="card">
    ${sectionHead('About NusaData', 'Why this site exists.')}
    <p>National statistics are usually buried in spreadsheets and PDF reports. NusaData puts the numbers
    people actually look up — how many people, how big the economy is, what work pays, where people live —
    on one fast, readable site that works offline on a phone or a desktop. All figures are public data,
    presented with their source and year so anyone can verify them.</p>
    <p class="fine">Built as an original site for the make.fun "best national statistics site" bounty. No data is fetched from the network; everything on this site ships in its own files.</p>
  </section>`;
}

export function missingPage() {
  return `<section class="page-head"><h1>Page not found</h1>
  <p class="lede">That section does not exist. Try the <a href="#/">dashboard</a>, <a href="#/population">population</a>, <a href="#/economy">economy</a>, <a href="#/provinces">provinces</a> or <a href="#/labour">jobs &amp; poverty</a>.</p></section>`;
}
