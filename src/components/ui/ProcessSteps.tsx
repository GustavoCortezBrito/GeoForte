import type { ReactNode } from "react";

export interface ProcessStep {
  title: string;
  text: ReactNode;
}

/**
 * Etapas em sequência. A ordem é a informação, por isso numeradas: numeral em
 * Space Grotesk tabular, cor queimada, sobre o fio de 2px que fecha a linha
 * (a mesma estaca cravada das seções da home).
 */
export default function ProcessSteps({
  steps,
  columns = "md:grid-cols-3",
}: {
  steps: ProcessStep[];
  columns?: string;
}) {
  return (
    <ol className={`grid gap-x-8 gap-y-10 ${columns}`}>
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="grid grid-cols-[3.25rem_1fr] gap-x-3 border-t-2 border-ink pt-5 md:block"
        >
          <span
            aria-hidden
            className="block font-display font-bold text-[1.9rem] md:text-[2.25rem] leading-none tracking-[-0.03em] text-brand-ink tabular-nums"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="md:mt-4 font-display font-bold text-[17px] leading-snug text-ink">
              <span className="sr-only">{i + 1}. </span>
              {s.title}
            </h3>
            <p className="mt-2 text-ink-2 text-[15px] leading-relaxed">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
