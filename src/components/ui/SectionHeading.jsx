export default function SectionHeading({ children, subtitle, className = "" }) {
  return (
    <div className={`text-center mb-14 ${className}`}>
      {children}
      {subtitle ? (
        <p className="max-w-[520px] mx-auto text-muted leading-[1.7]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
