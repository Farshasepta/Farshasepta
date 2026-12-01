# Portfolio Website — Farsha

Website portofolio pribadi untuk **Farsha**, seorang *Designer & Front-End Developer*.
Situs ini menampilkan profil, proyek pilihan, keahlian, dan kontak dalam satu halaman
(*single page*) dengan navigasi anchor, mode terang/gelap, dan animasi saat digulir.

Dibangun dengan **HTML, vanilla CSS, dan JavaScript**.

> **Dokumen terkait:**
> [`DOKUMENTASI.md`](./DOKUMENTASI.md) — dokumentasi proyek (tujuan, teknologi, fitur, screenshot)
> [`PRESENTASI.md`](./PRESENTASI.md) — catatan presentasi ujian praktek

---

## Website ini apa?

Satu halaman portofolio dengan bagian-bagian berikut:

| Bagian | Isi |
|---|---|
| **Hero** | Nama brand, tagline, tombol "View My Work", foto profil, dan indikator Scroll beranimasi |
| **Stats** | Empat kartu statistik (jumlah proyek, spesialisasi, tahun sekolah, dsb.) dengan animasi angka |
| **Work / Projects** | Kartu proyek: FinSmart, Ihyaul Qur'an, Event Planner, Healthy With Fruit! — masing-masing punya gambar, tag, dan link |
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
- **Aksesibilitas** — `aria-expanded` dinamis pada tombol menu, tutup menu dengan Escape,
  `alt` pada gambar, dan `rel="noreferrer"` pada tautan eksternal.

---

## Teknologi

- [HTML 5](https://developer.mozilla.org/en-US/docs/Web/HTML) — struktur satu halaman (`index.html`)
- [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) — styling vanilla dengan CSS variable (`styles.css`)
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — interaksi vanilla (`script.js`)
- Google Fonts — **Space Grotesk** (judul) dan **Archivo** (isi)

---

## Langkah-langkah menjalankan proyek

Karena ini situs statis, tidak perlu instal dependensi.

### 1. Buka langsung

Buka file `index.html` di browser.

### 2. Atau jalankan server statis (opsional)

Untuk pengalaman yang lebih mirip hosting (path absolut `/portfolio-assets/...`), jalankan
server statis sederhana dari folder proyek, misalnya:

```bash
npx serve .
```

atau:

```bash
python -m http.server 8000
```

Lalu buka alamat yang ditampilkan di browser.

---

## Struktur proyek

```
portfolio-website/
├── index.html              # Halaman utama (seluruh konten)
├── styles.css              # Styling vanilla CSS
├── script.js               # Interaksi: tema, menu, scroll, reveal, count-up
├── vercel.json             # Header keamanan & cache (deploy Vercel)
├── README.md               # Panduan ini
├── PRESENTASI.md           # Catatan presentasi ujian
├── DOKUMENTASI.md          # Dokumentasi pengumpulan proyek
├── docs/
│   └── screenshots/        # 12 screenshot hasil proyek
└── portfolio-assets/       # Gambar proyek dan foto profil
```

---

## Cara mengubah isi website

- **Teks, link, proyek, statistik, skill** — edit langsung di `index.html`.
- **Warna/tema** — ubah CSS variable di `styles.css` (blok `:root` untuk mode terang dan `.dark` untuk mode gelap).
- **Interaksi** — ubah `script.js`.
- **Gambar** — taruh file di `portfolio-assets/` lalu rujuk dengan path `/portfolio-assets/nama-file.jpg`.

---

## Deploy

Proyek ini sudah live di Vercel:

| Lingkungan | URL | Project Vercel |
|---|---|---|
| Produksi | <https://farshasepta.tech> (redirect dari `www`) | project portfolio |
| Preview | <https://farshasepta.vercel.app> | idem |
| Proyek HWF | <https://hwf.farshasepta.tech> | project Healthy With Fruit |

Karena ini situs statis, deploy cukup mengunggah file proyek.
`vercel.json` menambahkan header keamanan (`X-Content-Type-Options`, `X-Frame-Options`,
`Referrer-Policy`, `Permissions-Policy`).

---

## Lisensi

© 2026 Farsha. Seluruh hak cipta dilindungi.