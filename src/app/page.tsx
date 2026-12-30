import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { CoreDomainsSection } from "@/components/core-domains-section";
import { ExperienceSection } from "@/components/experience-section";
import { HeroSection } from "@/components/hero-section";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { portfolioContent } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <HeroSection content={portfolioContent.hero} />
        <ProjectsSection />
        <div className="page-content">
          <ExperienceSection />
          <AboutSection />
          <CoreDomainsSection />
          <ContactSection content={portfolioContent.contact} github={portfolioContent.github.github_profile_link} />
        </div>
      </main>
      <footer className="site-footer">
        <a href="#top" className="footer-name">Himesh Raj</a>
        <ThemeToggle />
        <span>Portfolio / 2026</span>
      </footer>
    </div>
  );
}
