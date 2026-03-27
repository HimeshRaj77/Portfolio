import Image from "next/image";

import type { AboutContent } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

type AboutSectionProps = {
  content: AboutContent;
};

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <SectionShell id="about" title="About" eyebrow="Profile summary">
      <div className="surface-card rounded-md p-5">
        <div className="grid gap-5 md:grid-cols-[150px_minmax(0,1fr)] md:items-start md:gap-6">
          <div className="mx-auto md:mx-0">
            <Image
              src={content.profile_image}
              width={150}
              height={150}
              alt="Himesh Raj - Software Engineer"
              className="aspect-square h-[150px] w-[150px] rounded-xl border border-surface-border object-cover"
            />
          </div>
          <div>
            <p className="text-sm leading-relaxed text-muted md:text-base">{content.short_description}</p>
            <div className="mt-5">
              <p className="section-title text-xs uppercase text-foreground">Areas of Interest</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Areas of interest">
                {content.areas_of_interest.map((interest) => (
                  <li key={interest} className="rounded border border-surface-border px-2 py-1 font-mono text-xs text-muted">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
