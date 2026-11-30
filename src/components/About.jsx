import Button from "./ui/Button";
import Eyebrow from "./ui/Eyebrow";
import GlassCard from "./ui/GlassCard";
import Reveal from "./ui/Reveal";
import { GithubIcon, LinkedinIcon } from "../lib/icons";
import { SOCIALS } from "../data/site";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80";

export default function About() {
  return (
    <section
      id="about"
      className="grid grid-cols-2 items-center gap-[clamp(32px,8vw,80px)] max-w-[1200px] mx-auto py-[clamp(60px,10vw,120px)] px-[clamp(18px,5vw,64px)] max-[960px]:grid-cols-1"
    >
      <Reveal>
        <GlassCard radius="xl" className="overflow-hidden">
          <img
            src={ABOUT_IMAGE}
            alt="Creative team workspace"
            loading="lazy"
            className="w-full aspect-[4/3] object-cover"
          />
        </GlassCard>
      </Reveal>

      <Reveal>
        <Eyebrow>About Me</Eyebrow>
        <h2 className="text-[clamp(1.8rem,4vw,3.2rem)] mb-5">
          Turning ideas into polished, production-ready interfaces.
        </h2>
        <p className="text-muted leading-[1.75] mb-4">
          I'm Farsha, a designer and front-end developer passionate about
          crafting digital experiences that are both beautiful and functional.
          Currently studying at SMK, I focus on building clean, accessible web
          interfaces with modern tooling and best practices.
        </p>
        <p className="text-muted leading-[1.75] mb-4">
          Every project I take on is an opportunity to push my skills further
          from responsive layouts to interactive UI components.
        </p>
        <div className="flex gap-3 mt-7 flex-wrap">
          <Button
            href={SOCIALS.github}
            variant="secondary"
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon /> GitHub
          </Button>
          <Button
            href={SOCIALS.linkedin}
            variant="secondary"
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon /> LinkedIn
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
