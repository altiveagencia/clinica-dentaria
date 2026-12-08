import Image from "next/image";
import { differentials } from "@/lib/content";
import { site } from "@/lib/site";
import imgAtendimento from "@/public/images/clinica-atendimento.jpg";
import imgPlanejamento from "@/public/images/clinica-planejamento.jpg";
import imgEstrutura from "@/public/images/clinica-estrutura.jpg";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";
import { CountUp } from "./CountUp";

const photos = [
  { src: imgPlanejamento, alt: "Dr. Blancard em consulta de planejamento, com a simulação digital dos alinhadores na tela da sala.", caption: "Planejamento digital" },
  { src: imgAtendimento, alt: "Dr. Blancard em atendimento clínico com a assistente, junto ao scanner intraoral.", caption: "Atendimento" },
  { src: imgEstrutura, alt: "Dr. Blancard na sala clínica, com cadeira odontológica e tela no teto para o paciente.", caption: "Estrutura" },
];

/** 02 — A clínica: diferenciais e estrutura (conteúdo do site oficial). */
export function Clinic() {
  return (
    <section id="clinica" aria-labelledby="clinica-title" className="relative bg-bone/55 py-14 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-6">
            <SectionLabel index="02">A clínica</SectionLabel>
            <h2
              id="clinica-title"
              className="mt-8 font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.6rem)]"
            >
              <span className="line-mask" data-observe="line">
                <span><W>Diagnóstico completo,</W></span>
              </span>
              <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
                <span>
                  <W>num só</W> <em className="italic"><ArcWord><W start={2}>lugar.</W></ArcWord></em>
                </span>
              </span>
            </h2>
          </div>
          <p data-observe className="max-w-[34rem] leading-relaxed text-ink md:col-span-5 md:col-start-8 md:self-end">
            A clínica conta com tomografia e escaneamento intraoral, por isso os seus exames são feitos sem
            deslocamentos. Tecnologia, planejamento minucioso e mais de duas décadas de experiência, ao serviço
            do seu sorriso.
          </p>
        </div>
      </div>

      {/* Galeria — scroll horizontal com snap no telemóvel, grelha editorial no desktop */}
      <ul
        tabIndex={0}
        aria-label="Fotografias da clínica"
        className="mt-10 md:mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 md:mx-auto md:mt-20 md:grid md:max-w-[1440px] md:grid-cols-12 md:gap-8 md:overflow-visible md:px-8 lg:px-12 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <li
            key={p.caption}
            data-observe
            style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
            className={[
              "w-[78vw] max-w-[360px] shrink-0 snap-start md:w-auto md:max-w-none",
              i === 0 ? "md:col-span-5" : i === 1 ? "md:col-span-4 md:mt-24" : "md:col-span-3 md:mt-48",
            ].join(" ")}
          >
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src={p.src}
                  alt={p.alt}
                  placeholder="blur"
                  sizes="(min-width: 768px) 34vw, 78vw"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo [@media(hover:hover)]:hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.24em] text-taupe">
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span aria-hidden="true" className="h-px w-6 bg-champagne" />
                {p.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* Diferenciais */}
      <div className="mx-auto mt-10 max-w-[1440px] px-5 sm:px-8 md:mt-28 lg:px-12">
        {/* Telemóvel: carrossel com snap (menos altura); a partir de sm: grelha */}
        <ul
          tabIndex={0}
          aria-label="Diferenciais da clínica"
          className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:bg-graphite/10 sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          <li data-observe className="flex w-[78vw] max-w-[340px] shrink-0 snap-start flex-col justify-between bg-graphite p-7 text-porcelain sm:w-auto sm:max-w-none sm:p-8 md:p-10">
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-porcelain/60">Na própria clínica</p>
            <p className="mt-8 sm:mt-10">
              <span className="block font-serif text-[clamp(3.6rem,10vw,5.2rem)] leading-none">
                <CountUp to={site.stats.cases} prefix="+" />
              </span>
              <span className="mt-2 block text-[0.95rem] text-porcelain/80">casos tratados</span>
            </p>
          </li>
          {differentials.map((d, i) => (
            <li
              key={d.title}
              data-observe
              style={{ "--d": `${(i + 1) * 60}ms` } as React.CSSProperties}
              className="w-[78vw] max-w-[340px] shrink-0 snap-start bg-porcelain p-7 sm:w-auto sm:max-w-none sm:p-8 md:p-10"
            >
              <span className="text-[0.72rem] tabular-nums tracking-[0.2em] text-taupe">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-serif text-[1.75rem] leading-[1.1] tracking-[-0.01em]">{d.title}</h3>
              <p className="mt-3 leading-relaxed text-ink">{d.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
