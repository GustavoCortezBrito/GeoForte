"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export interface LightboxPhoto {
  src: string;
  /** Descreve só o que se vê na foto. */
  alt: string;
  /** Legenda visível: nome da obra, quando conhecido, ou uma descrição curta. */
  caption?: string;
  /** Linha de apoio da legenda: local, técnica ou "Registro de obra". */
  note?: string;
}

/** Trava a rolagem da página enquanto a foto ampliada está aberta. */
function lockScroll(on: boolean) {
  document.documentElement.style.overflow = on ? "hidden" : "";
}

const navButton =
  "flex h-11 w-11 shrink-0 items-center justify-center border border-rule-strong text-ink hover:bg-brand hover:border-brand hover:text-graphite transition-colors";

/**
 * Foto ampliada num <dialog> nativo: prende o foco, fecha com Esc ou clique no
 * fundo e devolve o foco a quem abriu; as setas do teclado passam as fotos. A
 * foto aparece inteira (sem recorte). Devolve `open(i)`, `trigger(i)` (ref para
 * o botão que abre a foto i) e o `dialog` para pôr na árvore.
 */
export function useLightbox(photos: LightboxPhoto[]): {
  open: (i: number) => void;
  trigger: (i: number) => (el: HTMLElement | null) => void;
  dialog: ReactNode;
} {
  const ref = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLElement | null)[]>([]);
  const [index, setIndex] = useState(0);

  const open = useCallback((i: number) => {
    setIndex(i);
    ref.current?.showModal();
    lockScroll(true);
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i + d + photos.length) % photos.length),
    [photos.length],
  );
  const trigger = useCallback(
    (i: number) => (el: HTMLElement | null) => {
      triggers.current[i] = el;
    },
    [],
  );

  useEffect(() => {
    const el = ref.current;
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
  const close = () => ref.current?.close();

  const dialog = (
    <dialog
      ref={ref}
      aria-label={current?.caption ?? current?.alt}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/90"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {current && (
        <div
          className="on-graphite flex h-full flex-col"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-ink">
            <p className="font-display font-semibold text-[13px] tabular-nums text-ink-2">
              {index + 1} / {photos.length}
            </p>
            <button type="button" onClick={close} aria-label="Fechar" className={navButton}>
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
            {photos.length > 1 ? (
              <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className={navButton}>
                <ArrowLeft size={18} aria-hidden />
              </button>
            ) : (
              <span className="w-11" />
            )}
            <div className="max-w-[60ch] text-center text-[14px] leading-snug text-ink-2">
              {current.caption && (
                <p className="font-display font-bold text-[15px] text-ink">{current.caption}</p>
              )}
              {current.note && (
                <p className="mt-0.5 font-display font-semibold text-[12.5px] text-brand">{current.note}</p>
              )}
              <p className="mt-1.5">{current.alt}</p>
            </div>
            {photos.length > 1 ? (
              <button type="button" onClick={() => step(1)} aria-label="Próxima foto" className={navButton}>
                <ArrowRight size={18} aria-hidden />
              </button>
            ) : (
              <span className="w-11" />
            )}
          </div>
        </div>
      )}
    </dialog>
  );

  return { open, trigger, dialog };
}
