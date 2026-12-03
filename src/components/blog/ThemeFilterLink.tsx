"use client";

import type { ReactNode } from "react";
import { THEME_EVENT } from "@/components/blog/BlogExplorer";

/**
 * Atalho do índice para a lista com capas já filtrada por um tema. Sem
 * JavaScript é um link comum (/blog?tema=…#artigos); com ele, filtra a lista
 * desta mesma página e rola até ela, sem recarregar.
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
  const href = `/blog?tema=${encodeURIComponent(theme)}#artigos`;
  return (
    <a
      href={href}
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
