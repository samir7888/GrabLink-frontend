import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Downloader } from "@/components/Downloader";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PLATFORMS } from "@/lib/platforms";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => PLATFORMS.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PLATFORMS.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name} Video Downloader: Free, No Sign-Up`;
  const description = `Paste a ${p.name} link to save ${p.what} as MP4 or MP3. Free, no app, no account. Choose your quality and download in your browser.`;
  return { title, description, alternates: { canonical: `/${p.slug}` }, openGraph: { title, description, url: `/${p.slug}` } };
}

export default async function PlatformPage({ params }: Props) {
  const { slug } = await params;
  const p = PLATFORMS.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = PLATFORMS.filter((x) => x.slug !== p.slug);
  return (
    <>
      <section className="wrap hero">
        <h1>{p.name} video downloader</h1>
        <p className="lead">Save {p.what} from {p.name} for free. Paste the link, choose a quality, and download MP4 or MP3 to your device. No account needed.</p>
        <Downloader placeholder={`Paste a ${p.name} link here`} />
      </section>
      <div className="wrap">
        <section className="block" aria-labelledby="how">
          <h2 id="how">How to download from {p.name}</h2>
          <ol className="steps">
            <li><b>Copy the {p.name} link.</b> Open the post, tap Share, then Copy link.</li>
            <li><b>Paste it into the box.</b> We check the link and show the qualities available.</li>
            <li><b>Press Download.</b> The file streams to your browser. We never store it.</li>
          </ol>
        </section>
        <Faq name={p.name} />
        <section className="block" aria-labelledby="more">
          <h2 id="more">Other downloaders</h2>
          <ul className="pills">{others.map((o) => <li key={o.slug}><Link href={`/${o.slug}`}>{o.name}</Link></li>)}</ul>
        </section>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "WebApplication", name: `${SITE.name} ${p.name} Downloader`, url: `${SITE.url}/${p.slug}`, applicationCategory: "MultimediaApplication",
          operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: `${p.name} downloader`, item: `${SITE.url}/${p.slug}` } ] },
      ] }} />
    </>
  );
}
