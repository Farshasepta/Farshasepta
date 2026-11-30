# Portfolio Website — Farsha

Website portofolio pribadi untuk **Farsha**, seorang *Designer & Front-End Developer*.
Situs ini menampilkan profil, proyek pilihan, keahlian, dan kontak dalam satu halaman
(*single page*) dengan navigasi anchor, mode terang/gelap, dan animasi saat digulir.

Dibangun dengan **React + Vite** dan **Tailwind CSS v4**.

---

## Website ini apa?

Satu halaman portofolio dengan bagian-bagian berikut:

| Bagian | Isi |
|---|---|
| **Hero** | Nama brand, tagline, tombol "View My Work", foto profil, dan indikator Scroll beranimasi |
| **Stats** | Empat kartu statistik (jumlah proyek, spesialisasi, tahun sekolah, dsb.) dengan animasi angka |
| **Work / Projects** | Kartu proyek: FinSmart, Ihyaul Qur'an, Healthy With Fruit! — masing-masing punya gambar, tag, dan link |
| **Skills / Capabilities** | Empat keahlian utama beserta ikon dan deskripsi |
| **About** | Penjelasan singkat tentang Farsha + tombol GitHub dan LinkedIn |
| **Contact** | Ajakan kontak dengan tombol email, LinkedIn, dan GitHub |
| **Footer** | Hak cipta dan tombol "Back to top" |

Fitur yang sudah berjalan:

- **Dark / light mode** — tombol di header, pilihan disimpan di `localStorage` dan tetap
  dipakai saat halaman dimuat ulang (ada skrip anti-kedip di `index.html`).
- **Navigasi responsif** — menu desktop di header; di layar kecil (≤640px) berubah jadi
  tombol hamburger dengan panel geser dan overlay.
- **Header pintar** — berubah rata atas setelah halaman digulir 60px, dan menyorot link
  sesuai bagian yang sedang dilihat.
- **Animasi** — kartu muncul bertahap saat masuk layar, angka statistik menghitung naik,
  dan indikator Scroll bergerak naik-turun.

---

## Teknologi

- [React 19](https://react.dev/) — antarmuka berbasis komponen
- [Vite 7](https://vite.dev/) — dev server dan build
- [Tailwind CSS v4](https://tailwindcss.com/) — seluruh styling lewat utility class
- Google Fonts — **Space Grotesk** (judul) dan **Archivo** (isi)

---

## Langkah-langkah menjalankan proyek

### 1. Prasyarat

Pastikan sudah terpasang:

- **Node.js** versi 20 atau lebih baru — cek dengan `node -v`
- **npm** (ikut terpasang bersama Node.js) — cek dengan `npm -v`

Kalau `node -v` atau `npm -v` memunculkan pesan "not recognized", instal Node.js dulu
dari <https://nodejs.org> (pilih versi LTS), lalu buka ulang terminal.

### 2. Masuk ke folder proyek

```bash
cd portfolio-website
```

### 3. Instal dependensi

```bash
npm install
```

Langkah ini mengunduh React, Vite, dan Tailwind ke folder `node_modules`. Cukup dilakukan
sekali, atau setiap kali `package.json` berubah.

> **Catatan untuk pengguna Windows di mesin ini:** npm global di-set `omit=dev`, sehingga
> `npm install` biasa tidak memasang paket pengembangan (Vite/Tailwind). Kalau
> `npm run dev` gagal karena Vite tidak ditemukan, jalankan:
>
> ```powershell
> $env:NODE_ENV="development"; npm install --include=dev
> ```

### 4. Jalankan mode pengembangan

```bash
npm run dev
```

Terminal akan menampilkan alamat seperti:

```
➜  Local:   http://localhost:5173/
```

Buka alamat itu di browser. Setiap perubahan file di `src/` langsung terlihat tanpa
perlu reload manual. Hentikan server dengan `Ctrl + C`.

### 5. Build untuk produksi

```bash
npm run build
```

Perintah ini menghasilkan folder **`dist/`** berisi file HTML, CSS, dan JavaScript yang
sudah dioptimalkan dan siap diunggah ke hosting.

### 6. Pratinjau hasil build (opsional)

```bash
npm run preview
```

Menjalankan hasil `dist/` secara lokal untuk memastikan semuanya benar sebelum deploy.

---

## Struktur proyek

```
portfolio-website/
├── index.html              # Entry HTML: font, meta, skrip anti-kedip tema
├── package.json            # Dependensi dan script (dev / build / preview)
├── vite.config.js          # Konfigurasi Vite + React + Tailwind
├── public/
│   └── portfolio-assets/   # Gambar proyek dan foto profil
└── src/
    ├── main.jsx            # Titik masuk React
    ├── App.jsx             # Menyusun urutan semua bagian
    ├── index.css           # Token warna, keyframes, dan base style Tailwind
    ├── data/site.js        # SEMUA konten: nav, statistik, proyek, skill, sosial media
    ├── components/         # Header, Hero, Stats, Projects, Skills, About, Contact, Footer
    │   └── ui/             # Komponen dasar: Button, GlassCard, Eyebrow, Tag, Reveal
    ├── hooks/              # useTheme, useScrollState, useReveal, useCountUp
    ├── lib/                # Ikon SVG dan util scroll
    └── crud/               # Modul login CRUD (tidak dipakai di halaman utama)
```

---

## Cara mengubah isi website

Hampir semua teks dan tautan ada di **`src/data/site.js`** — tidak perlu menyentuh
komponen:

- `PROJECTS` — tambah/ubah kartu proyek (judul, gambar, tag, deskripsi, link)
- `STATS` — angka statistik
- `SKILLS` — daftar keahlian
- `SOCIALS` — email, GitHub, LinkedIn
- `NAV_LINKS` — menu navigasi

Untuk mengganti gambar, taruh file di `public/portfolio-assets/` lalu rujuk dengan
path `/portfolio-assets/nama-file.jpg`. Teks profil di bagian Hero dan About ada di
`src/components/Hero.jsx` dan `src/components/About.jsx`.

### Mengubah warna dan font

Semua warna didefinisikan sebagai CSS variable di `src/index.css` (blok `:root` untuk
mode terang dan `.dark` untuk mode gelap). Ubah nilainya di sana, dan seluruh situs
ikut berubah.

---

## Modul login CRUD

Fitur login CRUD sudah **dikeluarkan dari halaman utama** dan disimpan sebagai modul
mandiri di `src/crud/`:

- `config.js` — berisi URL dan label
- `CrudLoginLink.jsx` — komponen tautan dengan tiga varian tampilan: `nav`, `mobile`, `button`

Modul ini tidak diimpor di mana pun, jadi tidak ikut ke build. Untuk menampilkannya lagi,
impor komponennya di tempat yang diinginkan, misalnya di `src/components/Header.jsx`:

```jsx
import CrudLoginLink from "../crud/CrudLoginLink";

// di dalam <nav>
<CrudLoginLink variant="nav" />
```

---

## Deploy

Proyek ini sudah live di Vercel:

| Lingkungan | URL | Project Vercel |
|---|---|---|
| Produksi | <https://farshasepta.tech> (redirect dari `www`) | project portfolio |
| Preview | <https://farshasepta.vercel.app> | idem |
| Proyek HWF | <https://hwf.farshasepta.tech> | project Healthy With Fruit |

Karena ini proyek Vite, hosting perlu menjalankan proses build (tidak bisa sekadar
mengunggah file mentah):

| Hosting | Build command | Publish directory |
|---|---|---|
| Vercel / Netlify | `npm run build` | `dist` |
| GitHub Pages | `npm run build` | `dist` (perlu `base` di `vite.config.js` jika di subpath) |

`vercel.json` menambahkan header keamanan (`X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Permissions-Policy`) dan cache imutabel untuk folder `assets/`.
HSTS sudah dikirim otomatis oleh Vercel. Karena repo terhubung ke Vercel, setiap push
ke `main` langsung memicu deploy.

---

## Lisensi

© 2026 Farsha. Seluruh hak cipta dilindungi.
