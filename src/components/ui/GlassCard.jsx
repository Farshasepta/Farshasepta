const LIFT = {
  none: "",
  sm: "hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_8px_40px_rgba(0,0,0,0.35)]",
  md: "hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)]",
};

const RADIUS = {
  lg: "rounded-lg",
  xl: "rounded-xl",
};

export default function GlassCard({
  lift = "sm",
  radius = "lg",
  as: Tag = "div",
  className = "",
  children,
  ...rest
}) {
  return (
    <Tag
      className={`bg-glass border border-line-glass backdrop-blur-[18px] shadow-[0_4px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_32px_rgba(0,0,0,0.2)] transition-[transform,box-shadow,border-color] duration-300 ease-smooth hover:border-accent ${RADIUS[radius]} ${LIFT[lift]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
