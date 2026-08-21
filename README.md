# Portofolio Ifdhal Zaky — Cloudflare Pages + D1

Struktur proyek:

```
public/            → frontend statis (index.html, di-serve langsung oleh Pages)
functions/api/     → backend (Cloudflare Pages Functions)
  login.js         → POST  /api/login
  logout.js        → POST  /api/logout
  me.js            → GET   /api/me
  articles/
    index.js       → GET/POST /api/articles
    [id].js        → GET/PUT/DELETE /api/articles/:id
schema.sql         → skema tabel D1 (articles, sessions) + seed 2 tulisan contoh
wrangler.toml      → konfigurasi binding D1 untuk local dev
```

Autentikasi admin pakai session cookie httpOnly (bukan localStorage), password
dicek dari environment secret `ADMIN_PASSWORD` di Cloudflare — tidak pernah
tersimpan di kode atau repo.

---

## 1. Push ke GitHub

Dari folder proyek ini:

```bash
git init
git add .
git commit -m "Initial commit: portofolio Ifdhal Zaky"
git branch -M main
git remote add origin https://github.com/<username-kamu>/ifdhal-portfolio.git
git push -u origin main
```

Ganti `<username-kamu>` dan nama repo sesuai punya kamu. Kalau repo GitHub-nya
belum ada, buat dulu repo kosong (tanpa README) di github.com/new, baru jalankan
perintah di atas.

## 2. Install Wrangler (CLI Cloudflare)

```bash
npm install
```

Login ke akun Cloudflare kamu (akan membuka browser untuk otorisasi):

```bash
npx wrangler login
```

## 3. Buat database D1

```bash
npx wrangler d1 create ifdhal_portfolio_db
```

Perintah ini akan menampilkan `database_id`. Salin nilainya, lalu buka
`wrangler.toml` dan ganti `REPLACE_WITH_YOUR_DATABASE_ID` dengan id tersebut.

## 4. Jalankan skema + seed data ke database

```bash
npx wrangler d1 execute ifdhal_portfolio_db --remote --file=schema.sql
```

## 5. Hubungkan repo ke Cloudflare Pages

1. Buka dashboard Cloudflare → **Workers & Pages** → **Create application** → tab **Pages** → **Connect to Git**.
2. Pilih repo `ifdhal-portfolio` yang barusan kamu push.
3. Build settings:
   - **Framework preset**: None
   - **Build command**: (kosongkan)
   - **Build output directory**: `public`
4. Klik **Save and Deploy**.

## 6. Bind database D1 ke project Pages

Di dashboard project Pages kamu → **Settings** → **Functions** → **D1 database bindings** → **Add binding**:
- **Variable name**: `DB`
- **D1 database**: pilih `ifdhal_portfolio_db`

## 7. Set password admin sebagai secret

Masih di **Settings** → **Environment variables** (Production, dan Preview kalau perlu) → **Add variable**:
- **Variable name**: `ADMIN_PASSWORD`
- **Value**: password pilihanmu (centang "Encrypt" agar tersimpan sebagai secret)

Setelah menambahkan binding D1 dan environment variable, klik **Retry deployment**
atau push commit baru supaya perubahan ter-apply.

## 8. Selesai

Situs akan tersedia di `https://<nama-project>.pages.dev`. Kamu bisa hubungkan
custom domain lewat **Custom domains** di dashboard project yang sama.

---

## Pengembangan lokal (opsional)

```bash
npm run dev
```

Ini menjalankan Pages + Functions secara lokal dengan D1 lokal (SQLite file,
terpisah dari database production). Untuk isi database lokal:

```bash
npm run db:init:local
```

Untuk set `ADMIN_PASSWORD` saat development lokal, buat file `.dev.vars`
(sudah di-ignore oleh git) berisi:

```
ADMIN_PASSWORD=password-lokal-kamu
```

---

## Setelah live

- Ganti password admin secara berkala lewat **Environment variables** di dashboard, tidak perlu ubah kode.
- Semua tulisan yang kamu buat lewat dashboard admin tersimpan permanen di D1 (bukan penyimpanan sementara seperti versi demo sebelumnya).
- Data 12 "Proyek" (studi kasus klien) saat ini statis di `public/index.html` — kalau suatu saat ingin proyek juga bisa diedit lewat admin, itu perbaikan lanjutan yang bisa kita bangun dengan pola yang sama seperti tabel `articles`.
