// Theme
const THEME_KEY = "portfolio-theme";
const themeToggle = document.getElementById("theme-toggle");
const sunIcon = document.getElementById("icon-sun");
const moonIcon = document.getElementById("icon-moon");

function applyTheme(isDark) {
  document.documentElement.classList.toggle("dark", isDark);
  sunIcon.classList.toggle("hidden", isDark);
  moonIcon.classList.toggle("hidden", !isDark);
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

function getInitialTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "dark";
  } catch {
    return false;
  }
}

let isDark = getInitialTheme();
applyTheme(isDark);

themeToggle.addEventListener("click", () => {
  isDark = !isDark;
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch {}
  applyTheme(isDark);
});

// Mobile menu
const menuOpenBtn = document.getElementById("menu-open");
const mobileNav = document.getElementById("mobile-nav");
const mobileOverlay = document.getElementById("mobile-overlay");
const mobileLinks = mobileNav.querySelectorAll("a[data-nav]");

function openMenu() {
  menuOpenBtn.setAttribute("aria-expanded", "true");
  mobileNav.classList.add("open");
  mobileNav.setAttribute("aria-hidden", "false");
  mobileOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
  mobileLinks.forEach((a) => (a.tabIndex = 0));
}

function closeMenu() {
  menuOpenBtn.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("open");
  mobileNav.setAttribute("aria-hidden", "true");
  mobileOverlay.classList.remove("open");
  document.body.style.overflow = "";
  mobileLinks.forEach((a) => (a.tabIndex = -1));
}

menuOpenBtn.addEventListener("click", openMenu);
mobileOverlay.addEventListener("click", closeMenu);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuOpenBtn.getAttribute("aria-expanded") === "true") {
    closeMenu();
  }
});

// Smooth scroll
function smoothScrollTo(href, onDone) {
  if (!href || !href.startsWith("#")) {
    onDone?.();
    return;
  }
  const target = document.getElementById(href.slice(1));
  if (target) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
  onDone?.();
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    const inMobileNav = a.closest("#mobile-nav");
    smoothScrollTo(href, inMobileNav ? closeMenu : undefined);
  });
});

// Header scroll + active nav
const header = document.getElementById("site-header");
const navLinks = document.querySelectorAll("[data-nav-link]");
const sectionIds = Array.from(navLinks).map((a) => a.getAttribute("href").slice(1));

let scrollFrame = 0;
function updateScrollState() {
  scrollFrame = 0;
  const scrolled = window.scrollY > 60;
  header.classList.toggle("scrolled", scrolled);

  const viewHeight = window.innerHeight;
  let current = sectionIds[0] || "";
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= viewHeight * 0.4) {
      current = id;
    }
  }

  navLinks.forEach((a) => {
    const active = a.getAttribute("href") === "#" + current;
    a.classList.toggle("active", active);
  });
}

function onScroll() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(updateScrollState);
}

updateScrollState();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

// Reveal on scroll
const revealEls = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Count up stats
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function animateCount(el, target, { duration = 2000, from = 0, prefix = "", suffix = "" } = {}) {
  let frame = 0;
  const start = performance.now();
  const gap = target - from;
  const total = prefersReducedMotion() ? 400 : duration;

  const tick = (now) => {
    const progress = Math.min((now - start) / total, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(from + eased * gap);
    el.textContent = prefix + value + suffix;
    if (progress < 1) frame = requestAnimationFrame(tick);
  };

  frame = requestAnimationFrame(tick);
}

const statNumbers = document.querySelectorAll("[data-count-target]");
if ("IntersectionObserver" in window) {
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.countTarget || 0);
        const from = Number(el.dataset.countFrom || 0);
        const prefix = el.dataset.countPrefix || "";
        const suffix = el.dataset.countSuffix || "";
        animateCount(el, target, { from, prefix, suffix });
        countObserver.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -15% 0px" }
  );
  statNumbers.forEach((el) => countObserver.observe(el));
} else {
  statNumbers.forEach((el) => {
    const target = Number(el.dataset.countTarget || 0);
    const prefix = el.dataset.countPrefix || "";
    const suffix = el.dataset.countSuffix || "";
    el.textContent = prefix + target + suffix;
  });
}