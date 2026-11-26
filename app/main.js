// The site's wiring: hash routing, the chart tabs on the overview, the
// region search and sort, the province comparison, and the CSV download.
// Every control on every page is wired here, and nothing else is.
import { SERIES, YEARS } from './data.js';
import { lineChart } from './charts.js';
import { viewOverview, viewPopulation, viewEconomy, viewPrices, viewRegions, viewProvince, viewCompare, viewMethods, viewNotFound, PAGE_TITLES, csvText } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.nav a')];

const METRICS = {
  population: { values: SERIES.population, label: 'Population of Kalandra 1995 to 2025', unit: 'M', color: '#c2401a' },
  gdp: { values: SERIES.gdp, label: 'GDP of Kalandra 1995 to 2025, billion US dollars', unit: '', color: '#0e6b5c' },
  exports: { values: SERIES.exports, label: 'Exports of Kalandra 1995 to 2025, billion US dollars', unit: '', color: '#a97b12' },
  lifeExpectancy: { values: SERIES.lifeExpectancy, label: 'Life expectancy in Kalandra 1995 to 2025, years', unit: '', color: '#c2401a' },
};

function setActiveNav(route) {
  navLinks.forEach((a) => {
    const r = a.getAttribute('href').slice(1).split('/')[0];
    a.classList.toggle('active', r === route);
    if (r === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function render() {
  const raw = location.hash.replace(/^#/, '') || 'overview';
  const [path, qs] = raw.split('?');
  const [route, param] = path.split('/');
  const query = new URLSearchParams(qs || '');
  let html;
  let title = PAGE_TITLES.overview;

  if (route === 'overview') { html = viewOverview(); }
  else if (route === 'population') { html = viewPopulation(); title = PAGE_TITLES.population; }
  else if (route === 'economy') { html = viewEconomy(); title = PAGE_TITLES.economy; }
  else if (route === 'prices') { html = viewPrices(); title = PAGE_TITLES.prices; }
  else if (route === 'regions' && param) { html = viewProvince(param); title = PAGE_TITLES.regions; }
  else if (route === 'regions') { html = viewRegions(); title = PAGE_TITLES.regions; }
  else if (route === 'compare') { html = viewCompare(query.get('a') || 'alden', query.get('b') || 'kestrel'); title = PAGE_TITLES.compare; }
  else if (route === 'methods') { html = viewMethods(); title = PAGE_TITLES.methods; }
  else { html = viewNotFound(); title = PAGE_TITLES.overview; }

  app.innerHTML = html;
  document.title = title;
  setActiveNav(route === 'regions' && param ? 'regions' : route);
  window.scrollTo(0, 0);
  wire(route);
}

function wire(route) {
  // Overview chart tabs: swap the big chart between four measures.
  const tabs = [...document.querySelectorAll('.chart-tabs .tab')];
  if (tabs.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const m = METRICS[tab.dataset.metric];
        document.getElementById('hero-chart').innerHTML = lineChart(m.values, YEARS, { label: m.label, unit: m.unit, color: m.color });
      });
    });
  }

  // Regions: live search + sort, re-rendered through the hash so the
  // table state survives a reload and a shared link.
  const search = document.getElementById('region-search');
  const sort = document.getElementById('region-sort');
  if (search && sort) {
    let filter = search.value;
    let sortKey = sort.value;
    const apply = () => {
      app.innerHTML = viewRegions(filter, sortKey);
      const s2 = document.getElementById('region-search');
      const o2 = document.getElementById('region-sort');
      s2.value = filter;
      o2.value = sortKey;
      s2.focus();
      s2.setSelectionRange(s2.value.length, s2.value.length);
      wire('regions');
    };
    search.addEventListener('input', () => { filter = search.value; apply(); });
    sort.addEventListener('change', () => { sortKey = sort.value; apply(); });
  }

  // Compare: pick two provinces, or swap them.
  const ca = document.getElementById('cmp-a');
  const cb = document.getElementById('cmp-b');
  const swap = document.getElementById('cmp-swap');
  if (ca && cb) {
    // Comparing a province with itself says nothing: if the visitor picks
    // the same province twice, put the changed picker back where it was.
    const go = (changed) => {
      if (ca.value === cb.value) {
        const prev = new URLSearchParams(location.hash.split('?')[1] || '');
        const el = changed === 'a' ? ca : cb;
        el.value = prev.get(changed) || (changed === 'a' ? 'alden' : 'kestrel');
      }
      location.hash = `#compare?a=${ca.value}&b=${cb.value}`;
    };
    ca.addEventListener('change', () => go('a'));
    cb.addEventListener('change', () => go('b'));
    if (swap) swap.addEventListener('click', () => { location.hash = `#compare?a=${cb.value}&b=${ca.value}`; });
  }

  // Methods: download the whole dataset as one CSV file.
  const dl = document.getElementById('download-csv');
  if (dl) {
    dl.addEventListener('click', () => {
      const blob = new Blob([csvText()], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kalandra-dataset-2025.csv';
      a.click();
      URL.revokeObjectURL(url);
      dl.textContent = 'Downloaded — kalandra-dataset-2025.csv';
    });
  }
}

window.addEventListener('hashchange', render);
render();
