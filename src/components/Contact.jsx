import Button from "./ui/Button";
import Eyebrow from "./ui/Eyebrow";
import GlassCard from "./ui/GlassCard";
import { MailIcon } from "../lib/icons";
import { SOCIALS } from "../data/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-[1200px] mx-auto px-[clamp(18px,5vw,64px)] pt-[clamp(60px,10vw,120px)] pb-[clamp(60px,10vw,100px)]"
    >
      <GlassCard
        lift="sm"
        radius="xl"
        className="text-center px-[clamp(24px,6vw,64px)] py-[clamp(40px,8vw,80px)]"
      >
        <Eyebrow>Get In Touch</Eyebrow>
        <h2 className="text-[clamp(2rem,4vw,3.6rem)] mb-4">
          Let&rsquo;s build something great together.
        </h2>
        <p className="max-w-[520px] mx-auto mb-8 text-muted leading-[1.7]">
          I'm currently open to freelance opportunities and interesting
          projects.
        </p>
        <div className="flex items-center justify-center flex-wrap gap-4">
          <Button href={`mailto:${SOCIALS.email}`} variant="primary">
            <MailIcon /> {SOCIALS.email}
          </Button>
          <Button
            href={SOCIALS.linkedin}
            variant="glass"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </Button>
          <Button
            href={SOCIALS.github}
            variant="glass"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </Button>
        </div>
      </GlassCard>
    </section>
  );
}
