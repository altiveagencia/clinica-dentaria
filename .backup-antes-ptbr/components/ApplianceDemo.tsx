"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ApplianceKind } from "@/lib/content";
import { ApplianceModel } from "./ApplianceModel";

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Simulador de um aparelho: o modelo entra desalinhado e alinha-se quando fica visível;
 * o slider "Antes → Depois" deixa o visitante controlar o alinhamento.
 * Na contenção, um interruptor mostra o que acontece sem ela.
 * Remontar com `key` (troca de aparelho) repete a animação de alinhamento.
 * Usado na página inicial (Treatments) e nas páginas de cada tratamento.
 */
export function ApplianceDemo({ kind, title }: { kind: ApplianceKind; title: string }) {
  const [retainerOn, setRetainerOn] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const raf = useRef(0);
  const pRef = useRef(1);
  const isRetainer = kind === "retainer";

  const setP = useCallback((p: number) => {
    pRef.current = p;
    stage.current?.style.setProperty("--p", p.toFixed(4));
    if (range.current) {
      range.current.value = String(Math.round(p * 100));
      range.current.style.setProperty("--fill", `${p * 100}%`);
      range.current.setAttribute("aria-valuetext", `${Math.round(p * 100)}% alinhado`);
    }
  }, []);

  const animateTo = useCallback(
    (to: number, from = pRef.current, dur = 1600) => {
      cancelAnimationFrame(raf.current);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setP(to);
        return;
      }
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / dur);
        setP(from + (to - from) * easeInOut(k));
        if (k < 1) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    },
    [setP],
  );

  // Entra desalinhado e alinha-se ao ficar visível (imediato se já estiver no ecrã)
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    setP(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        animateTo(1, 0, 1700);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [animateTo, setP]);

  function toggleRetainer(on: boolean) {
    setRetainerOn(on);
    animateTo(on ? 1 : 0.35, pRef.current, 1400);
  }

  return (
    <>
      <div
        ref={stage}
        data-retainer={isRetainer && !retainerOn ? "off" : "on"}
        data-cursor="Arraste"
        className="model-stage relative mx-auto max-w-[620px]"
      >
        <div className="model-enter aspect-[16/11] sm:aspect-[640/300]">
          <ApplianceModel kind={kind} title={title} />
        </div>
      </div>

      <div className="relative mx-auto mt-6 max-w-[520px]">
        {isRetainer ? (
          <div className="flex flex-col items-center gap-3">
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-taupe" id={`ret-label-${kind}`}>
              Simular o pós-tratamento
            </p>
            <div role="radiogroup" aria-labelledby={`ret-label-${kind}`} className="inline-flex rounded-full border border-graphite/20 p-1">
              {[
                { on: true, label: "Com contenção" },
                { on: false, label: "Sem contenção" },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  role="radio"
                  aria-checked={retainerOn === o.on}
                  onClick={() => toggleRetainer(o.on)}
                  className={[
                    "min-h-[2.5rem] rounded-full px-5 text-[0.88rem] transition-colors duration-500",
                    retainerOn === o.on ? "bg-graphite text-porcelain" : "text-graphite",
                  ].join(" ")}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <p className="text-center text-[0.85rem] text-taupe" aria-live="polite">
              {retainerOn
                ? "Os dentes mantêm-se na posição planejada."
                : "Sem contenção, os dentes tendem a voltar à posição anterior."}
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between text-[0.72rem] uppercase tracking-[0.24em] text-taupe">
              <span>Antes</span>
              <span className="hidden sm:inline">Arraste para alinhar</span>
              <span>Depois</span>
            </div>
            <input
              ref={range}
              type="range"
              min={0}
              max={100}
              defaultValue={100}
              aria-label="Simular o alinhamento dos dentes"
              onPointerDown={() => cancelAnimationFrame(raf.current)}
              onInput={(e) => {
                cancelAnimationFrame(raf.current);
                setP(Number(e.currentTarget.value) / 100);
              }}
              className="align-range"
            />
          </div>
        )}
      </div>
    </>
  );
}
