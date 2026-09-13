import type { ExperienceItem } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

type ExperienceSectionProps = {
  experience: readonly ExperienceItem[];
};

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <SectionShell id="experience" title="Experience" eyebrow="AI/ML internship and systems work">
      <div className="flex flex-col">
        {experience.map((item) => (
          <article key={`${item.organization}-${item.role}`}>
            <div className="flex flex-col gap-3 border-b border-surface-border/70 pb-5 md:flex-row md:items-end md:justify-between md:gap-6">
              <div>
                <p className="section-kicker text-[10px] uppercase text-accent md:text-xs">{"01 // Production Work"}</p>
                <h3 className="typo-title mt-2 text-2xl font-medium uppercase text-foreground md:text-3xl">Ledger &amp; Systems Architecture</h3>
              </div>
              <p className="typo-meta text-xs uppercase text-muted md:text-right">{item.organization} {"//"} {item.period}</p>
            </div>

            <p className="typo-body mt-6 max-w-3xl text-sm leading-relaxed text-muted md:text-base">{item.summary}</p>

            <div className="mt-6" aria-label="Internship project highlights">
              {item.projects.map((project, index) => (
                <article key={project.name} className="ledger-row px-1 py-7 md:px-3">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
                    <div className="flex flex-col gap-2 lg:col-span-3">
                      <span className="ledger-label text-[10px] uppercase text-accent">{`SYS_PRD // 0${index + 1}`}</span>
                      <h4 className="typo-title text-lg font-medium text-foreground md:text-xl">{project.name}</h4>
                      <span className="ledger-label text-[10px] uppercase text-tertiary">Status: {project.status}</span>
                    </div>
                    <div className="flex flex-col gap-3 lg:col-span-6">
                      <p className="typo-body text-sm leading-relaxed text-foreground md:text-base">{project.summary}</p>
                      {item.highlights[index] ? <p className="font-mono text-xs leading-relaxed text-muted md:text-sm">&gt; {item.highlights[index]}</p> : null}
                    </div>
                    <div className="flex flex-col gap-2 lg:col-span-3">
                      <span className="ledger-label text-[10px] uppercase text-foreground">{"// Stack Discipline"}</span>
                      <ul className="flex flex-wrap gap-x-2 gap-y-1 font-mono text-[10px] uppercase leading-relaxed text-muted" aria-label={`${project.name} tech stack`}>
                        {project.tech_stack.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
