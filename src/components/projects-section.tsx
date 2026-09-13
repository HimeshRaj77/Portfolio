import Link from "next/link";

import type { ProjectItem } from "@/data/portfolio";
import { normalizeExternalUrl } from "@/lib/links";

import { SectionShell } from "./section-shell";

type ProjectsSectionProps = {
  projects: readonly ProjectItem[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <SectionShell id="projects" title="Case Studies & Benchmarks" eyebrow="Research systems and measurable outcomes">
      <div role="list" aria-label="Project list">
        {projects.map((project, index) => {
          const isPending = project.github_link === "Pending";

          return (
            <article key={project.slug} className="ledger-row px-1 py-8 md:px-3 md:py-10" role="listitem">
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="flex flex-col gap-3 lg:col-span-4">
                  <span className="ledger-label text-[10px] uppercase text-muted">Research_Sys // 00{index + 1}</span>
                  <h3 className="typo-title text-2xl font-medium text-foreground md:text-3xl">{project.project_title}</h3>
                  <p className="typo-body text-sm leading-relaxed text-muted">{project.problem_statement}</p>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase leading-relaxed text-accent" aria-label={`${project.project_title} tech stack`}>
                    {project.tech_stack.map((tech) => (
                      <li key={tech}>{`// ${tech}`}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 lg:col-span-5">
                  <p className="typo-body text-sm leading-relaxed text-foreground md:text-base">{project.architecture_description}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.08em]">
                    <Link href={`/projects/${project.slug}`} className="text-accent transition-colors hover:text-foreground focus-visible:text-foreground" aria-label={`Open case study for ${project.project_title}`}>
                      [ View Case Study → ]
                    </Link>
                    {isPending ? (
                      <span className="text-muted">Source: Restricted</span>
                    ) : (
                      <a href={normalizeExternalUrl(project.github_link)} target="_blank" rel="noreferrer" className="text-accent transition-colors hover:text-foreground focus-visible:text-foreground" aria-label={`Open GitHub repository for ${project.project_title}`}>
                        [ View Source ↗ ]
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 bg-surface/55 p-4 lg:col-span-3">
                  <span className="ledger-label text-[10px] uppercase text-tertiary">Result // Verified</span>
                  <p className="text-sm leading-relaxed text-foreground">{project.outcomes}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
