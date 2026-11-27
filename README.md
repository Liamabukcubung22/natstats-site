# NusaStat — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Liamabukcubung22/natstats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Liamabukcubung22/natstats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat menyajikan statistik Indonesia — penduduk, ekonomi, harga, tenaga kerja, dan kemiskinan — dari data resmi BPS 2024 beserta sumber dan tahunnya, dalam situs statis yang berjalan luring di desktop dan ponsel.

## Run it

```sh
node serve.ts
# lalu buka http://localhost:8080
```

## Isi

- `app/` — situsnya: `index.html`, `style.css`, `main.js` (router + kontrol), `views.js` (halaman), `charts.js` (grafik SVG), `data.js` (angka + sumber).
- `screenshots/` — 4 tangkapan layar asli dari situs yang berjalan (beranda, ekonomi, penduduk, beranda ponsel).
- `main.ts` — program penyerahan: menyalin `app/` dan `screenshots/` ke `/output` dan menulis `dossier.json`.
- `vendor/makefun-frontend.ts` — salinan kit yang tidak diubah.

Halaman: Beranda (pencarian indikator + kartu angka utama), Penduduk (cari/urutkan 10 provinsi + unduh CSV), Ekonomi (rentang tahun + PDB triwulanan + CSV), Harga (inflasi bulanan 2024 + CSV), Tenaga Kerja, Kemiskinan, Metodologi & Sumber. Semua kontrol berfungsi; semua grafik digambar dari data di `data.js`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jxspwz52&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
