import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, ClipboardList, FileCheck2, Layers } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import HeroActions from "@/components/ui/HeroActions";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureGrid from "@/components/ui/FeatureGrid";
import SealPanel from "@/components/ui/SealPanel";
import CtaBand from "@/components/ui/CtaBand";
import { companyInfo, services } from "@/lib/data";
import { geoforteAssume, obraAssume } from "@/lib/escopo";
import { servicePages } from "@/lib/servicos";
import { SITE_URL } from "@/lib/site";

const description =
  "Fundações profundas e contenções em Salvador: hélice contínua monitorada, cortina de estacas, estacas metálicas, escavadas, Franki e pré-moldadas.";

export const metadata: Metadata = {
  title: "Serviços de fundações em Salvador",
  description,
  alternates: { canonical: "/servicos" },
  openGraph: {
    type: "website",
    url: "/servicos",
    title: "Serviços de fundações profundas e contenções",
    description,
    locale: "pt_BR",
    siteName: companyInfo.name,
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serviços de fundações profundas e contenções",
    description,
    images: ["/opengraph-image.png"],
  },
};

/**
 * Índice dos serviços: as páginas próprias (com foto), o que vem incluído numa
 * contratação de projeto e execução (escopo das propostas da empresa), quem faz
 * o quê, o selo de capacitação e a lista completa das soluções.
 */
export default function ServicosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Serviços da Geoforte Fundações",
    itemListElement: servicePages.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: `${SITE_URL}/servicos/${s.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <PageHero
          crumbs={[{ name: "Início", href: "/" }, { name: "Serviços" }]}
          title="Fundações profundas e contenções em Salvador"
          accent="contenções"
          lead="Do projeto à execução, numa contratação só: a Geoforte desenvolve o projeto executivo e executa a fundação ou a contenção com equipe e equipamentos próprios."
          images={servicePages.map((s) => ({ src: s.cover.src, alt: s.cover.alt, focus: s.cover.focus }))}
          facts={[
            { term: "Soluções", value: `${services.length} em fundações profundas`, icon: Layers },
            { term: "Escopo", value: "Projeto executivo e execução", icon: ClipboardList },
            { term: "Responsabilidade", value: "ART no CREA", icon: FileCheck2 },
            { term: "Capacitação", value: "Selo GeoSelos", icon: Award },
          ]}
          actions={<HeroActions />}
        />

        {/* Páginas próprias de serviço, com a foto da técnica */}
        <section aria-labelledby="principais" className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
          <SectionTitle
            id="principais"
            title="Como executamos cada técnica"
            lead="Etapas, quando usar, cuidados, quem faz o quê e fotos de obra, técnica por técnica."
          />
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {servicePages.map((s) => (
              <li key={s.slug} className="group relative flex flex-col">
                <div className="relative aspect-4/3 overflow-hidden bg-canvas-sunk">
                  <Image
                    src={s.cover.src}
                    alt={s.cover.alt}
                    fill
                    sizes="(min-width: 768px) 360px, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                    style={{ objectPosition: s.cover.focus }}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />
                </div>
                <h3 className="mt-5 font-display font-bold text-[1.35rem] leading-snug tracking-[-0.015em] text-ink text-balance">
                  <Link
                    href={`/servicos/${s.slug}`}
                    className="after:absolute after:inset-0 transition-colors group-hover:text-brand-ink"
                  >
                    {s.name}
                  </Link>
                </h3>
                <dl className="mt-3">
                  {s.facts.slice(0, 2).map((f) => (
                    <div key={f.term} className="flex gap-2 border-t border-rule py-2 text-[14px] leading-snug">
                      <dt className="shrink-0 font-display font-bold text-ink">{f.term}:</dt>
                      <dd className="text-ink-2">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto pt-4">
                  <p className="flex items-center justify-between border-t-2 border-ink pt-3.5 font-display font-semibold text-[13px] text-ink">
                    Como executamos
                    <ArrowRight
                      size={16}
                      aria-hidden
                      className="text-ink-3 transition-[color,transform] group-hover:translate-x-1 group-hover:text-brand-ink"
                    />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* O que vem incluído */}
        <section aria-labelledby="incluido" className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <SectionTitle
              id="incluido"
              title="O que vem incluído"
              lead="Numa contratação de projeto e execução, a Geoforte assume a engenharia e a frente de trabalho, com responsabilidade técnica registrada."
            />
            <div className="mt-12">
              <FeatureGrid items={geoforteAssume} />
            </div>
          </div>
        </section>

        {/* O que a obra prepara: o outro lado da divisão de responsabilidades */}
        <section aria-labelledby="escopo" className="on-graphite bg-graphite py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <SectionTitle
              id="escopo"
              title="O que fica a cargo da obra"
              lead="O outro lado da divisão de responsabilidades nas propostas da Geoforte. Ter isso claro desde o orçamento evita aditivos e paradas."
            />
            <div>
              <ul className="grid gap-x-10 border-t-2 border-ink sm:grid-cols-2">
                {obraAssume.map((it) => {
                  const Icon = it.icon;
                  return (
                    <li
                      key={it.title}
                      className="flex items-start gap-4 border-b border-rule py-4 text-[15px] leading-relaxed text-ink-2"
                    >
                      {Icon && (
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-rule-strong text-brand">
                          <Icon size={17} strokeWidth={1.75} aria-hidden />
                        </span>
                      )}
                      <span>
                        <strong className="block font-display font-bold text-[15.5px] text-ink">{it.title}</strong>
                        {it.text}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-6 text-[13px] leading-relaxed text-ink-3">
                Em geral, nas propostas de projeto e execução. O escopo de cada obra é definido na
                proposta.
              </p>
            </div>
          </div>
        </section>

        {/* Selo de capacitação: aqui a versão curta; as modalidades ficam em /empresa */}
        <section aria-labelledby="selo" className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
          <SectionTitle id="selo" title="Capacitação técnica reconhecida" />
          <div className="mt-12">
            <SealPanel compact />
            <Link
              href="/empresa#selo"
              className="tap mt-6 inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4 sm:ml-34"
            >
              Ver as modalidades certificadas
              <ArrowRight size={15} aria-hidden className="shrink-0" />
            </Link>
          </div>
        </section>

        {/* Todas as soluções: a mesma lista da home, com o link de cada uma */}
        <section className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <SectionTitle
              title="Todas as soluções"
              lead="As técnicas sem página própria têm um artigo no blog que explica como funcionam."
              className="lg:sticky lg:top-28 lg:self-start"
            />

            <ul className="border-t-2 border-ink">
              {services.map((s) => {
                const Icon = s.icon;
                const href = s.page ?? s.article;
                return (
                  <li
                    key={s.id}
                    className="grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-6 py-6 border-b border-rule"
                  >
                    <span className="mt-0.5 w-12 h-12 flex items-center justify-center border border-rule-strong bg-card text-ink">
                      <Icon size={28} strokeWidth={1.5} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-[17px] leading-snug text-ink">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-ink-2 text-[15px] leading-relaxed max-w-[62ch]">
                        {s.description}
                      </p>
                      {href && (
                        <Link
                          href={href}
                          className="mt-3 inline-flex items-center gap-1.5 font-display font-semibold text-[13px] text-ink transition-colors hover:text-brand-ink hover:underline underline-offset-4"
                        >
                          {s.page ? "Como executamos" : "Entenda a técnica"}
                          <ArrowRight size={14} aria-hidden />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <CtaBand
          title="Não sabe qual técnica é a ideal para o seu solo?"
          lead="A escolha certa da fundação começa na análise do projeto e do subsolo. Envie os dados da obra e a engenharia da Geoforte indica a solução."
        />
      </main>
      <Footer />
    </>
  );
}
