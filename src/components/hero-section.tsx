import Image from "next/image";

import type { HeroContent } from "@/data/portfolio";

type HeroSectionProps = {
  content: HeroContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="anchor-target flex flex-col gap-8 border-b border-surface-border pb-12 md:gap-12 md:pb-16" aria-labelledby="hero-title">
      <div className="status-line flex flex-wrap items-center justify-between gap-3 border-b border-surface-border/70 pb-3 text-[10px] uppercase text-muted md:text-xs">
        <div className="flex items-center gap-2">
          <span className="status-dot" aria-hidden="true" />
          <span className="text-accent">SYS_STATE // NOMINAL</span>
          <span className="hidden text-surface-border sm:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden sm:inline">LOC: INDORE, IN</span>
        </div>
        <span className="text-tertiary">STATUS: OPEN FOR IMPACT · EXP. 2027</span>
      </div>

      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <p className="section-kicker mb-5 text-[10px] uppercase text-accent md:text-xs">00 // Engineer Dossier</p>
          <h1 id="hero-title" className="display-title max-w-4xl text-foreground">
            {content.name}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-snug text-accent md:text-3xl">{content.title}</p>
          <p className="typo-body mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{content.subtitle}</p>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-4 lg:pb-1">
          <div className="flex items-center gap-4">
            <Image
              src={content.profile_image}
              width={112}
              height={112}
              alt="Himesh Raj - Software Engineer"
              loading="eager"
              priority
              className="hero-avatar aspect-square h-24 w-24 rounded-full object-cover"
            />
            <div className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted">
              <p className="text-foreground">B.Tech / CSE</p>
              <p>IPS Academy</p>
              <p>Expected 2027</p>
            </div>
          </div>
          <div className="border-t border-surface-border/70 pt-4 font-mono text-xs uppercase tracking-[0.08em]">
            <a href={content.resume_link} download className="group flex items-center justify-between py-1 text-foreground transition-colors hover:text-accent focus-visible:text-accent">
              <span>[ ↗ ] Download Resume</span>
              <span className="text-muted transition-colors group-hover:text-accent">PDF</span>
            </a>
            <a href="#projects" className="group flex items-center justify-between py-1 text-foreground transition-colors hover:text-accent focus-visible:text-accent">
              <span>[ → ] View Case Studies</span>
              <span className="text-muted transition-colors group-hover:text-accent">WORK</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
