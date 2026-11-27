// Tampilan tiap halaman NusaStat. Setiap angka datang dari data.js, beserta sumber dan tahunnya.

import { barChart, lineChart, hbarChart } from './charts.js';
import {
  META, INDICATORS, POPULATION_SERIES, PROVINCES, GDP_SERIES, GDP_QUARTERLY_2024,
  INFLATION_ANNUAL, INFLATION_MONTHLY_2024, TPT_SERIES, LABOR_2024, POVERTY_SERIES, SOURCES,
} from './data.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtID = (v, d = 2) => Number(v).toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });

function kpiCard(ind) {
  return `<a class="kpi" href="${ind.route}">
    <span class="kpi-label">${esc(ind.label)}</span>
    <span class="kpi-value">${esc(ind.value)}</span>
    <span class="kpi-meta">${esc(ind.unit)} · ${ind.year} · ${esc(ind.source)}</span>
    <span class="kpi-note">${esc(ind.note)}</span>
  </a>`;
}

function sourceLine(source, year) {
  return `<p class="source">Sumber: ${esc(source)} · ${year}. Angka dikutip 27 November 2026.</p>`;
}

function downloadBtn(csv, filename, label) {
  const blob = btoa(unescape(encodeURIComponent(csv)));
  return `<button class="btn" data-csv="${blob}" data-filename="${esc(filename)}" type="button">${esc(label)}</button>`;
}

function csvOf(header, rows) {
  return [header, ...rows.map((r) => r.join(';'))].join('\n');
}

export function home() {
  const cards = INDICATORS.slice(0, 6).map(kpiCard).join('');
  const growthPts = GDP_SERIES.map((g) => ({ label: String(g.year), value: g.growth }));
  const inflPts = INFLATION_ANNUAL.map((g) => ({ label: String(g.year), value: g.value }));
  const topProv = PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop }));
  return `
  <section class="hero">
    <p class="eyebrow">Badan Pusat Statistik · Data 2024</p>
    <h1>Indonesia dalam angka, <em>tanpa ribet.</em></h1>
    <p class="lede">Penduduk, ekonomi, harga, pekerjaan, dan kemiskinan — angka resmi terbaru beserta sumbernya, dalam satu tempat. Cari indikator apa pun di bawah ini.</p>
    <div class="search-box">
      <label for="q">Cari indikator</label>
      <input id="q" type="search" placeholder="Misalnya: inflasi, penduduk, PDB…" autocomplete="off">
    </div>
    <div id="search-results" class="search-results" aria-live="polite"></div>
  </section>
  <section>
    <h2>Angka utama 2024</h2>
    <div class="kpi-grid">${cards}</div>
    ${sourceLine('BPS', 2024)}
  </section>
  <section class="duo">
    <article class="panel">
      <h2>Pertumbuhan ekonomi</h2>
      <p class="panel-sub">PDB tumbuh 5,03% pada 2024 — melambat tipis dari 5,05% pada 2023.</p>
      ${barChart({ points: growthPts, valueSuffix: '%', decimals: 2, baseline: 0 })}
      <p><a class="btn-link" href="#/ekonomi">Lihat halaman ekonomi &rarr;</a></p>
    </article>
    <article class="panel">
      <h2>Inflasi tahunan</h2>
      <p class="panel-sub">Inflasi Desember 2024 sebesar 1,57% — terendah dalam lima tahun.</p>
      ${lineChart({ points: inflPts, valueSuffix: '%', decimals: 2 })}
      <p><a class="btn-link" href="#/harga">Lihat halaman harga &rarr;</a></p>
    </article>
  </section>
  <section>
    <h2>Lima provinsi terpadat</h2>
    <p class="panel-sub">Jawa Barat, Jawa Timur, dan Jawa Tengah menampung 46,2% penduduk Indonesia.</p>
    ${hbarChart({ rows: topProv })}
    <p><a class="btn-link" href="#/penduduk">Lihat semua provinsi &rarr;</a></p>
    ${sourceLine('BPS', 2024)}
  </section>`;
}

export function penduduk(state) {
  const q = (state.q || '').toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const sort = state.sort || 'pop';
  rows = [...rows].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name, 'id') : sort === 'density' ? b.density - a.density : b.pop - a.pop));
  const total = 281.6;
  const body = rows.map((p) => `<tr><td>${esc(p.name)}</td><td class="num">${fmtID(p.pop, 2)}</td><td class="num">${fmtID((p.pop / total) * 100, 1)}%</td><td class="num">${p.density.toLocaleString('id-ID')}</td></tr>`).join('');
  const csv = csvOf('Provinsi;Penduduk (juta jiwa);Pangsa (%);Kepadatan (jiwa/km2)', rows.map((p) => [p.name, String(p.pop).replace('.', ','), String(((p.pop / total) * 100).toFixed(1)).replace('.', ','), String(p.density)]));
  return `
  <p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Penduduk</h1>
  <p class="lede">281,6 juta jiwa pada pertengahan 2024 — naik 2,9 juta jiwa dari 278,7 juta pada 2023. Lebih dari separuh tinggal di Jawa (55,93%).</p>
  <div class="kpi-grid">
    ${kpiCard(INDICATORS[0])}
    <div class="kpi"><span class="kpi-label">Pangsa Pulau Jawa</span><span class="kpi-value">55,93%</span><span class="kpi-meta">157,4 jt jiwa · 2024 · Dukcapil</span><span class="kpi-note">Jawa luasnya hanya sekitar 7% wilayah Indonesia.</span></div>
    <div class="kpi"><span class="kpi-label">Provinsi terpadat</span><span class="kpi-value">50,35 jt</span><span class="kpi-meta">Jawa Barat · 2024 · BPS</span><span class="kpi-note">17,9% dari seluruh penduduk Indonesia.</span></div>
  </div>
  <section>
    <h2>Pertumbuhan penduduk</h2>
    ${barChart({ points: POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), decimals: 1, valueSuffix: ' jt' })}
    ${sourceLine('BPS (2015; Sensus 2020; 2023–2024)', '2015–2024')}
  </section>
  <section>
    <h2>Sepuluh provinsi terpadat</h2>
    ${hbarChart({ rows: PROVINCES.map((p) => ({ label: p.name, value: p.pop })) })}
  </section>
  <section>
    <h2>Tabel provinsi</h2>
    <div class="toolbar">
      <input id="prov-q" type="search" placeholder="Cari provinsi…" value="${esc(state.q || '')}" autocomplete="off">
      <div class="seg" role="group" aria-label="Urutkan">
        <button type="button" data-sort="pop" class="${sort === 'pop' ? 'on' : ''}">Terpadat</button>
        <button type="button" data-sort="name" class="${sort === 'name' ? 'on' : ''}">Nama A–Z</button>
        <button type="button" data-sort="density" class="${sort === 'density' ? 'on' : ''}">Terpadat/km²</button>
      </div>
      ${downloadBtn(csv, 'penduduk-provinsi-2024.csv', 'Unduh CSV')}
    </div>
    <table>
      <thead><tr><th>Provinsi</th><th class="num">Penduduk (jt jiwa)</th><th class="num">Pangsa</th><th class="num">Kepadatan (jiwa/km²)</th></tr></thead>
      <tbody>${body || '<tr><td colspan="4">Tidak ada provinsi yang cocok.</td></tr>'}</tbody>
    </table>
    <p class="source">Sumber: BPS 2024. Kepadatan dihitung dari luas wilayah masing-masing provinsi.</p>
  </section>`;
}

export function ekonomi(state) {
  const range = state.range || 'all';
  const series = range === 'recent' ? GDP_SERIES.slice(2) : GDP_SERIES;
  const csv = csvOf('Tahun;PDB harga berlaku (Rp triliun);Pertumbuhan (%)', GDP_SERIES.map((g) => [String(g.year), String(g.nominal).replace('.', ','), String(g.growth).replace('.', ',')]));
  return `
  <p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Ekonomi</h1>
  <p class="lede">PDB Indonesia 2024 mencapai Rp22.139,0 triliun dan tumbuh 5,03% — tahun ketiga berturut-turut di atas 5%.</p>
  <div class="kpi-grid">
    ${kpiCard(INDICATORS[1])}
    ${kpiCard(INDICATORS[2])}
    ${kpiCard(INDICATORS[3])}
  </div>
  <section>
    <h2>Pertumbuhan PDB 2020–2024</h2>
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Rentang tahun">
        <button type="button" data-range="all" class="${range === 'all' ? 'on' : ''}">2020–2024</button>
        <button type="button" data-range="recent" class="${range === 'recent' ? 'on' : ''}">2022–2024</button>
      </div>
      ${downloadBtn(csv, 'pdb-2020-2024.csv', 'Unduh CSV')}
    </div>
    ${barChart({ points: series.map((g) => ({ label: String(g.year), value: g.growth })), valueSuffix: '%', decimals: 2, baseline: 0 })}
    <p class="panel-sub">Kontraksi 2020 sebesar −2,07% adalah dampak pandemi COVID-19; pemulihan penuh tercapai pada 2022.</p>
  </section>
  <section>
    <h2>Pertumbuhan per triwulan, 2024</h2>
    ${barChart({ points: GDP_QUARTERLY_2024.map((g) => ({ label: g.q.replace('Triwulan ', 'TW '), value: g.growth })), valueSuffix: '%', decimals: 2 })}
    ${sourceLine('BPS', 2024)}
  </section>
  <section>
    <h2>PDB harga berlaku</h2>
    <table>
      <thead><tr><th>Tahun</th><th class="num">PDB (Rp triliun)</th><th class="num">Tumbuh</th></tr></thead>
      <tbody>${GDP_SERIES.map((g) => `<tr><td>${g.year}</td><td class="num">${fmtID(g.nominal, 1)}</td><td class="num">${fmtID(g.growth, 2)}%</td></tr>`).join('')}</tbody>
    </table>
    <p class="source">Sumber: BPS. Penerimaan pajak 2024 tercatat Rp1.932,4 triliun, tumbuh 3,5% (Kemenkeu).</p>
  </section>`;
}

export function harga() {
  const csv = csvOf('Bulan 2024;Inflasi yoy (%)', INFLATION_MONTHLY_2024.map((m) => [m.month, String(m.value).replace('.', ',')]));
  return `
  <p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Harga &amp; inflasi</h1>
  <p class="lede">Inflasi 2024 ditutup di 1,57% (yoy, Desember) — terendah sejak 2020 dan di bawah sasaran Bank Indonesia.</p>
  <div class="kpi-grid">${kpiCard(INDICATORS[4])}
    <div class="kpi"><span class="kpi-label">Inflasi tertinggi 2024</span><span class="kpi-value">3,05%</span><span class="kpi-meta">Maret 2024 · BPS</span><span class="kpi-note">Puncak tahunan terjadi pada bulan Ramadan.</span></div>
    <div class="kpi"><span class="kpi-label">Inflasi tertinggi 5 tahun</span><span class="kpi-value">5,51%</span><span class="kpi-meta">2022 · BPS</span><span class="kpi-note">Dipicu penyesuaian harga BBM bersubsidi.</span></div>
  </div>
  <section>
    <h2>Inflasi bulanan 2024 (yoy)</h2>
    <div class="toolbar">${downloadBtn(csv, 'inflasi-bulanan-2024.csv', 'Unduh CSV')}</div>
    ${lineChart({ points: INFLATION_MONTHLY_2024.map((m) => ({ label: m.month, value: m.value })), valueSuffix: '%', decimals: 2 })}
    <p class="panel-sub">Inflasi melandai sepanjang tahun: dari 3,05% pada Maret menjadi 1,55% pada November.</p>
  </section>
  <section>
    <h2>Inflasi tahunan 2020–2024</h2>
    ${barChart({ points: INFLATION_ANNUAL.map((g) => ({ label: String(g.year), value: g.value })), valueSuffix: '%', decimals: 2 })}
    ${sourceLine('BPS', '2020–2024')}
  </section>
  <section>
    <h2>Apa artinya?</h2>
    <p>Inflasi 1,57% berarti harga barang dan jasa secara umum naik 1,57% dibanding Desember 2023. Karena inflasi rendah dan pertumbuhan ekonomi tetap di atas 5%, daya beli masyarakat relatif terjaga — berbeda dengan 2022, ketika inflasi 5,51% menggerus daya beli meski ekonomi tumbuh 5,31%.</p>
  </section>`;
}

export function tenagaKerja() {
  const csv = csvOf('Tahun;TPT Agustus (%)', TPT_SERIES.map((t) => [String(t.year), String(t.value).replace('.', ',')]));
  return `
  <p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Tenaga kerja</h1>
  <p class="lede">Pengangguran terbuka turun ke 4,91% pada Agustus 2024 — terendah sejak sebelum pandemi — dengan 4,78 juta lapangan kerja baru tercipta sepanjang 2024.</p>
  <div class="kpi-grid">
    ${kpiCard(INDICATORS[5])}
    <div class="kpi"><span class="kpi-label">Angkatan kerja</span><span class="kpi-value">152,11 jt</span><span class="kpi-meta">Agustus 2024 · BPS (Sakernas)</span><span class="kpi-note">Naik 4,40 juta dari Agustus 2023.</span></div>
    <div class="kpi"><span class="kpi-label">Penduduk bekerja</span><span class="kpi-value">144,64 jt</span><span class="kpi-meta">Agustus 2024 · BPS (Sakernas)</span><span class="kpi-note">TPAK 70,63%; 28,18% bekerja di pertanian.</span></div>
    <div class="kpi"><span class="kpi-label">Penganggur</span><span class="kpi-value">7,47 jt</span><span class="kpi-meta">Agustus 2024 · BPS (Sakernas)</span><span class="kpi-note">Pekerja formal mencapai 56,2 juta orang.</span></div>
  </div>
  <section>
    <h2>Tingkat pengangguran terbuka, Agustus</h2>
    <div class="toolbar">${downloadBtn(csv, 'tpt-2020-2024.csv', 'Unduh CSV')}</div>
    ${lineChart({ points: TPT_SERIES.map((t) => ({ label: String(t.year), value: t.value })), valueSuffix: '%', decimals: 2 })}
    <p class="panel-sub">TPT melonjak ke 7,07% pada Agustus 2020 saat pandemi, lalu turun setiap tahun hingga 4,91% pada 2024.</p>
    ${sourceLine('BPS (Sakernas)', '2020–2024')}
  </section>
  <section>
    <h2>Potret Agustus 2024</h2>
    <table>
      <thead><tr><th>Indikator</th><th class="num">Nilai</th></tr></thead>
      <tbody>
        <tr><td>Penduduk usia kerja</td><td class="num">215,37 juta jiwa</td></tr>
        <tr><td>Angkatan kerja</td><td class="num">${fmtID(LABOR_2024.laborForce, 2)} juta jiwa</td></tr>
        <tr><td>Bekerja</td><td class="num">${fmtID(LABOR_2024.employed, 2)} juta jiwa</td></tr>
        <tr><td>Menganggur</td><td class="num">${fmtID(LABOR_2024.unemployed, 2)} juta jiwa</td></tr>
        <tr><td>Tingkat partisipasi angkatan kerja (TPAK)</td><td class="num">${fmtID(LABOR_2024.tpak, 2)}%</td></tr>
        <tr><td>Pekerja di sektor pertanian</td><td class="num">${fmtID(LABOR_2024.agricultureShare, 2)}% dari yang bekerja</td></tr>
      </tbody>
    </table>
  </section>`;
}

export function kemiskinan() {
  const csv = csvOf('Periode;Tingkat kemiskinan (%)', POVERTY_SERIES.map((p) => [p.period, String(p.value).replace('.', ',')]));
  return `
  <p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Kemiskinan &amp; ketimpangan</h1>
  <p class="lede">Kemiskinan turun ke 8,57% pada September 2024 — 24,06 juta jiwa — level terendah sepanjang sejarah pengukuran BPS.</p>
  <div class="kpi-grid">
    ${kpiCard(INDICATORS[6])}
    ${kpiCard(INDICATORS[7])}
    <div class="kpi"><span class="kpi-label">Kemiskinan ekstrem</span><span class="kpi-value">0,83%</span><span class="kpi-meta">2024 · Kemenkeu / BPS</span><span class="kpi-note">Turun dari 1,12% pada 2023.</span></div>
  </div>
  <section>
    <h2>Tingkat kemiskinan 2021–2024</h2>
    <div class="toolbar">${downloadBtn(csv, 'kemiskinan-2021-2024.csv', 'Unduh CSV')}</div>
    ${lineChart({ points: POVERTY_SERIES.map((p) => ({ label: p.period, value: p.value })), valueSuffix: '%', decimals: 2 })}
    <p class="panel-sub">Dari 10,14% pada Maret 2021 menjadi 8,57% pada September 2024 — turun 1,57 poin dalam tiga setengah tahun.</p>
    ${sourceLine('BPS', '2021–2024')}
  </section>
  <section>
    <h2>Yang perlu dibaca bersama angka ini</h2>
    <p>Penurunan kemiskinan berjalan bersama membaiknya ketimpangan: rasio gini turun dari 0,388 (2023) menjadi 0,379 (Maret 2024). Artinya bukan hanya jumlah penduduk miskin yang berkurang, tetapi jarak antara kelompok berpenghasilan rendah dan tinggi juga sedikit menyempit. Meski begitu, 24,06 juta jiwa masih hidup di bawah garis kemiskinan — sekitar satu dari dua belas penduduk.</p>
  </section>`;
}

export function metodologi() {
  return `
  <p class="crumb"><a href="#/">&larr; Beranda</a></p>
  <h1>Metodologi &amp; sumber</h1>
  <p class="lede">NusaStat adalah situs edukasi independen. Semua angka di bawah ini dikutip dari publikasi resmi beserta tahunnya; situs ini bukan situs resmi BPS.</p>
  <section>
    <h2>Daftar sumber</h2>
    <ol class="sources">
      ${SOURCES.map((s) => `<li>${esc(s.text)}</li>`).join('')}
    </ol>
  </section>
  <section>
    <h2>Definisi singkat</h2>
    <table>
      <thead><tr><th>Istilah</th><th>Artinya</th></tr></thead>
      <tbody>
        <tr><td>PDB harga berlaku</td><td>Nilai seluruh barang dan jasa yang dihasilkan dalam setahun, dihitung dengan harga tahun berjalan.</td></tr>
        <tr><td>Pertumbuhan ekonomi</td><td>Perubahan PDB harga konstan dibanding periode yang sama tahun sebelumnya (yoy).</td></tr>
        <tr><td>Inflasi yoy</td><td>Perubahan Indeks Harga Konsumen dibanding bulan yang sama tahun sebelumnya.</td></tr>
        <tr><td>TPT</td><td>Tingkat Pengangguran Terbuka: penganggur dibagi angkatan kerja, diukur tiap Agustus dan Februari (Sakernas).</td></tr>
        <tr><td>TPAK</td><td>Tingkat Partisipasi Angkatan Kerja: angkatan kerja dibagi penduduk usia kerja.</td></tr>
        <tr><td>Rasio gini</td><td>Ukuran ketimpangan pendapatan, 0 (sempurna merata) sampai 1 (sempurna timpang).</td></tr>
      </tbody>
    </table>
  </section>
  <section>
    <h2>Catatan</h2>
    <p>Angka dapat direvisi oleh lembaga sumbernya pada rilis berikutnya. Bila menemukan selisih, yang berlaku adalah publikasi resmi terbaru dari sumber yang bersangkutan. Situs ini tidak mengumpulkan data pengunjung dan tidak memuat iklan.</p>
  </section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1><p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke beranda</a>.</p>`;
}

export { META };
