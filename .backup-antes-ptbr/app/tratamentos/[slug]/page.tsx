import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ApplianceDemo } from "@/components/ApplianceDemo";
import { ArcWord } from "@/components/ArcWord";
import { Footer } from "@/components/Footer";
import { Arrow, Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { MobileCta } from "@/components/MobileCta";
import { RevealObserver } from "@/components/RevealObserver";
import { SectionLabel } from "@/components/SectionLabel";
import { treatmentBySlug, treatments } from "@/lib/content";
import { site, siteUrl, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = treatmentBySlug(slug);
  if (!t) return {};
  const title = `${t.name} em ${site.city} | Dr. ${site.name}`;
  return {
    title,
    description: `${t.text} Ortodontia especializada em ${site.city} (${site.state}) com o Dr. ${site.name}.`,
    alternates: { canonical: `/tratamentos/${t.slug}` },
    openGraph: {
      title,
      description: t.text,
      url: `/tratamentos/${t.slug}`,
      locale: "pt_BR",
      type: "article",
      siteName: "Dr. Blancard Torres Filho — Ortodontia",
    },
  };
}

/** Divide o nome para pôr a assinatura do arco na última palavra. */
function splitName(name: string) {
  const parts = name.split(" ");
  return { head: parts.slice(0, -1).join(" "), last: parts[parts.length - 1] };
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const t = treatmentBySlug(slug);
  if (!t) notFound();

  const index = treatments.indexOf(t);
  const others = treatments.filter((o) => o.slug !== t.slug);
  const { head, last } = splitName(t.name);
  const message = `Olá! Vi no site a página sobre ${t.name.toLowerCase()} e gostaria de agendar uma avaliação com o Dr. Blancard.`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Tratamentos", item: `${siteUrl}/#tratamentos` },
      { "@type": "ListItem", position: 3, name: t.name, item: `${siteUrl}/tratamentos/${t.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Header />
      <PageTransition>
      <main id="conteudo">
        {/* ——— Abertura ——— */}
        <section aria-labelledby="trat-title" className="relative px-5 pb-14 pt-28 sm:px-8 md:pb-20 md:pt-40 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <nav aria-label="Caminho" className="text-[0.72rem] uppercase tracking-[0.24em] text-taupe">
              <ol className="flex flex-wrap items-center gap-3">
                <li>
                  <Link href="/" className="link-underline">Início</Link>
                </li>
                <li aria-hidden="true" className="h-px w-5 bg-champagne" />
                <li>
                  <Link href="/#tratamentos" className="link-underline">Tratamentos</Link>
                </li>
              </ol>
            </nav>

            <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-x-8">
              <div className="md:col-span-8">
                <p data-css-reveal="fade" style={{ "--d": "60ms" } as React.CSSProperties} className="text-[0.72rem] tabular-nums uppercase tracking-[0.28em] text-taupe">
                  Tratamento {String(index + 1).padStart(2, "0")} · {t.short}
                </p>
                <ViewTransition name={`trat-${t.slug}`}>
                  <h1
                    id="trat-title"
                    className="mt-5 font-serif text-[clamp(3rem,13vw,4.6rem)] leading-[0.95] tracking-[-0.025em] md:text-[clamp(4rem,7.4vw,7.6rem)]"
                  >
                    {head ? `${head} ` : ""}
                    <em className="italic">
                      <ArcWord>{last}</ArcWord>
                    </em>
                  </h1>
                </ViewTransition>
              </div>
              <div className="md:col-span-4 md:self-end">
                <p data-css-reveal="fade" className="leading-relaxed text-ink md:text-[1.05rem]">
                  {t.text}
                </p>
                <div data-css-reveal="fade" style={{ "--d": "480ms" } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-hero-cta
                    data-magnetic
                    className="group inline-flex min-h-[3.5rem] items-center gap-4 rounded-full bg-graphite py-2 pl-7 pr-2 text-[0.95rem] text-porcelain transition-colors duration-500 hover:bg-ink"
                  >
                    Agendar avaliação
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-porcelain text-graphite">
                      <Arrow />
                    </span>
                  </a>
                  <Link href="/#diagnostico" className="link-underline text-[0.92rem]">
                    Fazer o diagnóstico guiado
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Simulador ——— */}
        <section aria-label={`Simulação: ${t.name}`} className="px-0 sm:px-8 lg:px-12">
          <div className="relative mx-auto max-w-[1440px] overflow-hidden bg-bone/70 px-4 pb-8 pt-12 sm:px-10 md:pt-16">
            <svg aria-hidden="true" viewBox="0 0 600 300" className="pointer-events-none absolute inset-x-0 -bottom-10 mx-auto w-[92%] max-w-[900px]" fill="none">
              <path d="M20 300a280 280 0 0 1 560 0" stroke="var(--color-champagne)" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.6" />
            </svg>
            <div className="relative mx-auto max-w-[760px]">
              <ApplianceDemo kind={t.id} title={t.name} />
            </div>
          </div>
        </section>

        {/* ——— Como funciona ——— */}
        <section aria-labelledby="como-title" className="px-5 py-14 sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <SectionLabel index="01">Como funciona</SectionLabel>
            <h2 id="como-title" className="sr-only">Como funciona</h2>
            <ol className="mt-10 grid gap-px bg-graphite/10 md:mt-14 md:grid-cols-3">
              {t.how.map(([title, text], i) => (
                <li key={title} data-observe style={{ "--d": `${i * 90}ms` } as React.CSSProperties} className="bg-porcelain py-8 md:px-8 md:py-10 md:first:pl-0">
                  <span className="font-serif text-[3.2rem] leading-none tabular-nums text-champagne">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-serif text-[1.75rem] leading-[1.1] tracking-[-0.01em]">{title}</h3>
                  <p className="mt-3 leading-relaxed text-ink">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ——— Para quem / dia a dia ——— */}
        <section aria-label="Indicações e cuidados" className="border-t border-graphite/10 px-5 py-14 sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] gap-14 md:grid-cols-12 md:gap-x-8">
            <div data-observe className="md:col-span-5">
              <SectionLabel index="02">Para quem é indicado</SectionLabel>
              <ul className="mt-8 divide-y divide-graphite/10 border-y border-graphite/10">
                {t.forWhom.map((f) => (
                  <li key={f} className="flex gap-4 py-4 leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div data-observe style={{ "--d": "90ms" } as React.CSSProperties} className="md:col-span-5 md:col-start-8">
              <SectionLabel index="03">No dia a dia</SectionLabel>
              <ul className="mt-8 divide-y divide-graphite/10 border-y border-graphite/10">
                {t.care.map((c) => (
                  <li key={c} className="flex gap-4 py-4 leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                    {c}
                  </li>
                ))}
              </ul>
              <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 text-[0.9rem] sm:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))]">
                {t.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[0.72rem] uppercase tracking-[0.22em] text-taupe">{k}</dt>
                    <dd className="mt-1.5">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="text-[0.85rem] leading-relaxed text-taupe md:col-span-12">
              Informação geral sobre ortodontia. A indicação certa para o seu caso é definida na consulta avaliativa,
              depois do exame clínico e, quando necessário, de exames de imagem feitos na própria clínica.
            </p>
          </div>
        </section>

        {/* ——— Agendar ——— */}
        <section id="agendar" aria-labelledby="agendar-title" className="relative overflow-hidden bg-graphite px-5 py-14 text-porcelain sm:px-8 md:py-28 lg:px-12">
          <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-12 md:gap-x-8">
            <h2 id="agendar-title" className="font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:col-span-7 md:text-[clamp(3rem,4.6vw,4.6rem)]">
              Vamos avaliar o <em className="italic text-[#e7d3b4]">seu caso?</em>
            </h2>
            <div className="md:col-span-4 md:col-start-9 md:self-end">
              <p className="leading-relaxed text-porcelain/75">
                {site.hours.charAt(0).toUpperCase() + site.hours.slice(1)} · {site.hoursNote.toLowerCase()}. {site.clinic}, {site.city}.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex min-h-[3.25rem] items-center justify-between gap-4 rounded-full bg-porcelain py-2 pl-6 pr-2 text-graphite"
                >
                  Conversar no WhatsApp
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-graphite text-porcelain">
                    <Arrow />
                  </span>
                </a>
                <a href={`tel:${site.phone.tel}`} className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full border border-porcelain/30 px-6 transition-colors hover:border-porcelain">
                  Ligar {site.phone.display}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ——— Outros tratamentos ——— */}
        <nav aria-label="Outros tratamentos" className="px-5 py-14 sm:px-8 md:py-24 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <SectionLabel index="04">Outros tratamentos</SectionLabel>
            <ul className="mt-8 border-t border-graphite/15">
              {others.map((o) => (
                <li key={o.slug} className="border-b border-graphite/15">
                  <Link href={`/tratamentos/${o.slug}`} className="group flex items-center justify-between gap-6 py-6 md:py-8">
                    <span className="flex flex-col">
                      <ViewTransition name={`trat-${o.slug}`}>
                        <span className="font-serif text-[1.9rem] leading-[1.05] tracking-[-0.015em] transition-transform duration-700 ease-out-expo group-hover:translate-x-2 md:text-[2.6rem]">
                          {o.name}
                        </span>
                      </ViewTransition>
                      <span className="mt-1.5 text-[0.85rem] text-taupe">{o.short}</span>
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-graphite/25 transition-colors duration-500 group-hover:border-graphite group-hover:bg-graphite group-hover:text-porcelain">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </main>
      <Footer />
      </PageTransition>
      <MobileCta />
      <RevealObserver />
    </>
  );
}
