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
    <div className="min-h-screen bg-background text-foreground">
      <Navbar items={portfolioContent.navItems} />
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pt-16">
        <HeroSection content={hero} />
        <ExperienceSection experience={experience} />
        <CoreDomainsSection content={coreDomains} />
        <SectionShell id="system-design" title="System Design Section" eyebrow="Focused architecture visualizations">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <article className="surface-card rounded-md p-5">
              <h3 className="text-sm font-semibold text-foreground md:text-base">Backend Flow</h3>
              <div className="mt-4">
                <Mermaid chart={predefinedExamples.system_flow} ariaLabel="Backend system flow diagram" diagramTheme="site" />
              </div>
            </article>
            <article className="surface-card rounded-md p-5">
              <h3 className="text-sm font-semibold text-foreground md:text-base">RAG Pipeline</h3>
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
      </main>
    </div>
  );
}
