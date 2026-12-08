"use client";

import { useEffect, useState } from "react";
import { Arrow } from "./Header";

/**
 * CTA fixo no polegar (mobile): aparece quando o CTA da hero sai do ecrã
 * e esconde-se quando a secção de contato já está visível.
 */
export function MobileCta() {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    // Página inicial: CTA da hero. Páginas de tratamento: o primeiro CTA da página.
    const cta = document.querySelector("[data-hero-cta]");
    // Esconde-se onde já existe um bloco de agendamento visível
    const contacts = document.querySelectorAll("#contato, #agendar, #diagnostico");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === cta) setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0);
        else setAtContact(e.isIntersecting);
      }
    });
    if (cta) io.observe(cta);
    contacts.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const show = pastHero && !atContact;

  return (
    <div
      inert={!show}
      className={[
        "fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-[transform,opacity] duration-500 ease-out-expo sm:hidden",
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
      ].join(" ")}
    >
      <a
        href="/#contato"
        className="flex items-center justify-between rounded-full bg-graphite py-2 pl-6 pr-2 text-[0.95rem] text-porcelain shadow-[0_10px_30px_-12px_rgba(28,27,25,0.5)]"
      >
        Agendar avaliação
        <span className="grid h-10 w-10 place-items-center rounded-full bg-porcelain text-graphite">
          <Arrow />
        </span>
      </a>
    </div>
  );
}
