import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { companyInfo } from "@/lib/data";
import { mark } from "@/lib/brand";

/**
 * Faixa grafite de fechamento das páginas internas: pedido de diagnóstico e
 * WhatsApp, com o símbolo da marca cravado à direita, em escala de obra.
 */
export default function CtaBand({
  title = "Tem uma obra em planejamento?",
  lead = "Envie os dados do projeto. A engenharia da Geoforte analisa o seu caso e indica a solução de fundação mais adequada.",
  whatsappText = "Olá! Gostaria de falar sobre a fundação da minha obra.",
}: {
  title?: string;
  lead?: string;
  whatsappText?: string;
}) {
  return (
    <section className="on-graphite relative overflow-hidden bg-graphite py-20 sm:py-24">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(250,250,248,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(250,250,248,0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(80% 140% at 0% 100%, #000 10%, transparent 70%)",
        }}
      />
      {/* Símbolo em grafite, só em contorno (o desenho técnico da marca): presença
          sem disputar com o botão, o único laranja da faixa, e sem repetir a marca
          d'água cheia do rodapé logo abaixo. */}
      <svg
        viewBox={mark.viewBox}
        aria-hidden
        className="pointer-events-none absolute right-[4%] -top-10 -bottom-24 hidden h-[calc(100%+8.5rem)] w-auto text-ink sm:block"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1.25" opacity="0.2">
          <path d={mark.ring} vectorEffect="non-scaling-stroke" />
          <rect {...mark.bar} vectorEffect="non-scaling-stroke" />
          <path d={mark.pile} vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <div className="relative max-w-6xl mx-auto px-5">
        <div className="rule-driven max-w-64" aria-hidden />
        <h2 className="mt-7 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance max-w-[22ch]">
          {title}
        </h2>
        <p className="mt-5 text-ink-2 text-lg leading-relaxed max-w-[52ch]">{lead}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="/contato"
            className="group inline-flex w-full justify-center sm:w-auto items-center gap-2.5 px-7 py-4 bg-brand hover:bg-brand-deep text-graphite text-[15px] font-display font-bold transition-colors"
          >
            Solicitar diagnóstico técnico
            <ArrowRight
              size={17}
              aria-hidden
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <a
            href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full justify-center sm:w-auto items-center gap-2.5 px-7 py-4 text-ink text-[15px] font-display font-medium border border-white/25 hover:border-white/60 hover:bg-white/5 transition-colors"
          >
            <MessageCircle size={17} aria-hidden />
            Conversar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
