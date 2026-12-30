import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Himesh Raj | Applied AI Engineer",
    template: "%s | Himesh Raj",
  },
  description:
    "Himesh Raj builds useful AI assisted products and dependable backend systems across manufacturing, financial review, and speech.",
  applicationName: "Himesh Raj Portfolio",
  authors: [{ name: "Himesh Raj" }],
  creator: "Himesh Raj",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Himesh Raj | Applied AI Engineer",
    description: "Engineering work across AI products, backend systems, and data infrastructure.",
    type: "website",
    url: siteUrl,
    siteName: "Himesh Raj Portfolio",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Himesh Raj portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Himesh Raj | Applied AI Engineer",
    description: "Engineering work across AI products, backend systems, and data infrastructure.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const value = localStorage.getItem("portfolio-theme"); document.documentElement.dataset.theme = value === "light" ? "light" : "dark"; } catch (_) { document.documentElement.dataset.theme = "dark"; } })();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
