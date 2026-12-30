import Link from "next/link";

import { portfolioContent } from "@/data/portfolio";
import { ProjectPreview } from "@/components/project-preview";

import styles from "./projects-section.module.css";

const projectCopy: Record<string, { eyebrow: string; detail?: string }> = {
  "manufacturing-erp": {
    eyebrow: "MANUFACTURING ERP",
    detail: "Led two developers on a shared ERP team.",
  },
  "loan-verification": {
    eyebrow: "DOCUMENT WORKFLOW",
  },
  "real-time-speech": {
    eyebrow: "REAL-TIME SPEECH",
  },
};

export function ProjectsSection() {
  const projects = portfolioContent.projects.filter((project) => projectCopy[project.slug]);
  const manufacturing = projects.find((project) => project.slug === "manufacturing-erp");
  const others = projects.filter((project) => project.slug !== "manufacturing-erp");

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className={styles.wrapper}>
        <header className={styles.heading}>
          <div className={styles.headingLine}>
            <h2 id="projects-title">Selected work</h2>
          </div>
          <p>Selected contributions across manufacturing, finance and speech.</p>
        </header>

        {manufacturing && (
          <article className={`${styles.project} ${styles.featured}`}>
            <div className={styles.projectInfo}>
              <span className={styles.eyebrow}>{projectCopy[manufacturing.slug].eyebrow}</span>
              <h3>{manufacturing.project_title}</h3>
              <p className={styles.summary}>{manufacturing.summary}</p>
              <p className={styles.detail}>{projectCopy[manufacturing.slug].detail}</p>
              <ul className={styles.chips} aria-label="Manufacturing ERP workflows">
                <li>QC → stock</li><li>Multipack</li><li>Order review</li><li>Tally billing</li>
              </ul>
              <p className={styles.outcome}>QC PASS → SEMI-FINISHED STOCK</p>
              <Link className={styles.caseLink} href={`/projects/${manufacturing.slug}`} aria-label={`Read ${manufacturing.project_title} case study`}>View case study <span aria-hidden="true">↗</span></Link>
            </div>
            <div className={styles.previewWrap}>
              <ProjectPreview slug={manufacturing.slug} />
            </div>
          </article>
        )}

        <div className={styles.secondaryGrid}>
          {others.map((project) => {
            const copy = projectCopy[project.slug];
            return (
              <article className={`${styles.project} ${styles.secondary}`} key={project.slug}>
                <span className={styles.eyebrow}>{copy.eyebrow}</span>
                <h3>{project.project_title}</h3>
                <p className={styles.summary}>{project.summary}</p>
                <p className={styles.tech}>{project.slug === "real-time-speech" ? "Lisan ud-Dawat / 18,325 clips / 135 hours" : project.tech_stack.join(" / ")}</p>
                <div className={styles.previewWrap}><ProjectPreview slug={project.slug} /></div>
                <Link className={styles.caseLink} href={`/projects/${project.slug}`} aria-label={`Read ${project.project_title} case study`}>View case study <span aria-hidden="true">↗</span></Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
