import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { companyInfo } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import ServiceIndex from "@/components/ui/ServiceIndex";

/**
 * Soluções na home, em versão curta: o índice das oito técnicas (ícone, nome e
 * link para a página ou o artigo de cada uma) ao lado do painel de decisão.
 * As descrições completas ficam em /servicos ("Todas as soluções"): a home
 * resume e leva até lá, sem repetir o texto.
 */
export default function Services() {
  return (
    <section id="servicos" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-16 gap-y-12">
          <div>
            <SectionHead
              title="Serviços & tecnologias"
              lead="Oito soluções em fundações profundas, executadas com 26 equipamentos próprios de última geração em todo o território nacional."
            />

            {/* Painel de decisão: quem não sabe qual técnica escolher tem para onde ir */}
            <div className="on-graphite mt-12 bg-graphite p-7 sm:p-8">
              <p className="font-display font-bold text-xl leading-snug text-ink text-balance">
                Não sabe qual técnica é a ideal para o seu solo?
              </p>
              <p className="mt-3 text-ink-2 text-[15px] leading-relaxed">
                A escolha certa da fundação começa na análise do projeto e do
                subsolo. Nossa engenharia indica a solução.
              </p>
              <a
                href="#contato"
                className="group mt-6 inline-flex items-center gap-2.5 px-6 py-3.5 bg-brand hover:bg-brand-deep text-graphite text-[15px] font-display font-bold transition-colors"
              >
                Solicitar diagnóstico técnico
                <ArrowRight
                  size={17}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href={`tel:+55${companyInfo.phone.replace(/\D/g, "")}`}
                className="tap mt-5 flex items-center gap-2.5 text-ink text-[15px] font-display font-medium hover:text-brand transition-colors"
              >
                <Phone size={16} strokeWidth={1.75} aria-hidden className="text-brand" />
                {companyInfo.phone}
              </a>
            </div>
          </div>

          <div>
            <ServiceIndex />
            <Link
              href="/servicos"
              className="tap mt-8 inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
            >
              Ver todos os serviços em detalhe
              <ArrowRight size={15} aria-hidden className="shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
