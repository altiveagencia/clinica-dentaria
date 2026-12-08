"use client";

import { useEffect, useRef } from "react";
import { hasFinePointer, isLowEnd, prefersReducedMotion } from "@/lib/motion";
import { loadScrollTrigger } from "@/lib/gsap";

/**
 * Objetos flutuantes (braquete, alinhador, dente, anéis) com três camadas de movimento:
 *  1) scroll   — parallax por profundidade (GSAP ScrollTrigger, scrub)
 *  2) rato     — desvio suave no desktop (uma variável CSS --mx/--my no contentor)
 *  3) repouso  — flutuação lenta em CSS (desligada em telemóveis modestos)
 * Tudo em transform/opacity; SVG leve, sem filtros nem blur.
 */

type Kind = "bracket" | "aligner" | "tooth" | "ring" | "dot";
type Item = {
  kind: Kind;
  size: number;
  pos: React.CSSProperties;
  depth: number; // intensidade do parallax (px por viewport) e do rato
  rot?: number;
  dur?: number;
  mobile?: boolean; // visível no telemóvel
};

const SETS: Record<"hero" | "treatments", Item[]> = {
  hero: [
    { kind: "bracket", size: 70, pos: { left: "45%", top: "17%" }, depth: 140, rot: -12, dur: 7 },
    { kind: "tooth", size: 86, pos: { right: "1.5%", top: "58%" }, depth: 260, rot: 10, dur: 8.5 },
    { kind: "aligner", size: 132, pos: { left: "39%", bottom: "8%" }, depth: 200, rot: -8, dur: 9 },
    { kind: "ring", size: 44, pos: { left: "56%", top: "74%" }, depth: 90, dur: 6 },
    { kind: "dot", size: 14, pos: { left: "33%", top: "11%" }, depth: 60, dur: 5 },
    { kind: "dot", size: 10, pos: { right: "34%", top: "9%" }, depth: 110, dur: 6.5 },
    // telemóvel
    { kind: "tooth", size: 46, pos: { left: "3%", top: "31%" }, depth: 120, rot: 12, dur: 8, mobile: true },
    { kind: "bracket", size: 40, pos: { right: "3%", top: "11%" }, depth: 90, rot: -14, dur: 7, mobile: true },
    { kind: "dot", size: 10, pos: { left: "40%", top: "9%" }, depth: 60, dur: 5, mobile: true },
  ],
  treatments: [
    { kind: "aligner", size: 150, pos: { left: "-3%", top: "46%" }, depth: 220, rot: 10, dur: 9 },
    { kind: "tooth", size: 70, pos: { right: "3%", bottom: "16%" }, depth: 240, rot: -10, dur: 8 },
    { kind: "ring", size: 56, pos: { left: "30%", top: "8%" }, depth: 100, dur: 6.5 },
  ],
};

function Shape({ kind, uid }: { kind: Kind; uid: string }) {
  switch (kind) {
    case "bracket":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id={`fl-metal-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fbfcfd" />
              <stop offset="0.5" stopColor="#c7ccd2" />
              <stop offset="1" stopColor="#8e959d" />
            </linearGradient>
          </defs>
          <rect x="6" y="14" width="52" height="36" rx="8" fill="#e8e3dc" opacity="0.7" transform="translate(3 5)" />
          <rect x="6" y="10" width="52" height="40" rx="8" fill={`url(#fl-metal-${uid})`} stroke="#8d939b" />
          <rect x="10" y="23" width="44" height="14" rx="3" fill="#a5abb3" />
          <rect x="4" y="27" width="56" height="6" rx="3" fill="#d9dde1" stroke="#9aa1a9" strokeWidth="0.8" />
          <rect x="12" y="14" width="16" height="3" rx="1.5" fill="#fff" opacity="0.9" />
        </svg>
      );
    case "aligner":
      return (
        <svg viewBox="0 0 140 90" className="h-full w-full">
          <path
            d="M10 20 C10 70 40 84 70 84 C100 84 130 70 130 20 L116 20 C116 58 96 70 70 70 C44 70 24 58 24 20 Z"
            fill="rgba(226,238,246,0.55)"
            stroke="rgba(130,155,175,0.6)"
            strokeWidth="1.4"
          />
          <path d="M18 30 C22 62 44 74 70 76" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
          {[30, 44, 58, 70, 82, 96, 110].map((x, i) => (
            <path key={i} d={`M${x} ${i === 3 ? 70 : 64 + Math.abs(3 - i) * -3} v8`} stroke="rgba(130,155,175,0.35)" strokeWidth="1" />
          ))}
        </svg>
      );
    case "tooth":
      return (
        <svg viewBox="0 0 64 80" className="h-full w-full">
          <defs>
            <linearGradient id={`fl-tooth-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.6" stopColor="#f6f0e6" />
              <stop offset="1" stopColor="#e7dccd" />
            </linearGradient>
          </defs>
          <path
            d="M12 8 C22 2 42 2 52 8 C60 13 60 30 55 42 C52 50 51 62 48 72 C46 78 40 78 38 70 C36 61 35 54 32 54 C29 54 28 61 26 70 C24 78 18 78 16 72 C13 62 12 50 9 42 C4 30 4 13 12 8 Z"
            fill={`url(#fl-tooth-${uid})`}
            stroke="#d8cdbf"
          />
          <path d="M18 14 C16 22 17 30 20 36" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "ring":
      return (
        <svg viewBox="0 0 40 40" className="h-full w-full">
          <circle cx="20" cy="20" r="17" fill="none" stroke="var(--color-champagne)" strokeWidth="1.2" />
          <circle cx="20" cy="3" r="2.6" fill="var(--color-champagne)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 10 10" className="h-full w-full">
          <circle cx="5" cy="5" r="4.2" fill="var(--color-porcelain)" stroke="var(--color-champagne)" strokeWidth="1" />
        </svg>
      );
  }
}

export function Floaters({ set }: { set: "hero" | "treatments" }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const low = isLowEnd();
    if (low) el.dataset.static = "";

    // Rato (desktop): uma variável CSS para todos os objetos, atualizada no máximo 1×/frame
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3));
        el.style.setProperty("--my", ((e.clientY / innerHeight - 0.5) * 2).toFixed(3));
      });
    };
    if (hasFinePointer() && !low) window.addEventListener("pointermove", onMove, { passive: true });

    // A flutuação contínua (CSS) só corre com a secção à vista: fora do ecrã fica em pausa
    // e deixa a thread principal livre (os keyframes com rotação usam variáveis → não vão
    // para o compositor). O efeito mantém-se igual quando está visível.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) delete el.dataset.off;
      else el.dataset.off = "";
    });
    io.observe(el.parentElement ?? el);

    // Scroll: parallax por profundidade. O GSAP só é pedido quando a secção está a
    // menos de um ecrã de distância — nada disto pesa no arranque da página.
    let revert: (() => void) | undefined;
    let cancelled = false;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        setupParallax();
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(el.parentElement ?? el);
    const setupParallax = () => loadScrollTrigger().then(({ gsap }) => {
      if (cancelled) return;
      const section = el.parentElement ?? el;
      const ctx = gsap.context(() => {
        el.querySelectorAll<HTMLElement>("[data-depth]").forEach((node) => {
          const depth = Number(node.dataset.depth);
          gsap.fromTo(
            node,
            { y: set === "hero" ? 0 : depth * 0.5 },
            {
              y: -depth,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: set === "hero" ? "top top" : "top bottom",
                end: "bottom top",
                scrub: low ? true : 0.8,
              },
            },
          );
        });
      }, el);
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      io.disconnect();
      near.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      revert?.();
    };
  }, [set]);

  return (
    <div ref={root} aria-hidden="true" data-floaters data-off="" className="floaters pointer-events-none absolute inset-0 z-0">
      {SETS[set].map((it, i) => (
        <div
          key={i}
          data-depth={it.depth}
          className={["floater absolute", it.mobile ? "md:hidden" : "hidden md:block"].join(" ")}
          style={{ ...it.pos, width: it.size, height: it.size, "--i": i } as React.CSSProperties}
        >
          <div className="floater-mouse h-full w-full" style={{ "--depth": it.depth / 12 } as React.CSSProperties}>
            <div
              className="floater-idle h-full w-full"
              style={
                {
                  "--r0": `${(it.rot ?? 0) - 5}deg`,
                  "--r1": `${(it.rot ?? 0) + 5}deg`,
                  "--dur": `${it.dur ?? 7}s`,
                  transform: `rotate(${it.rot ?? 0}deg)`,
                } as React.CSSProperties
              }
            >
              <Shape kind={it.kind} uid={`${set}-${i}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
