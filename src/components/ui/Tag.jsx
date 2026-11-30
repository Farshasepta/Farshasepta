export default function Tag({ children, className = "" }) {
  return (
    <span
      className={`inline-block mb-3 px-3 py-1 font-display text-[0.72rem] font-semibold tracking-[0.04em] uppercase text-accent bg-accent-glow rounded-full ${className}`}
    >
      {children}
    </span>
  );
}
