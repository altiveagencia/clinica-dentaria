import Image from "next/image";
import { site } from "@/lib/site";
import portrait from "@/public/images/dr-blancard-retrato.jpg";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";
import { CountUp } from "./CountUp";
import { ScrollQuote } from "./ScrollQuote";

/** 01 — Sobre: o ortodontista, formação e filosofia (textos do site oficial). */
export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="relative px-5 py-14 sm:px-8 md:py-32 lg:px-12 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-14 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-12">
          <SectionLabel index="01">Sobre</SectionLabel>
        </div>

        {/* Retrato em arco */}
        <figure data-observe className="relative order-2 mb-6 md:order-none md:col-span-5 md:row-start-2 md:mb-0">
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="relative aspect-[2/3] overflow-hidden rounded-t-full bg-bone">
              <Image
                src={portrait}
                alt="Dr. Blancard Torres Filho de jaleco azul-marinho com o nome bordado, segurando um tablet no consultório."
                placeholder="blur"
                sizes="(min-width: 768px) 34vw, 90vw"
                className="h-full w-full object-cover object-[50%_30%]"
              />
            </div>
            <figcaption className="absolute -bottom-6 right-0 bg-graphite px-5 py-4 text-porcelain md:-right-8">
              <span className="block font-serif text-[2.4rem] leading-none">
                <CountUp to={site.stats.years} prefix="+" />
              </span>
              <span className="mt-1 block text-[0.72rem] uppercase tracking-[0.24em] text-porcelain/70">
                anos de experiência clínica
              </span>
            </figcaption>
          </div>
        </figure>

        {/* Texto */}
        <div className="order-1 md:order-none md:col-span-6 md:col-start-7 md:row-start-2 md:self-center">
          <h2
            id="sobre-title"
            className="font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.8rem)]"
          >
            {["Experiência, ciência", "e tecnologia para"].map((l, i) => (
              <span key={l} className="line-mask" data-observe="line" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <span><W>{l}</W></span>
              </span>
            ))}
            <span className="line-mask" data-observe="line" style={{ "--d": "160ms" } as React.CSSProperties}>
              <span>
                <W>o seu</W> <em className="italic"><ArcWord><W start={2}>sorriso.</W></ArcWord></em>
              </span>
            </span>
          </h2>

          <p data-observe className="mt-10 max-w-[34rem] text-[1.08rem] leading-relaxed text-ink md:text-[1.14rem]">
            <strong className="font-semibold text-graphite">Dr. {site.name}</strong> é cirurgião-dentista e ortodontista,
            com mais de 20 anos de experiência clínica e foco em diagnóstico preciso, planejamento individualizado e
            tecnologia aplicada à ortodontia moderna.
          </p>

          <blockquote data-observe className="mt-8 max-w-[34rem] border-l border-champagne pl-6">
            <ScrollQuote
              className="font-serif text-[1.35rem] leading-snug text-graphite md:text-[1.5rem]"
              text="“Acredito que a excelência técnica deve caminhar junto com o conforto do paciente. Por isso, invisto constantemente em equipamentos que permitem realizar todos os exames na própria clínica.”"
            />
            <footer className="mt-3 text-[0.72rem] uppercase tracking-[0.24em] text-taupe">Dr. Blancard Torres Filho</footer>
          </blockquote>

          <div data-observe className="mt-12 max-w-[34rem]">
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-taupe">Formação e credenciais</p>
            <ul className="mt-4 divide-y divide-graphite/10 border-y border-graphite/10">
              {[...site.credentials, site.cro].map((c) => (
                <li key={c} className="flex items-baseline gap-4 py-3.5 text-[0.98rem]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-champagne" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
