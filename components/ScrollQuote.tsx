"use client";

import { useEffect, useRef } from "react";

/**
 * Citação que "acende" palavra a palavra à medida que é lida (scroll).
 * Um listener passivo só enquanto a citação está visível; altera classes
 * apenas quando uma palavra muda de estado.
 */
export function ScrollQuote({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-qw]"));
    el.dataset.live = "";
    let lit = -1;
    let ticking = false;

    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      // 0 quando o topo da citação está a 85% do ecrã, 1 quando o fim chega a 45%
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.85 - vh * 0.45 + r.height)));
      const n = Math.round(p * spans.length);
      if (n === lit) return;
      spans.forEach((s, i) => s.toggleAttribute("data-on", i < n));
      lit = n;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else {
        window.removeEventListener("scroll", onScroll);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <p ref={ref} className={`scroll-quote ${className}`}>
      {words.map((w, i) => (
        <span key={i} data-qw>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
