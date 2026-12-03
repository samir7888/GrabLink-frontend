import Link from "next/link";
import { Downloader } from "@/components/Downloader";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PLATFORMS } from "@/lib/platforms";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <h1>Paste a link. Pick a quality. Save it.</h1>
        <p className="lead">{SITE.name} is a free online video downloader. It works with YouTube, Reddit, TikTok, Instagram, X, Facebook and over 1,000 other sites. No sign-up, no app, and nothing is stored on our servers.</p>
        <Downloader />
      </section>

      <div className="wrap">
        <section className="block" aria-labelledby="how">
          <h2 id="how">How to download a video</h2>
          <ol className="steps">
            <li><b>Copy the link.</b> Open the post, tap Share, then Copy link.</li>
            <li><b>Paste it above.</b> We detect the site and list every quality available.</li>
            <li><b>Choose and download.</b> We process the file and send it straight to your browser as MP4 or MP3.</li>
          </ol>
        </section>

        <section className="block" aria-labelledby="sites">
          <h2 id="sites">Supported sites</h2>
          <p>Choose a site for tips on finding its link, or paste any link above.</p>
          <ul className="pills">
            {PLATFORMS.map((p) => <li key={p.slug}><Link href={`/${p.slug}`}>{p.name}</Link></li>)}
          </ul>
        </section>

        <Faq />
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: SITE.name, url: SITE.url,
        applicationCategory: "MultimediaApplication", operatingSystem: "Any (web browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Free online video downloader. Paste a link, choose a quality, and download MP4 or MP3 with no sign-up." }} />
    </>
  );
}
