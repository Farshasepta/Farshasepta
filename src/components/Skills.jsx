import Eyebrow from "./ui/Eyebrow";
import GlassCard from "./ui/GlassCard";
import Reveal from "./ui/Reveal";
import { SKILL_ICONS } from "../lib/icons";
import { SKILLS } from "../data/site";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-gradient-to-b from-canvas to-surface min-w-screen mx-[calc(-50vw+50%)] px-[clamp(18px,5vw,64px)] py-[clamp(60px,10vw,120px)]"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] items-center gap-[clamp(32px,8vw,80px)] max-w-[1200px] mx-auto max-[960px]:grid-cols-1">
        <Reveal>
          <Eyebrow>Capabilities</Eyebrow>
          <h2 className="text-[clamp(2rem,4vw,3.6rem)] mb-4">
            What I bring to the table
          </h2>
          <p className="max-w-[520px] text-muted leading-[1.7]">
            I combine practical UI structure with front-end implementation so
            ideas move from concept to usable screens quickly.
          </p>
        </Reveal>

        <Reveal className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
          {SKILLS.map((skill) => {
            const Icon = SKILL_ICONS[skill.icon];
            return (
              <GlassCard key={skill.title} className="p-6">
                <div className="grid place-items-center size-11 mb-4 text-accent bg-accent-glow rounded-sm">
                  <Icon />
                </div>
                <strong className="block font-display text-base font-semibold mb-2">
                  {skill.title}
                </strong>
                <p className="text-muted text-[0.85rem] leading-[1.6]">
                  {skill.description}
                </p>
              </GlassCard>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
