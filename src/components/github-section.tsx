import type { GithubContent } from "@/data/portfolio";
import { normalizeExternalUrl } from "@/lib/links";

import { SectionShell } from "./section-shell";

type GithubSectionProps = {
  content: GithubContent;
};

export function GithubSection({ content }: GithubSectionProps) {
  return (
    <SectionShell id="github" title="GitHub / Code" eyebrow="Open-source references">
      <div className="surface-card rounded-md p-5">
        <a
          href={normalizeExternalUrl(content.github_profile_link)}
          target="_blank"
          rel="noreferrer"
          className="typo-title text-sm text-accent hover:underline focus-visible:underline"
          aria-label="Open GitHub profile"
        >
          {content.github_profile_link}
        </a>
        <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-muted md:grid-cols-3" aria-label="Highlighted repositories">
          {content.highlighted_repos.map((repo) => (
            <li key={repo} className="typo-meta rounded border border-surface-border px-3 py-2">
              {repo}
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
