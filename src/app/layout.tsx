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

export const metadata: Metadata = {
  title: {
    default: "Himesh Raj | AI/ML & Backend Systems Engineer",
    template: "%s | Himesh Raj",
  },
  description:
    "Engineering portfolio of Himesh Raj focused on Spring Boot systems, RAG pipelines, distributed architecture, and DevOps-aligned backend engineering.",
  applicationName: "engineering-portfolio-himesh",
  keywords: [
    "Himesh Raj",
    "AI ML Engineer",
    "Backend Systems Engineer",
    "Spring Boot",
    "RAG Pipelines",
    "Distributed Systems",
    "DevOps",
  ],
  authors: [{ name: "Himesh Raj" }],
  creator: "Himesh Raj",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Himesh Raj | AI/ML & Backend Systems Engineer",
    description:
      "Computer Science Major specializing in Spring Boot, RAG Pipelines, and Distributed Architecture.",
    type: "website",
    url: "/",
    siteName: "engineering-portfolio-himesh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Himesh Raj | AI/ML & Backend Systems Engineer",
    description:
      "Portfolio focused on system design, architecture, and high-performance backend platforms.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
