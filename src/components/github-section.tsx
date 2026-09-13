import type { GithubContent } from "@/data/portfolio";
import { normalizeExternalUrl } from "@/lib/links";

import { SectionShell } from "./section-shell";

type GithubSectionProps = {
  content: GithubContent;
};

export function GithubSection({ content }: GithubSectionProps) {
  return (
    <SectionShell id="github" title="Open Source" eyebrow="Selected repositories and public references">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(260px,0.72fr)] md:items-start md:gap-12">
        <div>
          <p className="typo-body max-w-2xl text-base leading-relaxed text-foreground md:text-lg">
            Public experiments in static analysis, scientific data systems, media delivery, and privacy-preserving architecture.
          </p>
          <a href={normalizeExternalUrl(content.github_profile_link)} target="_blank" rel="noreferrer" className="mt-5 inline-flex font-mono text-xs uppercase tracking-[0.08em] text-accent transition-colors hover:text-foreground focus-visible:text-foreground" aria-label="Open GitHub profile">
            [ View GitHub // HimeshRaj77 ↗ ]
          </a>
        </div>
        <ul className="divide-y divide-surface-border/40 border-y border-surface-border/70 font-mono text-xs uppercase" aria-label="Highlighted repositories">
          {content.highlighted_repos.map((repo, index) => (
            <li key={repo} className="flex items-center justify-between gap-4 py-3 text-muted transition-colors hover:text-accent">
              <span>{repo}</span>
              <span className="text-accent">0{index + 1}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
