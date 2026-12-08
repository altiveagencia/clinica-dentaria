"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

type Props = {
  id: number;
  /** Faz um varrimento de demonstração quando o comparador entra no ecrã. */
  intro?: boolean;
};

const clamp = (v: number) => Math.min(100, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Comparador antes/depois.
 * - Arrastar (rato ou dedo) em qualquer ponto da imagem; `touch-action: pan-y`
 *   mantém o scroll vertical da página no telemóvel.
 * - Um <input type="range"> real dá teclado e leitores de ecrã.
 * - A posição vive numa variável CSS (--p): arrastar não re-renderiza o React.
 */
export function BeforeAfter({ id, intro = false }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const raf = useRef(0);

  const set = useCallback((p: number) => {
    const v = clamp(p);
    stage.current?.style.setProperty("--p", v.toFixed(2));
    if (range.current) {
      range.current.value = String(Math.round(v));
      range.current.setAttribute("aria-valuetext", `${Math.round(v)}% antes, ${100 - Math.round(v)}% depois`);
    }
  }, []);

  /** Pequena animação da posição (sem bibliotecas). */
  const tween = useCallback(
    (keys: number[], duration: number) => {
      cancelAnimationFrame(raf.current);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        set(keys[keys.length - 1]);
        return;
      }
      const start = performance.now();
      const seg = keys.length - 1;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const f = t * seg;
        const i = Math.min(seg - 1, Math.floor(f));
        const local = easeInOut(f - i);
        set(keys[i] + (keys[i + 1] - keys[i]) * local);
        if (t < 1) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    },
    [set],
  );

  // Troca de caso: a cortina abre do "antes" para o meio
  useEffect(() => {
    if (!intro) tween([100, 50], 900);
    return () => cancelAnimationFrame(raf.current);
  }, [id, intro, tween]);

  // Primeira vez no ecrã: varrimento que ensina o gesto
  useEffect(() => {
    if (!intro) return;
    const el = stage.current;
    if (!el || !("IntersectionObserver" in window)) return;
    set(100);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        tween([100, 18, 72, 50], 2200);
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [intro, set, tween]);

  function fromPointer(e: React.PointerEvent) {
    const r = stage.current!.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  }

  return (
    <div
      ref={stage}
      data-cursor="Arraste"
      className="ba-stage group relative aspect-[3/2] w-full cursor-ew-resize select-none overflow-hidden bg-[#141312] [touch-action:pan-y]"
      style={{ "--p": 50 } as React.CSSProperties}
      onPointerDown={(e) => {
        cancelAnimationFrame(raf.current);
        e.currentTarget.setPointerCapture(e.pointerId);
        fromPointer(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e);
      }}
    >
      {/* Depois: base */}
      <Image
        src={`/images/casos/ed/caso${id}-depois.jpg`}
        alt={`Caso ${id}, depois do tratamento ortodôntico.`}
        fill
        sizes="(min-width: 1024px) 62vw, 100vw"
        quality={70}
        draggable={false}
        className="object-cover"
      />
      {/* Antes: por cima, recortado até à alça */}
      <div className="ba-before absolute inset-0">
        <Image
          src={`/images/casos/ed/caso${id}-antes.jpg`}
          alt={`Caso ${id}, antes do tratamento ortodôntico.`}
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          quality={70}
          draggable={false}
          className="object-cover"
        />
      </div>

      {/* Etiquetas — desvanecem quando o lado correspondente fica pequeno */}
      <span className="ba-label-before pointer-events-none absolute left-3 top-3 rounded-full bg-graphite/70 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.26em] text-porcelain md:left-5 md:top-5">
        Antes
      </span>
      <span className="ba-label-after pointer-events-none absolute right-3 top-3 rounded-full bg-porcelain/90 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.26em] text-graphite md:right-5 md:top-5">
        Depois
      </span>

      <input
        ref={range}
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        aria-label={`Comparar antes e depois do caso ${id}`}
        onChange={(e) => {
          cancelAnimationFrame(raf.current);
          set(Number(e.target.value));
        }}
        className="sr-only"
      />

      {/* Alça */}
      <div aria-hidden="true" className="ba-handle pointer-events-none absolute inset-y-0 w-px bg-porcelain/90">
        <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-porcelain/60 bg-graphite/55 text-porcelain transition-transform duration-500 ease-out-expo group-active:scale-90">
          <svg viewBox="0 0 28 12" className="w-7" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M6 1 1 6l5 5M22 1l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  );
}
