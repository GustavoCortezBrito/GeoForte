import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "@/components/ui/Breadcrumbs";

/**
 * Abertura das páginas internas (serviços, projetos, empresa, contato): trilha,
 * fio cravado, título e linha de apoio — o mesmo desenho das páginas de serviço.
 */
export default function PageHeader({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="max-w-6xl mx-auto px-5">
      <Breadcrumbs items={crumbs} />
      <div className="mt-8 max-w-[52rem]">
        <div className="rule-driven max-w-64" aria-hidden />
        <h1 className="mt-7 font-display font-bold text-[clamp(2.1rem,4.8vw,3.5rem)] leading-[1.04] tracking-[-0.032em] text-ink text-balance">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 text-ink-2 text-[18px] leading-relaxed max-w-[60ch]">{lead}</p>
        )}
        {children}
      </div>
    </header>
  );
}
