import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/navbar";
import { ProjectPreview } from "@/components/project-preview";
import { getProjectBySlug, portfolioContent } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return portfolioContent.projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found", description: "This case study could not be found." };
  }

  const title = `${project.project_title} — Case study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title,
      description: project.summary,
      type: "article",
      url: `/projects/${project.slug}`,
      images: [{ url: `/projects/${project.slug}/opengraph-image`, width: 1200, height: 630, alt: `${project.project_title} case study` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [`/projects/${project.slug}/opengraph-image`],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = portfolioContent.projects.findIndex((item) => item.slug === slug);
  const nextProject = portfolioContent.projects[(index + 1) % portfolioContent.projects.length];

  return (
    <div className="site-shell min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pb-20 pt-28 sm:px-8 md:pt-36 lg:px-12 lg:pb-28">
        <Link href="/#projects" className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent sm:text-xs">
          <span aria-hidden="true">←</span> All selected work
        </Link>

        <header className="mt-12 border-b border-surface-border pb-10 sm:mt-16 sm:pb-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent sm:text-xs">Aelyx Pvt Ltd · Internship case study</p>
          <h1 className="mt-5 max-w-5xl font-[family-name:var(--font-display)] text-[clamp(2.4rem,12vw,3rem)] italic leading-[0.96] tracking-[-0.045em] sm:text-7xl lg:text-[6.5rem]">
            {project.project_title}
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl lg:text-2xl">{project.summary}</p>
          <div className="mt-8 grid gap-6 border-t border-surface-border/70 pt-5 sm:grid-cols-[1fr_1.3fr] sm:gap-10">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">My role</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed sm:text-base">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Tools I used</p>
              <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-2 text-sm sm:text-base" aria-label="Technology used">
                {project.tech_stack.map((technology) => (
                  <li key={technology} className="after:ml-2 after:text-accent after:content-['/'] last:after:content-none">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-5xl py-12 sm:py-16" aria-label={`${project.project_title} product preview`}>
          <ProjectPreview slug={project.slug} />
        </section>

        <div className="mx-auto max-w-5xl">
          <div className="space-y-12 sm:space-y-16">
            {project.sections.map((section, sectionIndex) => (
              <section key={section.heading} className="grid gap-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-8">
                <h2 className="pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">{String(sectionIndex + 1).padStart(2, "0")} / {section.heading}</h2>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="max-w-2xl text-base leading-[1.8] text-foreground/90 sm:text-lg">{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

        </div>

        <nav className="mt-16 grid border-y border-surface-border sm:mt-24 sm:grid-cols-2" aria-label="Case study navigation">
          <Link href="/#projects" className="group py-6 pr-5 transition-colors hover:text-accent sm:py-8">
            <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-muted">Back to</span>
            <span className="mt-2 block font-[family-name:var(--font-display)] text-2xl italic sm:text-3xl">Selected work <span aria-hidden="true">↗</span></span>
          </Link>
          <Link href={`/projects/${nextProject.slug}`} className="group border-t border-surface-border py-6 transition-colors hover:text-accent sm:border-l sm:border-t-0 sm:py-8 sm:pl-8">
            <span className="block font-mono text-[9px] uppercase tracking-[0.15em] text-muted">Next case study</span>
            <span className="mt-2 block font-[family-name:var(--font-display)] text-2xl italic sm:text-3xl">{nextProject.project_title} <span aria-hidden="true">→</span></span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
