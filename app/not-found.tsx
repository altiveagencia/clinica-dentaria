import Link from "next/link";
import { ArcDots } from "@/components/ArcDots";

/**
 * 404 — "saiu do alinhamento": os pontos assentam no arco, menos um, que fica
 * fora do sítio. Ao apontar/focar "Voltar ao início", o ponto regressa ao arco.
 */
export default function NotFound() {
  return (
    <main id="conteudo" data-aligned="" className="nf grid min-h-[100svh] place-items-center px-5 py-16 text-center">
      <div>
        <ArcDots stray={7} className="mx-auto w-56 md:w-72" />
        <p className="mt-12 text-[0.7rem] uppercase tracking-[0.32em] text-taupe">Erro 404</p>
        <h1 className="mt-4 font-serif text-[clamp(2.6rem,10vw,4.8rem)] leading-[1] tracking-[-0.02em]">
          Esta página saiu do <em className="italic">alinhamento</em>.
        </h1>
        <p className="mx-auto mt-5 max-w-[26rem] leading-relaxed text-ink">
          O endereço pode ter mudado ou não existir mais. Volte ao início — nós colocamos tudo no lugar.
        </p>
        <div className="mt-10 flex flex-col items-center gap-5">
          <Link
            href="/"
            className="nf-home inline-flex min-h-[3.25rem] items-center rounded-full bg-graphite px-7 text-porcelain transition-colors duration-500 hover:bg-ink"
          >
            Voltar ao início
          </Link>
          <nav aria-label="Atalhos" className="flex gap-6 text-[0.9rem]">
            <Link href="/#tratamentos" className="link-underline">Tratamentos</Link>
            <Link href="/#diagnostico" className="link-underline">Diagnóstico guiado</Link>
            <Link href="/#contato" className="link-underline">Contato</Link>
          </nav>
        </div>
      </div>
    </main>
  );
}
