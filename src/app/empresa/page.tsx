import type { Metadata } from "next";
import Image from "next/image";
import { Award, Check, ClipboardList, HardHat, MapPin, Phone, Mail } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import HeroActions from "@/components/ui/HeroActions";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureGrid from "@/components/ui/FeatureGrid";
import SealPanel from "@/components/ui/SealPanel";
import CtaBand from "@/components/ui/CtaBand";
import Gallery from "@/components/ui/Gallery";
import ServiceIndex from "@/components/ui/ServiceIndex";
import IntegratedSolution from "@/components/sections/IntegratedSolution";
import Timeline from "@/components/sections/Timeline";
import { campoPhotos, companyInfo, googleMapsUrl, officePhotos, workPhotos } from "@/lib/data";
import { geoforteAssume, seguranca } from "@/lib/escopo";

const description =
  "Conheça a Geoforte Fundações: fundações profundas e contenções do projeto à execução, com equipe e equipamentos próprios e sede em Salvador.";

export const metadata: Metadata = {
  title: "Empresa de fundações profundas em Salvador",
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

const h2 =
  "font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance";

// Fotos reais de equipamentos e frentes de trabalho (enviadas pela equipe).
const fieldPhotos = [
  {
    src: "/images/obras/trado-helicoidal.jpg",
    alt: "Trado helicoidal contínuo de uma perfuratriz em operação",
    caption: "Trado helicoidal em operação",
    note: "Registro de obra",
    focus: "50% 42%",
  },
  campoPhotos.helice1,
  campoPhotos.equip2,
  workPhotos[3],
  {
    src: "/images/obras/adorato-cabula.jpg",
    alt: "Perfuratriz com trado helicoidal em operação, junto à contenção em concreto",
    caption: "Adorato Cabula",
    note: "Obra de referência",
  },
  {
    src: "/images/obras/beach-class-jagauribe.jpg",
    alt: "Bate-estacas e perfis metálicos na frente de trabalho, com edifícios em construção ao fundo",
    caption: "Beach Class Jagauribe",
    note: "Obra de referência",
  },
  {
    src: "/images/obras/pocos-carmopolis.jpg",
    alt: "Estaca metálica tubular no bate-estacas, com marcações de comprimento ao longo do fuste",
    caption: "Poços Carmópolis",
    note: "Obra de referência",
  },
  campoPhotos.equip4,
];

/**
 * A empresa numa página: quem é, como trabalha (Solução Integrada), o trabalho
 * em campo, a trajetória, o que faz e onde fica. Textos e números são os que
 * o site já publica; "projeto e execução com equipe e equipamentos próprios"
 * vem das propostas comerciais da empresa.
 */
export default function EmpresaPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero
          crumbs={[{ name: "Início", href: "/" }, { name: "Empresa" }]}
          title="Sobre a Geoforte"
          accent="Geoforte"
          lead="Fundações profundas e contenções do projeto à execução, com equipe e equipamentos próprios. A mesma engenharia que define a solução acompanha a obra até a entrega."
          images={[
            {
              src: "/images/obras/perfuratriz-geoforte.jpg",
              alt: "Perfuratriz com a marca Geoforte e trado helicoidal, com a equipe de capacete em volta",
              focus: "50% 66%",
            },
          ]}
          caption="Perfuratriz da Geoforte em obra."
          facts={[
            { term: "Sede", value: `${a.city}, ${a.state}`, icon: MapPin },
            { term: "Escopo", value: "Projeto e execução", icon: ClipboardList },
            { term: "Equipe e equipamentos", value: "Próprios", icon: HardHat },
            { term: "Capacitação", value: "Selo GeoSelos", icon: Award },
          ]}
          actions={<HeroActions />}
        />

        {/* Quem somos: texto à esquerda, missão e princípios à direita */}
        <section
          id="empresa"
          aria-labelledby="quem-somos"
          className="bg-canvas-sunk border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 id="quem-somos" className={`mt-7 ${h2}`}>
                Quem somos
              </h2>
              <p className="mt-5 text-ink-2 text-[17px] leading-relaxed">
                No mercado desde 1995, a Geoforte é reconhecida por sua excelência técnica e
                confiabilidade operacional. São mais de 1.500 projetos executados em todo o Brasil,
                com mais de 250 clientes recorrentes.
              </p>
              <p className="mt-4 text-ink-2 text-[17px] leading-relaxed">
                A empresa desenvolve o projeto geotécnico e executa a fundação ou a contenção com
                equipe e equipamentos próprios: a mesma engenharia que define a solução acompanha
                a obra até a entrega.
              </p>
              <figure className="mt-10">
                <div className="rule-driven max-w-40" aria-hidden />
                <blockquote className="mt-5 font-display text-[19px] leading-[1.5] text-ink text-balance">
                  {companyInfo.mission}
                </blockquote>
                <figcaption className="mt-3 text-[11px] font-display font-bold uppercase tracking-[0.16em] text-ink-3">
                  Missão Geoforte
                </figcaption>
              </figure>
            </div>

            <div>
              <h3 className="font-display font-bold text-[19px] leading-snug text-ink">
                Princípios fundamentais
              </h3>
              <ul className="mt-4 border-t-2 border-ink">
                {companyInfo.principles.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3.5 border-b border-rule py-4 text-[15.5px] leading-relaxed text-ink-2"
                  >
                    <Check
                      size={17}
                      strokeWidth={2.25}
                      aria-hidden
                      className="mt-[3px] shrink-0 text-brand-ink"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="selo-titulo" id="selo" className="scroll-mt-20 py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <SectionTitle
              id="selo-titulo"
              title="Capacitação técnica reconhecida"
              lead="O selo GeoSelos reconhece a capacitação técnica da Geoforte em sete modalidades de fundações especiais e contenções."
            />
            <div className="mt-12">
              <SealPanel />
            </div>
          </div>
        </section>

        <IntegratedSolution />

        <section aria-labelledby="seguranca" className="bg-canvas-sunk py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <SectionTitle
              id="seguranca"
              title="Segurança e responsabilidade técnica"
              lead="O que acompanha cada obra, segundo o escopo das propostas da Geoforte."
            />
            <div className="mt-12">
              <FeatureGrid
                items={[...seguranca, geoforteAssume[4], geoforteAssume[5]]}
                columns="sm:grid-cols-2 lg:grid-cols-3"
              />
            </div>
          </div>
        </section>

        {/* Em campo */}
        <section aria-labelledby="em-campo" className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <div>
                <div className="rule-driven max-w-64" aria-hidden />
                <h2 id="em-campo" className={`mt-7 ${h2}`}>
                  Em campo
                </h2>
                <p className="mt-4 max-w-[56ch] text-ink-2 text-[16px] leading-relaxed">
                  Perfuratrizes e frentes de trabalho em obras executadas pela Geoforte. Toque numa
                  foto para ampliar.
                </p>
              </div>
            </div>
            <div className="mt-10">
              <Gallery label="Equipamentos em campo" aspect="aspect-3/4" photos={fieldPhotos} />
            </div>
          </div>
        </section>

        <div className="border-t border-rule">
          <Timeline />
        </div>

        {/* O que fazemos */}
        <section aria-labelledby="o-que-fazemos" className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <div className="rule-driven max-w-64" aria-hidden />
            <h2 id="o-que-fazemos" className={`mt-7 ${h2}`}>
              O que fazemos
            </h2>
            <p className="mt-4 max-w-[60ch] text-ink-2 text-[16px] leading-relaxed">
              Oito soluções em fundações profundas, do projeto à execução.
            </p>
            <div className="mt-10">
              <ServiceIndex />
            </div>
          </div>
        </section>

        {/* Onde estamos */}
        <section
          id="escritorio"
          aria-labelledby="onde-estamos"
          className="border-t border-rule py-20 sm:py-24 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
            <div>
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 id="onde-estamos" className={`mt-7 ${h2}`}>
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
                    <span className="mt-1 block font-display font-semibold text-[13px] text-brand-ink">
                      Abrir no mapa
                    </span>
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
