import { SectionShell } from "./section-shell";

const privateResumes = [
  { id: "1", title: "Applied AI Engineer", set: "1st Set" },
  { id: "2", title: "Full Stack AI Engineer", set: "1st Set" },
  { id: "3", title: "Applied AI Engineer – CMU", set: "2nd Set" },
] as const;

export function PrivateResumesSection() {
  return (
    <SectionShell id="private-resumes" title="Private Resume Access" eyebrow="Three tailored versions · PIN required">
      <details className="group surface-panel p-4 md:p-5">
        <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.08em] text-foreground marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
          <span>Choose a private resume</span>
          <span aria-hidden="true" className="text-accent transition-transform group-open:rotate-45">+</span>
        </summary>
        <form action="/api/resumes/private" method="post" className="mt-5 grid gap-3 border-t border-surface-border/70 pt-5 sm:grid-cols-[minmax(0,1.6fr)_minmax(8rem,0.8fr)_auto] sm:items-end">
          <label className="grid min-w-0 gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            Resume
            <select name="resume" required defaultValue="1" className="min-h-11 w-full min-w-0 border border-surface-border bg-background px-3 text-xs text-foreground focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              {privateResumes.map((resume) => (
                <option key={resume.id} value={resume.id}>
                  {resume.title} ({resume.set})
                </option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            Access PIN
            <input name="pin" type="password" inputMode="numeric" autoComplete="current-password" required className="min-h-11 w-full min-w-0 border border-surface-border bg-background px-3 font-mono text-sm text-foreground focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" />
          </label>
          <button type="submit" className="min-h-11 border border-accent bg-accent px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-background transition-colors hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            Get PDF
          </button>
        </form>
      </details>
    </SectionShell>
  );
}
