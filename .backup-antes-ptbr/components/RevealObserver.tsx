"use client";

import { useEffect } from "react";

/**
 * Um único IntersectionObserver para todas as revelações ao scroll
 * (`[data-observe]`). Transições em CSS (transform/opacity) — custo
 * mínimo em telemóveis modestos; cada elemento é observado uma vez.
 */
export function RevealObserver() {
  useEffect(() => {
    // Páginas sem a hero animada: o fallback de 2,5 s (layout.tsx) não deve cortar as revelações
    if (!document.querySelector("[data-pin-wrap]")) window.__heroAnimated = true;
    const els = document.querySelectorAll<HTMLElement>("[data-observe]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
