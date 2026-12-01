import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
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
      images: ["/opengraph-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
      images: ["/opengraph-image.png"],
    },
  };
}

const h2 =
  "font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance";

function SquareList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5">
      {items.map((item) => (
        <li
          key={item}
          className="relative border-t border-rule py-3.5 pl-6 text-[16px] leading-relaxed text-ink-2 before:absolute before:left-0 before:top-[1.55em] before:h-2 before:w-2 before:bg-brand"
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
  const whatsapp = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    `Olá! Gostaria de falar sobre ${service.name.toLowerCase()} para a minha obra.`,
  )}`;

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
      name: companyInfo.fullName,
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
      <main className="pt-28 sm:pt-32">
        {/* Abertura: texto e ação ao lado da foto da técnica */}
        <section className="max-w-6xl mx-auto px-5 pb-20">
          <Breadcrumbs
            items={[
              { name: "Início", href: "/" },
              { name: "Serviços", href: "/#servicos" },
              { name: service.name },
            ]}
          />
          <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <div className="rule-driven max-w-64" aria-hidden />
              <h1 className="mt-7 font-display font-bold text-[clamp(2.1rem,4.8vw,3.5rem)] leading-[1.04] tracking-[-0.032em] text-ink text-balance">
                {service.title}
              </h1>
              <p className="mt-6 text-ink-2 text-[18px] leading-relaxed max-w-[58ch]">
                {service.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/#contato"
                  className="group inline-flex items-center gap-2.5 px-7 py-4 bg-brand hover:bg-brand-deep text-graphite text-[15px] font-display font-bold transition-colors"
                >
                  Solicitar diagnóstico técnico
                  <ArrowRight
                    size={17}
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-4 text-ink text-[15px] font-display font-medium border border-rule-strong hover:border-ink transition-colors"
                >
                  <MessageCircle size={17} aria-hidden />
                  Conversar no WhatsApp
                </a>
              </div>
            </div>
            <figure>
              <div className="relative aspect-4/5 overflow-hidden bg-canvas-sunk">
                <Image
                  src={service.cover.src}
                  alt={service.cover.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 500px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: service.cover.focus }}
                />
              </div>
              {service.cover.caption && (
                <figcaption className="mt-3 text-[13px] text-ink-3">
                  {service.cover.caption}
                </figcaption>
              )}
            </figure>
          </div>
        </section>

        {/* Execução: a sequência é informação, por isso numerada */}
        <section className="bg-canvas-sunk py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <h2 className={h2}>Como é executada</h2>
            <ol className="mt-8 border-t-2 border-ink">
              {service.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-rule py-6 md:grid-cols-[4rem_minmax(0,4fr)_minmax(0,7fr)] md:gap-x-8"
                >
                  <span className="font-display font-bold text-2xl leading-none tabular-nums text-brand-ink">
                    {i + 1}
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
            <h2 className={h2}>Quando considerar</h2>
            <SquareList items={service.when} />
          </div>
          <div>
            <h2 className={h2}>Pontos de atenção</h2>
            <SquareList items={service.care} />
          </div>
        </section>

        <section className="on-graphite bg-graphite py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h2 className={h2}>O que a Geoforte entrega</h2>
            <SquareList items={service.delivers} />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
          <h2 className={h2}>Em obra</h2>
          <div
            className={`mt-8 grid grid-cols-2 gap-4 sm:gap-6 ${
              service.photos.length > 2 ? "lg:grid-cols-3" : ""
            }`}
          >
            {service.photos.map((p) => (
              <figure key={p.src}>
                <div className="relative aspect-3/4 overflow-hidden bg-canvas-sunk">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 370px, 50vw"
                    className="object-cover"
                  />
                </div>
                {p.caption && (
                  <figcaption className="mt-3 font-display font-bold text-[15px] text-ink">
                    {p.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>

        <section className="bg-canvas-sunk py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h2 className={h2}>Perguntas frequentes</h2>
            <dl className="border-t-2 border-ink">
              {service.faq.map((f) => (
                <div key={f.q} className="border-b border-rule py-6">
                  <dt className="font-display font-bold text-[18px] leading-snug text-ink">
                    {f.q}
                  </dt>
                  <dd className="mt-2.5 text-[16px] leading-relaxed text-ink-2 max-w-[62ch]">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-5 py-20 sm:py-24">
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div>
              <h2 className={h2}>Leia também</h2>
              <ul className="mt-6 border-t-2 border-ink">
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
              <h2 className={h2}>Outros serviços</h2>
              <ul className="mt-6 border-t-2 border-ink">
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
                    href="/#servicos"
                    className="block py-4 text-[15px] text-ink-2 hover:text-ink transition-colors"
                  >
                    Ver todas as soluções
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
