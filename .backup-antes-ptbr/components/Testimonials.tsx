import { testimonials } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";

/** 06 — Depoimentos reais publicados no site oficial. Carrossel em CSS (scroll-snap), zero JS. */
export function Testimonials() {
  return (
    <section aria-labelledby="depoimentos-title" className="cv-auto relative py-14 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-7">
            <SectionLabel index="06">Depoimentos</SectionLabel>
            <h2
              id="depoimentos-title"
              className="mt-8 font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.6rem)]"
            >
              <span className="line-mask" data-observe="line">
                <span><W>Quem tratou,</W></span>
              </span>
              <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
                <span>
                  <em className="italic"><ArcWord><W start={0}>recomenda.</W></ArcWord></em>
                </span>
              </span>
            </h2>
          </div>
          <p data-observe className="text-[0.85rem] text-taupe md:col-span-4 md:col-start-9 md:self-end md:text-right">
            Deslize para ler mais →
          </p>
        </div>
      </div>

      <ul
        tabIndex={0}
        aria-label="Depoimentos de pacientes"
        className="mt-10 md:mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:thin] sm:px-8 md:mt-20 md:gap-6 lg:px-12 lg:[scroll-padding-inline:3rem]"
      >
        {testimonials.map((t, i) => (
          <li
            key={t.name}
            data-observe
            style={{ "--d": `${Math.min(i, 3) * 70}ms` } as React.CSSProperties}
            className="flex w-[84vw] max-w-[420px] shrink-0 snap-start flex-col justify-between border border-graphite/12 bg-bone/40 p-7 md:p-9"
          >
            <blockquote>
              <span aria-hidden="true" className="block font-serif text-[3.4rem] leading-[0.6] text-champagne">
                “
              </span>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink">{t.text}</p>
            </blockquote>
            <p className="mt-8 flex items-center gap-3 border-t border-graphite/10 pt-5">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-full bg-graphite font-serif text-[1.1rem] text-porcelain"
              >
                {t.name.charAt(0)}
              </span>
              <span className="font-medium text-graphite">{t.name}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
