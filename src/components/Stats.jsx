import { useMemo } from "react";
import GlassCard from "./ui/GlassCard";
import { STATS } from "../data/site";
import { useCountUp, useInView } from "../hooks/useCountUp";

const OBSERVER_OPTIONS = { rootMargin: "0px 0px -15% 0px" };

const NUMBER_CLASS =
  "block font-display text-[2.2rem] font-bold text-accent mb-1.5 whitespace-nowrap max-[640px]:text-[clamp(1.15rem,6vw,1.8rem)]";

function Stat({ stat, enabled }) {
  const from = stat.prefixText ? Math.max(stat.target - 3, 0) : 0;
  const value = useCountUp(stat.target, { enabled, from });

  if (stat.prefixText) {
    return (
      <strong className={NUMBER_CLASS}>
        {stat.prefixText}
        {value}
      </strong>
    );
  }

  return (
    <strong className={NUMBER_CLASS}>
      {value}
      {stat.suffix ?? ""}
    </strong>
  );
}

export default function Stats() {
  const { ref, inView } = useInView(OBSERVER_OPTIONS);
  const stats = useMemo(() => STATS, []);

  return (
    <section
      ref={ref}
      id="stats"
      className="grid grid-cols-4 gap-5 px-[clamp(18px,5vw,64px)] py-10 max-w-[1200px] -mt-4 mx-auto relative z-[2] max-[960px]:grid-cols-2 max-[960px]:-mt-2 max-[640px]:mt-0 max-[640px]:gap-3 max-[640px]:px-4 max-[640px]:py-6"
    >
      {stats.map((stat, i) => (
        <GlassCard
          key={i}
          className="text-center px-5 py-8 max-[640px]:px-2.5 max-[640px]:py-6"
        >
          <Stat stat={stat} enabled={inView} />
          <span className="text-muted text-[0.9rem] font-medium">
            {stat.label}
          </span>
        </GlassCard>
      ))}
    </section>
  );
}
