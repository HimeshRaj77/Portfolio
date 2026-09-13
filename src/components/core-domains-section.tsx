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
    <SectionShell id="systems" title="Core Architecture Matrix" eyebrow="Tools, protocols, and systems I work with">
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {entries.map(([key, values], index) => (
          <article key={key} className="flex flex-col">
            <div className="border-b border-surface-border/70 pb-3">
              <span className="ledger-label text-[10px] uppercase text-accent">{`Col_${String(index + 1).padStart(2, "0")} //`}</span>
              <h3 className="typo-title mt-2 text-lg font-medium uppercase text-foreground">{labels[key]}</h3>
            </div>
            <ul className="mt-2 divide-y divide-surface-border/30 font-mono text-xs leading-relaxed text-muted" aria-label={labels[key]}>
              {values.map((value) => (
                <li key={value} className="py-2 transition-colors hover:text-accent">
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
