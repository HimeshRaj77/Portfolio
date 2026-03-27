import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { CoreDomainsSection } from "@/components/core-domains-section";
import { GithubSection } from "@/components/github-section";
import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import { portfolioContent } from "@/data/portfolio";

export default function Home() {
  const { hero, coreDomains, projects, github, about, contact } = portfolioContent;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar items={portfolioContent.navItems} />
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pt-16">
        <HeroSection content={hero} />
        <CoreDomainsSection content={coreDomains} />
        <ProjectsSection projects={projects} />
        <GithubSection content={github} />
        <AboutSection content={about} />
        <ContactSection content={contact} />
      </main>
    </div>
  );
}
