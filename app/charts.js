// Grafik SVG murni — tanpa pustaka, tanpa jaringan. Semua digambar dari angka di data.js.

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function fmt(v, decimals = 2) {
  return Number(v).toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function barChart({ points, height = 190, color = '#0e7c6b', valueSuffix = '', decimals = 2, baseline = 0 }) {
  const W = 640;
  const H = height;
  const padL = 44;
  const padB = 28;
  const padT = 14;
  const values = points.map((p) => p.value);
  const max = Math.max(...values, baseline);
  const min = Math.min(...values, baseline);
  const span = max - min || 1;
  const plotH = H - padT - padB;
  const plotW = W - padL - 8;
  const slot = plotW / points.length;
  const barW = Math.min(46, slot * 0.6);
  const y = (v) => padT + plotH - ((v - min) / span) * plotH;
  const y0 = y(baseline);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang" class="chart">`;
  s += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#c9c2b2" stroke-width="1"/>`;
  s += `<line x1="${padL}" y1="${H - padB}" x2="${W - 8}" y2="${H - padB}" stroke="#c9c2b2" stroke-width="1"/>`;
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const gv = min + (span * i) / gridSteps;
    const gy = y(gv);
    s += `<line x1="${padL}" y1="${gy}" x2="${W - 8}" y2="${gy}" stroke="#e7e2d4" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b655a">${fmt(gv, decimals)}</text>`;
  }
  points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(p.value);
    const h = Math.max(1, Math.abs(y0 - top));
    const yTop = Math.min(top, y0);
    const neg = p.value < baseline;
    s += `<rect x="${cx - barW / 2}" y="${yTop}" width="${barW}" height="${h}" rx="3" fill="${neg ? '#b4452f' : color}"/>`;
    s += `<text x="${cx}" y="${yTop - 5}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2420">${fmt(p.value, decimals)}${valueSuffix}</text>`;
    s += `<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#4a443a">${esc(p.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

export function lineChart({ points, height = 190, color = '#0e7c6b', decimals = 2, valueSuffix = '' }) {
  const W = 640;
  const H = height;
  const padL = 44;
  const padB = 28;
  const padT = 18;
  const values = points.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const plotH = H - padT - padB;
  const plotW = W - padL - 12;
  const x = (i) => padL + (plotW * i) / (points.length - 1);
  const y = (v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis" class="chart">`;
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const gv = lo + ((hi - lo) * i) / gridSteps;
    const gy = y(gv);
    s += `<line x1="${padL}" y1="${gy}" x2="${W - 12}" y2="${gy}" stroke="#e7e2d4" stroke-width="1"/>`;
    s += `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b655a">${fmt(gv, decimals)}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  s += `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i)}" cy="${y(p.value)}" r="4" fill="#f7f4ec" stroke="${color}" stroke-width="2.5"/>`;
    s += `<text x="${x(i)}" y="${y(p.value) - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c2420">${fmt(p.value, decimals)}${valueSuffix}</text>`;
    s += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#4a443a">${esc(p.label)}</text>`;
  });
  s += '</svg>';
  return s;
}

export function hbarChart({ rows, height = 260, color = '#0e7c6b' }) {
  const W = 640;
  const rowH = 34;
  const H = Math.max(height, rows.length * rowH + 16);
  const padL = 130;
  const max = Math.max(...rows.map((r) => r.value));
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang horizontal" class="chart">`;
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const w = ((W - padL - 70) * r.value) / max;
    s += `<text x="${padL - 8}" y="${y + 15}" text-anchor="end" font-size="12.5" fill="#1c2420">${esc(r.label)}</text>`;
    s += `<rect x="${padL}" y="${y}" width="${w}" height="20" rx="3" fill="${color}"/>`;
    s += `<text x="${padL + w + 6}" y="${y + 15}" font-size="12.5" font-weight="700" fill="#1c2420">${fmt(r.value, 2)}</text>`;
  });
  s += '</svg>';
  return s;
}
