# Catatan Presentasi Ujian Praktek

**Proyek:** Website Portofolio Pribadi
**Nama:** Farsha — Designer & Front-End Developer
**Tema:** Website Portofolio Pribadi (dari daftar tema tugas)
**Stack:** HTML 5 + CSS (vanilla) + JavaScript (vanilla)

> Dokumen terkait: [`DOKUMENTASI.md`](./DOKUMENTASI.md) berisi dokumentasi resmi
> pengumpulan (nama proyek, tujuan, teknologi, fitur), dan
> [`README.md`](./README.md) berisi panduan menjalankan proyek.

---

## 0. Ringkasan pemenuhan tugas

Buka presentasi dengan menyebut bahwa seluruh 9 langkah pengerjaan terpenuhi.

| Langkah tugas | Bukti |
|---|---|
| 1. Tema & tujuan | Portofolio pribadi; tujuan: menampilkan karya, identitas, dan memudahkan kontak |
| 2. Struktur HTML | `index.html` dengan elemen semantik (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| 3. Tampilan CSS | Vanilla CSS di `styles.css` (variable, layout, responsif, animasi) |
| 4. Navigasi + 3 bagian utama | Menu Work/Skills/About/Contact; **6 bagian** |
| 5. Gambar, teks, konten | Foto profil + 4 gambar proyek; konten di `index.html` |
| 6. Fitur interaktif JS | **5 fitur**: dark mode, menu mobile, scroll reveal, count-up, smooth scroll |
| 7. Komputer & smartphone | Diuji 1440px / 800px / 390px (screenshot 09–12 di `docs/screenshots/`) |
| 8. Pengujian & perbaikan | Tema, menu, navigasi, animasi, gambar, link, responsif diuji |
| 9. Satu folder | Seluruh file di `portfolio-website/` |

Yang dikumpulkan: folder source code, **12 screenshot** di `docs/screenshots/`,
dokumentasi di `DOKUMENTASI.md`, dan presentasi ini.

---

## 1. Pembuka (30–45 detik)

> "Saya membuat website portofolio pribadi dalam bentuk *single page*. Isinya enam
> bagian: Hero, statistik, proyek, keahlian, tentang saya, dan kontak. Tujuannya
> menampilkan karya dan identitas saya sebagai designer sekaligus front-end
> developer, sehingga pengunjung bisa melihat proyek saya lalu menghubungi saya
> dalam satu halaman."

Poin yang harus tersampaikan:

- Jenis produk: **portofolio satu halaman**
- Tujuan: menampilkan karya + memudahkan kontak
- Ada 6 bagian: Hero, Stats, Work, Skills, About, Contact (+ Footer)

---

## 2. Teknologi dan alasannya

Sebutkan dulu **tiga pondasi wajib** (HTML, CSS, JavaScript), baru alasannya.

| Teknologi | Peran | Alasan dipilih |
|---|---|---|
| **HTML 5** | Struktur halaman | Semua bagian dibangun dengan elemen semantik: `header`, `nav`, `main`, `section`, `article`, `footer`. |
| **CSS (vanilla)** | Tampilan | CSS variable untuk tema, layout grid/flex, media query untuk responsif, dan keyframes untuk animasi. Tanpa framework agar fondasi CSS terlihat jelas. |
| **JavaScript (vanilla)** | Interaksi | Menangani dark mode, menu mobile, animasi scroll, dan animasi angka. Tidak butuh framework karena interaksinya fokus dan terkontrol. |
| **Google Fonts** | Tipografi | Space Grotesk untuk judul, Archivo untuk teks isi. |

> Kalau ditanya kenapa vanilla CSS: "Supaya struktur styling, variabel tema, dan
> responsifnya jelas dan mudah dijelaskan saat demo."

---

## 3. Struktur proyek (bagian ini wajib ditunjukkan)

```
portfolio-website/
├── index.html            → halaman utama: seluruh konten & struktur
├── styles.css            → styling vanilla CSS (tema, layout, responsif, animasi)
├── script.js             → interaksi JavaScript (tema, menu, scroll, animasi)
├── vercel.json           → header keamanan (deploy Vercel)
├── README.md             → panduan menjalankan proyek
├── PRESENTASI.md         → catatan presentasi ini
├── DOKUMENTASI.md        → dokumentasi pengumpulan
├── docs/
│   └── screenshots/      → 12 screenshot hasil proyek
└── portfolio-assets/     → gambar proyek dan foto profil
```

File yang paling layak ditunjukkan ke penguji:

**a) `index.html` — struktur semantik yang jelas**

Tunjukkan pemakaian `header`, `nav`, `main`, `section`, `article`, `footer`.

**b) `styles.css` — desain token dengan CSS variable**

Warna disimpan sebagai variable di `:root` dan `.dark`, jadi mode gelap cukup mengubah nilai variable.

**c) `script.js` — interaksi vanilla yang terstruktur**

Tunjukkan bagian tema, menu mobile, scroll header/active nav, reveal, dan count-up.

---

## 4. Demo langsung (urutan yang paling meyakinkan)

Lakukan berurutan, jangan acak. Urutan ini mengikuti rubrik penilaian.

1. **Struktur & navigasi** — tunjukkan menu di header (Work, Skills, About,
   Contact). Klik salah satu, halaman bergulir halus ke bagiannya dan garis
   bawah menu berpindah.
2. **Tema terang/gelap** — klik tombol di kanan atas, lalu **reload halaman**.
   Pilihan harus tetap tersimpan (bukti fitur `localStorage`).
3. **Responsif** — perkecil jendela browser atau pakai mode device di DevTools.
   Di bawah 640px menu berubah menjadi tombol hamburger; buka menu, lalu tutup
   dengan tombol **Escape**.
4. **Interaksi saat scroll** — tunjukkan header menempel ke atas, kartu muncul
   bertahap, angka statistik menghitung naik, dan indikator "Scroll" bergerak.
5. **Gambar & konten** — tunjukkan foto profil dan empat gambar proyek yang
   semuanya termuat.
6. **Klik "View Project"** — terbuka di tab baru.
7. **Pengujian** — sebutkan pengujian yang dilakukan (tema, menu, responsif, link, gambar).

Screenshot untuk setiap tahap sudah tersedia di `docs/screenshots/`.

---

## 5. Detail teknis yang layak dipamerkan

### a) Dark mode tanpa menduplikasi CSS

Semua warna disimpan sebagai CSS variable:

```css
:root { --canvas: #fafafa; --ink: #09090b; --accent: #2563eb; }
.dark { --canvas: #09090b; --ink: #fafafa; --accent: #3b82f6; }
```

Komponen memakai `var(--...)`, jadi saat class `dark` aktif, tampilan ikut berubah.

### b) Anti-kedip saat halaman dimuat (FOUC)

Skrip kecil di `index.html` membaca `localStorage` dan memasang class `dark`
**sebelum** halaman dirender.

### c) Performa

- Handler scroll di-*throttle* dengan `requestAnimationFrame`.
- Animasi reveal memakai **IntersectionObserver**.
- Observer berhenti mengamati setelah elemen muncul.

### d) Aksesibilitas

- Menu mobile: tutup dengan **Escape**, ada `aria-label`, `aria-expanded`
  (`false`/`true`), dan `aria-controls`.
- Scroll halaman dikunci saat menu terbuka.
- Gambar punya `alt`, link eksternal punya `rel="noreferrer"`.

---

## 5b. Responsif — tiga ukuran yang diuji

| Ukuran | Lebar | Yang berubah |
|---|---|---|
| **Desktop** | 1440px | Layout Hero 2 kolom, grid proyek 2×2, menu penuh di header |
| **Tablet** | 800px | Hero jadi 1 kolom dan ditengahkan, grid proyek tetap 2 kolom |
| **Mobile** | 360–390px | Semua jadi 1 kolom, navigasi jadi hamburger, indikator scroll disembunyikan |

Tekniknya: media query `max-width: 960px` dan `640px`, plus `clamp()` untuk ukuran huruf dan jarak.
Bukti visual: screenshot `09`–`12` di `docs/screenshots/`.

---

## 6. Pertanyaan penguji dan jawabannya

| Pertanyaan | Jawaban |
|---|---|
| Tema apa yang kamu pilih? | Website portofolio pribadi, dari daftar tema yang disediakan. |
| Apa tujuan website ini? | Menampilkan karya, membangun identitas profesional, dan memudahkan kontak. Detail di `DOKUMENTASI.md` bagian 2. |
| Bagian utama website ada berapa? | Enam: Hero, Stats, Work, Skills, About, Contact — melebihi syarat minimal tiga. |
| Fitur interaktifnya apa saja? | Lima: dark mode tersimpan, menu mobile, animasi muncul saat scroll, animasi angka, dan smooth scroll. |
| Bagaimana memastikan jalan di HP? | Diuji di 390px dan 360px; layout jadi satu kolom dan menu jadi hamburger. Screenshot ada di `docs/screenshots/`. |
| Kenapa pakai vanilla CSS? | Supaya fondasi CSS (variable, layout, responsif, animasi) terlihat jelas dan mudah dijelaskan. |
| Kenapa tidak pakai Bootstrap? | Boleh saja, tapi vanilla CSS memberi kontrol penuh dan tidak menambah dependensi. |
| Datanya dari database? | Belum. Masih statis di `index.html`. |
| Bagaimana cara menambah proyek baru? | Tambah satu blok `<article>` proyek di bagian Work pada `index.html`, taruh gambarnya di `portfolio-assets/`. |
| Bagaimana cara deploy-nya? | Karena statis, cukup unggah file proyek. Di Vercel bisa langsung dari repo. |
| Apa kekurangan proyek ini? | Konten masih diedit manual di HTML, dan setiap proyek belum punya halaman detail sendiri. |

---

## 7. Checklist sebelum ujian

- [ ] Folder source code lengkap
- [ ] Folder `docs/screenshots/` berisi 12 screenshot
- [ ] `DOKUMENTASI.md` (nama proyek, tujuan, teknologi, fitur)
- [ ] `PRESENTASI.md` ini
- [ ] Buka `index.html` (atau `npx serve .`) dan halaman tampil normal
- [ ] Coba: toggle tema → reload → tema tetap
- [ ] Coba: perkecil jendela → hamburger muncul → Escape menutup menu
- [ ] Coba: scroll dari atas sampai bawah, animasi jalan
- [ ] Semua gambar proyek tampil
- [ ] Semua link "View Project" terbuka di tab baru
- [ ] Buka `index.html`, `styles.css`, dan `script.js` di editor, siap untuk didemokan

---

## 8. Penutup (15 detik)

> "Kesimpulannya, website ini dibangun dengan HTML, vanilla CSS, dan JavaScript.
> Strukturnya semantik, tampilannya responsif sampai ukuran HP, mendukung mode
> terang dan gelap, dan sudah diuji. Ke depan saya ingin menambahkan halaman detail
> untuk setiap proyek."