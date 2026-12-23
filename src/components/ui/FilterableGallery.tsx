"use client";

import { useState } from "react";
import Link from "next/link";
import Gallery, { type GalleryPhoto } from "@/components/ui/Gallery";

export interface TaggedPhoto extends GalleryPhoto {
  temas: string[];
}

/**
 * Galeria de fotos com filtro por técnica: chips quadrados (os mesmos do filtro
 * do blog), com a contagem de cada tema. A ampliação passa só pelas fotos do
 * tema escolhido.
 */
export default function FilterableGallery({
  photos,
  temas,
  label,
}: {
  photos: TaggedPhoto[];
  temas: { id: string; label: string }[];
  label: string;
}) {
  const [tema, setTema] = useState("todas");
  // A linha de apoio da legenda diz a técnica (os temas da foto).
  const labelOf = (id: string) => temas.find((t) => t.id === id)?.label;
  const shown = (tema === "todas" ? photos : photos.filter((p) => p.temas.includes(tema))).map((p) => ({
    ...p,
    note: p.temas.map(labelOf).filter(Boolean).join(" · ") || p.note,
  }));
  const options = [
    { id: "todas", label: "Todas", count: photos.length },
    ...temas
      .map((t) => ({ ...t, count: photos.filter((p) => p.temas.includes(t.id)).length }))
      .filter((t) => t.count > 0),
  ];

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar fotos por técnica"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:flex-wrap md:px-0"
      >
        {options.map((o) => {
          const active = o.id === tema;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => setTema(o.id)}
              aria-pressed={active}
              className={`shrink-0 inline-flex items-center gap-2 border px-4 py-2.5 font-display text-[13px] font-medium transition-colors ${
                active
                  ? "border-graphite bg-graphite text-paper"
                  : "border-rule-strong bg-card text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              {o.label}
              <span className={`tabular-nums text-[13px] ${active ? "text-paper/70" : "text-ink-3"}`}>
                {o.count}
              </span>
            </button>
          );
        })}
      </div>

      <p role="status" aria-live="polite" className="mt-5 text-[13px] text-ink-3">
        {shown.length} {shown.length === 1 ? "foto" : "fotos"}
        {tema !== "todas" && `: ${options.find((o) => o.id === tema)?.label}`}. Toque em uma para ampliar.
      </p>

      <div className="mt-6">
        <Gallery
          key={tema}
          label={label}
          aspect="aspect-3/4"
          columns="grid-cols-2 lg:grid-cols-4"
          sizes="(min-width: 1024px) 270px, 50vw"
          photos={shown}
          tail={
            <div className="on-graphite flex h-full min-h-64 flex-col justify-between bg-graphite p-4 sm:p-6">
              <div>
                <div className="rule-driven max-w-24" aria-hidden />
                <p className="mt-4 font-display text-[15px] font-bold leading-snug text-ink text-balance sm:text-[1.2rem]">
                  Quer uma solução como estas na sua obra?
                </p>
              </div>
              <Link
                href="/contato"
                className="inline-flex w-full items-center justify-center text-center bg-brand px-3 py-3 font-display text-[13px] font-bold text-graphite transition-colors hover:bg-brand-deep sm:text-[14px]"
              >
                Solicitar diagnóstico técnico
              </Link>
            </div>
          }
        />
      </div>
    </div>
  );
}
