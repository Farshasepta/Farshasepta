// Theme
const KUNCI_TEMA = "portfolio-theme";
const tombolTema = document.getElementById("tombol-tema");
const ikonMatahari = document.getElementById("ikon-matahari");
const ikonBulan = document.getElementById("ikon-bulan");

function terapkanTema(temaGelap) {
  document.documentElement.classList.toggle("dark", temaGelap);
  ikonMatahari.classList.toggle("hidden", temaGelap);
  ikonBulan.classList.toggle("hidden", !temaGelap);
  tombolTema.setAttribute(
    "aria-label",
    temaGelap ? "Switch to light mode" : "Switch to dark mode"
  );
}

function ambilTemaAwal() {
  try {
    return localStorage.getItem(KUNCI_TEMA) === "dark";
  } catch {
    return false;
  }
}

let temaGelap = ambilTemaAwal();
terapkanTema(temaGelap);

tombolTema.addEventListener("click", () => {
  temaGelap = !temaGelap;
  try {
    localStorage.setItem(KUNCI_TEMA, temaGelap ? "dark" : "light");
  } catch {}
  terapkanTema(temaGelap);
});

// Mobile menu
const tombolBukaMenu = document.getElementById("tombol-menu");
const navigasiSeluler = document.getElementById("navigasi-seluler");
const lapisanNavigasiSeluler = document.getElementById("lapisan-navigasi-seluler");
const tautanSeluler = navigasiSeluler.querySelectorAll("a[data-tautan-seluler]");

function bukaMenu() {
  tombolBukaMenu.setAttribute("aria-expanded", "true");
  navigasiSeluler.classList.add("open");
  navigasiSeluler.setAttribute("aria-hidden", "false");
  lapisanNavigasiSeluler.classList.add("open");
  document.body.style.overflow = "hidden";
  tautanSeluler.forEach((tautan) => (tautan.tabIndex = 0));
}

function tutupMenu() {
  tombolBukaMenu.setAttribute("aria-expanded", "false");
  navigasiSeluler.classList.remove("open");
  navigasiSeluler.setAttribute("aria-hidden", "true");
  lapisanNavigasiSeluler.classList.remove("open");
  document.body.style.overflow = "";
  tautanSeluler.forEach((tautan) => (tautan.tabIndex = -1));
}

tombolBukaMenu.addEventListener("click", bukaMenu);
lapisanNavigasiSeluler.addEventListener("click", tutupMenu);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && tombolBukaMenu.getAttribute("aria-expanded") === "true") {
    tutupMenu();
  }
});

// Smooth scroll
function gulirHalusKe(tautanTujuan, setelahSelesai) {
  if (!tautanTujuan || !tautanTujuan.startsWith("#")) {
    setelahSelesai?.();
    return;
  }
  const elemenTujuan = document.getElementById(tautanTujuan.slice(1));
  if (elemenTujuan) {
    const gerakanDikurangi = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    elemenTujuan.scrollIntoView({ behavior: gerakanDikurangi ? "auto" : "smooth", block: "start" });
  }
  setelahSelesai?.();
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (peristiwa) => {
    const tautanTujuan = a.getAttribute("href");
    if (!tautanTujuan || tautanTujuan === "#") return;
    const elemenTujuan = document.getElementById(tautanTujuan.slice(1));
    if (!elemenTujuan) return;
    peristiwa.preventDefault();
    const dalamNavigasiSeluler = a.closest("#navigasi-seluler");
    gulirHalusKe(tautanTujuan, dalamNavigasiSeluler ? tutupMenu : undefined);
  });
});

// Header scroll + active nav
const kepalaSitus = document.getElementById("kepala-situs");
const tautanNavigasi = document.querySelectorAll("[data-tautan-navigasi]");
const idBagian = Array.from(tautanNavigasi).map((tautan) => tautan.getAttribute("href").slice(1));

let bingkaiGulir = 0;
function perbaruiStatusGulir() {
  bingkaiGulir = 0;
  const sudahDigulir = window.scrollY > 60;
  kepalaSitus.classList.toggle("scrolled", sudahDigulir);

  const tinggiTampilan = window.innerHeight;
  let bagianAktif = idBagian[0] || "";
  for (const idSaatIni of idBagian) {
    const elemenBagian = document.getElementById(idSaatIni);
    if (elemenBagian && elemenBagian.getBoundingClientRect().top <= tinggiTampilan * 0.4) {
      bagianAktif = idSaatIni;
    }
  }

  tautanNavigasi.forEach((tautan) => {
    const sedangAktif = tautan.getAttribute("href") === "#" + bagianAktif;
    tautan.classList.toggle("active", sedangAktif);
  });
}

function saatDigulir() {
  if (bingkaiGulir) return;
  bingkaiGulir = requestAnimationFrame(perbaruiStatusGulir);
}

perbaruiStatusGulir();
window.addEventListener("scroll", saatDigulir, { passive: true });
window.addEventListener("resize", saatDigulir);

// Reveal on scroll
const elemenMunculSaatGulir = document.querySelectorAll("[data-muncul-saat-gulir]");
if ("IntersectionObserver" in window) {
  const pengamatKemunculan = new IntersectionObserver(
    (daftarEntri) => {
      daftarEntri.forEach((entri) => {
        if (entri.isIntersecting) {
          entri.target.classList.add("is-visible");
          pengamatKemunculan.unobserve(entri.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  elemenMunculSaatGulir.forEach((elemen) => pengamatKemunculan.observe(elemen));
} else {
  elemenMunculSaatGulir.forEach((elemen) => elemen.classList.add("is-visible"));
}

// Count up stats
function preferensiGerakDikurangi() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function animasikanHitungan(elemen, sasaran, { duration = 2000, from = 0, prefix = "", suffix = "" } = {}) {
  let bingkai = 0;
  const waktuMulai = performance.now();
  const selisih = sasaran - from;
  const durasiTotal = preferensiGerakDikurangi() ? 400 : duration;

  const langkahAnimasi = (waktuSekarang) => {
    const progres = Math.min((waktuSekarang - waktuMulai) / durasiTotal, 1);
    const progresHalus = 1 - Math.pow(1 - progres, 3);
    const nilai = Math.round(from + progresHalus * selisih);
    elemen.textContent = prefix + nilai + suffix;
    if (progres < 1) bingkai = requestAnimationFrame(langkahAnimasi);
  };

  bingkai = requestAnimationFrame(langkahAnimasi);
}

const angkaStatistik = document.querySelectorAll("[data-target-hitungan]");
if ("IntersectionObserver" in window) {
  const pengamatHitungan = new IntersectionObserver(
    (daftarEntri) => {
      daftarEntri.forEach((entri) => {
        if (!entri.isIntersecting) return;
        const elemen = entri.target;
        const sasaran = Number(elemen.dataset.targetHitungan || 0);
        const awal = Number(elemen.dataset.awalHitungan || 0);
        const awalan = elemen.dataset.awalanHitungan || "";
        const akhiran = elemen.dataset.akhiranHitungan || "";
        animasikanHitungan(elemen, sasaran, { from: awal, prefix: awalan, suffix: akhiran });
        pengamatHitungan.unobserve(elemen);
      });
    },
    { rootMargin: "0px 0px -15% 0px" }
  );
  angkaStatistik.forEach((elemen) => pengamatHitungan.observe(elemen));
} else {
  angkaStatistik.forEach((elemen) => {
    const sasaran = Number(elemen.dataset.targetHitungan || 0);
    const awalan = elemen.dataset.awalanHitungan || "";
    const akhiran = elemen.dataset.akhiranHitungan || "";
    elemen.textContent = awalan + sasaran + akhiran;
  });
}