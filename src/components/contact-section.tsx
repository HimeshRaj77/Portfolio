import type { ContactContent } from "@/data/portfolio";
import { normalizeExternalUrl } from "@/lib/links";

import { SectionShell } from "./section-shell";

type ContactSectionProps = {
  content: ContactContent;
};

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <SectionShell id="contact" title="Initiate Transmission" eyebrow="Open to engineering opportunities">
      <address className="grid grid-cols-1 not-italic md:grid-cols-2 lg:grid-cols-4">
        <a href={`mailto:${content.email}`} className="flex flex-col gap-2 border-b border-surface-border/70 py-5 pr-6 text-foreground transition-colors hover:text-accent focus-visible:text-accent md:border-r md:pb-6 lg:border-b-0" aria-label="Email Himesh Raj">
          <span className="ledger-label text-[10px] uppercase text-muted">Email Comm</span>
          <span className="break-words font-mono text-xs md:text-sm">{content.email}</span>
        </a>
        <a href={`tel:${content.phone.replace(/\s+/g, "")}`} className="flex flex-col gap-2 border-b border-surface-border/70 py-5 pr-6 text-foreground transition-colors hover:text-accent focus-visible:text-accent lg:border-r lg:pl-6 lg:pb-6" aria-label="Call Himesh Raj">
          <span className="ledger-label text-[10px] uppercase text-muted">Secure Voice</span>
          <span className="font-mono text-xs md:text-sm">{content.phone}</span>
        </a>
        <a href={normalizeExternalUrl(content.linkedin)} target="_blank" rel="noreferrer" className="flex flex-col gap-2 border-b border-surface-border/70 py-5 pr-6 text-foreground transition-colors hover:text-accent focus-visible:text-accent md:border-r md:pl-6 lg:border-b-0" aria-label="Open LinkedIn profile">
          <span className="ledger-label text-[10px] uppercase text-muted">Network Profile</span>
          <span className="break-words font-mono text-xs md:text-sm">linkedin.com/in/himesh-raj</span>
        </a>
        <a href={normalizeExternalUrl("github.com/HimeshRaj77")} target="_blank" rel="noreferrer" className="flex flex-col gap-2 py-5 text-foreground transition-colors hover:text-accent focus-visible:text-accent md:pl-6" aria-label="Open GitHub profile">
          <span className="ledger-label text-[10px] uppercase text-muted">Code Repository</span>
          <span className="font-mono text-xs md:text-sm">github.com/HimeshRaj77</span>
        </a>
      </address>
    </SectionShell>
  );
}
