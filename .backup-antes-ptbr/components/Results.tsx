"use client";

import Image from "next/image";
import { useDeferredValue, useRef, useState } from "react";
import { cases } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";
import { Arrow } from "./Header";
import { BeforeAfter } from "./BeforeAfter";
import { W } from "./W";
import { ArcWord } from "./ArcWord";

const pad = (n: number) => String(n).padStart(2, "0");

/** 05 — Resultados: casos reais num comparador antes/depois, com miniaturas acessíveis. */
export function Results() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = cases[active];
  // Miniatura e contador respondem já; o comparador (imagens grandes) troca no frame seguinte.
  const shownId = cases[useDeferredValue(active)];

  function select(i: number) {
    setTouched(true);
    setActive((i + cases.length) % cases.length);
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    let next = i;
    if (e.key === "ArrowRight") next = i + 1;
    else if (e.key === "ArrowLeft") next = i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = cases.length - 1;
    else return;
    e.preventDefault();
    next = (next + cases.length) % cases.length;
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      id="resultados"
      aria-labelledby="resultados-title"
      className="cv-auto relative overflow-hidden bg-graphite py-14 text-porcelain md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-7">
            <SectionLabel index="05" tone="light">
              Resultados
            </SectionLabel>
            <h2
              id="resultados-title"
              className="mt-8 font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.6rem)]"
            >
              <span className="line-mask" data-observe="line">
                <span><W>Arraste e veja</W></span>
              </span>
              <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
                <span>
                  <W>a</W> <em className="italic"><ArcWord><W start={1}>diferença.</W></ArcWord></em>
                </span>
              </span>
            </h2>
          </div>
          <p data-observe className="max-w-[30rem] leading-relaxed text-porcelain/75 md:col-span-4 md:col-start-9 md:self-end">
            Casos tratados na clínica com aparelhos fixos e alinhadores transparentes. Os resultados variam de
            acordo com cada paciente.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-[1440px] grid-cols-[minmax(0,1fr)] gap-8 sm:px-8 md:mt-16 lg:grid-cols-12 lg:gap-x-10 lg:px-12">
        {/* Comparador — sangra até às margens no telemóvel */}
        <div
          id="caso-painel"
          role="tabpanel"
          aria-labelledby={`caso-tab-${id}`}
          data-observe
          className="lg:col-span-8"
        >
          <div key={shownId} className="model-enter">
            <BeforeAfter id={shownId} intro={!touched} />
          </div>
          <p className="mt-3 flex items-center gap-3 px-5 text-[0.72rem] uppercase tracking-[0.26em] text-porcelain/55 sm:px-0">
            <span aria-hidden="true" className="h-px w-6 bg-champagne" />
            Arraste a linha para comparar
          </p>
        </div>

        {/* Navegação */}
        <div className="flex flex-col px-5 sm:px-0 lg:col-span-4">
          <p className="font-serif text-[clamp(4.5rem,16vw,7.5rem)] leading-[0.85] tracking-[-0.03em] tabular-nums" aria-live="polite">
            <span className="sr-only">Caso </span>
            {pad(id)}
            <span className="text-[0.32em] tracking-normal text-porcelain/65">
              <span className="sr-only"> de</span> / {pad(cases.length)}
            </span>
          </p>

          <div
            role="tablist"
            aria-label="Casos clínicos"
            className="-mx-5 mt-8 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {cases.map((k, i) => (
              <button
                key={k}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`caso-tab-${k}`}
                aria-selected={active === i}
                aria-controls="caso-painel"
                aria-label={`Caso ${pad(k)}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={[
                  "relative aspect-[3/2] w-[5.5rem] shrink-0 overflow-hidden transition-[opacity,outline-color] duration-500 lg:w-auto",
                  "outline outline-1 outline-offset-2",
                  active === i ? "opacity-100 outline-porcelain" : "opacity-45 outline-transparent hover:opacity-80",
                ].join(" ")}
              >
                <Image
                  src={`/images/casos/ed/caso${k}-depois.jpg`}
                  alt=""
                  fill
                  sizes="96px"
                  quality={70}
                  className="object-cover"
                />
                <span className="absolute bottom-1 left-1.5 text-[0.72rem] tabular-nums text-porcelain [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
                  {pad(k)}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex gap-3 lg:mt-auto">
            <button
              type="button"
              onClick={() => select(active - 1)}
              aria-label="Caso anterior"
              className="grid h-12 w-12 place-items-center rounded-full border border-porcelain/25 transition-colors hover:border-porcelain"
            >
              <Arrow className="h-3 w-3 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => select(active + 1)}
              aria-label="Próximo caso"
              className="grid h-12 w-12 place-items-center rounded-full border border-porcelain/25 transition-colors hover:border-porcelain"
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
