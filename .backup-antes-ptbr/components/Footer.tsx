import { fullAddress, nav, site, whatsappLink } from "@/lib/site";
import { ArcMark } from "./ArcMark";

export function Footer() {
  const year = new Date().getFullYear();
  const heading = "text-[0.72rem] uppercase tracking-[0.24em] text-porcelain/55";
  return (
    <footer className="cv-auto border-t border-porcelain/10 bg-graphite px-5 pb-28 pt-16 text-porcelain sm:px-8 sm:pb-10 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
          <div className="col-span-2 md:col-span-4">
            <a href="/#topo" className="inline-flex items-center gap-3" aria-label={`${site.name} — voltar ao início`}>
              <ArcMark weight={2.8} className="h-11 w-11 text-porcelain" />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[1.5rem]">Dr. {site.name}</span>
                <span className="mt-1.5 text-[0.72rem] uppercase tracking-[0.32em] text-porcelain/60">
                  Ortodontia especializada
                </span>
              </span>
            </a>
          </div>

          {/* No telemóvel a navegação já está no menu: o rodapé fica mais curto */}
          <nav aria-label="Rodapé" className="hidden md:col-span-2 md:col-start-6 md:block">
            <p className={heading}>Navegação</p>
            <ul className="mt-5 grid gap-3 text-[0.95rem]">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-underline">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className={heading}>Clínica</p>
            <address className="mt-5 grid gap-1 text-[0.95rem] not-italic leading-relaxed text-porcelain/85">
              <span>{site.clinic}</span>
              <span>{fullAddress}</span>
              <span className="mt-2">{site.hours}</span>
            </address>
          </div>

          <div className="md:col-span-2">
            <p className={heading}>Contato</p>
            <ul className="mt-5 grid gap-3 text-[0.95rem]">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-underline">
                  WhatsApp ↗
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.tel}`} className="link-underline">
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="link-underline">
                  Instagram ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t md:mt-16 border-porcelain/10 pt-6 text-[0.78rem] leading-relaxed text-porcelain/60 md:flex-row md:items-center md:justify-between">
          <p>
            Responsável técnico: Dr. {site.name} — {site.cro}
          </p>
          <p>Os resultados variam de acordo com cada paciente. © {year} Dr. {site.name}.</p>
        </div>
      </div>
    </footer>
  );
}
