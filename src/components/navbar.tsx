import Link from "next/link";

import { normalizeExternalUrl } from "@/lib/links";

import { ThemeToggle } from "./theme-toggle";

type NavbarProps = {
  items: readonly string[];
  resumeLink: string;
  githubLink: string;
  linkedin: string;
  sectionBasePath?: string;
};

const targetMap: Record<string, string> = {
  Experience: "experience",
  Projects: "projects",
  Systems: "systems",
  About: "about",
  Contact: "contact",
};

export function Navbar({ items, resumeLink, githubLink, linkedin, sectionBasePath = "" }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-surface-border/70 bg-background/88 backdrop-blur-md" aria-label="Primary">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-5 md:gap-5 md:px-8 lg:px-12">
        <div className="flex shrink-0 items-center gap-3">
          <Link href="/" className="section-title text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent">
            Himesh Raj
          </Link>
          <span className="hidden text-xs text-surface-border xl:inline" aria-hidden="true">
            /
          </span>
          <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-tertiary xl:flex">
            <span className="status-dot" aria-hidden="true" />
            Systems nominal
          </span>
        </div>

        <ul className="typo-meta flex min-w-0 flex-1 items-center justify-end gap-3 overflow-x-auto text-[10px] uppercase whitespace-nowrap text-muted md:gap-5 md:text-xs" aria-label="Section navigation">
          {items.map((item) => (
            <li key={item} className="shrink-0">
              <a href={`${sectionBasePath}#${targetMap[item] ?? item.toLowerCase()}`} className="inline-flex h-16 items-center border-b border-transparent transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none">
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a href={resumeLink} download className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent focus-visible:text-accent" aria-label="Download resume">
            Resume.pdf
          </a>
          <span className="text-surface-border" aria-hidden="true">
            /
          </span>
          <a href={normalizeExternalUrl(githubLink)} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent focus-visible:text-accent" aria-label="Open GitHub profile">
            GH
          </a>
          <a href={normalizeExternalUrl(linkedin)} target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent focus-visible:text-accent" aria-label="Open LinkedIn profile">
            LI
          </a>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-[10px] font-semibold text-background" aria-hidden="true">
          HR
        </span>
        <ThemeToggle />
      </nav>
    </header>
  );
}
