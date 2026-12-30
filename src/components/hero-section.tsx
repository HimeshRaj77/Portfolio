import Image from "next/image";
import type { portfolioContent } from "@/data/portfolio";

type HeroSectionProps = { content: typeof portfolioContent.hero };

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <p className="eyebrow hero-eyebrow">Portfolio 2026</p>
      <h1 id="hero-title" className="hero-title">{content.name}</h1>
      <p className="hero-role">{content.title}</p>
      <p className="hero-copy">{content.subtitle}</p>
      <div className="hero-actions">
        <a className="pill-button pill-primary" href="#projects"><span className="cta-label">View <span className="cta-selected">selected </span>work</span><span aria-hidden="true">↓</span></a>
        <a className="pill-button pill-outline" href={content.resume_link} target="_blank" rel="noreferrer">Résumé <span aria-hidden="true">↗</span></a>
      </div>
      <div className="hero-presence">
        <Image src={content.profile_image} width={96} height={96} alt="Portrait of Himesh Raj" preload className="hero-avatar" />
        <p>Indore, India <span>·</span> IPS Academy <span>·</span> CSE ’27</p>
      </div>
      <div className="hero-bottomline"><span>Scroll to explore</span><span>Selected work / 2026</span></div>
    </section>
  );
}
