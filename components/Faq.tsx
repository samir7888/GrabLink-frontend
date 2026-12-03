import { JsonLd } from "./JsonLd";
import { faqs } from "@/lib/platforms";

export function Faq({ name }: { name?: string }) {
  const items = faqs(name);
  return (
    <section className="block" aria-labelledby="faq">
      <h2 id="faq">Questions people ask</h2>
      <div className="faq">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </section>
  );
}
