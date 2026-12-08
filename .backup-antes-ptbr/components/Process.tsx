"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";

/**
 * 03 — Processo: momento-assinatura "O Arco".
 * 13 pontos começam desalinhados e assentam no arco à medida que o
 * visitante percorre as etapas. CSS sticky + um único ScrollTrigger (scrub).
 */
const CX = 200;
const CY = 210;
const R = 170;
const DOTS = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI + (i / 12) * Math.PI;
  // Desalinhamento determinístico (sem Math.random → sem divergência SSR)
  const s = Math.sin(i * 12.9898) * 43758.5453;
  const r1 = s - Math.floor(s);
  const s2 = Math.sin(i * 78.233) * 12345.6789;
  const r2 = s2 - Math.floor(s2);
  return {
    cx: +(CX + Math.cos(a) * R).toFixed(2),
    cy: +(CY + Math.sin(a) * R).toFixed(2),
    dx: Math.round((r1 - 0.5) * 70),
    dy: Math.round((r2 - 0.2) * 60),
  };
});

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Etapa ativa — IntersectionObserver (barato)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-step]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-step")));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  // Pontos que se alinham com o scroll
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const dots = gsap.utils.toArray<SVGCircleElement>("[data-dot]", el);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el.querySelector("[data-steps]"),
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        });
        tl.fromTo(
          dots,
          {
            x: (i: number) => DOTS[i].dx,
            y: (i: number) => DOTS[i].dy,
            opacity: 0.35,
          },
          { x: 0, y: 0, opacity: 1, ease: "power2.inOut", duration: 1, stagger: { each: 0.06, from: "edges" } },
          0,
        ).fromTo(
          el.querySelector("[data-progress]"),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: "none", duration: 1.72 },
          0,
        );
      }, el);
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={root}
      id="processo"
      aria-labelledby="processo-title"
      className="relative border-t border-graphite/10 px-5 py-14 sm:px-8 md:py-32 lg:px-12 lg:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] gap-x-8 md:grid-cols-12">
        <div className="md:col-span-12">
          <SectionLabel index="04">Processo</SectionLabel>
          <h2
            id="processo-title"
            className="mt-8 max-w-[14ch] font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.6rem)]"
          >
            <span className="line-mask" data-observe="line">
              <span><W>Do desalinhado</W></span>
            </span>
            <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
              <span>
                <W>ao</W> <em className="italic"><ArcWord><W start={1}>alinhado.</W></ArcWord></em>
              </span>
            </span>
          </h2>
        </div>

        {/* Arco fixo enquanto as etapas passam */}
        <div className="sticky top-16 z-10 -mx-5 mt-10 bg-porcelain px-5 pb-4 pt-6 sm:-mx-8 sm:px-8 md:top-[18vh] md:col-span-6 md:mx-0 md:mt-16 md:self-start md:bg-transparent md:px-0 md:pb-0">
          <div className="relative mx-auto max-w-[520px]">
            <svg viewBox="0 0 400 230" className="w-full overflow-visible" aria-hidden="true" fill="none">
              <path d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}`} stroke="rgba(28,27,25,.12)" strokeWidth="1" />
              <path
                data-progress
                d={`M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}`}
                pathLength={1}
                strokeDasharray="1"
                stroke="var(--color-champagne)"
                strokeWidth="1.5"
              />
              {DOTS.map((d, i) => (
                <circle
                  key={i}
                  data-dot
                  cx={d.cx}
                  cy={d.cy}
                  r={i === 6 ? 7 : 5}
                  fill={i === 6 ? "var(--color-graphite)" : "var(--color-porcelain)"}
                  stroke="var(--color-champagne)"
                  strokeWidth="1.2"
                />
              ))}
            </svg>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center">
              <p aria-hidden="true" className="font-serif text-[clamp(3rem,12vw,5.5rem)] leading-none tabular-nums">
                {String(active + 1).padStart(2, "0")}
                <span className="text-[0.4em] text-taupe"> / {String(steps.length).padStart(2, "0")}</span>
              </p>
              <p className="mt-1 text-[0.7rem] uppercase tracking-[0.3em] text-taupe" aria-live="polite">
                {steps[active].title}
              </p>
            </div>
          </div>
        </div>

        <ol data-steps className="relative mt-6 md:col-span-5 md:col-start-8 md:mt-16">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-step={i}
              aria-current={active === i ? "step" : undefined}
              className="relative flex min-h-[30svh] flex-col justify-center border-t border-graphite/12 py-8 md:min-h-[62vh] md:py-10"
            >
              {/* Indicador da etapa ativa — só transform */}
              <span
                aria-hidden="true"
                className={[
                  "absolute -top-px left-0 h-px w-full origin-left bg-graphite transition-transform duration-1000 ease-out-expo",
                  active === i ? "scale-x-100" : "scale-x-0",
                ].join(" ")}
              />
              <span className="text-[0.72rem] tabular-nums tracking-[0.2em] text-taupe">
                Etapa {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[2.1rem] md:mt-4 leading-none tracking-[-0.015em] md:text-[3.2rem]">{s.title}</h3>
              <p className="mt-4 md:mt-5 max-w-[30rem] leading-relaxed text-ink">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
