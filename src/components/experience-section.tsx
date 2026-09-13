import type { ExperienceItem } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

type ExperienceSectionProps = {
  experience: readonly ExperienceItem[];
};

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <SectionShell id="experience" title="Experience" eyebrow="AI/ML internship and systems work">
      <div className="grid gap-5">
        {experience.map((item) => (
          <article key={`${item.organization}-${item.role}`} className="surface-card rounded-md p-5 md:p-6">
            <div className="flex flex-col gap-2 border-b border-surface-border pb-5 md:flex-row md:items-start md:justify-between md:gap-4">
              <div>
                <h3 className="typo-title text-lg text-foreground md:text-xl">{item.role}</h3>
                <p className="mt-1 text-sm text-accent">{item.organization}</p>
              </div>
              <p className="typo-meta text-xs uppercase tracking-wide text-muted md:text-right">{item.period}</p>
            </div>

            <p className="typo-body mt-5 max-w-4xl text-sm leading-relaxed text-muted md:text-base">{item.summary}</p>

            <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-muted md:grid-cols-2" aria-label={`${item.role} highlights`}>
              {item.highlights.map((highlight) => (
                <li key={highlight} className="border-l-2 border-accent/60 pl-3">
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-2" aria-label="Internship project highlights">
              {item.projects.map((project) => (
                <article key={project.name} className="rounded border border-surface-border p-4">
                  <p className="section-title text-[10px] uppercase tracking-wide text-muted">Project Highlight</p>
                  <h4 className="typo-title mt-2 text-base text-foreground">{project.name}</h4>
                  <p className="typo-body mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${project.name} tech stack`}>
                    {project.tech_stack.map((tech) => (
                      <li key={tech} className="typo-meta rounded border border-surface-border px-2 py-1 text-xs text-muted">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
