import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full flex-col justify-end px-5 pb-16 pt-24 md:px-12">
      <p className="text-base text-muted">404</p>
      <h1 className="mt-3 text-5xl font-light tracking-tight text-foreground md:text-6xl">Page not found</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        The page you requested is unavailable. Return to the portfolio overview to continue browsing systems and project case studies.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center text-lg text-accent underline underline-offset-4 hover:no-underline focus-visible:no-underline"
      >
        Back to Home
      </Link>
    </main>
  );
}
