"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useRef, useState, ViewTransition } from "react";
import { alsoTreat, treatments } from "@/lib/content";
import { ApplianceDemo } from "./ApplianceDemo";
import { Arrow } from "./Header";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";
import { Floaters } from "./Floaters";

/**
 * 03 — Tratamentos: mostruário interativo.
 * Escolha um aparelho → o modelo entra e os dentes alinham-se (ApplianceDemo).
 * Cada tratamento abre a sua página (/tratamentos/[slug]); o título faz a
 * transição partilhada (ViewTransition) entre as duas páginas.
 */
export function Treatments() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const strip = useRef<HTMLDivElement>(null);
  const t = treatments[active];
  // O separador responde já ao toque; o modelo SVG (mais pesado) monta no frame seguinte.
  // Mantém a interação rápida (INP) em telemóveis de entrada, sem cortar o efeito.
  const demo = treatments[useDeferredValue(active)];

  // Esbatido das bordas só do lado onde há mais botões escondidos (atributos, sem re-render)
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    let raf = 0;
    const edges = () => {
      raf = 0;
      el.dataset.start = String(el.scrollLeft <= 2);
      el.dataset.end = String(el.scrollLeft >= el.scrollWidth - el.clientWidth - 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(edges);
    };
    edges();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function select(i: number) {
    if (i !== active) setActive(i);
    // Telemóvel: o botão escolhido fica inteiro e centrado (vizinhos a espreitar dos dois lados)
    const el = strip.current;
    const tab = tabs.current[i];
    if (el && tab && el.scrollWidth > el.clientWidth) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: tab.offsetLeft - el.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    }
  }

  function onTabKey(e: React.KeyboardEvent, i: number) {
    const n = treatments.length;
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="tratamentos" aria-labelledby="tratamentos-title" className="relative overflow-hidden px-5 py-14 sm:px-8 md:py-32 lg:px-12 lg:py-40">
      <Floaters set="treatments" />
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="grid gap-10 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-6">
            <SectionLabel index="03">Tratamentos</SectionLabel>
            <h2
              id="tratamentos-title"
              className="mt-8 font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.6rem)]"
            >
              <span className="line-mask" data-observe="line">
                <span><W>Ortodontia avançada</W></span>
              </span>
              <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
                <span>
                  <W>para o seu</W> <em className="italic"><ArcWord><W start={3}>sorriso.</W></ArcWord></em>
                </span>
              </span>
            </h2>
          </div>
          <p data-observe className="max-w-[34rem] leading-relaxed text-ink md:col-span-5 md:col-start-8 md:self-end">
            Escolha um tratamento e veja como funciona. Arraste o controlo para simular o alinhamento — a indicação
            certa para o seu caso é definida na consulta avaliativa.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:mt-20 lg:grid-cols-12 lg:gap-x-10">
          {/* Lista de tratamentos — no telemóvel, fila deslizante com indicador de posição */}
          <div className="min-w-0 lg:col-span-4 lg:self-start">
          <div aria-hidden="true" className="mb-4 flex items-center justify-between gap-4 lg:hidden">
            <span className="text-[0.72rem] uppercase tracking-[0.28em] text-taupe">
              Tratamento <span className="tabular-nums text-graphite">{String(active + 1).padStart(2, "0")}</span> / {String(treatments.length).padStart(2, "0")}
            </span>
            <span className="flex gap-1.5">
              {treatments.map((tr, i) => (
                <span
                  key={tr.id}
                  className={`h-[3px] rounded-full transition-[width,background-color] duration-500 ease-out-expo ${i === active ? "w-6 bg-graphite" : "w-2.5 bg-graphite/20"}`}
                />
              ))}
            </span>
          </div>
          <div
            ref={strip}
            data-start="true"
            data-end="false"
            role="tablist"
            aria-label="Tratamentos"
            className="-mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-1 [--fl:3rem] [--fr:3rem] data-[end=true]:[--fr:0px] data-[start=true]:[--fl:0px] [mask-image:linear-gradient(to_right,transparent,#000_var(--fl),#000_calc(100%-var(--fr)),transparent)] [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:snap-none lg:[mask-image:none] lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-graphite/15 lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {treatments.map((tr, i) => {
              const on = active === i;
              return (
                <button
                  key={tr.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`trat-tab-${tr.id}`}
                  aria-selected={on}
                  aria-controls="trat-painel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={[
                    "group relative shrink-0 snap-center text-left transition-colors duration-500",
                    "min-h-[2.75rem] rounded-full border px-5 text-[0.9rem]",
                    on ? "border-graphite bg-graphite text-porcelain" : "border-graphite/20 text-graphite",
                    "lg:flex lg:min-h-0 lg:items-baseline lg:gap-5 lg:rounded-none lg:border-0 lg:border-b lg:border-graphite/15 lg:bg-transparent lg:px-0 lg:py-6 lg:text-graphite",
                  ].join(" ")}
                >
                  <span className="hidden text-[0.72rem] tabular-nums tracking-[0.2em] text-taupe lg:inline">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="lg:flex lg:flex-col">
                    <span
                      className={[
                        "lg:block lg:font-serif lg:text-[2rem] lg:leading-[1.05] lg:tracking-[-0.015em] lg:transition-transform lg:duration-700 lg:ease-out-expo",
                        on ? "lg:translate-x-2" : "lg:group-hover:translate-x-2",
                      ].join(" ")}
                    >
                      {tr.name}
                    </span>
                    <span className="hidden text-[0.8rem] text-taupe lg:mt-1.5 lg:block">{tr.short}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute -bottom-px left-0 hidden h-px w-full origin-left bg-graphite transition-transform duration-700 ease-out-expo lg:block",
                      on ? "scale-x-100" : "scale-x-0",
                    ].join(" ")}
                  />
                </button>
              );
            })}
          </div>
          </div>

          {/* Palco do modelo + informação */}
          <div id="trat-painel" role="tabpanel" aria-labelledby={`trat-tab-${t.id}`} className="lg:col-span-8">
            <div className="relative overflow-hidden bg-bone/70 px-4 pb-6 pt-10 sm:px-10 md:pt-14">
              <svg
                aria-hidden="true"
                viewBox="0 0 600 300"
                className="pointer-events-none absolute inset-x-0 -bottom-10 mx-auto w-[92%]"
                fill="none"
              >
                <path d="M20 300a280 280 0 0 1 560 0" stroke="var(--color-champagne)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.6" />
              </svg>

              <ApplianceDemo key={demo.id} kind={demo.id} title={demo.name} />
            </div>

            <div key={`info-${t.id}`} className="model-enter mt-8 grid gap-6 md:grid-cols-5 md:gap-10">
              <div className="md:col-span-3">
                <ViewTransition name={`trat-${t.slug}`}>
                  <h3 className="font-serif text-[2rem] leading-tight tracking-[-0.015em] md:text-[2.4rem]">{t.name}</h3>
                </ViewTransition>
                <p className="mt-3 leading-relaxed text-ink">{t.text}</p>
                <Link
                  href={`/tratamentos/${t.slug}`}
                  className="group mt-6 inline-flex min-h-[2.75rem] items-center gap-3 text-[0.92rem] text-graphite"
                >
                  <span className="link-underline">Conhecer este tratamento</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-graphite/25 transition-colors duration-500 group-hover:border-graphite group-hover:bg-graphite group-hover:text-porcelain">
                    <Arrow />
                  </span>
                </Link>
              </div>
              <dl className="divide-y divide-graphite/10 border-y border-graphite/10 text-[0.92rem] md:col-span-2">
                {t.facts.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3">
                    <dt className="text-[0.72rem] uppercase tracking-[0.22em] text-taupe">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Também tratamos — subsecção com título no mesmo padrão das secções */}
        <div className="mt-14 border-t border-graphite/15 pt-12 md:mt-24 md:pt-16">
          <SectionLabel index="03">Além dos aparelhos</SectionLabel>
          <h3
            id="tambem-title"
            className="mt-6 font-serif text-[clamp(2.2rem,8.5vw,3rem)] leading-[1] tracking-[-0.02em] md:mt-8 md:text-[clamp(2.6rem,3.8vw,3.8rem)]"
          >
            <span className="line-mask" data-observe="line">
              <span>
                <W>Também</W> <em className="italic"><ArcWord><W start={1}>tratamos.</W></ArcWord></em>
              </span>
            </span>
          </h3>
        <div data-observe className="mt-8 flex flex-col gap-8 md:mt-10 md:gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <ul aria-labelledby="tambem-title" className="flex flex-wrap gap-2">
              {alsoTreat.map((a) => (
                <li key={a} className="rounded-full border border-graphite/15 px-4 py-2 text-[0.88rem]">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <a
            href="/#contato"
            data-magnetic
            className="group inline-flex min-h-[3.5rem] shrink-0 items-center gap-4 self-start rounded-full border border-graphite/25 py-2 pl-7 pr-2 text-[0.95rem] transition-colors duration-500 hover:border-graphite hover:bg-graphite hover:text-porcelain md:self-auto"
          >
            Agendar avaliação
            <span className="grid h-10 w-10 place-items-center rounded-full bg-graphite text-porcelain transition-colors duration-500 group-hover:bg-porcelain group-hover:text-graphite">
              <Arrow />
            </span>
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}
