# Website & CMS Resmi SMK ITABA (Gedangan, Sidoarjo)

Website profil resmi **SMK Islam Tarbiyatul Badriyah (SMK ITABA) Gedangan, Sidoarjo** (NPSN: `69852106`), dibangun menggunakan **Astro + Keystatic (Git-based CMS)** dan siap di-deploy gratis di **Vercel** tanpa PHP dan tanpa MySQL.

---

## Arsitektur & Fitur

- **7 Halaman Publik Statis** (HTML murni di Edge CDN Vercel):
  1. **Beranda (`/`)** — Hero, jadwal gelombang SPMB, statistik, tentang singkat, program keahlian, sorotan fasilitas & ekskul, pesan kepala sekolah, video profil & prestasi terbaru.
  2. **Profil (`/profil`)** — Identitas, fakta sekolah, pembiasaan pagi pesantren, nilai utama, 14 fasilitas, 15 ekskul & komunitas, sejarah.
  3. **Program Keahlian (`/program`)** — DKV & TKR lengkap dengan kompetensi, peluang kerja, peluang kuliah, mitra IDUKA, dan peluang karier ke Jepang.
  4. **Galeri & Prestasi (`/galeri`)** — Video profil YouTube, prestasi siswa dengan filter kategori, potret wajah juara, dokumentasi kegiatan, lightbox, dan 18 album Google Drive.
  5. **Sambutan & Pendidik (`/sambutan`)** — Sambutan Kepala Sekolah dan jajaran pendidik & tenaga kependidikan.
  6. **Kontak (`/kontak`)** — Alamat, email, telepon `(031) 8918242`, media sosial, dan peta Google Maps.
  7. **SPMB (`/spmb`)** — Jadwal gelombang (pendaftaran, testing, daftar ulang), jam layanan, rincian biaya, beasiswa & program unggulan, persyaratan, pratinjau & unduh brosur PDF, QR code Tally (`https://tally.so/r/DqpegX`), dan sekretariat.
- **Panel CMS (`/keystatic`)**:
  - Mengelola seluruh teks halaman, gambar, brosur PDF, dan daftar konten (`src/content/*.json`).
  - Mendukung drag-and-drop urutan untuk daftar di dalam singleton, serta tambah/ubah/sembunyikan pada koleksi.
- **Redirect URL Lama (`vercel.json`)**: seluruh link lama `*.php`, `*.html`, dan `/admin` otomatis diarahkan (`301`) ke URL bersih.

---

## Menjalankan Secara Lokal

Membutuhkan **Node.js 20+**:

```bash
npm install
npm run dev
```

- **Website Publik:** `http://localhost:4321`
- **Panel CMS Keystatic (mode lokal, tanpa login):** `http://localhost:4321/keystatic`

---

## Cara Deploy ke Vercel

1. Buka [Vercel Dashboard](https://vercel.com/new) → **Import Git Repository** → pilih `diyoadisuta/smk-itaba-gedangan`.
2. Vercel otomatis mendeteksi framework **Astro** (`Build Command: npm run build`). Langsung klik **Deploy**.
3. **Aktifkan Login Admin (`/keystatic`) di Produksi**:
   - Buka `https://domain-anda.vercel.app/keystatic` untuk pertama kali → klik **Create GitHub App** (Keystatic akan memandu pembuatan GitHub App otomatis).
   - Salin 4 *Environment Variables* yang muncul (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`) ke **Vercel → Project Settings → Environment Variables**, lalu klik **Redeploy**.
   - Tambahkan akun GitHub staf pengelola sebagai **Collaborator** di repositori ini.

*(Catatan: Arsip versi PHP + MySQL lama tetap tersimpan aman di branch Git `legacy-php`.)*
