/**
 * Dados da marca — fonte única de verdade.
 * Fonte: site oficial https://drblancard.com.br/ (consultado em 05/12/2026).
 */
export const site = {
  name: "Blancard Torres Filho",
  shortName: "Blancard Torres",
  role: "Ortodontista",
  city: "Garanhuns",
  state: "PE",
  cro: "CRO-PE 7432",
  instagramHandle: "blancardtorresortodontia",
  instagram: "https://www.instagram.com/blancardtorresortodontia/",
  /** WhatsApp usado pelos botões de agendamento do site oficial. */
  whatsapp: "5587988582294",
  /** Telefone de contato publicado no site oficial (difere do WhatsApp — confirmar com a clínica). */
  phone: { display: "+55 (87) 98157-7767", tel: "+5587981577767" },
  clinic: "Clínica Conceito Odontologia",
  address: {
    street: "Av. Rui Barbosa, 488",
    district: "Heliópolis",
    city: "Garanhuns",
    state: "PE",
    zip: "55296-300",
  },
  hours: "Segunda a sexta, 08h às 18h",
  hoursNote: "Atendimento com hora marcada",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Conceito%20Odontologia%20Av.%20Rui%20Barbosa%20488%20Heli%C3%B3polis%20Garanhuns%20PE",
  credentials: [
    "Especialista em Ortodontia",
    "Mestre em Ortodontia",
    "Membro da Associação Brasileira de Ortodontia (ABOR)",
    "Membro da Associação Brasileira e Latino-Americana de Ortodontia (ALADO)",
  ],
  stats: { years: 20, cases: 1000 },
};

/**
 * Domínio final e indexação — definidos por variáveis de ambiente na publicação:
 *   NEXT_PUBLIC_SITE_URL=https://dominio-final.com.br
 *   NEXT_PUBLIC_INDEXAR=1   (só quando o site estiver aprovado e publicado)
 * Por defeito usa o domínio do site oficial atual e NÃO indexa.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://drblancard.com.br").replace(/\/$/, "");
export const indexable = process.env.NEXT_PUBLIC_INDEXAR === "1";

export const nav = [
  { href: "/#sobre", label: "Sobre" },
  { href: "/#clinica", label: "Clínica" },
  { href: "/#tratamentos", label: "Tratamentos" },
  { href: "/#resultados", label: "Resultados" },
  { href: "/#duvidas", label: "Dúvidas" },
  { href: "/#contato", label: "Contato" },
] as const;

export function whatsappLink(message = "Olá! Estou no site e gostaria de agendar uma avaliação com o Dr. Blancard.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const fullAddress = `${site.address.street} – ${site.address.district}, ${site.address.city} – ${site.address.state}, CEP ${site.address.zip}`;
