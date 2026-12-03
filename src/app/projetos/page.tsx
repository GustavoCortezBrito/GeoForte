import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import CtaBand from "@/components/ui/CtaBand";
import { ProjectsBody } from "@/components/sections/Projects";
import { companyInfo } from "@/lib/data";
import { servicePages } from "@/lib/servicos";

const description =
  "Obras de referência da Geoforte Fundações: contenções em cortina de estacas em Salvador, fundações em estacas e registros de obra.";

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

/**
 * Página de obras: o mesmo conteúdo da seção da home (fotos reais, sem número
 * ou ficha técnica que a equipe não informou), com o caminho para cada técnica.
 */
export default function ProjetosPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-32">
        <PageHeader
          crumbs={[{ name: "Início", href: "/" }, { name: "Projetos" }]}
          title="Projetos de referência"
          lead="Alguns dos mais de 1.500 projetos executados em obras comerciais, industriais e residenciais em todo o Brasil. Fotos reais das obras, apenas recortadas."
        />

        <div className="max-w-6xl mx-auto px-5 pt-14 pb-24 sm:pb-28">
          <ProjectsBody />
        </div>

        {/* As técnicas por trás das obras */}
        <section className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 className="mt-7 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance">
                Como executamos
              </h2>
              <p className="mt-4 text-ink-2 text-[17px] leading-relaxed">
                Cada técnica tem uma página com as etapas, quando usar e os cuidados de execução.
              </p>
            </div>
            <ul className="border-t-2 border-ink">
              {servicePages.map((s) => (
                <li key={s.slug} className="border-b border-rule">
                  <Link
                    href={`/servicos/${s.slug}`}
                    className="group flex items-center justify-between gap-6 py-5 transition-colors hover:bg-card sm:px-3 sm:-mx-3"
                  >
                    <span>
                      <span className="block font-display font-bold text-[17px] text-ink group-hover:text-brand-ink transition-colors">
                        {s.name}
                      </span>
                      <span className="mt-1 block text-ink-2 text-[15px] leading-relaxed">
                        {s.intro.split(". ")[0]}.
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
              <li className="border-b border-rule">
                <Link
                  href="/servicos"
                  className="block py-5 font-display font-semibold text-[15px] text-ink-2 hover:text-ink transition-colors"
                >
                  Todos os serviços
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
