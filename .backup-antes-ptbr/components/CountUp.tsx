"use client";

import { useEffect, useRef } from "react";

const fmt = (n: number) => n.toLocaleString("pt-BR");

/**
 * Número que conta até ao valor quando entra no ecrã.
 * O HTML do servidor já traz o valor final (SEO, sem-JS, leitores de ecrã);
 * a animação escreve no DOM diretamente — sem re-renderizações React.
 */
export function CountUp({ to, prefix = "", suffix = "", duration = 1800 }: { to: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    el.textContent = `${prefix}${fmt(0)}${suffix}`;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(2, -10 * k); // expo.out
          el.textContent = `${prefix}${fmt(Math.round(to * (k === 1 ? 1 : eased)))}${suffix}`;
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, prefix, suffix, duration]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {prefix}
        {fmt(to)}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {fmt(to)}
        {suffix}
      </span>
    </>
  );
}
