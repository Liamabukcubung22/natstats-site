// NusaStat — semua angka dikutip dari publikasi resmi, beserta sumber dan tahunnya.
// Sumber utama: Badan Pusat Statistik (BPS). Angka Dukcapil dan Kemenkeu ditandai.
// Terakhir diperiksa: 27 November 2026.

export const META = {
  siteName: 'NusaStat',
  tagline: 'Statistik Indonesia, dibaca dengan mudah.',
  country: 'Indonesia',
  updated: '27 November 2026',
};

export const INDICATORS = [
  { id: 'penduduk', label: 'Jumlah penduduk', value: '281,6 jt', unit: 'jiwa', year: 2024, source: 'BPS', route: '#/penduduk', note: 'Pertengahan 2024; naik 2,9 jt dari 2023.' },
  { id: 'pdb', label: 'PDB harga berlaku', value: 'Rp22.139 T', unit: 'triliun rupiah', year: 2024, source: 'BPS', route: '#/ekonomi', note: 'Rp22.138,96 triliun.' },
  { id: 'tumbuh', label: 'Pertumbuhan ekonomi', value: '5,03%', unit: 'yoy', year: 2024, source: 'BPS', route: '#/ekonomi', note: 'Melambat tipis dari 5,05% pada 2023.' },
  { id: 'kapita', label: 'PDB per kapita', value: 'Rp78,6 jt', unit: 'per tahun', year: 2024, source: 'BPS', route: '#/ekonomi', note: 'Setara US$4.960,3.' },
  { id: 'inflasi', label: 'Inflasi tahunan', value: '1,57%', unit: 'yoy Desember', year: 2024, source: 'BPS', route: '#/harga', note: 'Terendah dalam lima tahun terakhir.' },
  { id: 'tpt', label: 'Tingkat pengangguran terbuka', value: '4,91%', unit: 'Agustus', year: 2024, source: 'BPS (Sakernas)', route: '#/tenaga-kerja', note: 'Turun dari 5,32% pada Agustus 2023.' },
  { id: 'miskin', label: 'Tingkat kemiskinan', value: '8,57%', unit: 'September', year: 2024, source: 'BPS', route: '#/kemiskinan', note: '24,06 juta jiwa; Maret 2024 masih 9,03%.' },
  { id: 'gini', label: 'Rasio gini', value: '0,379', unit: 'Maret', year: 2024, source: 'BPS', route: '#/kemiskinan', note: 'Membaik dari 0,388 pada 2023.' },
];

export const POPULATION_SERIES = [
  { year: 2015, value: 255.59, note: 'BPS' },
  { year: 2020, value: 270.2, note: 'Sensus Penduduk 2020, BPS' },
  { year: 2023, value: 278.69, note: 'BPS' },
  { year: 2024, value: 281.6, note: 'BPS, pertengahan 2024' },
];

export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, density: 1359 },
  { name: 'Jawa Timur', pop: 41.81, density: 870 },
  { name: 'Jawa Tengah', pop: 37.89, density: 1104 },
  { name: 'Sumatera Utara', pop: 15.59, density: 214 },
  { name: 'Banten', pop: 12.43, density: 1329 },
  { name: 'DKI Jakarta', pop: 10.68, density: 16165 },
  { name: 'Sulawesi Selatan', pop: 9.46, density: 202 },
  { name: 'Lampung', pop: 9.42, density: 272 },
  { name: 'Sumatera Selatan', pop: 8.84, density: 96 },
  { name: 'Riau', pop: 6.73, density: 77 },
];

export const GDP_SERIES = [
  { year: 2020, nominal: 15434.2, growth: -2.07 },
  { year: 2021, nominal: 16970.8, growth: 3.7 },
  { year: 2022, nominal: 19588.5, growth: 5.31 },
  { year: 2023, nominal: 20892.3, growth: 5.05 },
  { year: 2024, nominal: 22139.0, growth: 5.03 },
];

export const GDP_QUARTERLY_2024 = [
  { q: 'Triwulan I', growth: 5.11 },
  { q: 'Triwulan II', growth: 5.05 },
  { q: 'Triwulan III', growth: 4.95 },
  { q: 'Triwulan IV', growth: 5.02 },
];

export const INFLATION_ANNUAL = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const INFLATION_MONTHLY_2024 = [
  { month: 'Jan', value: 2.57 },
  { month: 'Feb', value: 2.75 },
  { month: 'Mar', value: 3.05 },
  { month: 'Apr', value: 3.0 },
  { month: 'Mei', value: 2.84 },
  { month: 'Jun', value: 2.51 },
  { month: 'Jul', value: 2.13 },
  { month: 'Agu', value: 2.12 },
  { month: 'Sep', value: 1.84 },
  { month: 'Okt', value: 1.71 },
  { month: 'Nov', value: 1.55 },
  { month: 'Des', value: 1.57 },
];

export const TPT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

export const LABOR_2024 = {
  workingAge: 215.37,
  laborForce: 152.11,
  employed: 144.64,
  unemployed: 7.47,
  tpak: 70.63,
  agricultureShare: 28.18,
  formalWorkers: 56.2,
  newJobs: 4.78,
};

export const POVERTY_SERIES = [
  { period: 'Mar 2021', value: 10.14 },
  { period: 'Sep 2021', value: 9.71 },
  { period: 'Mar 2022', value: 9.54 },
  { period: 'Sep 2022', value: 9.57 },
  { period: 'Mar 2023', value: 9.36 },
  { period: 'Sep 2023', value: 9.36 },
  { period: 'Mar 2024', value: 9.03 },
  { period: 'Sep 2024', value: 8.57 },
];

export const SOURCES = [
  { text: 'BPS — Berita Resmi Statistik: Pertumbuhan Ekonomi Indonesia Triwulan IV-2024 dan Tahun 2024 (5 Februari 2025).', url: 'https://www.bps.go.id' },
  { text: 'BPS — Berita Resmi Statistik: Inflasi Desember 2024 (2 Januari 2025); inflasi bulanan 2024.', url: 'https://www.bps.go.id' },
  { text: 'BPS — Booklet Sakernas Agustus 2024 (20 Desember 2024): TPT 4,91%, angkatan kerja 152,11 juta jiwa.', url: 'https://www.bps.go.id' },
  { text: 'BPS — Profil Kemiskinan di Indonesia, September 2024: 8,57% (24,06 juta jiwa); Maret 2024: 9,03%.', url: 'https://www.bps.go.id' },
  { text: 'BPS — Jumlah penduduk menurut provinsi 2024 (infografis BPS): Jawa Barat 50,35 juta jiwa, Jawa Timur 41,81 juta, Jawa Tengah 37,89 juta.', url: 'https://www.bps.go.id' },
  { text: 'Ditjen Dukcapil Kemendagri — Data Kependudukan Bersih Semester I 2024: 282.477.584 jiwa; Jawa 55,93%.', url: 'https://dukcapil.kemendagri.go.id' },
  { text: 'Kementerian Keuangan — Konferensi Pers APBN KiTa, 6 Januari 2025: gini 0,379; penerimaan pajak 2024 Rp1.932,4 triliun.', url: 'https://www.kemenkeu.go.id' },
];
