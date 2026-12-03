import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { companyInfo } from "@/lib/data";

/** Faixa grafite de fechamento das páginas internas: pedido de diagnóstico e WhatsApp. */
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
    <section className="on-graphite bg-graphite py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="rule-driven max-w-64" aria-hidden />
        <h2 className="mt-7 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance max-w-[22ch]">
          {title}
        </h2>
        <p className="mt-5 text-ink-2 text-lg leading-relaxed max-w-[52ch]">{lead}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="/contato"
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
            href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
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
  );
}
