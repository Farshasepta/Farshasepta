import { NAV_LINKS } from "../data/site";
import { MoonIcon, SunIcon } from "../lib/icons";
import { smoothScrollTo } from "../lib/scroll";

export default function Header({
  scrolled,
  activeId,
  isDark,
  onToggleTheme,
  onOpenMenu,
}) {
  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 ease-smooth ${
        scrolled
          ? "top-0 w-full max-w-full"
          : "top-4 w-[calc(100%-2rem)] max-w-[920px] max-[640px]:top-2 max-[640px]:w-[calc(100%-1rem)]"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-5 bg-glass border border-line-glass backdrop-blur-[20px] shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] ${
          scrolled
            ? "rounded-none border-t-0 border-x-0 px-[clamp(1rem,5vw,4rem)] py-3"
            : "rounded-xl px-6 py-3 max-[640px]:px-4 max-[640px]:py-2.5"
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 font-display font-bold text-[1.15rem]"
        >
          Farsha
        </a>

        <nav className="flex items-center gap-7 max-[640px]:hidden">
          {NAV_LINKS.map(({ href, label }) => {
            const active = activeId === href.slice(1);
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo(href);
                }}
                className={`group relative text-[0.9rem] font-medium transition-colors duration-200 hover:text-ink ${
                  active ? "text-ink" : "text-muted"
                }`}
              >
                {label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-1 left-0 h-0.5 bg-accent rounded-[1px] transition-[width] duration-300 group-hover:w-full ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="grid place-items-center size-10 rounded-sm border border-line-glass bg-transparent text-ink cursor-pointer transition-all duration-200 hover:bg-glass hover:border-accent"
          >
            {isDark ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation"
            aria-expanded="false"
            className="hidden max-[640px]:flex flex-col justify-center items-center gap-[5px] size-10 p-0 rounded-sm border border-line-glass bg-transparent cursor-pointer transition-all duration-200 hover:border-accent z-[200]"
          >
            <span className="block w-5 h-0.5 bg-ink rounded-sm" />
            <span className="block w-5 h-0.5 bg-ink rounded-sm" />
            <span className="block w-5 h-0.5 bg-ink rounded-sm" />
          </button>
        </div>
      </div>
    </header>
  );
}
