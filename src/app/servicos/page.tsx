import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { companyInfo, services } from "@/lib/data";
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

const h2 =
  "font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance";

/**
 * Índice dos serviços: as páginas próprias primeiro (com foto) e, abaixo, a
 * lista completa da home, com o link para a página ou para o artigo que
 * explica cada técnica. Só textos já publicados: nada técnico novo aqui.
 */
export default function ServicosPage() {
  const whatsapp = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
    "Olá! Gostaria de falar sobre a fundação da minha obra.",
  )}`;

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
      <main className="pt-28 sm:pt-32">
        <section className="max-w-6xl mx-auto px-5 pb-16 sm:pb-20">
          <Breadcrumbs
            items={[
              { name: "Início", href: "/" },
              { name: "Serviços" },
            ]}
          />
          <div className="mt-8 max-w-[52rem]">
            <div className="rule-driven max-w-64" aria-hidden />
            <h1 className="mt-7 font-display font-bold text-[clamp(2.1rem,4.8vw,3.5rem)] leading-[1.04] tracking-[-0.032em] text-ink text-balance">
              Fundações profundas e contenções em Salvador
            </h1>
            <p className="mt-6 text-ink-2 text-[18px] leading-relaxed max-w-[60ch]">
              Do projeto à execução. Escolha a técnica para ver como a Geoforte executa ou, se
              ainda não sabe qual é a ideal para o seu solo, peça um diagnóstico à engenharia.
            </p>
          </div>

          {/* Páginas próprias de serviço, com a foto da técnica */}
          <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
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
                <h2 className="mt-5 font-display font-bold text-[1.35rem] leading-snug tracking-[-0.015em] text-ink text-balance">
                  <Link
                    href={`/servicos/${s.slug}`}
                    className="after:absolute after:inset-0 transition-colors group-hover:text-brand-ink"
                  >
                    {s.name}
                  </Link>
                </h2>
                <p className="mt-2.5 text-ink-2 text-[15px] leading-relaxed">{s.intro.split(". ")[0]}.</p>
                <div className="mt-auto pt-5">
                  <p className="flex items-center justify-between border-t border-rule pt-3.5 font-display font-semibold text-[13.5px] text-ink">
                    Como executamos
                    <ArrowRight
                      size={16}
                      aria-hidden
                      className="text-brand-ink transition-transform group-hover:translate-x-1"
                    />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Todas as soluções: a mesma lista da home, com o link de cada uma */}
        <section className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 className={`mt-7 ${h2}`}>Todas as soluções</h2>
              <p className="mt-4 text-ink-2 text-[17px] leading-relaxed">
                As técnicas sem página própria têm um artigo no blog que explica como funcionam.
              </p>
            </div>

            <ul className="border-t-2 border-ink">
              {services.map((s) => {
                const Icon = s.icon;
                const href = s.page ?? s.article;
                return (
                  <li
                    key={s.id}
                    className="grid grid-cols-[auto_1fr] gap-x-5 sm:gap-x-6 py-6 border-b border-rule"
                  >
                    <span className="mt-0.5 w-11 h-11 flex items-center justify-center border border-rule-strong text-ink">
                      <Icon size={21} strokeWidth={1.6} aria-hidden />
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
                          className="mt-3 inline-flex items-center gap-1.5 font-display font-semibold text-[13.5px] text-brand-ink hover:underline underline-offset-4"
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

        {/* Pedido de diagnóstico */}
        <section className="on-graphite bg-graphite py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <div className="rule-driven max-w-64" aria-hidden />
            <h2 className={`mt-7 ${h2} max-w-[22ch]`}>
              Não sabe qual técnica é a ideal para o seu solo?
            </h2>
            <p className="mt-5 text-ink-2 text-lg leading-relaxed max-w-[52ch]">
              A escolha certa da fundação começa na análise do projeto e do subsolo. Envie os
              dados da obra e a engenharia da Geoforte indica a solução.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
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
                className="inline-flex items-center gap-2.5 px-7 py-4 text-ink text-[15px] font-display font-medium border border-white/25 hover:border-white/60 hover:bg-white/5 transition-colors"
              >
                <MessageCircle size={17} aria-hidden />
                Conversar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
