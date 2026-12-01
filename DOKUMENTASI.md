# Dokumentasi Proyek — Website Portofolio Pribadi

> Dokumen ini dibuat untuk memenuhi syarat pengumpulan **Proyek 2 — Membuat Website**.
> Catatan presentasi lengkap ada di [`PRESENTASI.md`](./PRESENTASI.md), dan panduan
> menjalankan proyek ada di [`README.md`](./README.md).

---

## 1. Nama Proyek

**Website Portofolio Pribadi — Farsha**

Tagline: *"Designer & Front-End Developer"*
Situs live: <https://farshasepta.tech>

---

## 2. Tujuan Pembuatan

1. **Menampilkan karya** — mengumpulkan proyek yang pernah dibuat (web app,
   landing page, game) dalam satu tempat agar mudah dilihat orang lain.
2. **Membangun identitas profesional** — memperkenalkan diri sebagai designer dan
   front-end developer, bukan sekadar lampiran CV.
3. **Mempermudah kontak** — pengunjung bisa langsung menghubungi lewat email,
   LinkedIn, atau GitHub tanpa mencari-cari.
4. **Menjadi bukti keterampilan** — website ini sendiri adalah contoh hasil kerja:
   responsif, mendukung mode terang/gelap, dan punya interaksi yang halus.
5. **Memenuhi tugas ujian praktek** — menerapkan HTML, CSS, dan JavaScript dalam
   satu proyek utuh yang di-deploy secara nyata.

**Tema yang dipilih:** Website Portofolio Pribadi (dari daftar tema yang disediakan).

---

## 3. Teknologi yang Digunakan

| Teknologi | Fungsi |
|---|---|
| **HTML 5** | Struktur seluruh halaman (`index.html`) |
| **CSS (vanilla)** | Seluruh tampilan, warna, layout, animasi, responsif (`styles.css`) |
| **JavaScript (vanilla)** | Fitur interaktif (`script.js`) |
| **Google Fonts** | Space Grotesk (judul) & Archivo (teks) |
| **Vercel** | Hosting dan deploy otomatis |

**Catatan pemenuhan syarat tugas:** tugas menyebut HTML, CSS/Bootstrap, dan
JavaScript. Proyek ini memakai HTML, **vanilla CSS** (tanpa framework CSS), dan
JavaScript vanilla.

---

## 4. Fitur yang Tersedia

### 4.1 Struktur halaman (6 bagian utama)

Tugas meminta minimal tiga halaman/bagian utama; proyek ini punya **enam**:

| Bagian | Isi |
|---|---|
| **Hero** | Nama, tagline, tombol "View My Work", foto profil, indikator scroll |
| **Stats** | 4 kartu statistik dengan animasi angka menghitung naik |
| **Work** | 4 kartu proyek dengan gambar, tag, deskripsi, dan tautan |
| **Skills** | 4 keahlian utama dengan ikon dan penjelasan |
| **About** | Cerita singkat + tombol GitHub & LinkedIn |
| **Contact** | Tombol email, LinkedIn, dan GitHub |
| **Footer** | Hak cipta dan tombol "Back to top" |

### 4.2 Navigasi

- Menu navigasi di header dengan tautan ke setiap bagian.
- **Garis bawah aktif** yang mengikuti bagian yang sedang dilihat.
- Header menempel ke atas setelah halaman digulir.
- Di layar kecil (≤640px), menu berubah menjadi **tombol hamburger** dengan
  panel geser dan overlay.

### 4.3 Fitur interaktif (JavaScript)

Proyek ini punya **lima** fitur interaktif:

1. **Mode terang/gelap** — tombol di header; pilihan disimpan di `localStorage`
   sehingga tetap dipakai setelah halaman dimuat ulang. Skrip anti-kedip di
   `<head>` memasang class `dark` sebelum halaman dirender.
2. **Menu mobile** — buka/tutup panel navigasi, bisa ditutup dengan tombol
   **Escape**, klik overlay, atau memilih menu. Scroll halaman dikunci saat
   menu terbuka.
3. **Animasi muncul saat digulir** — kartu/section muncul bertahap menggunakan
   `IntersectionObserver`.
4. **Animasi angka statistik** — angka menghitung naik dari 0 ke nilai target
   ketika bagian statistik terlihat.
5. **Smooth scroll** — klik menu bergulir halus ke bagian tujuan.

### 4.4 Responsif (komputer & smartphone)

Diuji pada tiga ukuran layar:

| Ukuran | Lebar | Perilaku |
|---|---|---|
| **Desktop** | 1440px | Layout 2 kolom, grid proyek 2×2, menu penuh |
| **Tablet** | 800px | Layout jadi 1 kolom, elemen ditengahkan |
| **Mobile** | 360–390px | Grid jadi 1 kolom, navigasi jadi hamburger, indikator scroll disembunyikan |

### 4.5 Fitur pendukung

- Metadata SEO: `canonical`, Open Graph, dan Twitter Card untuk pratinjau tautan.
- Favicon SVG inline (tanpa permintaan file tambahan).
- Aksesibilitas: `aria-label`, `aria-expanded`, `aria-controls`, `alt` pada
  gambar, dan `rel="noreferrer"` pada tautan eksternal.
- Header keamanan lewat `vercel.json`.

---

## 5. Screenshot Hasil Proyek

Seluruh screenshot tersimpan di folder [`docs/screenshots/`](./docs/screenshots/).

### Tampilan desktop — mode terang

![Hero mode terang](./docs/screenshots/01-hero-light.jpg)
*Bagian Hero: nama, tagline, tombol ajakan, dan foto profil.*

![Bagian proyek](./docs/screenshots/02-projects.jpg)
*Bagian Work: empat kartu proyek dengan gambar, tag, dan tautan.*

![Bagian keahlian](./docs/screenshots/03-skills.jpg)
*Bagian Skills: empat keahlian dengan ikon.*

![Bagian tentang](./docs/screenshots/04-about.jpg)
*Bagian About: cerita singkat dan tautan sosial media.*

![Bagian kontak](./docs/screenshots/05-contact.jpg)
*Bagian Contact: tombol email, LinkedIn, dan GitHub.*

### Tampilan desktop — mode gelap

![Hero mode gelap](./docs/screenshots/06-hero-dark.jpg)
*Mode gelap: warna berubah tanpa menduplikasi CSS.*

![Proyek mode gelap](./docs/screenshots/07-projects-dark.jpg)
*Kartu proyek pada mode gelap.*

### Perilaku saat digulir

![Header menempel](./docs/screenshots/08-header-scrolled.jpg)
*Header berubah rata atas setelah halaman digulir.*

### Tampilan smartphone

<img src="./docs/screenshots/09-mobile-hero.jpg" alt="Hero di smartphone" width="300" />
<img src="./docs/screenshots/10-mobile-projects.jpg" alt="Proyek di smartphone" width="300" />

*Layout satu kolom pada layar 390px.*

### Menu mobile

<img src="./docs/screenshots/11-mobile-menu.jpg" alt="Menu mobile terbuka" width="300" />

*Panel navigasi geser dengan overlay, bisa ditutup dengan Escape.*

### Tampilan tablet

![Tablet](./docs/screenshots/12-tablet-hero.jpg)
*Layout menyesuaikan pada lebar 800px.*

---

## 6. Pemenuhan Langkah Pengerjaan

| Langkah tugas | Bukti pada proyek ini |
|---|---|
| 1. Tentukan tema dan tujuan | Tema: portofolio pribadi. Tujuan: bagian 2 dokumen ini. |
| 2. Struktur halaman dengan HTML | `index.html` memakai elemen semantik (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| 3. Tampilan dengan CSS | Vanilla CSS di `styles.css` (CSS variable, layout, responsif, animasi) |
| 4. Menu navigasi + minimal 3 bagian | Menu Work/Skills/About/Contact, **6 bagian utama** |
| 5. Gambar, teks, konten | Foto profil + 4 gambar proyek di `portfolio-assets/`, teks di `index.html` |
| 6. Minimal 1 fitur interaktif JS | **5 fitur**: dark mode, menu mobile, scroll reveal, count-up, smooth scroll (`script.js`) |
| 7. Akses di komputer & smartphone | Diuji di 1440px, 800px, dan 360–390px (screenshot 09–12) |
| 8. Pengujian dan perbaikan | Diuji tema, menu mobile, navigasi aktif, animasi, gambar, tautan, responsif |
| 9. Seluruh file dalam satu folder | Folder `portfolio-website/` |

---

## 7. Pengujian yang Dilakukan

| Aspek | Cara uji | Hasil |
|---|---|---|
| Tema tersimpan | Klik toggle → reload halaman | Tema tetap, tanpa kilatan putih |
| Menu mobile | Buka menu → tekan Escape | Tertutup, `aria-expanded` berubah `true`→`false`, scroll kembali normal |
| Navigasi aktif | Gulir ke tiap bagian | Link yang menyala sesuai bagian |
| Animasi angka | Gulir ke bagian Stats | Angka beranimasi 0 → target sekali saja |
| Gambar termuat | Periksa `naturalWidth` semua `<img>` | Semua termuat (tidak ada kotak kosong) |
| Tautan proyek | Klik tiap "View Project" | Terbuka di tab baru |
| Responsif | 1440px / 800px / 390px | Layout sesuai, tanpa scroll horizontal |

---

## 8. Cara Menjalankan Proyek

Ringkas (detail lengkap di [`README.md`](./README.md)):

1. Buka `index.html` langsung di browser, **atau**
2. Jalankan server statis: `npx serve .` / `python -m http.server 8000`, lalu buka alamat yang ditampilkan.

Tidak perlu instal dependensi.

---

## 9. Struktur Folder Proyek

```
portfolio-website/
├── index.html              # Halaman utama
├── styles.css              # Styling vanilla CSS
├── script.js               # Interaksi JavaScript
├── vercel.json             # Header keamanan (deploy Vercel)
├── README.md               # Panduan menjalankan proyek
├── PRESENTASI.md           # Catatan presentasi ujian
├── DOKUMENTASI.md          # Dokumen ini
├── docs/
│   └── screenshots/        # 12 screenshot hasil proyek
└── portfolio-assets/       # Foto profil & gambar proyek
```