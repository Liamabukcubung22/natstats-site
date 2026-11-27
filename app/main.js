// NusaStat — router hash dan semua kontrol interaktif.
//   #/                 beranda (pencarian indikator)
//   #/penduduk         provinsi (cari + urutkan + CSV)
//   #/ekonomi          PDB (rentang tahun + CSV)
//   #/harga            inflasi (CSV)
//   #/tenaga-kerja     TPT (CSV)
//   #/kemiskinan       kemiskinan (CSV)
//   #/metodologi       sumber dan definisi
// window.__shotReady bernilai true setelah halaman selesai dirender.

import { INDICATORS, META } from './data.js';
import { home, penduduk, ekonomi, harga, tenagaKerja, kemiskinan, metodologi, missing } from './views.js';

const app = document.getElementById('app');
const state = { q: '', sort: 'pop', range: 'all' };

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = hash.replace(/^#\/?/, '').split('/')[0] || 'home';
  const pages = {
    home, penduduk, ekonomi, harga, 'tenaga-kerja': tenagaKerja, kemiskinan, metodologi,
  };
  const titles = {
    home: META.siteName, penduduk: 'Penduduk', ekonomi: 'Ekonomi', harga: 'Harga & Inflasi',
    'tenaga-kerja': 'Tenaga Kerja', kemiskinan: 'Kemiskinan & Ketimpangan', metodologi: 'Metodologi & Sumber',
  };
  const fn = pages[route];
  document.title = fn ? `${titles[route]} | ${META.siteName}` : `Tidak ditemukan | ${META.siteName}`;
  app.innerHTML = fn ? fn(state) : missing();
  document.querySelectorAll('header nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#/${route === 'home' ? '' : route}`);
  });
  bind();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bind() {
  // Pencarian indikator di beranda.
  const q = document.getElementById('q');
  if (q) {
    const box = document.getElementById('search-results');
    const run = () => {
      const term = q.value.trim().toLowerCase();
      if (!term) { box.innerHTML = ''; return; }
      const hits = INDICATORS.filter((i) => (i.label + ' ' + i.note).toLowerCase().includes(term));
      box.innerHTML = hits.length
        ? `<ul>${hits.map((i) => `<li><a href="${i.route}"><strong>${i.label}</strong> — ${i.value} (${i.year}, ${i.source})</a></li>`).join('')}</ul>`
        : '<p class="empty">Tidak ada indikator yang cocok. Coba “inflasi”, “penduduk”, atau “PDB”.</p>';
    };
    q.addEventListener('input', run);
  }

  // Cari + urutkan tabel provinsi.
  const pq = document.getElementById('prov-q');
  if (pq) {
    pq.addEventListener('input', () => { state.q = pq.value; render(); const again = document.getElementById('prov-q'); if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); } });
    document.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => { state.sort = b.dataset.sort; render(); }));
  }

  // Rentang tahun di halaman ekonomi.
  document.querySelectorAll('[data-range]').forEach((b) => b.addEventListener('click', () => { state.range = b.dataset.range; render(); }));

  // Unduh CSV: tombol membawa datanya sebagai base64 agar tidak perlu fetch.
  document.querySelectorAll('[data-csv]').forEach((b) => b.addEventListener('click', () => {
    const bytes = Uint8Array.from(atob(b.dataset.csv), (c) => c.charCodeAt(0));
    const blob = new Blob([bytes], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = b.dataset.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }));
}

window.addEventListener('hashchange', render);
render();
