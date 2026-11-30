const BASE =
  "inline-flex items-center justify-center gap-2.5 min-h-12 px-6 rounded-sm border font-display font-semibold text-[0.9rem] cursor-pointer transition-all duration-200 hover:-translate-y-px";

const VARIANTS = {
  primary:
    "bg-primary text-on-primary border-primary shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.18)]",
  secondary:
    "bg-surface text-ink border-line hover:bg-canvas hover:border-accent",
  ghost:
    "bg-transparent text-ink border-line-glass backdrop-blur-[8px] hover:border-accent hover:bg-glass",
  glass:
    "bg-transparent text-ink border-line-glass backdrop-blur-[8px] hover:border-accent hover:bg-accent-glow",
};

export default function Button({
  variant = "primary",
  as: Tag = "a",
  className = "",
  children,
  ...rest
}) {
  return (
    <Tag className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
