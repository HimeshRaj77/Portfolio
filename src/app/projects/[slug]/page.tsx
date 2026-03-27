import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Mermaid } from "@/components/Mermaid";
import { getProjectDiagrams } from "@/data/diagrams";
import { getProjectBySlug, portfolioContent } from "@/data/portfolio";
import { normalizeExternalUrl } from "@/lib/links";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return portfolioContent.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "Requested project case study was not found.",
    };
  }

  return {
    title: `${project.project_title} Case Study`,
    description: project.problem_statement,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.project_title} Case Study`,
      description: project.problem_statement,
      type: "article",
      url: `/projects/${project.slug}`,
      images: [
        {
          url: `/projects/${project.slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${project.project_title} project case study preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.project_title} Case Study`,
      description: project.problem_statement,
      images: [`/projects/${project.slug}/opengraph-image`],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasRepo = project.github_link !== "Pending";
  const diagrams = getProjectDiagrams(project.slug);

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pb-16 pt-10 md:px-8 md:pt-14">
      <div className="mb-8 flex items-center justify-between gap-3 border-b border-surface-border pb-4">
        <p className="section-title text-xs uppercase text-muted">Project Case Study</p>
        <Link href="/#projects" className="text-xs text-accent hover:underline focus-visible:underline">
          Back to Projects
        </Link>
      </div>

      <h1 className="typo-display text-3xl text-foreground md:text-4xl">{project.project_title}</h1>
      <p className="typo-body mt-4 text-sm leading-relaxed text-muted md:text-base">{project.problem_statement}</p>

      <section className="mt-8 rounded-md border border-surface-border bg-surface p-5" aria-labelledby="architecture-heading">
        <h2 id="architecture-heading" className="section-title text-xs uppercase text-foreground">
          Architecture
        </h2>
        <p className="typo-body mt-3 text-sm leading-relaxed text-muted md:text-base">{project.architecture_description}</p>
      </section>

      {diagrams.length > 0 ? (
        <section className="mt-5 rounded-md border border-surface-border bg-surface p-5" aria-labelledby="diagram-heading">
          <h2 id="diagram-heading" className="section-title text-xs uppercase text-foreground">
            System Diagrams
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4">
            {diagrams.map((diagram) => (
              <article key={diagram.title} className="rounded border border-surface-border p-3">
                <h3 className="typo-meta text-xs uppercase text-muted">{diagram.title}</h3>
                <div className="mt-3">
                  <Mermaid chart={diagram.chart} ariaLabel={`${project.project_title} ${diagram.title}`} diagramTheme="site" />
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-5 rounded-md border border-surface-border bg-surface p-5" aria-labelledby="tech-stack-heading">
        <h2 id="tech-stack-heading" className="section-title text-xs uppercase text-foreground">
          Tech Stack
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${project.project_title} tech stack`}>
          {project.tech_stack.map((tech) => (
            <li key={tech} className="typo-meta rounded border border-surface-border px-2 py-1 text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-5 rounded-md border border-accent/30 bg-accent/10 p-5" aria-labelledby="outcomes-heading">
        <h2 id="outcomes-heading" className="section-title text-xs uppercase text-foreground">
          Outcomes
        </h2>
        <p className="typo-body mt-3 text-sm leading-relaxed text-foreground md:text-base">{project.outcomes}</p>
      </section>

      <section className="mt-5 rounded-md border border-surface-border bg-surface p-5" aria-labelledby="code-heading">
        <h2 id="code-heading" className="section-title text-xs uppercase text-foreground">
          Source Code
        </h2>
        {hasRepo ? (
          <a
            href={normalizeExternalUrl(project.github_link)}
            target="_blank"
            rel="noreferrer"
            className="typo-title mt-3 inline-block text-sm text-accent hover:underline focus-visible:underline"
          >
            {project.github_link}
          </a>
        ) : (
          <p className="typo-body mt-3 text-sm text-muted">Pending</p>
        )}
      </section>
    </main>
  );
}
