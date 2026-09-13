import Link from "next/link";

import { ThemeToggle } from "./theme-toggle";

type NavbarProps = {
  items: string[];
};

const targetMap: Record<string, string> = {
  Experience: "experience",
  Projects: "projects",
  Systems: "systems",
  About: "about",
  Contact: "contact",
};

export function Navbar({ items }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-surface-border/80 bg-background/95 backdrop-blur" aria-label="Primary">
      <nav className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-5 md:px-8">
        <Link href="/" className="section-title text-xs uppercase tracking-[0.14em] text-foreground">
          Himesh Raj
        </Link>
        <ul className="typo-meta flex items-center gap-4 text-xs text-muted md:gap-6 md:text-sm" aria-label="Section navigation">
          {items.map((item) => (
            <li key={item}>
              <a href={`#${targetMap[item] ?? item.toLowerCase()}`} className="transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none">
                {item}
              </a>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
