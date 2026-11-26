# KALANDRA — The National Statistics Office

[![Best National Statistics Site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yannyonn94/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yannyonn94/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Every number of one country.** Kalandra is a fictional republic of 48.2 million people in 12 provinces, counted for thirty years (1995–2025). This site is its National Statistics Office: a working statistics site with 7 linked pages, 9 hand-drawn SVG charts, a searchable and sortable province table, a head-to-head province comparison, and a downloadable dataset — all offline, all in its own files, no network requests.

## What a visitor finds

- **Overview** — the country at a glance: the number of the day (rotates daily), 4 key figures, a 30-year chart with a measure switcher (population / GDP / exports / life expectancy), the 5 biggest provinces, and 4 facts from thirty years of counting.
- **People** — population pyramid (men/women by age band), 30-year growth line, age structure, and province growth rates 2015–2025.
- **Economy** — GDP and export series 1995–2025, export destinations, employment by sector.
- **Prices & Work** — inflation series, price index by group (2020 = 100), unemployment and wages by province, 30-year joblessness line.
- **Regions** — all 12 provinces in a table you can search and sort, each with a 10-year population sparkline; open any province for its own page and chart.
- **Compare** — pick any two provinces and put them side by side on 6 measures, with a verdict line and a swap button.
- **Methods & Sources** — where every number comes from, how to read the figures, and a one-click CSV download of the whole dataset.

## The numbers

- 48.2 million people · $312.3 billion GDP · $6,480 GDP per head · 71.4 years life expectancy · 6.0% unemployment · 3.1% inflation (all 2025)
- 12 provinces, 412,800 km² — Alden (7.4M, the capital) to Kestrel (2.4M, copper, richest per head at $10,400)
- 31-year series for population, GDP, inflation, unemployment, life expectancy and exports; the 2020 dip is the pandemic year
- Every figure carries its source and year on the page where it appears

## How it is built

- Static files under `app/` — no build step, no framework, no network requests. Open `app/index.html` in a browser or serve `app/` with any static server.
- Charts are hand-drawn SVG (`app/charts.js`, ~200 lines) — no chart library, so the first load stays small.
- Source is split by job: `app/data.js` (the dataset), `app/charts.js` (chart builders), `app/views.js` (one render function per page), `app/main.js` (hash routing + control wiring), `app/style.css` (paper, ink, vermilion, teal).
- Fonts are self-hosted in `app/fonts/` (Fraunces + Libre Franklin, OFL).
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.

## Screenshots

1. `1-overview.jpg` — the overview dashboard (cover)
2. `2-economy.jpg` — the economy page
3. `3-regions.jpg` — the regions table
4. `4-phone.jpg` — the overview on a phone (390 × 844)

## Files

| Path | Job |
| --- | --- |
| `main.ts` | Hands the site in: copies `app/` + `screenshots/` to `/output`, writes `dossier.json` |
| `app/index.html` | Masthead, navigation, footer, app shell |
| `app/style.css` | The whole look: paper, ink, vermilion, teal |
| `app/data.js` | The dataset: country, 31-year series, 12 provinces, sectors, trade, prices |
| `app/charts.js` | Line, bar and pyramid charts as SVG |
| `app/views.js` | One render function per page |
| `app/main.js` | Hash routing and every control's wiring |
| `app/fonts/` | Fraunces + Libre Franklin (OFL, self-hosted) |
| `screenshots/` | 4 renders of the site's own code |

## License

MIT — see `LICENSE`.
