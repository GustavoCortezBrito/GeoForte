import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, BrickWall, Building2, Camera, Layers, MapPin, type LucideIcon } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import HeroActions from "@/components/ui/HeroActions";
import CtaBand from "@/components/ui/CtaBand";
import Gallery from "@/components/ui/Gallery";
import ServiceIndex from "@/components/ui/ServiceIndex";
import FilterableGallery from "@/components/ui/FilterableGallery";
import { companyInfo, projects, registroPhotos, registroTemas, type Project } from "@/lib/data";
import { servicePages } from "@/lib/servicos";

const description =
  "Obras de referência da Geoforte: contenções em cortina de estacas em Salvador, fundações em estacas metálicas e hélice contínua e registros de obra.";

export const metadata: Metadata = {
  title: "Projetos de referência",
  description,
  alternates: { canonical: "/projetos" },
  openGraph: {
    type: "website",
    url: "/projetos",
    title: "Projetos de referência | Geoforte Fundações",
    description,
    locale: "pt_BR",
    siteName: companyInfo.name,
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projetos de referência | Geoforte Fundações",
    description,
    images: ["/opengraph-image.png"],
  },
};

const anchor = (type: string) =>
  `tipo-${type
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

// Uma linha sobre cada grupo. Contenções: texto do Anexo B (obras executadas) da
// proposta GEO 2701A/25; o resto, das páginas de serviço.
const typeNotes: Record<string, string> = {
  "Contenção em cortina de estacas justapostas":
    "Cortinas de estacas justapostas, com vigas de coroamento, em terrenos litorâneos e junto a edificações existentes: estacas executadas lado a lado antes da escavação, para conter o terreno dos subsolos.",
  Fundações: "Fundações profundas em estacas metálicas cravadas e em hélice contínua monitorada.",
  Comercial: "Empreendimento comercial na lista de obras de referência da empresa.",
};

// Ícone de cada grupo na faixa de fatos do topo.
const typeIcons: Record<string, LucideIcon> = {
  "Contenção em cortina de estacas justapostas": BrickWall,
  Fundações: Layers,
  Comercial: Building2,
};

const serviceName = (slug?: string) => servicePages.find((s) => s.slug === slug)?.name;

/**
 * Obras por tipo, cada uma com a técnica e o caminho para a página dela; as
 * fotos abrem ampliadas. Só obras com foto e só dados que a equipe informou
 * (nome, tipo e, nas contenções, o local): sem ficha técnica inventada.
 */
export default function ProjetosPage() {
  const groups = Object.entries(
    projects
      .filter((p) => p.image)
      .reduce<Record<string, Project[]>>((acc, p) => {
        (acc[p.type] ??= []).push(p);
        return acc;
      }, {}),
  );

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          crumbs={[{ name: "Início", href: "/" }, { name: "Projetos" }]}
          title="Projetos de referência"
          accent="referência"
          lead="Alguns dos mais de 1.500 projetos executados em obras comerciais, industriais e residenciais em todo o Brasil. Fotos reais das obras, apenas recortadas."
          images={[
            {
              src: "/images/obras/mana-kai-cortina.jpg",
              alt: "Cortina de estacas com vigas de concreto ao longo da escavação, sob céu azul",
              focus: "40% 48%",
            },
            {
              src: "/images/obras/beach-class-jagauribe.jpg",
              alt: "Bate-estacas e perfis metálicos na frente de trabalho, com edifícios em construção ao fundo",
              focus: "50% 40%",
            },
            {
              src: "/images/obras/adorato-cabula.jpg",
              alt: "Perfuratriz com trado helicoidal em operação, junto à contenção em concreto",
              focus: "60% 50%",
            },
          ]}
          facts={[
            ...groups.map(([type, items]) => ({
              term: type === "Contenção em cortina de estacas justapostas" ? "Contenções" : type,
              icon: typeIcons[type],
              value: (
                <a
                  href={`#${anchor(type)}`}
                  className="inline-flex items-center gap-1.5 hover:text-brand transition-colors"
                >
                  {items.length} {items.length === 1 ? "obra" : "obras"}
                  <ArrowDown size={14} aria-hidden className="text-brand" />
                </a>
              ),
            })),
            {
              term: "Registros de obra",
              icon: Camera,
              value: (
                <a href="#registros" className="inline-flex items-center gap-1.5 hover:text-brand transition-colors">
                  {registroPhotos.length} fotos
                  <ArrowDown size={14} aria-hidden className="text-brand" />
                </a>
              ),
            },
          ]}
          actions={
            <HeroActions whatsappText="Olá! Vi os projetos da Geoforte e gostaria de falar sobre a minha obra." />
          }
        />

        {groups.map(([type, items], gi) => {
          const techniques = [...new Set(items.map((p) => p.service).filter(Boolean))] as string[];
          const places = [...new Set(items.map((p) => p.location).filter(Boolean))] as string[];
          const portrait = items.every((p) => p.portrait);
          return (
            <section
              key={type}
              id={anchor(type)}
              aria-labelledby={`${anchor(type)}-titulo`}
              className={`scroll-mt-20 border-t border-rule py-20 sm:py-24 ${
                gi % 2 === 0 ? "bg-canvas-sunk" : ""
              }`}
            >
              <div className="max-w-6xl mx-auto px-5 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <div className="rule-driven max-w-64" aria-hidden />
                  <h2
                    id={`${anchor(type)}-titulo`}
                    className="mt-7 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance"
                  >
                    {type}
                  </h2>
                  {typeNotes[type] && (
                    <p className="mt-4 text-ink-2 text-[16px] leading-relaxed">{typeNotes[type]}</p>
                  )}
                  <dl className="mt-7 border-t-2 border-ink">
                    <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                      <dt className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">
                        Obras nesta página
                      </dt>
                      <dd className="font-display font-bold text-[15px] text-ink tabular-nums">
                        {items.length}
                      </dd>
                    </div>
                    {places.length > 0 && (
                      <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                        <dt className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">
                          Local
                        </dt>
                        <dd className="flex items-center gap-1.5 text-[15px] text-ink">
                          <MapPin size={14} strokeWidth={1.75} aria-hidden className="text-brand-ink" />
                          {places.join(", ")}
                        </dd>
                      </div>
                    )}
                  </dl>
                  {techniques.length > 0 && (
                    <ul className="mt-6 space-y-2">
                      {techniques.map((slug) => (
                        <li key={slug}>
                          <Link
                            href={`/servicos/${slug}`}
                            className="inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
                          >
                            {serviceName(slug)}: como executamos
                            <ArrowRight size={14} aria-hidden />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Gallery
                  label={`Fotos: ${type}`}
                  aspect={portrait ? "aspect-3/4" : items.length === 1 ? "aspect-4/3 sm:aspect-16/9" : "aspect-4/3"}
                  columns={portrait ? "grid-cols-2" : items.length === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}
                  featureFirst={!portrait && items.length % 2 === 1 && items.length > 1}
                  sizes={
                    portrait
                      ? "(min-width: 1024px) 340px, 50vw"
                      : items.length === 1
                        ? "(min-width: 1024px) 720px, 100vw"
                        : "(min-width: 1024px) 340px, 100vw"
                  }
                  photos={items.map((p) => ({
                    src: p.image!,
                    alt: p.alt ?? "",
                    focus: p.focus,
                    caption: p.title,
                    note:
                      [serviceName(p.service), p.location].filter(Boolean).join(" · ") || "Obra de referência",
                  }))}
                />
              </div>
            </section>
          );
        })}

        <section
          id="registros"
          aria-labelledby="registros-titulo"
          className="scroll-mt-20 border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5">
            <div className="rule-driven max-w-64" aria-hidden />
            <h2
              id="registros-titulo"
              className="mt-7 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink"
            >
              Registros de obra
            </h2>
            <p className="mt-4 max-w-[60ch] text-ink-2 text-[16px] leading-relaxed">
              Cortinas de estacas, perfuratrizes, bate-estacas e frentes de trabalho em obras
              executadas pela Geoforte. Filtre por técnica.
            </p>
            <div className="mt-10">
              <FilterableGallery
                label="Registros de obra"
                photos={registroPhotos}
                temas={registroTemas}
              />
            </div>
          </div>
        </section>

        <section className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <div className="rule-driven max-w-64" aria-hidden />
            <h2 className="mt-7 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink">
              As técnicas por trás das obras
            </h2>
            <p className="mt-4 max-w-[60ch] text-ink-2 text-[16px] leading-relaxed">
              Cada solução tem uma página com as etapas de execução ou um artigo que explica a
              técnica.
            </p>
            <div className="mt-10">
              <ServiceIndex />
            </div>
          </div>
        </section>

        <CtaBand
          title="Quer uma solução como estas na sua obra?"
          whatsappText="Olá! Vi os projetos da Geoforte e gostaria de falar sobre a minha obra."
        />
      </main>
      <Footer />
    </>
  );
}
