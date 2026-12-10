import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SatisfactionForm from "@/components/sections/SatisfactionForm";
import { mark } from "@/lib/brand";

// Página privada: enviada por link aos clientes. Fora do Google (noindex), do
// sitemap e do robots (Disallow), e sem link no menu.
export const metadata: Metadata = {
  title: "Pesquisa de satisfação",
  description: "Pesquisa de satisfação dos clientes da Geoforte Fundações.",
  robots: { index: false, follow: false },
};

export default function SatisfacaoPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="on-graphite relative overflow-hidden bg-graphite pt-32 pb-16 sm:pt-40 sm:pb-20">
          <svg
            viewBox={mark.viewBox}
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-10 h-[130%] w-auto opacity-[0.07]"
            fill="#ef6c1a"
          >
            <path d={mark.ring} />
            <rect {...mark.bar} />
            <path d={mark.pile} />
          </svg>
          <div className="relative max-w-3xl mx-auto px-5">
            <div className="rule-driven max-w-64" aria-hidden />
            <h1 className="mt-7 font-display font-bold text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.04] tracking-[-0.03em] text-ink text-balance">
              Como foi trabalhar com a <span className="text-brand">Geoforte</span>?
            </h1>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-ink-2">
              Leva cerca de 2 minutos. As respostas vão direto para a equipe da Geoforte e servem para
              melhorar o nosso trabalho na próxima obra.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="max-w-3xl mx-auto px-5">
            <SatisfactionForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
