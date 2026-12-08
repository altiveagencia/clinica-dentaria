import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { indexable, siteUrl } from "@/lib/site";
import { Pointer } from "@/components/Pointer";
import { LazySections } from "@/components/LazySections";
import { ArcMark } from "@/components/ArcMark";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "Dr. Blancard Torres Filho | Ortodontia Especializada em Garanhuns",
  description:
    "Ortodontia especializada em Garanhuns (PE) com o Dr. Blancard Torres Filho, especialista e mestre em Ortodontia. Exames na própria clínica, planejamento digital e mais de 20 anos de experiência.",
  openGraph: {
    title: "Dr. Blancard Torres Filho — Ortodontia Especializada em Garanhuns",
    description: "Exames na própria clínica, planejamento digital e mais de 20 anos de experiência.",
    locale: "pt_BR",
    type: "website",
    url: "/",
    siteName: "Dr. Blancard Torres Filho — Ortodontia",
    // imagem: app/opengraph-image.jpg (gerada por scripts/make-og.mjs)
  },
  twitter: { card: "summary_large_image" },
  // Só indexa com NEXT_PUBLIC_INDEXAR=1 (ver lib/site.ts)
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f5f1ec",
  width: "device-width",
  initialScale: 1,
};

// Marca o <html> com `js` antes da pintura (evita flash) e garante fallback
// caso as animações não arranquem em 2,5 s.
const bootScript = `document.documentElement.classList.add('js');var d=document.documentElement;if(location.hash)d.setAttribute('data-cv-off','');try{if(!location.hash&&!localStorage.getItem('bt-intro')&&matchMedia('(prefers-reduced-motion: no-preference)').matches){localStorage.setItem('bt-intro','1');d.classList.add('intro');setTimeout(function(){d.classList.remove('intro')},4000)}}catch(e){}setTimeout(function(){if(!window.__heroAnimated)document.documentElement.classList.add('anim-fallback')},2500);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        {/* Entrada da primeira visita (só aparece com html.intro; ver globals.css) */}
        <div className="intro-veil" aria-hidden="true">
          <ArcMark draw weight={1.6} className="h-24 w-24" />
        </div>
        {children}
        <Pointer />
        <LazySections />
      </body>
    </html>
  );
}
