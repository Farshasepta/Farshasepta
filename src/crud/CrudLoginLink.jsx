import { CRUD } from "./config";

const VARIANTS = {
  nav: "text-accent! font-semibold! text-[0.9rem] transition-colors duration-200",
  mobile:
    "block py-3.5 font-display text-[1.1rem] font-semibold text-accent! border-b border-line transition-colors duration-200",
  button:
    "inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-sm border border-line-glass bg-transparent text-ink font-display font-semibold text-[0.9rem] cursor-pointer transition-all duration-200 backdrop-blur-[8px] hover:border-accent hover:bg-glass hover:-translate-y-px",
};

export default function CrudLoginLink({
  variant = "nav",
  label,
  className = "",
  children,
}) {
  return (
    <a
      href={CRUD.url}
      className={`${VARIANTS[variant] ?? VARIANTS.nav} ${className}`}
    >
      {children ?? label ?? (variant === "button" ? CRUD.heroLabel : CRUD.label)}
    </a>
  );
}
