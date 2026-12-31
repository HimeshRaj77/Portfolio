import Image from "next/image";

import { ProjectChapter } from "@/components/project-chapter";
import { RingTitle } from "@/components/ring-title";
import styles from "@/components/site.module.css";
import { portfolioContent } from "@/data/portfolio";

const systems = [
  ["Languages", "Python, TypeScript, JavaScript, Go, Java, SQL"],
  ["Application development", "FastAPI, React, Next.js, Node.js, PostgreSQL, Redis, Celery, WebSockets"],
  ["AI and speech", "Gemini, Vertex AI, LLM workflows, retrieval augmented generation, OCR, Whisper"],
  ["Platform and observability", "Docker, GitHub Actions, Nginx, Prometheus, Grafana"],
];

const length = (value: string) => ({ "--length": value }) as React.CSSProperties;

export default function Home() {
  const { hero, contact, github, projects } = portfolioContent;
  return (
    <>
      <section id="top" className={styles.track} style={length("170vh")} data-fig="hero">
        <div className={styles.view}>
          <div className={styles.opening}>
            <RingTitle as="h1" lines={[hero.name]} className={styles.name} />
            <div className={styles.openingSide} data-side="">
              <p className={`${styles.small} ${styles.role}`}>{hero.title}</p>
              <p>{hero.subtitle}</p>
              <div className={styles.links}>
                <a className={styles.link} href="#projects"><span>View selected work ↓&#xFE0E;</span></a>
                <a className={styles.link} href={hero.resume_link} target="_blank" rel="noreferrer"><span>Résumé ↗&#xFE0E;</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="projects">
        {projects.map((project) => <ProjectChapter key={project.slug} project={project} />)}
      </div>

      <div className={styles.pale} data-pale="">
        <section id="experience" className={styles.experience}>
          <h2 className={styles.heading}>Careful systems,<br />shared ownership.</h2>
          <div className={styles.stack}>
            <p className={`${styles.small} ${styles.muted}`}>Aelyx / AI/ML intern / Apr 2026–present</p>
            <p>
              I build and improve AI-assisted products across manufacturing, financial review and speech, contributing to frontend,
              backend and infrastructure work. I led two developers on the manufacturing ERP and built 13 AI agents with read-only
              tools that cite their sources. The WhatsApp assistant asks staff to confirm changes before applying them under their
              own permissions.
            </p>
            <p className={`${styles.small} ${styles.muted}`}>Speech collection / Lisan ud-Dawat / 135 hours</p>
          </div>
        </section>
        <section id="about" className={styles.about}>
          <Image src={hero.profile_image} alt="Portrait of Himesh Raj" width={1200} height={1200} sizes="(max-width: 760px) 92vw, 34vw" />
          <div className={styles.stack}>
            <p className={`${styles.small} ${styles.muted}`}>About</p>
            <h2 className={styles.heading}>Curious about<br />the whole system.</h2>
            <p>
              I study Computer Science and Engineering at IPS Academy in Indore and expect to graduate in June 2027. My current CGPA
              is 8.3/10. I build backend services and AI tools for teams working with orders, financial documents and speech.
            </p>
          </div>
        </section>
        <section id="systems" className={styles.systems}>
          <p className={`${styles.small} ${styles.muted}`}>Skills / tools in practice</p>
          <h2 className={styles.heading}>Systems I work across</h2>
          <dl>
            {systems.map(([area, tools]) => <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>)}
          </dl>
        </section>
      </div>

      <section id="contact" className={styles.track} style={length("130vh")} data-fig="rest">
        <div className={styles.view}>
          <div className={styles.contact}>
            <p className={`${styles.small} ${styles.muted}`}>Get in touch</p>
            <RingTitle lines={["Have a system", "to untangle?"]} />
            <p className={styles.muted}>Engineering roles and collaboration.</p>
            <a className={styles.mail} href={`mailto:${contact.email}`} data-pluck=""><span>{contact.email} ↗&#xFE0E;</span></a>
            <div className={styles.links}>
              <a className={styles.link} href={hero.resume_link} target="_blank" rel="noreferrer" data-pluck=""><span>Résumé ↗&#xFE0E;</span></a>
              <a className={styles.link} href={contact.linkedin} target="_blank" rel="noreferrer" data-pluck=""><span>LinkedIn ↗&#xFE0E;</span></a>
              <a className={styles.link} href={github.github_profile_link} target="_blank" rel="noreferrer" data-pluck=""><span>GitHub ↗&#xFE0E;</span></a>
            </div>
          </div>
          <footer className={styles.footer}><span>{hero.name}</span><span>Portfolio 2026</span></footer>
        </div>
      </section>
    </>
  );
}
