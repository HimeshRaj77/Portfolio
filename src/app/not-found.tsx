import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-start justify-center px-5 py-16 md:px-8">
      <p className="section-title text-xs uppercase text-muted">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-foreground">Page not found</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        The page you requested is unavailable. Return to the portfolio overview to continue browsing systems and project case studies.
      </p>
      <Link href="/" className="mt-6 text-sm text-accent hover:underline focus-visible:underline">
        Back to Home
      </Link>
    </main>
  );
}
