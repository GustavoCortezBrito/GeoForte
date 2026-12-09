import { BadgeCheck, Check, CornerDownRight, HardHat } from "lucide-react";
import type { ScopeItem } from "@/lib/escopo";

/**
 * Quem faz o quê: o que a Geoforte assume e o que fica a cargo da obra, lado a
 * lado, em linhas separadas por fios. Marcador laranja (força: o que a Geoforte
 * executa) de um lado e marcador em contorno do outro.
 */
export default function ScopeSplit({
  geoforte,
  obra,
  geoforteTitle = "A Geoforte assume",
  obraTitle = "Fica a cargo da obra",
  note = "Divisão usada nas propostas de projeto e execução da Geoforte. O escopo de cada obra é definido na proposta.",
}: {
  geoforte: (ScopeItem | string)[];
  obra: (ScopeItem | string)[];
  geoforteTitle?: string;
  obraTitle?: string;
  note?: string;
}) {
  const row = (item: ScopeItem | string, filled: boolean) => {
    const it = typeof item === "string" ? { title: "", text: item } : item;
    return (
      <li
        key={it.title || it.text}
        className="flex items-start gap-3 border-b border-rule py-4 text-[15.5px] leading-relaxed text-ink-2"
      >
        {filled ? (
          <Check size={17} strokeWidth={2.25} aria-hidden className="mt-[3px] shrink-0 text-brand" />
        ) : (
          <CornerDownRight size={17} strokeWidth={1.75} aria-hidden className="mt-[3px] shrink-0 text-ink-3" />
        )}
        <span>
          {it.title && <strong className="font-semibold text-ink">{it.title}: </strong>}
          {it.text}
        </span>
      </li>
    );
  };

  return (
    <div>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-3 font-display font-bold text-[19px] leading-snug text-ink">
            <span className="flex h-9 w-9 items-center justify-center bg-brand text-graphite">
              <BadgeCheck size={18} strokeWidth={2} aria-hidden />
            </span>
            {geoforteTitle}
          </h3>
          <ul className="mt-4 border-t-2 border-ink">{geoforte.map((i) => row(i, true))}</ul>
        </div>
        <div>
          <h3 className="flex items-center gap-3 font-display font-bold text-[19px] leading-snug text-ink">
            <span className="flex h-9 w-9 items-center justify-center border border-rule-strong text-ink">
              <HardHat size={18} strokeWidth={1.75} aria-hidden />
            </span>
            {obraTitle}
          </h3>
          <ul className="mt-4 border-t-2 border-ink">{obra.map((i) => row(i, false))}</ul>
        </div>
      </div>
      {note && <p className="mt-6 text-[13px] leading-relaxed text-ink-3">{note}</p>}
    </div>
  );
}
