import type { ScopeItem } from "@/lib/escopo";

/**
 * Grade de itens com ícone, título e texto, separados por fios (sem cartões nem
 * sombras): a malha técnica da marca organizando o conteúdo.
 */
export default function FeatureGrid({
  items,
  columns = "sm:grid-cols-2 lg:grid-cols-4",
}: {
  items: ScopeItem[];
  columns?: string;
}) {
  return (
    <ul className={`grid border-t-2 border-ink ${columns}`}>
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <li key={it.title} className="border-b border-rule py-6 sm:pr-8">
            {Icon && (
              <span className="flex h-10 w-10 items-center justify-center border border-rule-strong text-brand-ink">
                <Icon size={19} strokeWidth={1.6} aria-hidden />
              </span>
            )}
            <h3 className="mt-4 font-display font-bold text-[16.5px] leading-snug text-ink">{it.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{it.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
