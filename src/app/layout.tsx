import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Himesh Raj | AI/ML & Backend Systems Engineer",
    template: "%s | Himesh Raj",
  },
  description:
    "Engineering portfolio of Himesh Raj focused on AI/ML systems, backend platforms, RAG pipelines, distributed architecture, and data engineering.",
  applicationName: "engineering-portfolio-himesh",
  keywords: [
    "Himesh Raj",
    "AI ML Engineer",
    "Backend Systems Engineer",
    "Spring Boot",
    "RAG Pipelines",
    "Distributed Systems",
    "DevOps",
    "FastAPI",
    "Data Engineering",
  ],
  authors: [{ name: "Himesh Raj" }],
  creator: "Himesh Raj",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Himesh Raj | AI/ML & Backend Systems Engineer",
    description:
      "AI/ML and backend systems engineering across RAG, document intelligence, voice infrastructure, and data pipelines.",
    type: "website",
    url: siteUrl,
    siteName: "engineering-portfolio-himesh",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Himesh Raj engineering portfolio overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Himesh Raj | AI/ML & Backend Systems Engineer",
    description:
      "Portfolio focused on system design, architecture, and high-performance backend platforms.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
  try {
    const key = "portfolio-theme";
    const saved = localStorage.getItem(key);
    const theme = saved === "light" || saved === "dark"
      ? saved
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
  } catch (_) {
    document.documentElement.dataset.theme = "dark";
  }
})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
