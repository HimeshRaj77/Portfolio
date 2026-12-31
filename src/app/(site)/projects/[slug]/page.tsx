import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductScreen } from "@/components/product-screen";
import { RingTitle } from "@/components/ring-title";
import styles from "@/components/site.module.css";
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

  const wire = project.figure === "loan", nextWire = nextProject.figure === "loan";
  const [first, second] = project.screens;
  const titleLines = (title: string, split: boolean) => (split ? title.split(" ") : [title]);

  return (
    <>
      <header className={`${styles.caseHeader} ${wire ? styles.wire : ""}`} data-fig={project.figure} data-hold="">
        <Link className={`${styles.link} ${styles.back}`} href="/#projects"><span>← All selected work</span></Link>
        <p className={`${styles.small} ${styles.muted}`} data-context="">{project.eyebrow ?? project.context}</p>
        <RingTitle as="h1" lines={titleLines(project.project_title, wire)} />
        <p className={styles.statement} data-side="">{project.summary}</p>
      </header>

      <div className={styles.pale} data-pale="">
        <div className={styles.caseBody}>
          <figure>
            <div className={styles.caseShot} data-lift=""><ProductScreen slug={project.slug} alt={first} wide="94vw" /></div>
            <figcaption className={`${styles.small} ${styles.muted} ${styles.note}`}>Real interface, sample data</figcaption>
          </figure>

          <div className={styles.caseText}>
            <div className={styles.facts}>
              <dl>
                <dt className={`${styles.small} ${styles.muted}`}>My role</dt>
                <dd>{project.role}</dd>
                <dt className={`${styles.small} ${styles.muted}`}>Tools I used</dt>
                <dd><ul>{project.tech_stack.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd>
              </dl>
              {project.link && (
                <a className={styles.link} href={project.link.href} target="_blank" rel="noreferrer"><span>{project.link.label} ↗&#xFE0E;</span></a>
              )}
            </div>
            <div className={styles.caseSections}>
              {project.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </section>
              ))}
            </div>
          </div>

          {second && (
            <figure>
              <div className={styles.caseShot} data-lift=""><ProductScreen slug={project.slug} number={2} alt={second} wide="94vw" /></div>
            </figure>
          )}
        </div>
      </div>

      <Link className={`${styles.next} ${nextWire ? styles.wire : ""}`} href={`/projects/${nextProject.slug}`} data-fig={nextProject.figure} data-hold="">
        <span className={`${styles.small} ${styles.muted}`}>Next case study</span>
        <RingTitle as="p" lines={titleLines(nextProject.project_title, nextWire)}><span className={styles.arrow}>&nbsp;→</span></RingTitle>
      </Link>
    </>
  );
}
