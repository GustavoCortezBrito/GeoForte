"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { useLightbox, type LightboxPhoto } from "@/components/ui/Lightbox";

export interface GalleryPhoto extends LightboxPhoto {
  focus?: string;
  /** Foto horizontal: ocupa duas colunas (proporção 3:2, a mesma altura de duas fotos em pé). */
  wide?: boolean;
}

/**
 * Grade de fotos que abrem ampliadas (useLightbox). Toda foto tem legenda: o
 * nome da obra, quando a equipe informou, ou uma descrição curta do que se vê;
 * abaixo, a linha de apoio (local, técnica ou "Registro de obra").
 */
export default function Gallery({
  photos,
  aspect = "aspect-4/3",
  columns = "grid-cols-2 lg:grid-cols-4",
  sizes = "(min-width: 1024px) 270px, 50vw",
  label = "Fotos",
  featureFirst = false,
  tail,
}: {
  photos: GalleryPhoto[];
  /** Proporção das miniaturas (classe Tailwind). */
  aspect?: string;
  /** Colunas da grade (classes Tailwind). */
  columns?: string;
  sizes?: string;
  /** Nome da galeria para leitores de tela. */
  label?: string;
  /** A primeira foto ocupa a linha toda (em 16:9), para número ímpar de fotos não deixar vão. */
  featureFirst?: boolean;
  /** Bloco extra no fim da grade, numa célula (por exemplo, uma chamada). */
  tail?: ReactNode;
}) {
  const { open, trigger, dialog } = useLightbox(photos);

  return (
    <>
      <ul aria-label={label} className={`grid grid-flow-dense gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-8 ${columns}`}>
        {photos.map((p, i) => (
          <li
            key={p.src}
            className={p.wide ? "col-span-2" : featureFirst && i === 0 ? "sm:col-span-2" : undefined}
          >
            <figure>
              <button
                ref={trigger(i)}
                type="button"
                onClick={() => open(i)}
                aria-label={`Ampliar foto: ${p.caption ?? p.alt}`}
                className={`group relative block w-full overflow-hidden bg-canvas-sunk ${
                  p.wide ? "aspect-3/2" : featureFirst && i === 0 ? "aspect-4/3 sm:aspect-16/9" : aspect
                }`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={sizes}
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  style={{ objectPosition: p.focus }}
                />
                <span
                  aria-hidden
                  className="absolute right-0 bottom-0 flex h-9 w-9 items-center justify-center bg-graphite text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand size={16} />
                </span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-brand origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </button>
              {(p.caption || p.note) && (
                <figcaption className="mt-3 border-t border-rule pt-2.5">
                  {p.caption && (
                    <span className="block font-display font-bold text-[14.5px] leading-snug text-ink text-balance">
                      {p.caption}
                    </span>
                  )}
                  {p.note && (
                    <span className="mt-0.5 block font-display font-semibold text-[12.5px] leading-snug text-ink-3">
                      {p.note}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
        {tail && <li>{tail}</li>}
      </ul>
      {dialog}
    </>
  );
}
