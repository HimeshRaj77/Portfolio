import type { ContactContent } from "@/data/portfolio";
import { normalizeExternalUrl } from "@/lib/links";

import { SectionShell } from "./section-shell";

type ContactSectionProps = {
  content: ContactContent;
};

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <SectionShell id="contact" title="Contact" eyebrow="Open to engineering opportunities">
      <address className="surface-card grid grid-cols-1 gap-3 rounded-md p-5 not-italic md:grid-cols-12 md:items-center md:gap-4 md:p-6">
        <a
          href={`mailto:${content.email}`}
          className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none md:col-span-4 md:justify-start md:text-left"
          aria-label="Email Himesh Raj"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 8l9 6 9-6" />
          </svg>
          {content.email}
        </a>
        <a
          href={normalizeExternalUrl(content.linkedin)}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 break-words text-sm text-muted transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none md:col-span-5 md:justify-center md:text-center"
          aria-label="Open LinkedIn profile"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M8 11v8" />
            <path d="M12 19v-4a3 3 0 0 1 6 0v4" />
            <circle cx="8" cy="7" r="1.5" />
            <rect x="3" y="3" width="18" height="18" rx="3" />
          </svg>
          {content.linkedin}
        </a>
        <a
          href={`tel:${content.phone.replace(/\s+/g, "")}`}
          className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none md:col-span-3 md:justify-end md:text-right"
          aria-label="Call Himesh Raj"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M5 4h4l2 5-2.5 2.5a15 15 0 0 0 4 4L15 13l5 2v4a2 2 0 0 1-2 2h-1C10.8 21 3 13.2 3 3V2a2 2 0 0 1 2-2z" />
          </svg>
          {content.phone}
        </a>
      </address>
    </SectionShell>
  );
}
