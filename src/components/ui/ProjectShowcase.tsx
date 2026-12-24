"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Expand, MapPin } from "lucide-react";
import { useLightbox } from "@/components/ui/Lightbox";

export interface ShowcaseItem {
  title: string;
  src: string;
  alt: string;
  focus?: string;
  /** Técnica (nome da página de serviço) ou tipo da obra. */
  technique: string;
  location?: string;
}

export interface ShowcaseThumb {
  src: string;
  alt: string;
  focus?: string;
}

// Posição de cada obra no mosaico, pela ordem de `items`. Celular: 2 colunas;
// desktop: 12 colunas em fileiras de 13rem. A 1ª é o destaque; as fotos em pé
// ocupam duas fileiras; as horizontais, uma. A última célula é a dos registros.
const cells = [
  "col-span-2 row-span-2 lg:col-span-6 lg:row-span-2",
  "col-span-1 row-span-2 lg:col-span-3 lg:row-span-2",
  "col-span-1 row-span-2 lg:col-span-3 lg:row-span-2",
  "col-span-1 row-span-2 sm:row-span-1 lg:col-span-4 lg:row-span-1",
  "col-span-1 row-span-2 sm:row-span-1 lg:col-span-4 lg:row-span-1",
  "col-span-2 row-span-2 sm:row-span-1 lg:col-span-4 lg:row-span-1",
  "col-span-1 row-span-2 lg:col-span-3 lg:row-span-2",
  "col-span-1 row-span-2 lg:col-span-3 lg:row-span-2",
];
const fallbackCell = "col-span-1 row-span-2 lg:col-span-3 lg:row-span-2";

/**
 * Obras de referência num mosaico: cada foto leva o nome da obra, a técnica e
 * o local (quando informado) e abre ampliada, com as outras obras ao lado. Fecha
 * com a célula dos registros de obra, que leva à galeria completa em /projetos.
 */
export default function ProjectShowcase({
  items,
  registros,
  registrosCount,
}: {
  items: ShowcaseItem[];
  registros: ShowcaseThumb[];
  registrosCount: number;
}) {
  const { open, trigger, dialog } = useLightbox(
    items.map((p) => ({
      src: p.src,
      alt: p.alt,
      caption: p.title,
      note: [p.technique, p.location].filter(Boolean).join(" · "),
    })),
  );
  const total = String(items.length).padStart(2, "0");

  return (
    <>
      <ul
        aria-label="Obras de referência"
        className="grid grid-cols-2 auto-rows-[10rem] gap-3 sm:auto-rows-[14rem] sm:gap-4 lg:grid-cols-12 lg:auto-rows-[13rem]"
      >
        {items.map((p, i) => {
          const feature = i === 0;
          return (
            <li key={p.src} className={`relative ${cells[i] ?? fallbackCell}`}>
              {/* O nome do botão sai do texto visível ("Ampliar foto:" escondido +
                  obra, técnica e local), para o leitor de tela dizer o mesmo que a
                  tela mostra (Lighthouse, "label in name"). A foto fica fora da
                  leitura, mas o alt continua no HTML para o Google Imagens; o
                  contador fica fora do botão, por cima. */}
              <button
                ref={trigger(i)}
                type="button"
                onClick={() => open(i)}
                className="group on-graphite relative block h-full w-full overflow-hidden bg-graphite text-left"
              >
                <span className="sr-only">Ampliar foto: </span>
                <Image
                  aria-hidden
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={
                    feature
                      ? "(min-width: 1024px) 560px, 100vw"
                      : "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 50vw"
                  }
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  style={{ objectPosition: p.focus }}
                />
                {/* Escurece a base para a legenda ler sobre qualquer foto */}
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-graphite/90 via-graphite/25 to-transparent"
                />
                <span
                  aria-hidden
                  className="absolute right-0 top-0 flex h-9 w-9 items-center justify-center bg-graphite text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand size={16} />
                </span>

                <span className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                  <span
                    className={`block font-display font-bold leading-tight text-paper text-balance ${
                      feature ? "text-[1.35rem] sm:text-[1.75rem]" : "text-[15px] sm:text-[17px]"
                    }`}
                  >
                    {p.title}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-display font-semibold text-[13px] leading-snug text-paper/75">
                    <span>{p.technique}</span>
                    {p.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} strokeWidth={2} aria-hidden className="text-brand" />
                        {p.location}
                      </span>
                    )}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-brand origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </button>
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 bg-graphite/75 px-2.5 py-1.5 font-display font-bold text-[11px] tabular-nums tracking-[0.08em] text-paper"
              >
                {String(i + 1).padStart(2, "0")}
                <span className="text-paper/55"> / {total}</span>
              </span>
            </li>
          );
        })}

        {/* Registros de obra: a galeria completa fica em /projetos */}
        <li className="col-span-2 row-span-2 lg:col-span-6 lg:row-span-2">
          <Link
            href="/projetos#registros"
            className="group on-graphite flex h-full flex-col justify-between gap-5 bg-graphite p-5 sm:p-7"
          >
            <span className="block">
              <span className="rule-driven block max-w-32" aria-hidden />
              <span className="mt-5 block font-display font-bold text-[1.35rem] leading-tight text-ink sm:text-[1.6rem]">
                Registros de obra
              </span>
              <span className="mt-2 block max-w-[44ch] text-[14.5px] leading-relaxed text-ink-2">
                {registrosCount} fotos de campo: cortinas de estacas, hélice contínua, estacas
                pré-moldadas e equipamentos.
              </span>
            </span>
            <span className="grid grid-cols-3 gap-2 sm:gap-3">
              {registros.slice(0, 3).map((r) => (
                <span key={r.src} className="relative block aspect-square overflow-hidden bg-graphite-raised">
                  <Image
                    src={r.src}
                    alt={r.alt}
                    fill
                    sizes="(min-width: 1024px) 170px, 30vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    style={{ objectPosition: r.focus }}
                  />
                </span>
              ))}
            </span>
            <span className="inline-flex items-center gap-2 font-display font-bold text-[14px] text-brand">
              Ver todos os registros
              <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      </ul>
      {dialog}
    </>
  );
}
