export default function Eyebrow({ children, className = "" }) {
  return (
    <p
      className={`inline-block mb-5 px-4 py-1.5 font-display text-[0.8rem] font-semibold tracking-[0.04em] uppercase text-accent bg-accent-glow rounded-full ${className}`}
    >
      {children}
    </p>
  );
}
