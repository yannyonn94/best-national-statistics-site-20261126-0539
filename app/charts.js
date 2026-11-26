// Hand-drawn SVG charts. No library: the whole chart layer is under 200 lines,
// so the first load stays small and the dossier's Totals line stays short.
// Every chart is a real <svg> with labelled axes, so it reads at any size.

const INK = '#1c2b28';
const MUTED = '#5a635e';
const ACCENT = '#c2401a';
const TEAL = '#0e6b5c';
const GOLD = '#a97b12';
const GRID = '#ddd5c2';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}

function niceTicks(max, count) {
  const step = niceMax(max / count);
  const ticks = [];
  for (let v = 0; v <= max + 1e-9; v += step) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

// Line chart with a filled area, year labels and a dot on the last value.
// values: number[], years: number[], opts: {label, unit, color, height}
export function lineChart(values, years, opts = {}) {
  const w = 760, h = opts.height || 300, padL = 52, padR = 16, padT = 14, padB = 30;
  const max = niceMax(Math.max(...values) * 1.05);
  const min = 0;
  const x = (i) => padL + (i * (w - padL - padR)) / (values.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const ticks = niceTicks(max, 4);
  const color = opts.color || ACCENT;

  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Line chart')}" class="chart">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${t}${opts.unit || ''}</text>`;
  }
  const line = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  s += `<path d="${line} L${x(values.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z" fill="${color}" fill-opacity="0.08"/>`;
  s += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const last = values.length - 1;
  s += `<circle cx="${x(last)}" cy="${y(values[last])}" r="5" fill="${color}"/><circle cx="${x(last)}" cy="${y(values[last])}" r="9" fill="none" stroke="${color}" stroke-width="1"/>`;
  s += `<text x="${x(last) - 6}" y="${y(values[last]) - 12}" text-anchor="end" font-size="13" font-weight="700" fill="${INK}">${values[last]}${opts.unit || ''}</text>`;
  const step = Math.ceil(years.length / 8);
  years.forEach((yr, i) => {
    if (i % step === 0 || i === years.length - 1) {
      s += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${yr}</text>`;
    }
  });
  s += '</svg>';
  return s;
}

// Horizontal bars: label on the left, value at the end of the bar.
export function hbars(rows, opts = {}) {
  const w = 760, rowH = opts.rowH || 34, labelW = opts.labelW || 130;
  const h = rows.length * rowH + 12;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const color = opts.color || TEAL;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Bar chart')}" class="chart">`;
  rows.forEach((r, i) => {
    const y = 6 + i * rowH;
    const bw = ((w - labelW - 64) * r.value) / max;
    s += `<text x="0" y="${y + 17}" font-size="13" fill="${INK}">${esc(r.label)}</text>`;
    s += `<rect x="${labelW}" y="${y}" width="${bw.toFixed(1)}" height="20" fill="${r.color || color}"/>`;
    s += `<text x="${labelW + bw + 8}" y="${y + 15}" font-size="13" font-weight="700" fill="${INK}">${r.text || r.value}</text>`;
  });
  s += '</svg>';
  return s;
}

// Vertical bars: one bar per item, value on top, label below.
export function vbars(rows, opts = {}) {
  const w = 760, h = opts.height || 260, padB = 30, padT = 26;
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.1);
  const slot = w / rows.length;
  const bw = Math.min(64, slot * 0.55);
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || 'Bar chart')}" class="chart">`;
  for (const t of niceTicks(max, 3)) {
    const y = padT + (1 - t / max) * (h - padT - padB);
    s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="0" y="${y - 4}" font-size="11" fill="${MUTED}">${t}${opts.unit || ''}</text>`;
  }
  rows.forEach((r, i) => {
    const bh = (r.value / max) * (h - padT - padB);
    const x = i * slot + (slot - bw) / 2;
    const y = h - padB - bh;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${r.color || TEAL}"/>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${r.text || r.value}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(r.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

// Tiny sparkline for table cells: a 10-year population path in 96 by 28 pixels.
export function sparkline(values, color) {
  const w = 96, h = 28, pad = 3;
  const max = Math.max(...values), min = Math.min(...values);
  const span = max - min || 1;
  const x = (i) => pad + (i * (w - pad * 2)) / (values.length - 1);
  const y = (v) => pad + (1 - (v - min) / span) * (h - pad * 2);
  const d = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" width="96" height="28" role="img" aria-label="Trend"><path d="${d}" fill="none" stroke="${color || TEAL}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}

// Population pyramid: two bars per age band, women right, men left.
export function pyramid(bands) {
  const w = 760, rowH = 44, labelW = 90;
  const h = bands.length * rowH + 34;
  const max = Math.max(...bands.map((b) => Math.max(b.men, b.women))) * 1.1;
  const mid = w / 2;
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Population pyramid 2025" class="chart">`;
  s += `<text x="${mid - labelW}" y="16" text-anchor="end" font-size="12" font-weight="700" fill="${INK}">Men</text>`;
  s += `<text x="${mid + labelW}" y="16" font-size="12" font-weight="700" fill="${INK}">Women</text>`;
  bands.forEach((b, i) => {
    const y = 24 + i * rowH;
    const mw = ((mid - labelW - 12) * b.men) / max;
    const ww = ((mid - labelW - 12) * b.women) / max;
    s += `<text x="${mid}" y="${y + 17}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(b.band)}</text>`;
    s += `<rect x="${(mid - labelW - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="26" fill="${TEAL}"/>`;
    s += `<rect x="${(mid + labelW).toFixed(1)}" y="${y}" width="${ww.toFixed(1)}" height="26" fill="${ACCENT}"/>`;
    s += `<text x="${(mid - labelW - mw - 6).toFixed(1)}" y="${y + 18}" text-anchor="end" font-size="12" font-weight="700" fill="${INK}">${b.men}%</text>`;
    s += `<text x="${(mid + labelW + ww + 6).toFixed(1)}" y="${y + 18}" font-size="12" font-weight="700" fill="${INK}">${b.women}%</text>`;
  });
  s += '</svg>';
  return s;
}
