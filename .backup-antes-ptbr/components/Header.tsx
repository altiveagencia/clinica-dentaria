"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArcMark } from "./ArcMark";
import { ArcDots } from "./ArcDots";
import { nav, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Estado do header ao fazer scroll — rAF + listener passivo (barato em low-end).
  // Histerese: decide por DISTÂNCIA ACUMULADA numa direção, não frame a frame. Assim os
  // micro-movimentos do toque (fim da inércia, efeito elástico do iOS, ajustes de leitura)
  // não fazem o cabeçalho piscar — só um scroll deliberado o esconde ou mostra.
  useEffect(() => {
    const HIDE_AFTER = 48; // px seguidos a descer
    const SHOW_AFTER = 72; // px seguidos a subir
    const TOP_ZONE = 160;
    let lastY = window.scrollY;
    let anchor = lastY; // onde começou o movimento na direção atual
    let dir = 0; // 1 = a descer, -1 = a subir
    let isHidden = false;
    let ticking = false;
    const setH = (v: boolean) => {
      if (v !== isHidden) {
        isHidden = v;
        setHidden(v);
      }
    };
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.min(Math.max(window.scrollY, 0), Math.max(max, 0)); // ignora o elástico
      setScrolled(y > 24);
      if (y < TOP_ZONE) {
        setH(false);
      } else {
        const d = y > lastY ? 1 : y < lastY ? -1 : 0;
        if (d && d !== dir) {
          dir = d;
          anchor = lastY;
        }
        if (dir === 1 && y - anchor > HIDE_AFTER) setH(true);
        else if (dir === -1 && anchor - y > SHOW_AFTER) setH(false);
      }
      lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Menu móvel: bloqueio de scroll, Escape, foco inicial e foco preso no painel
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && menuRef.current) {
        const items = menuRef.current.querySelectorAll<HTMLElement>("a,button");
        const f = items[0];
        const l = items[items.length - 1];
        if (e.shiftKey && document.activeElement === f) {
          e.preventDefault();
          (toggleRef.current ?? l).focus();
        } else if (!e.shiftKey && document.activeElement === l) {
          e.preventDefault();
          toggleRef.current?.focus();
        }
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && close(false);
    mq.addEventListener("change", onMq);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-graphite focus:px-4 focus:py-2 focus:text-porcelain"
      >
        Pular para o conteúdo
      </a>

      <header
        data-css-reveal="fade-only"
        data-header
        style={{ viewTransitionName: "site-header" }}
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-out-expo",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          solid ? "bg-porcelain/95 shadow-[0_1px_0_rgba(28,27,25,0.08)]" : "bg-transparent",
        ].join(" ")}
      >
        <div
          className={[
            "mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-[height] duration-500 ease-out-expo sm:px-8 lg:px-12",
            scrolled ? "h-16" : "h-16 lg:h-24",
          ].join(" ")}
        >
          {/* Marca: monograma "BT" em PROPOSTA (ver /marca) até validação do Dr. */}
          <a href="/#topo" className="group flex items-center gap-3" aria-label={`${site.name} — início`}>
            <ArcMark weight={3} className="h-9 w-9 text-graphite transition-transform duration-700 ease-out-expo group-hover:-translate-y-0.5" />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[1.28rem] tracking-[-0.01em]">{site.shortName}</span>
              <span className="mt-1 text-[0.72rem] font-medium uppercase tracking-[0.32em] text-taupe">
                Ortodontia
              </span>
            </span>
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-10 text-[0.86rem] text-ink">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline py-2">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/#contato"
              data-magnetic
              className="group hidden items-center gap-3 rounded-full border border-graphite/25 py-2.5 pl-5 pr-2.5 text-[0.84rem] transition-colors duration-500 hover:border-graphite hover:bg-graphite hover:text-porcelain sm:inline-flex"
            >
              Agendar avaliação
              <span className="grid h-7 w-7 place-items-center rounded-full bg-graphite text-porcelain transition-colors duration-500 group-hover:bg-porcelain group-hover:text-graphite">
                <Arrow />
              </span>
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-movel"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-graphite/20 lg:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-graphite transition-transform duration-500 ease-out-expo ${open ? "rotate-45" : "-translate-y-[3.5px]"}`}
              />
              <span
                className={`absolute h-px w-4 bg-graphite transition-transform duration-500 ease-out-expo ${open ? "-rotate-45" : "translate-y-[3.5px]"}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Menu móvel — ecrã inteiro, só transform/opacity */}
      <div
        id="menu-movel"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={[
          "fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-porcelain px-5 pb-8 pt-24 transition-[opacity,visibility] duration-500 sm:px-8 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        ].join(" ")}
      >
        <nav aria-label="Menu móvel" className="flex-1">
          <ol className="border-t border-graphite/10">
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-graphite/10">
                <a
                  href={item.href}
                  onClick={() => close(false)}
                  style={{ transitionDelay: open ? `${80 + i * 55}ms` : "0ms" }}
                  className={[
                    "flex items-baseline justify-between py-4 transition-transform duration-700 ease-out-expo",
                    open ? "translate-y-0" : "translate-y-full",
                  ].join(" ")}
                >
                  <span className="font-serif text-[2.4rem] leading-none tracking-[-0.02em]">{item.label}</span>
                  <span className="text-[0.7rem] tabular-nums tracking-[0.2em] text-taupe">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Assinatura: os pontos do arco alinham-se quando o menu abre */}
        <div data-aligned={open ? "" : undefined} className="pointer-events-none mb-8 mt-6 flex justify-center [@media(max-height:720px)]:hidden">
          <ArcDots className="w-44" />
        </div>

        <div
          className={`transition-[opacity,transform] delay-300 duration-700 ease-out-expo ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <div className="mb-4 flex items-center justify-between gap-4 text-[0.72rem] uppercase tracking-[0.28em] text-taupe">
            <span>
              {site.role} · {site.city}, {site.state}
            </span>
            <a href="/#diagnostico" onClick={() => close(false)} className="link-underline shrink-0 whitespace-nowrap normal-case tracking-normal text-[0.85rem] text-graphite">
              Diagnóstico guiado
            </a>
          </div>
          <a
            href="/#contato"
            onClick={() => close(false)}
            className="flex w-full items-center justify-between rounded-full bg-graphite py-3 pl-6 pr-3 text-porcelain"
          >
            Agendar avaliação
            <span className="grid h-9 w-9 place-items-center rounded-full bg-porcelain text-graphite">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    </>
  );
}

export function Arrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className}>
      <path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
