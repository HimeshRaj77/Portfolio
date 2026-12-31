import Link from "next/link";

import type { ProjectItem } from "@/data/portfolio";
import { ProductScreen } from "./product-screen";
import { RingTitle } from "./ring-title";
import styles from "./site.module.css";

export function ProjectChapter({ project }: { project: ProjectItem }) {
  const wire = project.figure === "loan";
  const wide = wire ? "44vw" : "50vw";
  const [first, second] = project.screens;
  return (
    <section
      id={project.slug}
      className={`${styles.track} ${wire ? styles.wire : ""}`}
      style={{ "--length": second ? "290vh" : "230vh" } as React.CSSProperties}
      data-fig={project.figure}
    >
      <div className={styles.view}>
        <div className={styles.shotBox}>
          <div className={styles.shot} data-shot="">
            <div className={styles.first} data-one=""><ProductScreen slug={project.slug} alt={first} wide={wide} /></div>
            {second && <div className={styles.second} data-two=""><ProductScreen slug={project.slug} number={2} alt={second} wide={wide} /></div>}
          </div>
        </div>
        <div className={styles.chapterText}>
          <div>
            {project.context && <p className={`${styles.small} ${styles.muted} ${styles.context}`} data-context="">{project.context}</p>}
            <RingTitle lines={project.project_title.split(" ")} />
          </div>
          <div className={styles.chapterSide} data-side="">
            <p className={styles.statement}>{project.summary}</p>
            <Link className={styles.link} href={`/projects/${project.slug}`} aria-label={`View case study: ${project.project_title}`}>
              <span>View case study ↗&#xFE0E;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
