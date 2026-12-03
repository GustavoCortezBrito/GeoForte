import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import CtaBand from "@/components/ui/CtaBand";
import About from "@/components/sections/About";
import IntegratedSolution from "@/components/sections/IntegratedSolution";
import Timeline from "@/components/sections/Timeline";
import { companyInfo, googleMapsUrl, officePhotos } from "@/lib/data";

const description =
  "Conheça a Geoforte Fundações: fundações profundas e contenções do projeto à execução, com sede em Salvador. Missão, princípios, Solução Integrada e trajetória.";

export const metadata: Metadata = {
  title: "Sobre a empresa",
  description,
  alternates: { canonical: "/empresa" },
  openGraph: {
    type: "website",
    url: "/empresa",
    title: "Sobre a Geoforte Fundações",
    description,
    locale: "pt_BR",
    siteName: companyInfo.name,
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sobre a Geoforte Fundações",
    description,
    images: ["/opengraph-image.png"],
  },
};

const a = companyInfo.address;

/**
 * A empresa numa página só, com as seções que já estão na home (quem somos,
 * Solução Integrada, trajetória) e o escritório. Nenhum dado novo aqui.
 */
export default function EmpresaPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-32">
        <div className="pb-16 sm:pb-20">
          <PageHeader
            crumbs={[{ name: "Início", href: "/" }, { name: "Empresa" }]}
            title="Sobre a Geoforte"
            lead="Solução completa em fundações profundas e contenções, do projeto à execução, com sede em Salvador."
          />
        </div>

        <About title="Quem somos" />
        <IntegratedSolution />
        <Timeline />

        {/* Escritório */}
        <section
          id="escritorio"
          className="bg-canvas-sunk border-t border-rule py-20 sm:py-24 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div>
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 className="mt-7 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance">
                Onde estamos
              </h2>
              <address className="mt-8 not-italic border-t-2 border-ink">
                <a
                  href={googleMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 border-b border-rule py-4 text-[15.5px] leading-relaxed text-ink-2 hover:text-ink transition-colors"
                >
                  <MapPin size={17} strokeWidth={1.75} aria-hidden className="mt-1 shrink-0 text-brand-ink" />
                  <span>
                    {a.street}, {a.complement}
                    <br />
                    {a.neighborhood}, {a.city} – {a.state}, {a.cep}
                  </span>
                </a>
                <a
                  href={`tel:+55${companyInfo.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-3 border-b border-rule py-4 text-[15.5px] text-ink-2 hover:text-ink transition-colors tabular-nums"
                >
                  <Phone size={17} strokeWidth={1.75} aria-hidden className="shrink-0 text-brand-ink" />
                  {companyInfo.phone}
                </a>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-3 border-b border-rule py-4 text-[15.5px] text-ink-2 hover:text-ink transition-colors"
                >
                  <Mail size={17} strokeWidth={1.75} aria-hidden className="shrink-0 text-brand-ink" />
                  {companyInfo.email}
                </a>
              </address>
            </div>

            <figure>
              <div className="grid grid-cols-2 gap-4">
                {officePhotos.map((p) => (
                  <div key={p.src} className="relative aspect-3/4 overflow-hidden bg-card">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 320px, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <figcaption className="mt-3 text-[13px] text-ink-3">
                Hangar Business Park, o complexo onde fica o escritório.
              </figcaption>
            </figure>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
