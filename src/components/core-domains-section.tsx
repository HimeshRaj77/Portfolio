import type { CoreDomainsContent } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

type CoreDomainsSectionProps = {
  content: CoreDomainsContent;
};

const labels: Record<keyof CoreDomainsContent, string> = {
  AI_ML_Systems: "AI / ML Systems",
  Backend_Systems: "Backend Systems",
  Databases: "Databases",
  Languages_and_Tools: "Languages and Tools",
};

export function CoreDomainsSection({ content }: CoreDomainsSectionProps) {
  const entries = Object.entries(content) as [keyof CoreDomainsContent, string[]][];

  return (
    <SectionShell id="systems" title="Core Domains" eyebrow="Architecture and implementation focus">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {entries.map(([key, values]) => (
          <article key={key} className="surface-card rounded-md p-5">
            <h3 className="typo-title text-sm text-foreground md:text-base">{labels[key]}</h3>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={labels[key]}>
              {values.map((value) => (
                <li key={value} className="typo-meta rounded border border-surface-border bg-black/15 px-2 py-1 text-xs text-muted">
                  {value}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
