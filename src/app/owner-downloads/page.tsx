import type { Metadata } from "next";

import { PrivateResumesSection } from "@/components/private-resumes-section";

export const metadata: Metadata = {
  title: "Owner Downloads",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OwnerDownloadsPage() {
  return (
    <main className="site-shell relative flex min-h-screen items-start justify-center bg-background px-5 pb-20 pt-16 text-foreground md:px-8 md:pt-24">
      <div className="ambient-field" aria-hidden="true" />
      <div className="relative z-10 w-full max-w-3xl">
        <PrivateResumesSection />
      </div>
    </main>
  );
}
