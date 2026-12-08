"use client";

import { useId, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { treatments } from "@/lib/content";
import { Arrow } from "./Header";

type Errors = Partial<Record<"name" | "phone" | "consent", string>>;
type Status = { kind: "idle" } | { kind: "sent"; message: string };

const interests = ["Avaliação inicial", ...treatments.map((t) => t.name), "Outro assunto"];

function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/**
 * Formulário de agendamento sem servidor: valida os campos e abre o WhatsApp
 * da clínica com a mensagem pronta (nada é guardado no site).
 */
export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [phone, setPhone] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const digits = phone.replace(/\D/g, "");
    const interest = String(data.get("interest") ?? "");
    const period = String(data.get("period") ?? "");
    const note = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Informe o seu nome.";
    if (digits.length < 10) next.phone = "Informe um telefone com DDD (10 ou 11 dígitos).";
    if (!data.get("consent")) next.consent = "É necessário autorizar o contato.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    const message = [
      `Olá! Meu nome é ${name}.`,
      `Gostaria de agendar: ${interest}.`,
      period ? `Melhor período: ${period}.` : "",
      `Telefone: ${formatPhone(digits)}.`,
      note ? `Mensagem: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    // Abre de forma síncrona, dentro do gesto do utilizador (evita bloqueadores de pop-up)
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setStatus({ kind: "sent", message });
  }

  const field =
    "peer w-full rounded-none border-0 border-b border-porcelain/25 bg-transparent px-0 pb-3 pt-2 text-[1.05rem] text-porcelain placeholder:text-porcelain/40 focus:border-porcelain focus:outline-none focus:ring-0 transition-colors";
  const label = "text-[0.72rem] uppercase tracking-[0.24em] text-porcelain/65";
  const err = "mt-2 text-[0.82rem] text-[#f0c9a8]";

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-8" aria-describedby={`${id}-note`}>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Nome *
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
            className={field}
            placeholder="Como podemos chamar você?"
          />
          {errors.name && (
            <p id={`${id}-name-err`} className={err}>
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>
            Telefone / WhatsApp *
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
            className={field}
            placeholder="(87) 90000-0000"
          />
          {errors.phone && (
            <p id={`${id}-phone-err`} className={err}>
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-interest`} className={label}>
            Interesse
          </label>
          <select id={`${id}-interest`} name="interest" className={`${field} appearance-none bg-[length:12px] bg-[right_center] bg-no-repeat`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' fill='none' stroke='%23f5f1ec' stroke-width='1.2'/%3E%3C/svg%3E\")" }}>
            {interests.map((i) => (
              <option key={i} value={i} className="bg-graphite text-porcelain">
                {i}
              </option>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className={label}>Melhor período</legend>
          <div className="mt-3 flex gap-3">
            {["Manhã", "Tarde"].map((p) => (
              <label key={p} className="relative cursor-pointer">
                <input type="radio" name="period" value={p} className="peer sr-only" />
                <span className="inline-flex min-h-[2.75rem] items-center rounded-full border border-porcelain/25 px-5 text-[0.92rem] transition-colors peer-checked:border-porcelain peer-checked:bg-porcelain peer-checked:text-graphite peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-porcelain">
                  {p}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={label}>
          Mensagem (opcional)
        </label>
        <textarea id={`${id}-message`} name="message" rows={3} className={`${field} resize-none`} placeholder="Conte brevemente o que gostaria de corrigir." />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-[0.88rem] leading-relaxed text-porcelain/80">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${id}-consent-err` : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-[#b39a74]"
          />
          Autorizo o uso destes dados apenas para que o consultório entre em contato comigo sobre o agendamento.
        </label>
        {errors.consent && (
          <p id={`${id}-consent-err`} className={err}>
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex flex-col items-start gap-4">
        <button
          type="submit"
          className="group inline-flex min-h-[3.5rem] items-center gap-4 rounded-full bg-porcelain py-2 pl-7 pr-2 text-[0.95rem] text-graphite transition-transform duration-500 ease-out-expo active:scale-[0.98]"
        >
          Agendar pelo WhatsApp
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-graphite text-porcelain">
            <span className="flex w-10 -translate-x-5 justify-around transition-transform duration-500 ease-out-expo group-hover:translate-x-5">
              <Arrow />
              <Arrow />
            </span>
          </span>
        </button>
        <p id={`${id}-note`} className="text-[0.8rem] leading-relaxed text-porcelain/60">
          Ao enviar, abrimos o WhatsApp da clínica com a sua mensagem pronta — basta confirmar o envio.
        </p>
      </div>

      <div aria-live="polite" role="status">
        {status.kind === "sent" && (
          <div className="border border-porcelain/20 p-5 text-[0.92rem] leading-relaxed">
            <p>Abrimos o WhatsApp numa nova aba com a sua mensagem. Confirme o envio por lá.</p>
            <a href={whatsappLink(status.message)} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block">
              Abrir o WhatsApp novamente
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
