import { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function SectionShell({ id, title, eyebrow, children }: SectionShellProps) {
  return (
    <section id={id} className="anchor-target border-t border-surface-border py-10 md:py-12" aria-labelledby={`${id}-title`}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 id={`${id}-title`} className="section-title text-xs font-semibold uppercase text-muted md:text-sm">
          {title}
        </h2>
        {eyebrow ? <p className="typo-meta text-xs text-muted md:text-sm">{eyebrow}</p> : null}
      </div>
      {children}
    </section>
  );
}
