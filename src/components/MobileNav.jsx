import { useEffect } from "react";
import { NAV_LINKS } from "../data/site";
import { smoothScrollTo } from "../lib/scroll";

export default function MobileNav({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`hidden max-[640px]:block fixed inset-0 bg-black/40 z-[98] transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <nav
        aria-hidden={!open}
        className={`hidden max-[640px]:block fixed top-0 right-0 w-[280px] h-screen px-8 pt-20 pb-8 bg-surface z-[99] transition-transform duration-300 ease-smooth shadow-[-4px_0_24px_rgba(0,0,0,0.12)] dark:shadow-[-4px_0_24px_rgba(0,0,0,0.5)] ${
          open ? "translate-x-0" : "translate-x-full"
        } ${open ? "" : "invisible"}`}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            tabIndex={open ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo(href, onClose);
            }}
            className="block py-3.5 font-display text-[1.1rem] font-semibold text-ink border-b border-line transition-colors duration-200 hover:text-accent"
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
