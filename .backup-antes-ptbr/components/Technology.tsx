import Image, { type StaticImageData } from "next/image";
import { technologies } from "@/lib/content";
import imgAirflow from "@/public/images/tecnologia/airflow.jpg";
import imgCoroas from "@/public/images/tecnologia/coroas.jpg";
import imgAnestesia from "@/public/images/tecnologia/anestesia.jpg";
import imgAngel from "@/public/images/tecnologia/angel-aligner.jpg";
import { SectionLabel } from "./SectionLabel";
import { W } from "./W";
import { ArcWord } from "./ArcWord";

const photos: Record<(typeof technologies)[number]["id"], StaticImageData> = {
  airflow: imgAirflow,
  coroas: imgCoroas,
  anestesia: imgAnestesia,
  angel: imgAngel,
};

/**
 * 04 — Tecnologia e conforto: AirFlow, coroas no mesmo dia, anestesia
 * automatizada e Angel Aligner. Telemóvel: cartões empilhados; desktop:
 * duas colunas desencontradas (ritmo editorial). Só reveals por IO + CSS.
 */
export function Technology() {
  return (
    <section id="tecnologia" aria-labelledby="tecnologia-title" className="cv-auto relative py-14 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-7">
            <SectionLabel index="04">Tecnologia e conforto</SectionLabel>
            <h2
              id="tecnologia-title"
              className="mt-8 font-serif text-[clamp(2.4rem,9.5vw,3.4rem)] leading-[1] tracking-[-0.02em] md:text-[clamp(3rem,4.6vw,4.6rem)]"
            >
              <span className="line-mask" data-observe="line">
                <span><W>Menos desconforto,</W></span>
              </span>
              <span className="line-mask" data-observe="line" style={{ "--d": "80ms" } as React.CSSProperties}>
                <span>
                  <W>mais</W> <em className="italic"><ArcWord><W start={1}>precisão.</W></ArcWord></em>
                </span>
              </span>
            </h2>
          </div>
          <p data-observe className="max-w-[30rem] leading-relaxed text-ink md:col-span-4 md:col-start-9 md:self-end">
            Além da ortodontia, a clínica reúne tecnologias que tornam cada consulta mais confortável — da limpeza à
            anestesia, das coroas aos alinhadores.
          </p>
        </div>

        <ol className="mt-10 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-x-10 md:gap-y-24 lg:gap-x-16">
          {technologies.map((t, i) => {
            const photo = photos[t.id];
            return (
              <li
                key={t.id}
                id={`tecnologia-${t.id}`}
                data-observe
                style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
                className={i % 2 === 1 ? "md:mt-32" : ""}
              >
                <article aria-labelledby={`tec-${t.id}-title`}>
                  <div className="relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[5/4] md:aspect-[4/5]">
                    <Image
                      src={photo}
                      alt={t.alt}
                      placeholder="blur"
                      quality={70}
                      sizes="(min-width: 768px) 44vw, 92vw"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo [@media(hover:hover)]:hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-porcelain/90 px-3 py-1.5 text-[0.72rem] uppercase tracking-[0.26em] text-graphite md:left-5 md:top-5">
                      {t.label}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 md:mt-8">
                    <span className="pt-2 text-[0.72rem] tabular-nums tracking-[0.2em] text-taupe">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3
                        id={`tec-${t.id}-title`}
                        className="font-serif text-[clamp(1.9rem,7.4vw,2.4rem)] leading-[1.05] tracking-[-0.01em] md:text-[clamp(2rem,2.6vw,2.6rem)]"
                      >
                        {t.title}
                      </h3>
                      <p className="mt-3 max-w-[34rem] leading-relaxed text-ink">{t.lead}</p>
                      <ul className="mt-5 grid gap-2.5 text-[0.95rem] text-ink">
                        {t.points.map((p) => (
                          <li key={p} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
