import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Mermaid } from "@/components/Mermaid";
import { Navbar } from "@/components/navbar";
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
    <div className="site-shell min-h-screen bg-background text-foreground">
      <div className="ambient-field" aria-hidden="true" />
      <Navbar
        items={portfolioContent.navItems}
        resumeLink={portfolioContent.hero.resume_link}
        githubLink={portfolioContent.github.github_profile_link}
        linkedin={portfolioContent.contact.linkedin}
        sectionBasePath="/"
      />
      <main className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-20 pt-28 md:px-8 md:pb-28">
        <div className="mb-10 flex items-center justify-between gap-3 border-b border-surface-border/70 pb-4">
          <p className="section-kicker text-[10px] uppercase text-accent md:text-xs">Project Case Study</p>
          <Link href="/#projects" className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent transition-colors hover:text-foreground focus-visible:text-foreground">
            [ ← Back to Projects ]
          </Link>
        </div>

        <h1 className="typo-display text-4xl font-medium uppercase text-foreground md:text-6xl">{project.project_title}</h1>
        <p className="typo-body mt-5 max-w-3xl text-base leading-relaxed text-muted md:text-lg">{project.problem_statement}</p>

      <section className="surface-panel mt-10 p-5 md:p-6" aria-labelledby="architecture-heading">
        <h2 id="architecture-heading" className="section-kicker text-[10px] uppercase text-accent md:text-xs">
          Architecture
        </h2>
        <p className="typo-body mt-4 text-sm leading-relaxed text-foreground md:text-base">{project.architecture_description}</p>
      </section>

      {diagrams.length > 0 ? (
        <section className="surface-panel mt-5 p-5 md:p-6" aria-labelledby="diagram-heading">
          <h2 id="diagram-heading" className="section-kicker text-[10px] uppercase text-accent md:text-xs">
            System Diagrams
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4">
            {diagrams.map((diagram) => (
              <article key={diagram.title} className="border-t border-surface-border/50 pt-4 first:border-t-0 first:pt-0">
                <h3 className="typo-meta text-[10px] uppercase text-muted">{diagram.title}</h3>
                <div className="mt-3">
                  <Mermaid chart={diagram.chart} ariaLabel={`${project.project_title} ${diagram.title}`} diagramTheme="site" />
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="surface-panel mt-5 p-5 md:p-6" aria-labelledby="tech-stack-heading">
        <h2 id="tech-stack-heading" className="section-kicker text-[10px] uppercase text-accent md:text-xs">
          Tech Stack
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs uppercase text-muted" aria-label={`${project.project_title} tech stack`}>
          {project.tech_stack.map((tech) => (
            <li key={tech}>{`// ${tech}`}</li>
          ))}
        </ul>
      </section>

      <section className="mt-5 border-y border-accent/35 bg-accent/8 p-5 md:p-6" aria-labelledby="outcomes-heading">
        <h2 id="outcomes-heading" className="section-kicker text-[10px] uppercase text-accent md:text-xs">
          Outcomes
        </h2>
        <p className="typo-body mt-4 text-sm leading-relaxed text-foreground md:text-base">{project.outcomes}</p>
      </section>

      <section className="surface-panel mt-5 p-5 md:p-6" aria-labelledby="code-heading">
        <h2 id="code-heading" className="section-kicker text-[10px] uppercase text-accent md:text-xs">
          Source Code
        </h2>
        {hasRepo ? (
          <a
            href={normalizeExternalUrl(project.github_link)}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.08em] text-accent transition-colors hover:text-foreground focus-visible:text-foreground"
          >
            [ View Repository ↗ ]
          </a>
        ) : (
          <p className="typo-body mt-4 font-mono text-xs uppercase text-muted">Source restricted</p>
        )}
      </section>
      </main>
    </div>
  );
}
