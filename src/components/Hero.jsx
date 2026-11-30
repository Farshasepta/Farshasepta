import Button from "./ui/Button";
import Eyebrow from "./ui/Eyebrow";
import { ArrowDownIcon, ArrowRightIcon } from "../lib/icons";

const BLOBS = [
  "size-[600px] bg-accent -top-[200px] -right-[100px] animate-float",
  "size-[400px] bg-[#8B5CF6] -bottom-[100px] -left-[50px] animate-float-rev",
  "size-[300px] bg-accent top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-float-fast",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-svh flex items-center justify-center px-6 pt-[120px] pb-20 overflow-hidden isolate"
    >
      <div className="absolute inset-0 -z-10">
        {BLOBS.map((cls) => (
          <div
            key={cls}
            className={`absolute rounded-full blur-[80px] opacity-[0.12] ${cls}`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(100,100,100,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(100,100,100,0.03)_1px,transparent_1px)] bg-[length:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      </div>

      <div className="grid grid-cols-[1.2fr_1fr] items-center gap-[clamp(32px,8vw,96px)] max-w-[1200px] w-full z-[1] max-[960px]:grid-cols-1 max-[960px]:gap-12 max-[960px]:text-center">
        <div className="z-[1]">
          <Eyebrow>Designer &amp; Front-End Developer</Eyebrow>
          <h1 className="text-[clamp(2.8rem,7vw,5.6rem)] mb-6 max-[640px]:text-[clamp(2rem,10vw,3.2rem)]">
            I build digital products with purpose and precision.
          </h1>
          <p className="max-w-[560px] mb-9 text-muted text-[1.1rem] leading-[1.7]">
            Crafting clean web interfaces, product pages, and polished user
            experiences, from concept to code.
          </p>
          <div className="flex items-center gap-4 flex-wrap max-[960px]:justify-center">
            <Button href="#work" variant="primary">
              View My Work <ArrowRightIcon />
            </Button>
          </div>
        </div>

        <div className="relative flex items-center before:content-[''] before:absolute before:-inset-3 before:rounded-[calc(24px+12px)] before:border-2 before:border-accent before:opacity-15 before:-rotate-3 dark:before:opacity-25">
          <img
            src="/portfolio-assets/profile.jpg"
            alt="Farsha"
            className="w-full max-w-[480px] rounded-xl border border-line-glass shadow-[0_24px_80px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.45)] max-[960px]:max-w-[320px] max-[960px]:mx-auto"
          />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex flex-col items-center gap-2 text-muted text-[0.7rem] uppercase tracking-[0.1em] font-semibold animate-scroll opacity-60 max-[640px]:hidden">
        <span>Scroll</span>
        <ArrowDownIcon />
      </div>
    </section>
  );
}
