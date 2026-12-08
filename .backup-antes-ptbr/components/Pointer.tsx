"use client";

import { useEffect, useRef } from "react";

/**
 * Microinterações de desktop (só rato/trackpad, sem "reduzir movimento"):
 *  - anel que segue o cursor com atraso suave; encolhe sobre links/botões e
 *    mostra uma etiqueta em zonas com [data-cursor="Texto"] (ex.: "Arraste");
 *  - atração magnética leve em [data-magnetic] (máx. 8px, via `translate`,
 *    para não colidir com transform/scale das animações existentes).
 * O cursor nativo mantém-se. Em ecrãs táteis nada disto é ativado.
 * O ciclo rAF só corre enquanto há movimento — parado, custo zero.
 */
const INTERACTIVE = "a, button, [role='tab'], input[type='range'], label, summary";
const MAX_PULL = 8;

export function Pointer() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const text = label.current;
    if (!el || !text) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;

    let x = -100, y = -100, tx = -100, ty = -100;
    let raf = 0;
    let state = "";
    // ímanes ativos: alvo e posição atual do deslocamento
    const magnets = new Map<HTMLElement, { tx: number; ty: number; x: number; y: number }>();
    let current: HTMLElement | null = null;

    const setState = (next: string, word = "") => {
      if (next === state && text.textContent === word) return;
      state = next;
      el.dataset.state = next;
      text.textContent = word;
    };

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      let moving = Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1;
      magnets.forEach((m, node) => {
        m.x += (m.tx - m.x) * 0.18;
        m.y += (m.ty - m.y) * 0.18;
        const done = Math.abs(m.tx - m.x) < 0.05 && Math.abs(m.ty - m.y) < 0.05;
        if (done && m.tx === 0 && m.ty === 0) {
          node.style.translate = "";
          magnets.delete(node);
          return;
        }
        node.style.translate = `${m.x.toFixed(2)}px ${m.y.toFixed(2)}px`;
        if (!done) moving = true;
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const release = (node: HTMLElement | null) => {
      const m = node && magnets.get(node);
      if (m) { m.tx = 0; m.ty = 0; }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (el.dataset.visible !== "") {
        x = tx; y = ty;
        el.dataset.visible = "";
      }
      const target = e.target as Element | null;

      const zone = target?.closest<HTMLElement>("[data-cursor]");
      if (zone) setState("label", zone.dataset.cursor ?? "");
      else if (target?.closest(INTERACTIVE)) setState("link");
      else setState("");

      const mag = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (mag !== current) {
        release(current);
        current = mag;
      }
      if (mag) {
        const r = mag.getBoundingClientRect();
        const m = magnets.get(mag) ?? { tx: 0, ty: 0, x: 0, y: 0 };
        // posição relativa ao centro, descontando o deslocamento atual
        const dx = e.clientX - (r.left + r.width / 2 - m.x);
        const dy = e.clientY - (r.top + r.height / 2 - m.y);
        m.tx = Math.max(-MAX_PULL, Math.min(MAX_PULL, dx * 0.18));
        m.ty = Math.max(-MAX_PULL, Math.min(MAX_PULL, dy * 0.28));
        magnets.set(mag, m);
      }
      kick();
    };

    const onLeave = () => {
      delete el.dataset.visible;
      release(current);
      current = null;
      kick();
    };
    const onDown = () => (el.dataset.down = "");
    const onUp = () => delete el.dataset.down;

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      magnets.forEach((_, node) => (node.style.translate = ""));
    };
  }, []);

  return (
    <div ref={root} aria-hidden="true" className="pointer-ring">
      <span className="pointer-ring-shape">
        <span ref={label} className="pointer-ring-label" />
      </span>
    </div>
  );
}
