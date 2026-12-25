const privateResumes = [
  { id: "1", title: "Applied AI Engineer", set: "1st Set" },
  { id: "2", title: "Full Stack AI Engineer", set: "1st Set" },
  { id: "3", title: "Applied AI Engineer – CMU", set: "2nd Set" },
] as const;

export function PrivateResumesSection() {
  return (
    <section className="surface-panel p-4 md:p-6" aria-labelledby="private-resumes-title">
      <h1 id="private-resumes-title" className="mb-5 border-b border-surface-border/70 pb-4 typo-title text-2xl font-medium uppercase text-foreground">Private resume downloads</h1>
      <form action="/api/resumes/private" method="post" className="grid gap-3 sm:grid-cols-[minmax(0,1.6fr)_minmax(8rem,0.8fr)_auto] sm:items-end">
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
    </section>
  );
}
