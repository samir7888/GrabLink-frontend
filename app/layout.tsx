import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { SITE } from "@/lib/site";
import { PLATFORMS } from "@/lib/platforms";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: Free Video Downloader for YouTube, Reddit, TikTok and More`, template: `%s | ${SITE.name}` },
  description: "Paste a link from YouTube, Reddit, TikTok, Instagram, X and 1,000+ sites. Pick a quality and download MP4 or MP3 for free. No sign-up, no app.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
};
export const viewport: Viewport = { themeColor: "#F1F4F8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="wrap top">
          <Link href="/" className="logo">{SITE.name}</Link>
          <Link href="/legal">Legal</Link>
        </header>
        <main id="main">{children}</main>
        <footer className="wrap foot">
          <nav aria-label="Downloaders">
            {PLATFORMS.map((p) => <Link key={p.slug} href={`/${p.slug}`}>{p.name} downloader</Link>)}
          </nav>
          <p>Only download content you own or have permission to save. {SITE.name} does not host or store any media.</p>
        </footer>
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Organization", name: SITE.name, url: SITE.url },
          { "@type": "WebSite", name: SITE.name, url: SITE.url },
        ] }} />
      </body>
    </html>
  );
}
