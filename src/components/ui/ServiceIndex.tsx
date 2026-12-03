import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";

/**
 * Índice compacto das soluções (a lista da home), em duas colunas de linhas:
 * ícone, título e o link para a página própria ou para o artigo da técnica.
 * Para fechar páginas internas sem repetir as descrições longas.
 */
export default function ServiceIndex() {
  return (
    <ul className="grid gap-x-10 border-t-2 border-ink sm:grid-cols-2">
      {services.map((s) => {
        const Icon = s.icon;
        const href = s.page ?? s.article ?? "/servicos";
        return (
          <li key={s.id} className="border-b border-rule">
            <Link
              href={href}
              className="group flex items-center gap-4 py-4 transition-colors hover:bg-card sm:px-3 sm:-mx-3"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-rule-strong text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-graphite">
                <Icon size={19} strokeWidth={1.6} aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block font-display font-bold text-[15.5px] leading-snug text-ink transition-colors group-hover:text-brand-ink">
                  {s.title}
                </span>
                <span className="block text-[13px] text-ink-3">
                  {s.page ? "Página do serviço" : s.article ? "Artigo sobre a técnica" : "Ver serviços"}
                </span>
              </span>
              <ArrowRight
                size={16}
                aria-hidden
                className="shrink-0 text-ink-3 transition-[color,transform] group-hover:translate-x-1 group-hover:text-brand-ink"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
