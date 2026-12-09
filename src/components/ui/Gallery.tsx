"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

export interface GalleryPhoto {
  src: string;
  /** Descreve só o que se vê na foto. */
  alt: string;
  /** Legenda visível (nome da obra, quando conhecido). */
  caption?: string;
  focus?: string;
  /** Foto horizontal: ocupa duas colunas (proporção 3:2, a mesma altura de duas fotos em pé). */
  wide?: boolean;
}

/** Trava a rolagem da página enquanto a foto ampliada está aberta. */
function lockScroll(on: boolean) {
  document.documentElement.style.overflow = on ? "hidden" : "";
}

/**
 * Grade de fotos que abrem ampliadas. A ampliação é um <dialog> nativo: prende
 * o foco, fecha com Esc e devolve o foco à miniatura; as setas do teclado
 * passam as fotos. As fotos são reais e aparecem inteiras (sem recorte) na
 * ampliação.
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
  const dialog = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    lockScroll(true);
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i + d + photos.length) % photos.length),
    [photos.length],
  );

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      lockScroll(false);
      triggers.current[index]?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("keydown", onKey);
    };
  }, [index, step]);

  const current = photos[index];

  return (
    <>
      <ul aria-label={label} className={`grid grid-flow-dense gap-4 sm:gap-6 ${columns}`}>
        {photos.map((p, i) => (
          <li
            key={p.src}
            className={p.wide ? "col-span-2" : featureFirst && i === 0 ? "sm:col-span-2" : undefined}
          >
            <figure>
              <button
                ref={(el) => {
                  triggers.current[i] = el;
                }}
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
              {p.caption && (
                <figcaption className="mt-3 font-display font-bold text-[15px] leading-snug text-ink">
                  {p.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
        {tail && <li>{tail}</li>}
      </ul>

      <dialog
        ref={dialog}
        aria-label={current?.caption ?? current?.alt}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/90"
        onClick={(e) => {
          // Clique fora da foto (no fundo) fecha.
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {current && (
          <div className="on-graphite flex h-full flex-col" onClick={(e) => {
            if (e.target === e.currentTarget) dialog.current?.close();
          }}>
            <div className="flex items-center justify-between gap-4 px-5 py-4 text-ink">
              <p className="font-display font-semibold text-[13px] tabular-nums text-ink-2">
                {index + 1} / {photos.length}
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Fechar"
                className="flex h-11 w-11 items-center justify-center border border-rule-strong text-ink hover:bg-brand hover:border-brand hover:text-graphite transition-colors"
              >
                <X size={20} aria-hidden />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 mx-5">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Foto anterior"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-rule-strong text-ink hover:bg-brand hover:border-brand hover:text-graphite transition-colors"
              >
                <ArrowLeft size={18} aria-hidden />
              </button>
              <p className="text-center text-[14px] leading-snug text-ink-2">
                {current.caption && (
                  <span className="block font-display font-bold text-ink">{current.caption}</span>
                )}
                {current.alt}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Próxima foto"
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-rule-strong text-ink hover:bg-brand hover:border-brand hover:text-graphite transition-colors"
              >
                <ArrowRight size={18} aria-hidden />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
