CREATE TABLE IF NOT EXISTS articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  body TEXT NOT NULL,
  date TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  expires_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_articles_date ON articles(date DESC);

-- Seed 2 tulisan contoh (aman dijalankan ulang karena pakai id tetap + OR IGNORE)
INSERT OR IGNORE INTO articles (id, title, excerpt, body, date, created_at, updated_at) VALUES
(
  'seed-1',
  'Membangun Dashboard yang Benar-benar Dipakai Tim Bisnis',
  'Pelajaran dari bertahun-tahun membangun dashboard Power BI dan QuickSight: dashboard bagus itu yang dibuka tiap hari, bukan yang paling ramai grafiknya.',
  'Salah satu kesalahan paling umum saat membangun dashboard korporat adalah berfokus pada jumlah visual, bukan pada keputusan yang ingin didukung.

Setiap kali memulai proyek dashboard baru, saya selalu bertanya dulu: keputusan apa yang akan diambil orang setelah membuka layar ini? Kalau jawabannya tidak jelas, biasanya dashboard itu akan berakhir sebagai laporan yang dibuka sekali lalu dilupakan.

Di salah satu proyek dashboard sales untuk klien asuransi, kami memangkas lebih dari separuh visual awal karena ternyata tim lapangan hanya butuh tiga angka utama tiap pagi: pencapaian target, tren tujuh hari terakhir, dan daftar cabang yang tertinggal.',
  '2026-06-02',
  '2026-06-02T00:00:00.000Z',
  '2026-06-02T00:00:00.000Z'
),
(
  'seed-2',
  'FSD dan TSD: Dokumen yang Sering Dianggap Remeh',
  'Di proyek enhancement web app untuk klien perbankan, dokumen spesifikasi fungsional dan teknis justru jadi penentu proyek berjalan mulus atau tidak.',
  'Ketika mengerjakan proyek enhancement 14 fitur untuk sebuah web app finansial, saya belajar bahwa dokumen FSD (Functional Specification Document) dan TSD (Technical Specification Document) sering dianggap formalitas administratif.

Padahal dokumen inilah yang menjembatani pemahaman antara business analyst, engineer, dan QA. Ketika skenario testing disusun berdasarkan FSD yang jelas, proses UAT jadi jauh lebih cepat karena semua pihak sudah sepakat sejak awal soal definisi "selesai".

Bagi saya, waktu yang dihabiskan menulis dokumen spesifikasi yang baik selalu terbayar lunas saat fase testing dan sign-off berlangsung.',
  '2026-05-18',
  '2026-05-18T00:00:00.000Z',
  '2026-05-18T00:00:00.000Z'
);
