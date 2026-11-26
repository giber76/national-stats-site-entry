// NusaData — small SVG chart builders. No library: every chart is drawn from
// the site's own data into inline SVG, so the first load stays tiny and the
// site works with no network at all.

const TEAL = '#0e5f5a';
const TEAL_LIGHT = '#2a8a82';
const AMBER = '#e8a317';
const AMBER_DARK = '#c77f0a';
const INK = '#17302e';
const MUTED = '#5d6f6d';
const GRID = '#dfe7e5';
const RED = '#b3402e';
const GREEN = '#2e7d4f';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmt(n, decimals = 1) {
  return n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

// Line chart with points + value labels. series: [{x, y}], yLabel formats ticks.
export function lineChart({ series, width = 640, height = 260, yFormat = (v) => fmt(v, 0), color = TEAL, yMin = null, yMax = null, title = '', padL = 52 }) {
  const padR = 14, padT = 18, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const ys = series.map((p) => p.y);
  let lo = yMin ?? Math.min(...ys);
  let hi = yMax ?? Math.max(...ys);
  if (hi === lo) hi = lo + 1;
  const pad = (hi - lo) * 0.12;
  lo -= pad; hi += pad;
  const X = (i) => padL + (i / (series.length - 1)) * w;
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * h;
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = lo + ((hi - lo) * t) / ticks;
    const y = Y(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(yFormat(v))}</text>`;
  }
  const points = series.map((p, i) => `${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  const area = `${padL},${Y(lo)} ${points} ${X(series.length - 1).toFixed(1)},${Y(lo)}`;
  const dots = series.map((p, i) => {
    // Keep the first and last value labels inside the plot: anchor them in.
    const anchor = i === 0 ? 'start' : (i === series.length - 1 ? 'end' : 'middle');
    const tx = i === 0 ? X(i) + 4 : (i === series.length - 1 ? X(i) - 4 : X(i));
    return `<circle cx="${X(i)}" cy="${Y(p.y)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>` +
    `<text x="${tx}" y="${Y(p.y) - 10}" text-anchor="${anchor}" font-size="11.5" font-weight="600" fill="${INK}">${esc(yFormat(p.y))}</text>`;
  }).join('');
  const labels = series.map((p, i) =>
    `<text x="${X(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart">${grid}` +
    `<polygon points="${area}" fill="${color}" opacity="0.08"/>` +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${dots}${labels}</svg>`;
}

// Vertical bar chart. series: [{x, y}]; negative values draw below the zero line.
export function barChart({ series, width = 640, height = 260, yFormat = (v) => fmt(v, 0), title = '' }) {
  const padL = 52, padR = 10, padT = 22, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const ys = series.map((p) => p.y);
  const lo = Math.min(0, ...ys);
  const hi = Math.max(...ys);
  const Y = (v) => padT + (1 - (v - lo) / (hi - lo)) * h;
  const zeroY = Y(0);
  const slot = w / series.length;
  const barW = Math.min(46, slot * 0.62);
  let grid = '';
  for (let t = 0; t <= 4; t++) {
    const v = lo + ((hi - lo) * t) / 4;
    grid += `<line x1="${padL}" y1="${Y(v)}" x2="${width - padR}" y2="${Y(v)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(yFormat(v))}</text>`;
  }
  const bars = series.map((p, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const y = p.y >= 0 ? Y(p.y) : zeroY;
    const bh = Math.abs(Y(p.y) - zeroY);
    const fill = p.y < 0 ? RED : (i === series.length - 1 ? AMBER : TEAL);
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(bh, 2).toFixed(1)}" rx="3" fill="${fill}"/>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${(p.y >= 0 ? y - 6 : y + bh + 14).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${INK}">${esc(yFormat(p.y))}</text>` +
      `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart">${grid}` +
    `<line x1="${padL}" y1="${zeroY}" x2="${width - padR}" y2="${zeroY}" stroke="${MUTED}" stroke-width="1"/>${bars}</svg>`;
}

// Donut chart with a centre label and a legend list. parts: [{label, value, color}].
export function donutChart({ parts, width = 320, height = 320, centre = '', title = '' }) {
  const cx = width / 2, cy = height / 2, r = 105, ir = 62;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2;
  const arcs = parts.map((p) => {
    const frac = p.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir} ${ir} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z`;
    a0 = a1;
    return `<path d="${d}" fill="${p.color}"/>`;
  }).join('');
  const legend = parts.map((p) =>
    `<li><span class="swatch" style="background:${p.color}"></span>${esc(p.label)} <b>${fmt(p.value, 1)}%</b></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart donut">${arcs}` +
    `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="26" font-weight="700" fill="${INK}">${esc(centre)}</text>` +
    `<text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="12" fill="${MUTED}">of population</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}

// Horizontal bars for ranked lists (provinces). rows: [{label, value, note}].
export function hbarList({ rows, max, format = (v) => fmt(v, 2), title = '' }) {
  const items = rows.map((r) => {
    const pct = Math.max(2, (r.value / max) * 100);
    return `<li class="hbar-row"><span class="hbar-label">${esc(r.label)}</span>` +
      `<span class="hbar-track"><span class="hbar-fill" style="width:${pct.toFixed(1)}%"></span></span>` +
      `<span class="hbar-value">${esc(format(r.value))}${r.note ? ` <span class="hbar-note">${esc(r.note)}</span>` : ''}</span></li>`;
  }).join('');
  return `<ul class="hbar" aria-label="${esc(title)}">${items}</ul>`;
}

// Population pyramid: male bars left (teal), female right (amber).
// Band labels sit in the left margin; values sit inside the bars.
export function pyramidChart({ bands, width = 640, height = 460, title = '' }) {
  const padL = 64, padR = 64, padT = 14, padB = 34;
  const mid = width / 2;
  const maxV = Math.max(...bands.flatMap((b) => [b.m, b.f]));
  const rowH = (height - padT - padB) / bands.length;
  const half = mid - padL - 8;
  let rows = '';
  bands.forEach((b, i) => {
    const y = padT + i * rowH + 3;
    const bh = rowH - 6;
    const mw = (b.m / maxV) * half;
    const fw = (b.f / maxV) * half;
    rows += `<text x="8" y="${y + bh / 2 + 4}" font-size="11" fill="${MUTED}">${esc(b.band)}</text>` +
      `<rect x="${(mid - 8 - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${bh}" rx="2" fill="${TEAL}"/>` +
      `<rect x="${(mid + 8).toFixed(1)}" y="${y}" width="${fw.toFixed(1)}" height="${bh}" rx="2" fill="${AMBER}"/>` +
      `<text x="${(mid - 13).toFixed(1)}" y="${y + bh / 2 + 4}" text-anchor="end" font-size="10.5" font-weight="600" fill="#ffffff">${fmt(b.m, 1)}</text>` +
      `<text x="${(mid + 13).toFixed(1)}" y="${y + bh / 2 + 4}" font-size="10.5" font-weight="600" fill="#ffffff">${fmt(b.f, 1)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}" class="chart">${rows}` +
    `<text x="${mid - 8 - half / 2}" y="${height - 8}" text-anchor="middle" font-size="12" font-weight="600" fill="${TEAL}">Male</text>` +
    `<text x="${mid + 8 + half / 2}" y="${height - 8}" text-anchor="middle" font-size="12" font-weight="600" fill="${AMBER_DARK}">Female</text></svg>`;
}

export { TEAL, AMBER, GREEN, RED };
