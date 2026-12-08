import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArcMark } from "@/components/ArcMark";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { site } from "@/lib/site";
import og from "../opengraph-image.jpg";

/**
 * Página interna de apresentação da PROPOSTA de logótipo (fora do sitemap e sem indexação).
 * Serve para o Dr. Blancard aprovar, pedir ajustes ou trocar pelo logótipo oficial.
 */
export const metadata: Metadata = {
  title: "Proposta de marca | Dr. Blancard Torres Filho",
  description: "Proposta de monograma e assinaturas visuais para validação.",
  robots: { index: false, follow: false },
};

function Horizontal({ tone }: { tone: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <span className="inline-flex items-center gap-4">
      <ArcMark weight={2.6} className={`h-14 w-14 ${dark ? "text-porcelain" : "text-graphite"}`} />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.75rem] tracking-[-0.01em]">Dr. {site.name}</span>
        <span className={`mt-2 text-[0.72rem] font-medium uppercase tracking-[0.32em] ${dark ? "text-porcelain/60" : "text-taupe"}`}>
          Ortodontia especializada
        </span>
      </span>
    </span>
  );
}

function Vertical({ tone }: { tone: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <span className="inline-flex flex-col items-center text-center">
      <ArcMark weight={2.2} className={`h-24 w-24 ${dark ? "text-porcelain" : "text-graphite"}`} />
      <span className="mt-5 font-serif text-[1.9rem] leading-none tracking-[-0.01em]">Blancard Torres Filho</span>
      <span aria-hidden="true" className="mt-4 h-px w-10 bg-champagne" />
      <span className={`mt-4 text-[0.72rem] font-medium uppercase tracking-[0.32em] ${dark ? "text-porcelain/60" : "text-taupe"}`}>
        Ortodontia · {site.city}
      </span>
    </span>
  );
}

const panel = "grid min-h-[16rem] place-items-center rounded-[1.25rem] px-6 py-12";
const caption = "mt-3 text-[0.72rem] uppercase tracking-[0.24em] text-taupe";

export default function BrandPage() {
  return (
    <>
      <Header />
      <PageTransition>
      <main id="conteudo" className="px-5 pb-24 pt-28 sm:px-8 md:pt-40 lg:px-12">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[0.72rem] uppercase tracking-[0.28em] text-taupe">Proposta para validação</p>
          <h1 className="mt-5 font-serif text-[clamp(2.6rem,10vw,5.2rem)] leading-[0.95] tracking-[-0.025em]">
            Monograma <em className="italic">BT</em>
          </h1>
          <div className="mt-8 grid gap-6 text-ink md:grid-cols-2 md:gap-12">
            <p className="leading-relaxed">
              O arco é a assinatura de todo o site: o arco dentário que o tratamento organiza. Dentro dele, as iniciais
              usam o mesmo traço fino, e a barra do T é um fio ortodôntico com três brackets. É o alinhamento em
              miniatura, discreto o suficiente para um consultório de especialista.
            </p>
            <p className="leading-relaxed">
              É uma <strong className="font-medium">proposta</strong>: se o Dr. Blancard já tiver um logotipo oficial,
              ele é substituído em todos os pontos (cabeçalho, rodapé, ícone do navegador, ícone do iPhone e imagem de
              compartilhamento) a partir de um único componente.
            </p>
          </div>

          {/* Monograma */}
          <h2 className="mt-20 font-serif text-[1.9rem]">Monograma</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <figure>
              <div className={`${panel} bg-bone`}>
                <ArcMark title="Monograma BT em grafite" weight={2} className="h-40 w-40 text-graphite" />
              </div>
              <figcaption className={caption}>Grafite sobre porcelana</figcaption>
            </figure>
            <figure>
              <div className={`${panel} bg-graphite`}>
                <ArcMark title="Monograma BT em porcelana" weight={2} className="h-40 w-40 text-porcelain" />
              </div>
              <figcaption className={caption}>Porcelana sobre grafite</figcaption>
            </figure>
          </div>

          {/* Assinaturas */}
          <h2 className="mt-20 font-serif text-[1.9rem]">Versão horizontal</h2>
          <p className="mt-2 text-ink">Para cabeçalhos, receituários e cartões de visita.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className={`${panel} bg-bone text-graphite`}>
              <Horizontal tone="light" />
            </div>
            <div className={`${panel} bg-graphite text-porcelain`}>
              <Horizontal tone="dark" />
            </div>
          </div>

          <h2 className="mt-20 font-serif text-[1.9rem]">Versão vertical</h2>
          <p className="mt-2 text-ink">Para fachada, placa do consultório, redes sociais e materiais quadrados.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className={`${panel} bg-bone text-graphite`}>
              <Vertical tone="light" />
            </div>
            <div className={`${panel} bg-graphite text-porcelain`}>
              <Vertical tone="dark" />
            </div>
          </div>

          {/* Ícones */}
          <h2 className="mt-20 font-serif text-[1.9rem]">Ícones</h2>
          <div className="mt-6 flex flex-wrap items-end gap-8">
            {[16, 32, 64].map((s) => (
              <figure key={s} className="text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icon.svg" width={s} height={s} alt={`Ícone do navegador a ${s} px`} className="mx-auto" />
                <figcaption className={caption}>{s} px</figcaption>
              </figure>
            ))}
            <figure className="text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/apple-icon.png" width={90} height={90} alt="Ícone da tela inicial do iPhone" className="mx-auto rounded-[1.2rem]" />
              <figcaption className={caption}>Tela inicial</figcaption>
            </figure>
          </div>

          {/* Partilha */}
          <h2 className="mt-20 font-serif text-[1.9rem]">Imagem de compartilhamento</h2>
          <p className="mt-2 text-ink">O que aparece quando o link do site é enviado por WhatsApp ou redes sociais.</p>
          <Image src={og} alt="Imagem de compartilhamento com o monograma, o nome do Dr. Blancard e sua fotografia" className="mt-6 h-auto w-full rounded-[1.25rem]" sizes="(min-width: 1240px) 1200px, 100vw" />

          {/* Ficheiros */}
          <h2 className="mt-20 font-serif text-[1.9rem]">Arquivos</h2>
          <ul className="mt-6 grid gap-3">
            <li>
              <a href="/marca/monograma-grafite.svg" download className="link-underline">Monograma em grafite (SVG, vetorial)</a>
            </li>
            <li>
              <a href="/marca/monograma-porcelana.svg" download className="link-underline">Monograma em porcelana (SVG, vetorial)</a>
            </li>
          </ul>

          <p className="mt-16">
            <Link href="/" className="link-underline">Voltar ao site</Link>
          </p>
        </div>
      </main>
      <Footer />
      </PageTransition>
    </>
  );
}
