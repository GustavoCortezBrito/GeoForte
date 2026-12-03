import type { ReactNode } from "react";
import Image from "next/image";
import Breadcrumbs, { type Crumb } from "@/components/ui/Breadcrumbs";

export interface HeaderFact {
  term: string;
  value: ReactNode;
}

/**
 * Abertura das páginas internas (serviços, projetos, empresa, contato): trilha,
 * fio cravado, título e linha de apoio — o mesmo desenho das páginas de serviço.
 *
 * - `facts`: ficha curta sob o texto (termo em rótulo, valor em texto), em fios.
 * - `media`: foto real ao lado, como nas páginas de serviço.
 * - `children`: o que vier depois (botões, etapas).
 */
export default function PageHeader({
  crumbs,
  title,
  lead,
  facts,
  media,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  facts?: HeaderFact[];
  media?: { src: string; alt: string; focus?: string; caption?: string };
  children?: ReactNode;
}) {
  const text = (
    <div className={media ? "" : "max-w-[52rem]"}>
      <div className="rule-driven max-w-64" aria-hidden />
      <h1 className="mt-7 font-display font-bold text-[clamp(2.1rem,4.8vw,3.5rem)] leading-[1.04] tracking-[-0.032em] text-ink text-balance">
        {title}
      </h1>
      {lead && (
        <p className="mt-6 text-ink-2 text-[18px] leading-relaxed max-w-[60ch]">{lead}</p>
      )}
      {facts && facts.length > 0 && (
        <dl className="mt-9 grid gap-x-8 border-t-2 border-ink sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.term} className="border-b border-rule py-3.5">
              <dt className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">
                {f.term}
              </dt>
              <dd className="mt-1 text-[15px] leading-snug text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {children}
    </div>
  );

  return (
    <header className="max-w-6xl mx-auto px-5">
      <Breadcrumbs items={crumbs} />
      {media ? (
        <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          {text}
          <figure>
            <div className="relative aspect-4/3 lg:aspect-4/5 overflow-hidden bg-canvas-sunk">
              <Image
                src={media.src}
                alt={media.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 500px, 100vw"
                className="object-cover"
                style={{ objectPosition: media.focus }}
              />
            </div>
            {media.caption && (
              <figcaption className="mt-3 text-[13px] text-ink-3">{media.caption}</figcaption>
            )}
          </figure>
        </div>
      ) : (
        <div className="mt-8">{text}</div>
      )}
    </header>
  );
}
