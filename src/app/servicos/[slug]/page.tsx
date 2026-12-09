import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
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

function SquareList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 border-t-2 border-ink">
      {items.map((item) => (
        <li
          key={item}
          className="relative border-b border-rule py-3.5 pl-6 text-[16px] leading-relaxed text-ink-2 before:absolute before:left-0 before:top-[1.55em] before:h-2 before:w-2 before:bg-brand"
        >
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
  const whatsappText = `Olá! Gostaria de falar sobre ${service.name.toLowerCase()} para a minha obra.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: `${SITE_URL}/servicos/${service.slug}`,
    image: `${SITE_URL}${service.cover.src}`,
    areaServed: { "@type": "Country", name: "Brasil" },
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#empresa`,
      name: companyInfo.name,
      legalName: companyInfo.fullName,
      url: SITE_URL,
      telephone: companyInfo.phone,
    },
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
          <div className="max-w-6xl mx-auto px-5">
            <SectionTitle id="execucao" title="Como é executada" />
            <ol className="mt-10 border-t-2 border-ink">
              {service.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-rule py-6 md:grid-cols-[4rem_minmax(0,4fr)_minmax(0,7fr)] md:gap-x-8"
                >
                  <span className="font-display font-bold text-2xl leading-none tabular-nums text-brand-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display font-bold text-[19px] leading-snug text-ink">
                    {step.title}
                  </h3>
                  <p className="col-start-2 mt-2 text-[16px] leading-relaxed text-ink-2 max-w-[62ch] md:col-start-auto md:mt-0">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 py-20 sm:py-24 grid gap-x-14 gap-y-14 md:grid-cols-2">
          <div>
            <SectionTitle title="Quando considerar" />
            <SquareList items={service.when} />
          </div>
          <div>
            <SectionTitle title="Pontos de atenção" />
            <SquareList items={service.care} />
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
            <SectionTitle id="perguntas" title="Perguntas frequentes" className="lg:sticky lg:top-28 lg:self-start" />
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
                      className="group flex items-center justify-between gap-6 py-4 font-display font-bold text-[17px] leading-snug text-ink hover:text-brand-ink transition-colors"
                    >
                      {p.title}
                      <ArrowRight
                        size={17}
                        aria-hidden
                        className="shrink-0 text-brand transition-transform group-hover:translate-x-1"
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
                        className="block py-4 font-display font-bold text-[17px] leading-snug text-ink hover:text-brand-ink transition-colors"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                <li className="border-b border-rule">
                  <Link
                    href="/servicos"
                    className="block py-4 text-[15px] text-ink-2 hover:text-ink transition-colors"
                  >
                    Ver todas as soluções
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
