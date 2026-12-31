const privateResumes = [
  { id: "1", title: "Applied AI Engineer", set: "1st Set" },
  { id: "2", title: "Full Stack AI Engineer", set: "1st Set" },
  { id: "3", title: "Applied AI Engineer – CMU", set: "2nd Set" },
] as const;

export function PrivateResumesSection() {
  return (
    <section className="bg-surface p-5 md:p-8" aria-labelledby="private-resumes-title">
      <h1 id="private-resumes-title" className="mb-5 border-b border-surface-border/70 pb-4 text-3xl font-normal tracking-tight text-foreground md:text-4xl">Private resume downloads</h1>
      <form action="/api/resumes/private" method="post" className="grid gap-3 sm:grid-cols-[minmax(0,1.6fr)_minmax(8rem,0.8fr)_auto] sm:items-end">
        <label className="grid min-w-0 gap-2 text-base text-muted">
          Resume
          <select name="resume" required defaultValue="1" className="min-h-12 w-full min-w-0 border border-[#5F7B6E] bg-background px-3 text-base text-foreground focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {privateResumes.map((resume) => (
              <option key={resume.id} value={resume.id}>
                {resume.title} ({resume.set})
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-base text-muted">
          Access PIN
          <input name="pin" type="password" inputMode="numeric" autoComplete="current-password" required className="min-h-12 w-full min-w-0 border border-[#5F7B6E] bg-background px-3 text-base text-foreground focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" />
        </label>
        <button type="submit" className="min-h-12 border border-accent bg-accent px-4 text-base font-medium text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          Get PDF
        </button>
      </form>
    </section>
  );
}
