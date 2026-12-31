import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const hostGrotesk = localFont({ src: "./fonts/host-grotesk.woff2", weight: "300 500", variable: "--font-host-grotesk", display: "swap" });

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

export const viewport: Viewport = { themeColor: "#0b1713", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={hostGrotesk.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Before paint: skip the opening screen on later visits and on links to a section. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(location.hash||sessionStorage.getItem("opened"))document.documentElement.dataset.opened=""}catch(_){}` }} />
        <noscript><style>{`[data-cover]{display:none}`}</style></noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
