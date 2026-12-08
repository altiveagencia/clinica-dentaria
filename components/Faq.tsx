import { faqs } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";

/** 04 — Dúvidas: <details> nativo (acessível, zero JS) + dados estruturados FAQPage. */
export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-title"
      className="cv-auto relative bg-bone/55 px-5 py-14 sm:px-8 md:py-32 lg:px-12 lg:py-40"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <SectionLabel index="08">Dúvidas</SectionLabel>
            <h2
              id="duvidas-title"
              className="mt-8 font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(2.8rem,4vw,4rem)]"
            >
              <span className="line-mask" data-observe="line">
                <span><W>Perguntas</W></span>
              </span>
              <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
                <span>
                  <em className="italic"><ArcWord><W start={0}>frequentes.</W></ArcWord></em>
                </span>
              </span>
            </h2>
            <p data-observe className="mt-6 max-w-[22rem] leading-relaxed text-ink">
              Respostas gerais sobre ortodontia. Cada caso é único — a orientação definitiva acontece na
              avaliação.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              data-observe
              style={{ "--d": `${i * 50}ms` } as React.CSSProperties}
              className="faq group border-b border-graphite/15 first:border-t"
            >
              <summary className="flex min-h-[4.5rem] cursor-pointer items-center justify-between gap-6 py-6 text-left">
                <span className="font-serif text-[1.45rem] leading-snug tracking-[-0.01em] md:text-[1.75rem]">{f.q}</span>
                <span
                  aria-hidden="true"
                  className="faq-icon grid h-10 w-10 shrink-0 place-items-center rounded-full border border-graphite/20 transition-colors duration-500 group-open:border-graphite group-open:bg-graphite group-open:text-porcelain"
                />
              </summary>
              <p className="max-w-[40rem] pb-8 pr-14 leading-relaxed text-ink">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
