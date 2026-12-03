import type { ReactNode } from "react";
import { Plus } from "lucide-react";

export interface FaqItem {
  q: string;
  a: ReactNode;
}

/**
 * Perguntas frequentes em <details>: funciona sem JavaScript, abre pelo teclado
 * e o texto da resposta fica no HTML (os buscadores leem). Linhas em fios, o
 * sinal de mais gira para indicar aberto.
 */
export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t-2 border-ink">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-rule">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display font-bold text-[17px] leading-snug text-ink transition-colors hover:text-brand-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus
              size={18}
              aria-hidden
              className="mt-0.5 shrink-0 text-brand-ink transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <div className="-mt-1 pb-6 pr-10 text-ink-2 text-[15.5px] leading-relaxed [&_a]:text-brand-ink [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-ink">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
