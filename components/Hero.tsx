"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArcGraphic } from "./ArcGraphic";
import { Arrow } from "./Header";
import { site } from "@/lib/site";
import heroImg from "@/public/images/dr-blancard-consultorio.jpg";
import { CountUp } from "./CountUp";
import { ArcWord } from "./ArcWord";
import { loadScrollTrigger } from "@/lib/gsap";

declare global {
  interface Window {
    __heroAnimated?: boolean;
  }
}

const HEADLINE = ["O alinhamento", "certo muda"];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    window.__heroAnimated = true;

    // Dispositivos modestos: entrada mais simples e sem parallax
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEnd = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 2;

    let cleanupScroll: (() => void) | undefined;
    let cancelled = false;
    // Cede a vez ao navegador entre blocos de trabalho (sem tarefas longas)
    const yieldToMain = () => new Promise<void>((r) => setTimeout(r, 0));

    // Barra do navegador acompanha o topo "à noite": theme-color (Chrome/Android e Safari
    // antigos) + fundo da página (o Safari recente tinge a barra a partir dele). Só escreve
    // quando o estado muda — nada corre a cada frame.
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const dayColor = meta?.content ?? "#f5f1ec";
    let night = false;
    const setNight = (v: boolean) => {
      if (v === night) return;
      night = v;
      document.documentElement.toggleAttribute("data-hero-night", v);
      meta?.setAttribute("content", v ? "#1c1b19" : dayColor);
    };

    // A entrada (arco, pontos, detalhes) é CSS puro — ver "Entrada da hero" em globals.css.
    // O GSAP só é pedido depois dela, para a transição de scroll: zero JS de animação no arranque.
    const start = window.setTimeout(async () => {
      const { gsap } = await loadScrollTrigger();
      if (cancelled) return;
      await yieldToMain();
      if (cancelled) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      // ── Transição-assinatura (todos os ecrãs) ──
      // A hero fica fixa; o fundo passa a grafite, o arco abre-se em retângulo,
      // o título afasta-se e sobe uma frase. Só opacity/transform + um raio:
      // barato o suficiente para telemóveis de entrada (sem suavização extra).
      mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (c) => {
        const desktop = Boolean(c.conditions?.desktop);
        const col = el.querySelector<HTMLElement>("[data-frame-col]")!;
        const inner = el.querySelector<HTMLElement>("[data-css-reveal='frame']")!;
        const frame = el.querySelector<HTMLElement>("[data-parallax-frame]")!;
        const quoteBox = el.querySelector<HTMLElement>("[data-quote-box]")!;

        // Telemóvel/tablet: no fim da transição a foto fica CENTRADA e o maior possível
        // entre o topo e a frase (sem faixas vazias). Medido no layout real (offsets, sem
        // transforms) e recalculado em cada refresh — serve a qualquer tamanho de ecrã.
        const offsetIn = (n: HTMLElement) => {
          let x = 0;
          let y = 0;
          for (let c: HTMLElement | null = n; c && c !== el; c = c.offsetParent as HTMLElement | null) {
            x += c.offsetLeft;
            y += c.offsetTop;
          }
          return { x, y };
        };
        const fit = () => {
          const W = el.clientWidth;
          const top = 64; // abaixo da zona do cabeçalho
          const bottom = offsetIn(quoteBox).y - 28; // respiro até à frase
          const fw = frame.offsetWidth;
          const fh = frame.offsetHeight;
          const o = offsetIn(frame);
          const s = Math.max(1, Math.min((bottom - top) / fh, (W - 48) / fw, 1.4));
          // encostada à frase (a base da foto fica a 28 px do texto)
          return { s, x: W / 2 - (o.x + fw / 2), y: bottom - (fh * s) / 2 - (o.y + fh / 2) };
        };
        let f = { s: 1, x: 0, y: 0 };
        const tlx = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: desktop ? "+=130%" : "+=95%",
            pin: true,
            // espaçador próprio (já é o pai): sem mover a secção no DOM,
            // o que reiniciaria as animações CSS da entrada
            pinSpacer: wrap.current ?? undefined,
            scrub: lowEnd ? true : 0.6,
            anticipatePin: 1,
            refreshPriority: 1, // pin no topo: recalculado antes dos gatilhos abaixo
            invalidateOnRefresh: true, // a posição final da foto depende do ecrã
            // Barra do navegador (Safari/Chrome) escura enquanto o topo está "à noite"
            onUpdate: (self) => setNight(self.isActive && self.progress > 0.2),
            onLeave: () => setNight(false),
            onLeaveBack: () => setNight(false),
          },
        });
        tlx
          .set(col, { zIndex: 30 }, 0)
          .to(q("[data-parallax-text]"), { y: desktop ? -90 : -60, opacity: 0, duration: 0.35 }, 0)
          .to(q("[data-hero-sign], [data-floaters], [data-scroll-cue], [data-hero-vlabel], [data-hero-fade]"), { opacity: 0, duration: 0.25 }, 0)
          .to(q("[data-hero-arcs]"), { opacity: 0, duration: 0.2 }, 0.02)
          .to(q("[data-hero-night]"), { opacity: 1, duration: 0.4 }, 0.1)
          // valor de partida explícito: ler a variável CSS no refresh dava 0 (arco perdido no topo)
          .fromTo(inner, { "--rr": 1 }, { "--rr": 0.06, duration: 0.55, ease: "power2.inOut" }, 0.12)
          .to(
            frame,
            desktop
              ? { scale: 0.94, duration: 0.6 }
              : { scale: () => (f = fit()).s, x: () => f.x, y: () => f.y, duration: 0.6 },
            0.12,
          )
          .to(q("[data-hero-shade]"), { opacity: desktop ? 0.35 : 0.15, duration: 0.35 }, 0.32)
          .fromTo(
            q("[data-hero-quote] [data-line]"),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.22, stagger: 0.07, ease: "power2.out" },
            0.62,
          )
          .to({}, { duration: 0.1 });
        gsap.set(q("[data-hero-quote]"), { opacity: 1 });
        return () => {
          gsap.set(q("[data-hero-quote]"), { opacity: 0 });
          setNight(false);
        };
      });

      // Sem refresh() explícito: o ScrollTrigger já agenda o seu, e os outros gatilhos
      // (flutuantes) só são criados mais tarde, com o espaçador do pin já na página.
      cleanupScroll = () => mm.revert();
    }, 1600);

    return () => {
      cancelled = true;
      window.clearTimeout(start);
      cleanupScroll?.();
    };
  }, []);

  return (
    <div ref={wrap} data-pin-wrap>
    <section
      ref={root}
      id="topo"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      {/* Luz ambiente — gradiente estático, sem blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 70% at 78% 35%, #fbf8f4 0%, rgba(251,248,244,0) 60%), linear-gradient(180deg, #f5f1ec 0%, #efe9e1 100%)",
        }}
      />

      {/* Noite: o fundo passa a grafite durante a transição */}
      <div data-hero-night aria-hidden="true" className="pointer-events-none absolute inset-0 z-[25] bg-graphite opacity-0" />

      <div className="mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 px-5 pb-10 pt-20 sm:px-8 md:grid-cols-12 md:gap-x-6 md:pt-32 lg:gap-x-8 lg:px-12 lg:pb-12 lg:pt-28">
        {/* ——— Moldura em arco ——— */}
        <div data-frame-col className="relative md:order-2 md:col-span-5 md:col-start-8 md:self-center lg:self-end">
          <div
            data-parallax-frame
            className="relative [container-type:inline-size] ml-auto mr-7 h-[42svh] max-h-[460px] min-h-[280px] aspect-[500/720] md:mr-[12%] md:h-auto md:max-h-none md:min-h-0 md:w-[88%] lg:mr-[6%] lg:h-[min(76svh,800px)] lg:w-auto"
          >
            <div data-hero-arcs>
              <ArcGraphic className="pointer-events-none absolute z-10 overflow-visible" />
            </div>
            <div
              data-css-reveal="frame"
              className="absolute inset-0 overflow-hidden rounded-t-full bg-sand"
              // raio = metade da largura (cqw); --rr anima 1 → 0 na transição
              style={{
                "--rr": 1,
                borderTopLeftRadius: "calc(var(--rr, 1) * 50cqw)",
                borderTopRightRadius: "calc(var(--rr, 1) * 50cqw)",
              } as React.CSSProperties}
            >
              <Image
                data-hero-img
                src={heroImg}
                alt="Dr. Blancard Torres Filho, ortodontista, sorrindo à mesa do consultório, de jaleco claro e lupas de aumento."
                placeholder="blur"
                preload
                quality={75}
                sizes="(min-width: 768px) 36vw, 62vw"
                className="h-full w-full object-cover object-[50%_20%]"
              />
              {/* Escurecimento usado na transição cinematográfica (desktop) */}
              <div data-hero-shade aria-hidden="true" className="absolute inset-0 bg-graphite opacity-0" />
              {/* Mobile: a base da foto funde-se com o fundo para o título sobreposto respirar */}
              <div
                aria-hidden="true"
                data-hero-fade
                className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-porcelain via-porcelain/40 to-transparent md:hidden"
              />
            </div>
            {/* Assinatura do profissional (desktop) */}
            <p
              data-reveal="fade"
              data-hero-sign
              style={{ "--ri": 0 } as React.CSSProperties}
              className="absolute -left-10 bottom-[12%] z-20 hidden bg-porcelain px-5 py-4 shadow-[0_18px_40px_-24px_rgba(28,27,25,0.45)] md:block lg:-left-16"
            >
              <span className="block font-serif text-[1.35rem] leading-tight">Dr. {site.name}</span>
              <span className="mt-1 block text-[0.72rem] uppercase tracking-[0.24em] text-taupe">
                Especialista e Mestre em Ortodontia
              </span>
            </p>
          </div>

          {/* Etiqueta vertical (mobile) */}
          <p
            data-reveal="fade"
            data-hero-vlabel
            style={{ "--ri": 1 } as React.CSSProperties}
            className="absolute left-0 top-3 rotate-180 text-[0.72rem] uppercase tracking-[0.28em] text-taupe [writing-mode:vertical-rl] md:hidden"
          >
            {site.cro} · {site.city}
          </p>
        </div>

        {/* ——— Texto ——— */}
        <div
          data-parallax-text
          // z-35: sempre acima da coluna da foto (que sobe para z-30 na transição;
          // no iPhone 1px de scroll elástico basta para isso acontecer à entrada)
          className="relative z-[35] -mt-12 flex flex-col sm:-mt-16 md:order-1 md:col-span-7 md:mt-0 md:justify-center md:pb-[6vh] lg:pb-[5vh]"
        >
          <p
            data-css-reveal="fade"
            style={{ "--d": "60ms" } as React.CSSProperties}
            className="mb-7 hidden items-center gap-4 text-[0.7rem] font-medium uppercase tracking-[0.32em] text-taupe md:flex"
          >
            <span aria-hidden="true" className="h-px w-10 bg-champagne" />
            Ortodontia especializada · {site.city}, {site.state}
          </p>

          <h1
            id="hero-title"
            className="font-serif text-[clamp(3.1rem,13.5vw,4.6rem)] leading-[0.94] tracking-[-0.025em] text-graphite md:text-[clamp(3.6rem,min(7.4vw,12.5svh),8.4rem)] md:leading-[0.9]"
          >
            {HEADLINE.map((line, i) => (
              <span key={line} className="line-mask" data-css-reveal="line" style={{ "--i": i } as React.CSSProperties}>
                <span>{line}</span>
              </span>
            ))}
            <span className="line-mask" data-css-reveal="line" style={{ "--i": 2 } as React.CSSProperties}>
              <span>
                <em className="pr-[0.02em] italic"><ArcWord>tudo</ArcWord></em>
                <span className="text-champagne">.</span>
              </span>
            </span>
          </h1>

          <p
            data-css-reveal="fade"
            className="mt-6 max-w-[26rem] text-[1rem] leading-relaxed text-ink/85 lg:mt-8 lg:max-w-[34rem] lg:text-[1.08rem]"
          >
            Diagnóstico preciso, com exames realizados na própria clínica, e um planejamento
            individualizado para alinhar o seu sorriso ou corrigir a sua mordida.
          </p>

          <div
            data-css-reveal="fade"
            style={{ "--d": "480ms" } as React.CSSProperties}
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-11"
          >
            <a
              href="#contato"
              data-hero-cta
              data-magnetic
              className="group inline-flex min-h-[3.5rem] items-center gap-4 rounded-full bg-graphite py-2 pl-7 pr-2 text-[0.95rem] text-porcelain transition-[background-color,transform] duration-500 ease-out-expo hover:bg-ink active:scale-[0.98]"
            >
              Agendar avaliação
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-porcelain text-graphite">
                <span className="flex w-10 -translate-x-5 justify-around transition-transform duration-500 ease-out-expo group-hover:translate-x-5">
                  <Arrow />
                  <Arrow />
                </span>
              </span>
            </a>

            <a
              href="#clinica"
              className="group inline-flex min-h-[2.75rem] items-center gap-3 text-[0.92rem] text-graphite"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full border border-graphite/25 transition-colors duration-500 group-hover:border-graphite">
                <Arrow className="h-3 w-3 rotate-90 transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
              </span>
              <span className="link-underline">Conhecer a clínica</span>
            </a>
          </div>

          {/* Faixa de credenciais — dados do site oficial */}
          <dl
            data-css-reveal="fade"
            style={{ "--d": "600ms" } as React.CSSProperties}
            className="mt-12 grid grid-cols-3 border-t border-graphite/10 pt-5 text-[0.78rem] lg:mt-[7svh] lg:max-w-[36rem]"
          >
            {[
              { k: "Experiência", v: <><CountUp to={site.stats.years} prefix="+" /> anos</> },
              { k: "Casos tratados", v: <CountUp to={site.stats.cases} prefix="+" /> },
              { k: "Registro", v: <>{site.cro}</> },
            ].map((item, i) => (
              <div key={item.k} className={i > 0 ? "border-l border-graphite/10 pl-4" : "pr-4"}>
                <dt className="mb-1.5 text-[0.72rem] uppercase tracking-[0.24em] text-taupe">{item.k}</dt>
                <dd className="font-serif text-[1.3rem] leading-none text-graphite md:text-[1.55rem]">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Indicador de scroll (desktop) */}
      <a
        href="#sobre"
        data-reveal="fade"
        data-scroll-cue
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.72rem] uppercase tracking-[0.3em] text-taupe min-[1360px]:flex"
      >
        Descubra
        <span aria-hidden="true" className="block h-12 w-px overflow-hidden bg-graphite/10">
          <span className="scroll-cue block h-full w-full bg-graphite" />
        </span>
      </a>
      {/* Frase da transição (decorativa — o conteúdo repete-se nas secções) */}
      <div
        data-hero-quote
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[100svh] items-end px-5 pb-[8svh] opacity-0 sm:px-8 lg:px-12 lg:pb-[14vh]"
      >
        <div data-quote-box className="mx-auto w-full max-w-[1440px] text-porcelain [text-shadow:0_2px_24px_rgba(28,27,25,0.45)] lg:[&>p]:max-w-[60%]">
          {/* 2–3 palavras por linha: grande no telemóvel (~48 px num iPhone) */}
          {["Cada sorriso", "começa com um", "diagnóstico."].map((l) => (
            <p key={l} data-line className="font-serif text-[clamp(2.6rem,12.4vw,4.2rem)] leading-[0.98] tracking-[-0.025em] lg:text-[clamp(3rem,4.6vw,5.4rem)]">
              {l}
            </p>
          ))}
          <p data-line className="font-serif text-[clamp(2.6rem,12.4vw,4.2rem)] italic leading-[0.98] tracking-[-0.025em] text-[#e7d3b4] lg:text-[clamp(3rem,4.6vw,5.4rem)]">
            O seu é feito aqui.
          </p>
          {/* Apoio: o porquê do "feito aqui" (facto da secção A clínica / FAQ) */}
          <p data-line className="mt-5 max-w-[34ch] lg:!max-w-[40ch] text-[0.98rem] leading-relaxed text-porcelain/70 [text-shadow:none] lg:mt-7 lg:text-[1.1rem]">
            Tomografia e escaneamento intraoral na própria clínica — sem deslocamentos para outros locais.
          </p>
        </div>
      </div>
    </section>
    </div>
  );
}
