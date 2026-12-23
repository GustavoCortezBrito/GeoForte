import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, MessageCircle, TriangleAlert } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import HeroActions from "@/components/ui/HeroActions";
import SectionTitle from "@/components/ui/SectionTitle";
import ScopeSplit from "@/components/ui/ScopeSplit";
import Gallery from "@/components/ui/Gallery";
import FaqList from "@/components/ui/FaqList";
import CtaBand from "@/components/ui/CtaBand";
import { companyInfo } from "@/lib/data";
import { getPost } from "@/lib/blog";
import { getServicePage, servicePages } from "@/lib/servicos";
import { SITE_URL } from "@/lib/site";
import { businessJsonLd } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

// Só as páginas descritas em lib/servicos; qualquer outro endereço é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServicePage((await params).slug);
  if (!service) return {};
  const url = `/servicos/${service.slug}`;
  return {
    title: service.seoTitle,
    description: service.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: service.title,
      description: service.description,
      url,
      locale: "pt_BR",
      siteName: companyInfo.name,
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
    },
  };
}

// Trecho do título em laranja no topo de cada página.
const accents: Record<string, string> = {
  "estaca-helice-continua": "hélice contínua",
  "contencao-cortina-de-estacas": "cortina de estacas",
  "estacas-metalicas": "metálicas",
};

function IconList({ items, kind }: { items: string[]; kind: "quando" | "atencao" }) {
  const Icon = kind === "quando" ? CircleCheck : TriangleAlert;
  return (
    <ul className="mt-6 border-t-2 border-ink">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 border-b border-rule py-3.5 text-[16px] leading-relaxed text-ink-2"
        >
          <Icon
            size={18}
            strokeWidth={1.9}
            aria-hidden
            className={`mt-[3px] shrink-0 ${kind === "quando" ? "text-brand-ink" : "text-ink-3"}`}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ServicoPage({ params }: Props) {
  const service = getServicePage((await params).slug);
  if (!service) notFound();

  const posts = service.posts.map(getPost).filter((p) => p !== undefined);
  // Foto ao lado das etapas: a última da galeria, para não repetir a capa do topo.
  const stepPhoto = service.photos[service.photos.length - 1];
  const whatsappText = `Olá! Gostaria de falar sobre ${service.name.toLowerCase()} para a minha obra.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: `${SITE_URL}/servicos/${service.slug}`,
    image: `${SITE_URL}${service.cover.src}`,
    areaServed: businessJsonLd.areaServed,
    provider: businessJsonLd,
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
          crumbs={[
            { name: "Início", href: "/" },
            { name: "Serviços", href: "/servicos" },
            { name: service.name },
          ]}
          title={service.title}
          accent={accents[service.slug]}
          lead={service.intro}
          images={[service.cover]}
          caption={service.cover.caption}
          facts={service.facts}
          actions={<HeroActions whatsappText={whatsappText} />}
        />

        {/* Execução: a sequência é informação, por isso numerada */}
        <section aria-labelledby="execucao" className="bg-canvas-sunk py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionTitle
                id="execucao"
                title="Como é executada"
                lead={`${service.steps.length} etapas, na ordem em que acontecem na obra.`}
              />
              {stepPhoto && (
                <figure className="mt-10 hidden lg:block">
                  <div className="relative aspect-4/5 overflow-hidden bg-graphite">
                    <Image
                      src={stepPhoto.src}
                      alt={stepPhoto.alt}
                      fill
                      sizes="440px"
                      className="object-cover"
                      style={{ objectPosition: stepPhoto.focus }}
                    />
                  </div>
                  <figcaption className="mt-3 border-t border-rule pt-2.5 text-[13px] text-ink-3">
                    {stepPhoto.caption ?? "Registro de obra da Geoforte"}
                  </figcaption>
                </figure>
              )}
            </div>
            <ol className="relative">
              {/* A linha vertical liga as etapas, como a estaca liga as camadas */}
              <span aria-hidden className="absolute left-[1.375rem] top-6 bottom-6 w-[2px] bg-rule-strong" />
              {service.steps.map((step, i) => (
                <li key={step.title} className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-8 last:pb-0">
                  <span className="relative z-10 flex h-11 w-11 items-center justify-center bg-graphite font-display font-bold text-[16px] tabular-nums text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="border border-rule bg-card p-5 sm:p-6">
                    <h3 className="font-display font-bold text-[18px] leading-snug text-ink">{step.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 py-20 sm:py-24 grid gap-x-14 gap-y-14 md:grid-cols-2">
          <div>
            <SectionTitle title="Quando considerar" />
            <IconList items={service.when} kind="quando" />
          </div>
          <div>
            <SectionTitle title="Pontos de atenção" />
            <IconList items={service.care} kind="atencao" />
          </div>
        </section>

        {/* Quem faz o quê */}
        <section aria-labelledby="escopo" className="on-graphite bg-graphite py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <SectionTitle
              id="escopo"
              title="Quem faz o quê"
              lead="Numa contratação de projeto e execução, o que fica com a Geoforte e o que a obra prepara."
            />
            <div className="mt-12">
              <ScopeSplit
                geoforte={service.delivers}
                obra={service.site}
                geoforteTitle="A Geoforte fornece"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="em-obra" className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
          <SectionTitle
            id="em-obra"
            title="Em obra"
            lead="Fotos reais de obras executadas pela Geoforte. Toque numa foto para ampliar."
          />
          <div className="mt-10">
            <Gallery
              label={`Fotos de obra: ${service.name}`}
              aspect="aspect-3/4"
              columns={
                service.photos.length <= 2
                  ? "grid-cols-2"
                  : service.photos.length === 4
                    ? "grid-cols-2 lg:grid-cols-4"
                    : "grid-cols-2 lg:grid-cols-3"
              }
              sizes="(min-width: 1024px) 370px, 50vw"
              photos={service.photos}
            />
          </div>
        </section>

        <section aria-labelledby="perguntas" className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionTitle id="perguntas" title="Perguntas frequentes" />
              <a
                href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 flex items-center gap-4 border border-rule-strong bg-card p-4 transition-colors hover:border-ink"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-graphite text-brand">
                  <MessageCircle size={20} strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display font-bold text-[15px] text-ink">Ficou alguma dúvida?</span>
                  <span className="block text-[13px] text-ink-2">Pergunte à engenharia no WhatsApp</span>
                </span>
                <ArrowRight size={16} aria-hidden className="shrink-0 text-brand-ink transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <FaqList items={service.faq} />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div>
              <SectionTitle title="Leia também" />
              <ul className="mt-8 border-t-2 border-ink">
                {posts.map((p) => (
                  <li key={p.slug} className="border-b border-rule">
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group flex items-center gap-5 py-4 font-display font-bold text-[16.5px] leading-snug text-ink hover:text-brand-ink transition-colors"
                    >
                      <span className="relative block h-16 w-24 shrink-0 overflow-hidden bg-graphite">
                        {p.cover && (
                          <Image
                            src={p.cover.src}
                            alt={p.cover.alt}
                            fill
                            sizes="96px"
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                            style={{ objectPosition: p.cover.focus }}
                          />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        {p.title}
                        <span className="mt-1 block font-body font-normal text-[13px] text-ink-3">
                          {p.category} · {p.readingMinutes} min de leitura
                        </span>
                      </span>
                      <ArrowRight
                        size={17}
                        aria-hidden
                        className="shrink-0 text-ink-3 transition-[color,transform] group-hover:translate-x-1 group-hover:text-brand-ink"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionTitle title="Outros serviços" />
              <ul className="mt-8 border-t-2 border-ink">
                {servicePages
                  .filter((s) => s.slug !== service.slug)
                  .map((s) => (
                    <li key={s.slug} className="border-b border-rule">
                      <Link
                        href={`/servicos/${s.slug}`}
                        className="group flex items-center gap-4 py-4 font-display font-bold text-[16.5px] leading-snug text-ink hover:text-brand-ink transition-colors"
                      >
                        <span className="relative block h-14 w-14 shrink-0 overflow-hidden bg-graphite">
                          <Image
                            src={s.cover.src}
                            alt={s.cover.alt}
                            fill
                            sizes="56px"
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                            style={{ objectPosition: s.cover.focus }}
                          />
                        </span>
                        <span className="flex-1">{s.name}</span>
                        <ArrowRight size={16} aria-hidden className="shrink-0 text-ink-3 transition-[color,transform] group-hover:translate-x-1 group-hover:text-brand-ink" />
                      </Link>
                    </li>
                  ))}
                <li className="border-b border-rule">
                  <Link
                    href="/servicos"
                    className="inline-flex items-center gap-1.5 py-4 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
                  >
                    Ver todas as soluções
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <CtaBand
          title={`Vai usar ${service.name.toLowerCase()} na sua obra?`}
          whatsappText={whatsappText}
        />
      </main>
      <Footer />
    </>
  );
}
