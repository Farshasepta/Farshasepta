import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useReveal } from "../../hooks/useReveal";

export default function Reveal({ as: Tag = "div", className = "", children }) {
  const { ref, visible } = useReveal();
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <Tag ref={ref} className={className}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={`transition-[opacity,transform] duration-[600ms] ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
