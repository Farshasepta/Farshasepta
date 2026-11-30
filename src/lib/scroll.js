export function smoothScrollTo(href, onDone) {
  if (!href.startsWith("#")) {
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
