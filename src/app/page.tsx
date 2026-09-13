import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { CoreDomainsSection } from "@/components/core-domains-section";
import { ExperienceSection } from "@/components/experience-section";
import { GithubSection } from "@/components/github-section";
import { HeroSection } from "@/components/hero-section";
import { Mermaid } from "@/components/Mermaid";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import { SectionShell } from "@/components/section-shell";
import { predefinedExamples } from "@/data/diagrams";
import { portfolioContent } from "@/data/portfolio";

export default function Home() {
  const { hero, coreDomains, experience, projects, github, about, contact } = portfolioContent;

  return (
    <div className="site-shell min-h-screen bg-background text-foreground">
      <div className="ambient-field" aria-hidden="true" />
      <Navbar
        items={portfolioContent.navItems}
        resumeLink={hero.resume_link}
        githubLink={github.github_profile_link}
        linkedin={contact.linkedin}
      />
      <main className="relative z-10 w-full pt-16">
        <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-20 pt-8 md:px-8 md:pb-28 md:pt-12 lg:px-12">
        <HeroSection content={hero} />
        <ExperienceSection experience={experience} />
        <CoreDomainsSection content={coreDomains} />
        <SectionShell id="system-design" title="System Design" eyebrow="Focused architecture visualizations">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-8">
            <article className="surface-panel p-4 md:p-5">
              <h3 className="typo-title text-lg font-medium uppercase text-foreground">Backend Flow</h3>
              <div className="mt-4">
                <Mermaid chart={predefinedExamples.system_flow} ariaLabel="Backend system flow diagram" diagramTheme="site" />
              </div>
            </article>
            <article className="surface-panel p-4 md:p-5">
              <h3 className="typo-title text-lg font-medium uppercase text-foreground">RAG Pipeline</h3>
              <div className="mt-4">
                <Mermaid chart={predefinedExamples.rag_pipeline} ariaLabel="RAG pipeline diagram" diagramTheme="site" />
              </div>
            </article>
          </div>
        </SectionShell>
        <ProjectsSection projects={projects} />
        <GithubSection content={github} />
        <AboutSection content={about} />
        <ContactSection content={contact} />
        </div>
      </main>
      <footer className="relative z-10 border-t border-surface-border/70 bg-surface/60">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
          <div className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted">
            <p><span className="text-accent">CORE_RT:</span> Portfolio // Indore, IN</p>
            <p className="mt-1">© 2026 Himesh Raj. Distributed architecture &amp; ML infrastructure.</p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-tertiary">Status: Open for impact</p>
        </div>
      </footer>
    </div>
  );
}
