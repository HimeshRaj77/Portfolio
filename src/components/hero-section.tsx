import Image from "next/image";

import type { HeroContent } from "@/data/portfolio";

type HeroSectionProps = {
  content: HeroContent;
};

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section className="anchor-target border-b border-surface-border pb-12 md:pb-16" aria-labelledby="hero-title">
      <div className="grid gap-6 md:grid-cols-[150px_minmax(0,1fr)] md:items-center md:gap-8">
        <div className="mx-auto md:mx-0">
          <Image
            src={content.profile_image}
            width={150}
            height={150}
            alt="Himesh Raj - Software Engineer"
            loading="eager"
            priority
            className="aspect-square h-[150px] w-[150px] rounded-full border border-surface-border object-cover"
          />
        </div>
        <div>
          <p className="section-title mb-5 text-xs uppercase text-muted md:text-sm">Engineering Portfolio</p>
          <h1 id="hero-title" className="max-w-3xl text-3xl font-semibold leading-tight text-foreground md:text-5xl">
            {content.name}
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-accent md:text-2xl">{content.title}</p>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted md:text-base">{content.subtitle}</p>
          <a
            href={content.resume_link}
            download
            className="mt-6 inline-flex items-center rounded border border-accent px-3 py-2 text-xs font-medium uppercase tracking-wide text-accent transition-colors hover:bg-accent hover:text-background focus-visible:bg-accent focus-visible:text-background focus-visible:outline-none"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
