import Link from "next/link";

import type { ProjectItem } from "@/data/portfolio";
import { normalizeExternalUrl } from "@/lib/links";

import { SectionShell } from "./section-shell";

type ProjectsSectionProps = {
  projects: readonly ProjectItem[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <SectionShell id="projects" title="Selected Projects" eyebrow="Case studies with measurable outcomes">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2" role="list" aria-label="Project list">
        {projects.map((project) => {
          const isPending = project.github_link === "Pending";

          return (
            <article key={project.slug} className="surface-card rounded-md p-5" role="listitem">
              <div className="flex items-start justify-between gap-3">
                <h3 className="typo-title text-lg text-foreground">{project.project_title}</h3>
                <Link href={`/projects/${project.slug}`} className="text-xs text-accent hover:underline focus-visible:underline" aria-label={`Open case study for ${project.project_title}`}>
                  Case Study
                </Link>
              </div>

              <p className="typo-body mt-3 text-sm leading-relaxed text-muted">{project.problem_statement}</p>
              <p className="typo-body mt-3 text-sm leading-relaxed text-muted">{project.architecture_description}</p>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.project_title} tech stack`}>
                {project.tech_stack.map((tech) => (
                  <li key={tech} className="typo-meta rounded border border-surface-border px-2 py-1 text-xs text-muted">
                    {tech}
                  </li>
                ))}
              </ul>

              <p className="typo-body mt-4 rounded border border-accent/25 bg-accent/10 p-3 text-sm leading-relaxed text-foreground">{project.outcomes}</p>

              {isPending ? (
                <p className="mt-4 text-xs uppercase tracking-wide text-muted">GitHub: Pending</p>
              ) : (
                <a
                  href={normalizeExternalUrl(project.github_link)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block text-sm text-accent hover:underline focus-visible:underline"
                  aria-label={`Open GitHub repository for ${project.project_title}`}
                >
                  View Repository
                </a>
              )}
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
