import type { ReactNode } from "react";

/**
 * Abertura de seção sem animação (para páginas servidas pelo servidor): fio
 * cravado, título e linha de apoio — o mesmo desenho de SectionHead.
 */
export default function SectionTitle({
  id,
  title,
  lead,
  className = "",
  children,
}: {
  id?: string;
  title: string;
  lead?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={className}>
      <div className="rule-driven max-w-64" aria-hidden />
      <h2
        id={id}
        className="mt-7 scroll-mt-28 font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance"
      >
        {title}
      </h2>
      {lead && <p className="mt-4 max-w-[60ch] text-ink-2 text-[16px] leading-relaxed">{lead}</p>}
      {children}
    </div>
  );
}
