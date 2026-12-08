import Image from "next/image";
import { fullAddress, site, whatsappLink } from "@/lib/site";
import logo from "@/public/images/conceito-logo.png";
import { ContactForm } from "./ContactForm";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";

/** 08 — Contato: CTA final em grafite, formulário + dados reais da clínica. */
export function Contact() {
  const rows = [
    {
      k: "WhatsApp",
      v: (
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline">
          Conversar no WhatsApp
        </a>
      ),
    },
    {
      k: "Telefone",
      v: (
        <a href={`tel:${site.phone.tel}`} className="link-underline">
          {site.phone.display}
        </a>
      ),
    },
    {
      k: "Endereço",
      v: (
        <>
          <span className="block">{site.clinic}</span>
          <span className="block text-porcelain/75">{fullAddress}</span>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 inline-block text-champagne">
            Ver no mapa ↗
          </a>
        </>
      ),
    },
    {
      k: "Horário",
      v: (
        <>
          <span className="block">{site.hours}</span>
          <span className="block text-porcelain/75">{site.hoursNote}</span>
        </>
      ),
    },
    {
      k: "Instagram",
      v: (
        <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-underline">
          @{site.instagramHandle}
        </a>
      ),
    },
  ];

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="cv-auto relative overflow-hidden bg-graphite px-5 py-14 text-porcelain sm:px-8 md:py-32 lg:px-12 lg:py-40"
    >
      {/* Arco gráfico de fundo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        className="pointer-events-none absolute -right-[30%] top-10 w-[160%] opacity-[0.12] md:-right-[10%] md:w-[80%]"
        fill="none"
      >
        <path d="M100 620V400a300 300 0 0 1 600 0v220" stroke="#b39a74" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d="M160 620V400a240 240 0 0 1 480 0v220" stroke="#f5f1ec" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:gap-y-16 md:gap-x-8">
        <div className="md:col-span-5">
          <SectionLabel index="09" tone="light">
            Contato
          </SectionLabel>
          <h2
            id="contato-title"
            className="mt-8 font-serif text-[clamp(2.6rem,11vw,3.8rem)] leading-[0.98] tracking-[-0.02em] md:text-[clamp(3.2rem,5vw,5.4rem)]"
          >
            <span className="line-mask" data-observe="line">
              <span><W>Pronto para</W></span>
            </span>
            <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
              <span>
                <W>transformar o seu</W> <em className="italic"><ArcWord><W start={3}>sorriso?</W></ArcWord></em>
              </span>
            </span>
          </h2>
          <p data-observe className="mt-6 max-w-[28rem] leading-relaxed text-porcelain/75">
            Agende a sua consulta avaliativa e conheça a estrutura completa que preparamos para você. Atendemos
            pacientes de toda a região do Agreste Meridional.
          </p>

          <dl data-observe className="mt-12 divide-y divide-porcelain/12 border-y border-porcelain/12 text-[0.95rem]">
            {rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                <dt className="text-[0.72rem] uppercase tracking-[0.24em] text-porcelain/55">{r.k}</dt>
                <dd>{r.v}</dd>
              </div>
            ))}
          </dl>

          <div data-observe className="mt-10 flex items-center gap-5">
            <Image src={logo} alt="Clínica Conceito Odontologia" sizes="140px" className="h-auto w-[140px]" />
            <p className="text-[0.78rem] leading-relaxed text-porcelain/60">
              Atendimento na
              <br />
              {site.clinic}
            </p>
          </div>
        </div>

        <div data-observe className="md:col-span-6 md:col-start-7 md:pt-24">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
