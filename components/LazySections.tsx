"use client";

import { useEffect } from "react";

/**
 * Par do `.cv-auto` (globals.css): as secções abaixo da dobra não são calculadas
 * no arranque — o maior custo em telemóveis. Para que nada salte depois:
 *  - links internos (#âncora): antes do salto, tudo passa a ser calculado
 *    (as alturas estimadas fariam o scroll parar no sítio errado);
 *  - em tempo livre, depois do carregamento, as secções são libertadas uma a uma
 *    (tarefas curtas), para o scroll e o "Ctrl+F" verem a página real.
 * Entrada com #âncora no endereço: o script de arranque (layout.tsx) já desliga tudo.
 */
export function LazySections() {
  useEffect(() => {
    const root = document.documentElement;
    const releaseAll = () => root.setAttribute("data-cv-off", "");

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']");
      if (!a) return;
      const url = new URL((a as HTMLAnchorElement).href, location.href);
      if (url.pathname === location.pathname && url.hash) releaseAll();
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", releaseAll);

    // Entrada com #âncora no endereço: o scroll nativo é suave e corre enquanto a página
    // ainda se monta — às vezes pára antes do destino (medido: ~1 em 3) ou nem arranca.
    // O site faz o salto (instantâneo) no load e confirma-o depois de o GSAP montar o
    // topo (~1,6 s), a não ser que o visitante já tenha mexido na página.
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    let touched = false;
    const touch = () => (touched = true);
    const jump = () => {
      if (!touched && target) target.scrollIntoView({ behavior: "instant", block: "start" });
    };
    let confirmTimer = 0;
    const onLoadJump = () => {
      jump();
      confirmTimer = window.setTimeout(jump, 2000);
    };
    if (target) {
      for (const ev of ["wheel", "touchstart", "keydown", "pointerdown"]) window.addEventListener(ev, touch, { passive: true, once: true });
      if (document.readyState === "complete") onLoadJump();
      else window.addEventListener("load", onLoadJump, { once: true });
    }

    // Libertação gradual em tempo livre (uma secção por tarefa)
    const idle: (cb: () => void) => number =
      "requestIdleCallback" in window
        ? (cb) => window.requestIdleCallback(cb, { timeout: 2000 })
        : (cb) => window.setTimeout(cb, 200);
    let timer = 0;
    let cancelled = false;
    const queue = [...document.querySelectorAll<HTMLElement>(".cv-auto")];
    const next = () => {
      if (cancelled || root.hasAttribute("data-cv-off")) return;
      const el = queue.shift();
      if (!el) return releaseAll();
      el.style.contentVisibility = "visible";
      idle(next);
    };
    const start = () => (timer = window.setTimeout(() => idle(next), 2500));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(confirmTimer);
      window.removeEventListener("load", onLoadJump);
      for (const ev of ["wheel", "touchstart", "keydown", "pointerdown"]) window.removeEventListener(ev, touch);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", releaseAll);
      window.removeEventListener("load", start);
    };
  }, []);
  return null;
}
