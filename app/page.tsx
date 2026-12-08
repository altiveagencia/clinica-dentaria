import { Suspense } from "react";
import { About } from "@/components/About";
import { Clinic } from "@/components/Clinic";
import { Contact } from "@/components/Contact";
import { Diagnosis } from "@/components/Diagnosis";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { Hero } from "@/components/Hero";
import { MobileCta } from "@/components/MobileCta";
import { Technology } from "@/components/Technology";
import { Results } from "@/components/Results";
import { RevealObserver } from "@/components/RevealObserver";
import { Testimonials } from "@/components/Testimonials";
import { Treatments } from "@/components/Treatments";
import { site, siteUrl } from "@/lib/site";

const dentistLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: `Dr. ${site.name} — Ortodontia`,
  medicalSpecialty: "Orthodontic",
  url: `${siteUrl}/`,
  image: `${siteUrl}/images/dr-blancard-consultorio.jpg`,
  telephone: site.phone.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.district}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "BR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  areaServed: "Agreste Meridional, Pernambuco",
  sameAs: [site.instagram, "https://drblancard.com.br/"],
  employee: {
    "@type": "Person",
    name: `Dr. ${site.name}`,
    jobTitle: "Ortodontista",
    identifier: site.cro,
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistLd) }} />
      {/* Cada <Suspense> é uma fronteira de hidratação: o React ativa as partes
          interativas uma a uma, devolvendo a vez ao navegador entre elas
          (sem uma única tarefa longa no arranque). O HTML chega todo de uma vez. */}
      <Suspense><Header /></Suspense>
      <PageTransition>
      <main id="conteudo">
        <Suspense><Hero /></Suspense>
        <About />
        <Clinic />
        <Suspense><Treatments /></Suspense>
        <Technology />
        <Suspense><Results /></Suspense>
        <Testimonials />
        <Suspense><Diagnosis /></Suspense>
        <Faq />
        <Suspense><Contact /></Suspense>
      </main>
      <Footer />
      </PageTransition>
      <Suspense><MobileCta /></Suspense>
      <RevealObserver />
    </>
  );
}
