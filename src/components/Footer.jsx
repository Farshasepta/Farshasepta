import { ArrowUpIcon } from "../lib/icons";
import { smoothScrollTo } from "../lib/scroll";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between max-w-[1200px] mx-auto px-[clamp(18px,5vw,64px)] py-7 text-muted text-[0.85rem] border-t border-line max-[640px]:flex-col max-[640px]:gap-3 max-[640px]:text-center">
      <span>&copy; {new Date().getFullYear()} Farsha. All rights reserved.</span>
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          smoothScrollTo("#home");
        }}
        className="inline-flex items-center gap-1.5 text-muted text-[0.85rem] transition-colors duration-200 hover:text-accent"
      >
        Back to top <ArrowUpIcon />
      </a>
    </footer>
  );
}
