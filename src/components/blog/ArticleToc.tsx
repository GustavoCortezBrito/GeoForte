"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Distância do topo (abaixo da barra fixa) em que um título passa a ser o atual. */
const OFFSET = 140;

/**
 * Índice "Neste artigo" no padrão do índice de capítulos da marca: fio de 2px
 * à esquerda, o título atual em tinta com o fio laranja. Acompanha a rolagem.
 */
export default function ArticleToc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current = items[0]?.id;
        for (const item of items) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top < OFFSET) current = item.id;
        }
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav aria-label="Neste artigo" className="sticky top-28">
      <p className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">
        Neste artigo
      </p>
      <ol className="mt-4 border-l-2 border-rule">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-[2px] block border-l-2 py-1.5 pl-4 font-display text-[13.5px] leading-snug transition-colors ${
                  on
                    ? "border-brand font-semibold text-ink"
                    : "border-transparent font-medium text-ink-3 hover:text-ink"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ol>
      <Link
        href="/#contato"
        className="mt-8 inline-flex items-center gap-1.5 font-display font-semibold text-[13.5px] text-brand-ink hover:underline underline-offset-4"
      >
        Falar com a engenharia
        <ArrowRight size={14} aria-hidden />
      </Link>
    </nav>
  );
}
