import { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function SectionShell({ id, title, eyebrow, children }: SectionShellProps) {
  return (
    <section id={id} className="anchor-target border-t border-surface-border py-14 md:py-20" aria-labelledby={`${id}-title`}>
      <div className="mb-8 flex flex-col gap-3 border-b border-surface-border/70 pb-4 md:flex-row md:items-end md:justify-between md:gap-6">
        <h2 id={`${id}-title`} className="section-heading-title text-foreground">
          {title}
        </h2>
        {eyebrow ? <p className="section-heading-context text-muted md:text-right">{eyebrow}</p> : null}
      </div>
      {children}
    </section>
  );
}
