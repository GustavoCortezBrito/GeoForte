import type { ReactNode } from "react";
import { Check, type LucideIcon } from "lucide-react";

export interface ChecklistGroup {
  title: string;
  icon?: LucideIcon;
  items: { label: string; text: ReactNode }[];
}

/**
 * Listas de verificação agrupadas (ex.: o que ter em mãos antes do
 * diagnóstico): cada grupo abre com o fio de 2px e o título; cada item tem o
 * termo em negrito e a explicação, em linhas separadas por fios.
 */
export default function ChecklistGroups({ groups }: { groups: ChecklistGroup[] }) {
  return (
    <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
      {groups.map((g) => (
        <div key={g.title} className="border-t-2 border-ink pt-5">
          <h3 className="flex items-center gap-3 font-display font-bold text-[19px] leading-snug text-ink">
            {g.icon && (
              <span className="flex h-9 w-9 items-center justify-center bg-graphite text-brand">
                <g.icon size={18} strokeWidth={1.75} aria-hidden />
              </span>
            )}
            {g.title}
          </h3>
          <ul className="mt-3">
            {g.items.map((it) => (
              <li
                key={it.label}
                className="flex items-start gap-3.5 border-t border-rule py-3.5 first:border-t-0 text-[15px] leading-relaxed text-ink-2"
              >
                <Check
                  size={17}
                  strokeWidth={2.25}
                  aria-hidden
                  className="mt-[3px] shrink-0 text-brand-ink"
                />
                <span>
                  <strong className="font-semibold text-ink">{it.label}:</strong> {it.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
