import { normalizeExternalUrl } from "@/lib/links";

type ContactContent = { email: string; linkedin: string };
type ContactSectionProps = { content: ContactContent; github: string };

export function ContactSection({ content, github }: ContactSectionProps) {
  return (
    <section id="contact" className="contact-card" aria-labelledby="contact-title">
      <p className="eyebrow">Get in touch</p>
      <h2 id="contact-title">Have a system<br />to untangle?</h2>
      <p className="contact-copy">Engineering roles and collaboration.</p>
      <a className="contact-email" href={`mailto:${content.email}`}>{content.email} <span aria-hidden="true">↗</span></a>
      <div className="contact-meta">
        <span>Himesh Raj / AI &amp; backend systems</span>
        <div><a href={normalizeExternalUrl(content.linkedin)} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={normalizeExternalUrl(github)} target="_blank" rel="noreferrer">GitHub ↗</a></div>
      </div>
    </section>
  );
}
