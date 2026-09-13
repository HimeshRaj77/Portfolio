import Image from "next/image";

import type { AboutContent } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

type AboutSectionProps = {
  content: AboutContent;
};

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <SectionShell id="about" title="About" eyebrow="Profile and working style">
      <div className="grid gap-8 md:grid-cols-[180px_minmax(0,1fr)] md:items-start md:gap-12">
        <div className="flex flex-col gap-3">
          <Image
            src={content.profile_image}
            width={150}
            height={150}
            alt="Himesh Raj - Software Engineer"
            className="hero-avatar aspect-square h-[150px] w-[150px] rounded-full object-cover"
          />
          <p className="ledger-label text-[10px] uppercase text-tertiary">Identity // Verified</p>
        </div>
        <div>
          <p className="typo-body max-w-3xl text-base leading-relaxed text-foreground md:text-lg">{content.short_description}</p>
          <div className="mt-8 border-t border-surface-border/70 pt-4">
            <p className="section-kicker text-[10px] uppercase text-accent md:text-xs">Working Areas</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase text-muted" aria-label="Areas of interest">
              {content.areas_of_interest.map((interest) => (
                <li key={interest} className="transition-colors hover:text-accent">
                  {`// ${interest}`}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
