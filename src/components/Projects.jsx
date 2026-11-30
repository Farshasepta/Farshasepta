import Eyebrow from "./ui/Eyebrow";
import GlassCard from "./ui/GlassCard";
import Reveal from "./ui/Reveal";
import Tag from "./ui/Tag";
import SectionHeading from "./ui/SectionHeading";
import { ArrowRightIcon } from "../lib/icons";
import { PROJECTS } from "../data/site";

export default function Projects() {
  return (
    <section
      id="work"
      className="py-[clamp(60px,10vw,120px)] px-[clamp(18px,5vw,64px)] max-w-[1200px] mx-auto"
    >
      <Reveal>
        <SectionHeading subtitle="A curated selection of recent work across web apps, landing pages, and portfolios.">
          <Eyebrow>Selected Work</Eyebrow>
          <h2 className="text-[clamp(2rem,4vw,3.6rem)] mb-4">
            Recent projects
          </h2>
        </SectionHeading>
      </Reveal>

      <div className="grid grid-cols-2 gap-6 max-[640px]:grid-cols-1 max-[640px]:gap-5">
        {PROJECTS.map((project) => (
          <Reveal key={project.title} className="h-full">
            <GlassCard
              as="article"
              lift="md"
              className="group h-full overflow-hidden"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className={`w-full aspect-[4/3] transition-transform duration-300 group-hover:scale-[1.04] ${
                    project.imageFit === "contain"
                      ? "object-contain bg-surface"
                      : "object-cover"
                  }`}
                />
              </div>
              <div className="p-6">
                <Tag>{project.tag}</Tag>
                <h3 className="text-[1.2rem] mb-2">{project.title}</h3>
                <p className="text-muted text-[0.9rem] leading-[1.65] mb-4">
                  {project.description}
                </p>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-display text-[0.85rem] font-semibold text-accent transition-[gap] duration-200 hover:gap-2.5"
                >
                  View Project <ArrowRightIcon size={14} />
                </a>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
