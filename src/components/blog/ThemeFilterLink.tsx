"use client";

import type { ReactNode } from "react";
import { THEME_EVENT } from "@/components/blog/BlogExplorer";

/**
 * Atalho do índice para a lista com capas já filtrada por um tema: filtra a
 * lista desta mesma página e rola até ela, sem recarregar. O href é só a
 * âncora da lista (sem JavaScript, rola até ela sem filtro): um link com
 * ?tema= aparecia para os robôs como uma página a mais, com parâmetro, que o
 * canonical mandava de volta para /blog (Screaming Frog, Seobility e Search
 * Console). O endereço com ?tema= continua valendo para compartilhar um filtro.
 */
export default function ThemeFilterLink({
  theme,
  className,
  children,
}: {
  theme: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#artigos"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
        document.getElementById("artigos")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
