import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { companyInfo } from "@/lib/data";

/** Os dois botões do topo das páginas internas: diagnóstico (laranja) e WhatsApp. */
export default function HeroActions({
  whatsappText = "Olá! Gostaria de falar sobre a fundação da minha obra.",
  primaryHref = "/contato",
  primaryLabel = "Solicitar diagnóstico técnico",
}: {
  whatsappText?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <>
      <Link
        href={primaryHref}
        className="group inline-flex w-full justify-center sm:w-auto items-center gap-2.5 px-7 py-4 bg-brand hover:bg-brand-deep text-graphite text-[15px] font-display font-bold transition-colors"
      >
        {primaryLabel}
        <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
      </Link>
      <a
        href={`https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full justify-center sm:w-auto items-center gap-2.5 px-6 py-4 text-ink text-[15px] font-display font-medium border border-white/25 hover:border-white/60 hover:bg-white/5 transition-colors"
      >
        <MessageCircle size={17} aria-hidden />
        Conversar no WhatsApp
      </a>
    </>
  );
}
