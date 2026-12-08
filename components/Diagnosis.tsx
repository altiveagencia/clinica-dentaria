"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { treatments, type ApplianceKind } from "@/lib/content";
import { whatsappLink } from "@/lib/site";
import { Arrow } from "./Header";
import { ArcWord } from "./ArcWord";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";

/**
 * Diagnóstico guiado: 3 perguntas → opções que costumam ser consideradas
 * + mensagem de WhatsApp com o resumo pronta a enviar.
 * NÃO é um diagnóstico clínico — o texto di-lo explicitamente.
 * Os pontos do arco alinham-se a cada resposta (assinatura visual do site).
 */

type Option = { id: string; label: string; summary?: string };
type Question = { id: "who" | "concern" | "pref"; title: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: "who",
    title: "Para quem é a avaliação?",
    options: [
      { id: "adult", label: "Para mim (adulto)", summary: "Adulto" },
      { id: "teen", label: "Adolescente" },
      { id: "child", label: "Criança (até 12 anos)", summary: "Criança (até 12 anos)" },
    ],
  },
  {
    id: "concern",
    title: "O que mais incomoda?",
    options: [
      { id: "crooked", label: "Dentes tortos ou apinhados" },
      { id: "gaps", label: "Espaços entre os dentes" },
      { id: "bite", label: "A mordida (o encaixe dos dentes)" },
      { id: "relapse", label: "Já usei aparelho e os dentes voltaram a entortar" },
      { id: "unsure", label: "Não sei bem — quero uma avaliação" },
    ],
  },
  {
    id: "pref",
    title: "O que pesa mais na escolha?",
    options: [
      { id: "discreet", label: "Que seja discreto" },
      { id: "fixed", label: "Não ter que tirar e colocar o aparelho" },
      { id: "none", label: "Sem preferência — quero a melhor indicação" },
    ],
  },
];

type Answers = Partial<Record<Question["id"], string>>;

/** Regras simples e conservadoras: sugerem o que discutir na consulta, não decidem. */
function suggest(a: Answers): { kinds: ApplianceKind[]; note: string } {
  if (a.who === "child") {
    return {
      kinds: ["kids"],
      note: "Nas crianças, a avaliação precoce permite acompanhar o crescimento e intervir só quando é indicado.",
    };
  }
  if (a.concern === "relapse") {
    return {
      kinds: a.pref === "fixed" ? ["ceramic", "retainer"] : ["aligner", "retainer"],
      note: "Quando os dentes voltam a se mover, normalmente se avalia um novo alinhamento e, sobretudo, a contenção adequada para mantê-lo.",
    };
  }
  if (a.concern === "bite") {
    return {
      kinds: a.pref === "discreet" ? ["ceramic", "aligner"] : ["metal", "ceramic"],
      note: "Correções de mordida pedem um diagnóstico funcional cuidadoso — em muitos casos, o aparelho fixo dá mais controle.",
    };
  }
  if (a.pref === "discreet") {
    return { kinds: ["aligner", "ceramic"], note: "Há opções discretas para a maioria dos desalinhamentos; a escolha depende do diagnóstico." };
  }
  if (a.pref === "fixed") {
    return { kinds: ["ceramic", "metal"], note: "Os aparelhos fixos trabalham 24 horas por dia, sem depender de lembrar de usá-los." };
  }
  return {
    kinds: ["metal", "aligner"],
    note: "Sem preferência, a indicação nasce apenas do diagnóstico — e é discutida com você na consulta.",
  };
}

// Arco com 7 pontos: desalinhados no início, alinhados no fim
const DOTS = Array.from({ length: 7 }, (_, i) => {
  const a = Math.PI + (i / 6) * Math.PI;
  const s = Math.sin(i * 12.9898) * 43758.5453;
  const r = s - Math.floor(s);
  return { cx: 60 + Math.cos(a) * 46, cy: 56 + Math.sin(a) * 46, dx: Math.round((r - 0.5) * 22), dy: Math.round((r - 0.3) * 18) };
});

export function Diagnosis() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const done = step >= QUESTIONS.length;
  const progress = Math.min(step, QUESTIONS.length) / QUESTIONS.length;

  // Foco no título de cada passo (não no primeiro render)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
  }, [step]);

  function choose(q: Question, opt: Option) {
    setAnswers((a) => ({ ...a, [q.id]: opt.id }));
    setStep((s) => s + 1);
  }

  const label = (qid: Question["id"]) =>
    QUESTIONS.find((q) => q.id === qid)?.options.find((o) => o.id === answers[qid]);
  const summary = (qid: Question["id"]) => {
    const o = label(qid);
    return o ? (o.summary ?? o.label) : "—";
  };

  const result = done ? suggest(answers) : null;
  const picks = result ? result.kinds.map((k) => treatments.find((t) => t.id === k)!).filter(Boolean) : [];
  const message = result
    ? [
        "Olá! Fiz o diagnóstico guiado no site.",
        `• Para: ${summary("who")}`,
        `• O que incomoda: ${summary("concern")}`,
        `• Preferência: ${summary("pref")}`,
        `• Opções sugeridas: ${picks.map((p) => p.name).join(", ")}`,
        "Gostaria de agendar uma avaliação com o Dr. Blancard.",
      ].join("\n")
    : "";

  const q = QUESTIONS[Math.min(step, QUESTIONS.length - 1)];

  return (
    <section id="diagnostico" aria-labelledby="diag-title" className="cv-auto relative border-t border-graphite/10 px-5 py-14 sm:px-8 md:py-32 lg:px-12 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:gap-x-8">
        <div className="md:col-span-5">
          <SectionLabel index="07">Diagnóstico guiado</SectionLabel>
          <h2
            id="diag-title"
            className="mt-8 font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.6rem)]"
          >
            <span className="line-mask" data-observe="line">
              <span><W>Três perguntas,</W></span>
            </span>
            <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
              <span>
                <W>um</W> <em className="italic"><ArcWord><W start={1}>caminho.</W></ArcWord></em>
              </span>
            </span>
          </h2>
          <p data-observe className="mt-6 max-w-[28rem] leading-relaxed text-ink">
            Responda em menos de um minuto e veja que opções costumam ser consideradas para casos como o seu. A
            resposta segue pronta para o WhatsApp da clínica.
          </p>

          {/* Arco de progresso: os pontos alinham-se a cada resposta */}
          <svg viewBox="0 0 120 64" aria-hidden="true" className="mt-10 hidden w-40 overflow-visible md:block" fill="none">
            <path d="M14 56a46 46 0 0 1 92 0" stroke="rgba(28,27,25,.14)" strokeWidth="1" />
            <path
              d="M14 56a46 46 0 0 1 92 0"
              pathLength={1}
              strokeDasharray="1"
              stroke="var(--color-champagne)"
              strokeWidth="1.4"
              style={{ strokeDashoffset: 1 - progress, transition: "stroke-dashoffset 0.9s var(--ease-out-expo)" }}
            />
            {DOTS.map((d, i) => (
              <circle
                key={i}
                cx={d.cx}
                cy={d.cy}
                r={i === 3 ? 4 : 3}
                fill={i === 3 ? "var(--color-graphite)" : "var(--color-porcelain)"}
                stroke="var(--color-champagne)"
                strokeWidth="1"
                className="diag-dot"
                style={{ transform: `translate(${d.dx * (1 - progress)}px, ${d.dy * (1 - progress)}px)` }}
              />
            ))}
          </svg>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div className="relative overflow-hidden bg-bone/70 p-6 sm:p-10">
            {/* Progresso (texto + barra) */}
            <div className="flex items-center justify-between text-[0.72rem] uppercase tracking-[0.24em] text-taupe">
              <span aria-live="polite">{done ? "Resultado" : `Pergunta ${step + 1} de ${QUESTIONS.length}`}</span>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex min-h-[2.75rem] items-center gap-2 text-taupe transition-colors hover:text-graphite"
                >
                  <Arrow className="h-3 w-3 rotate-180" /> Voltar
                </button>
              )}
            </div>
            <div aria-hidden="true" className="mt-3 h-px bg-graphite/10">
              <div className="h-px origin-left bg-graphite transition-transform duration-700 ease-out-expo" style={{ transform: `scaleX(${progress})` }} />
            </div>

            {!done ? (
              <fieldset key={q.id} className="model-enter mt-8 min-w-0">
                <legend className="contents">
                  <h3 ref={heading} tabIndex={-1} className="font-serif text-[1.9rem] leading-[1.1] tracking-[-0.015em] outline-none md:text-[2.4rem]">
                    {q.title}
                  </h3>
                </legend>
                <ul className="mt-6 grid gap-2.5">
                  {q.options.map((o) => {
                    const chosen = answers[q.id] === o.id;
                    return (
                      <li key={o.id}>
                        <button
                          type="button"
                          aria-pressed={chosen}
                          onClick={() => choose(q, o)}
                          className={[
                            "group flex min-h-[3.4rem] w-full items-center justify-between gap-4 rounded-full border px-5 text-left text-[0.95rem] transition-colors duration-300",
                            chosen ? "border-graphite bg-graphite text-porcelain" : "border-graphite/20 bg-porcelain hover:border-graphite",
                          ].join(" ")}
                        >
                          {o.label}
                          <Arrow className="h-3 w-3 shrink-0 opacity-40 transition-[opacity,transform] duration-500 group-hover:translate-x-1 group-hover:opacity-100" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </fieldset>
            ) : (
              <div key="resultado" className="model-enter mt-8">
                <h3 ref={heading} tabIndex={-1} className="font-serif text-[1.9rem] leading-[1.1] tracking-[-0.015em] outline-none md:text-[2.4rem]">
                  Opções a conversar na consulta
                </h3>
                <p className="mt-3 leading-relaxed text-ink">{result!.note}</p>

                <ul className="mt-6 divide-y divide-graphite/10 border-y border-graphite/10">
                  {picks.map((p) => (
                    <li key={p.id}>
                      <Link href={`/tratamentos/${p.slug}`} className="group flex items-center justify-between gap-4 py-4">
                        <span>
                          <span className="block font-serif text-[1.45rem] leading-tight">{p.name}</span>
                          <span className="text-[0.85rem] text-taupe">{p.short}</span>
                        </span>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-graphite/25 transition-colors duration-500 group-hover:bg-graphite group-hover:text-porcelain">
                          <Arrow />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="mt-8 flex min-h-[3.5rem] w-full items-center justify-between rounded-full bg-graphite py-2 pl-6 pr-2 text-porcelain sm:inline-flex sm:w-auto sm:gap-6"
                >
                  Enviar resumo pelo WhatsApp
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-porcelain text-graphite">
                    <Arrow />
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setStep(0);
                  }}
                  className="mt-4 block min-h-[2.75rem] text-[0.88rem] text-taupe underline-offset-4 hover:underline"
                >
                  Recomeçar
                </button>
                <p className="mt-6 text-[0.8rem] leading-relaxed text-taupe">
                  Orientação inicial, não é um diagnóstico. A indicação certa é definida pelo ortodontista na consulta
                  avaliativa, depois do exame clínico.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
