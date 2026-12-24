"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";

function LinkedinIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const button =
  "inline-flex h-10 items-center justify-center gap-2 border border-rule-strong px-3 font-display font-semibold text-[13px] text-ink-2 transition-colors hover:border-ink hover:text-ink";

/**
 * Compartilhar o artigo: WhatsApp e LinkedIn por link (sem script de terceiros
 * na página) e copiar o endereço. `url` é o endereço canônico do artigo.
 */
export default function ShareBar({
  url,
  title,
  compact = false,
}: {
  url: string;
  title: string;
  /** Só os ícones (para a coluna lateral). */
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Sem permissão de área de transferência: o endereço continua na barra do navegador.
    }
  };

  const wa = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  const li = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <div className={compact ? "" : "flex flex-wrap items-center gap-x-4 gap-y-3"}>
      <p
        className={`font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3 ${
          compact ? "mb-3" : ""
        }`}
      >
        Compartilhar
      </p>
      <div className="flex flex-wrap gap-2">
        <a href={wa} target="_blank" rel="noopener noreferrer" className={button} aria-label="Compartilhar no WhatsApp">
          <MessageCircle size={16} aria-hidden />
          {!compact && "WhatsApp"}
        </a>
        <a href={li} target="_blank" rel="noopener noreferrer" className={button} aria-label="Compartilhar no LinkedIn">
          <LinkedinIcon />
          {!compact && "LinkedIn"}
        </a>
        {/* O nome contém o texto visível ("Copiar link" / "Link copiado"), para o
            leitor de tela dizer o mesmo que a tela. */}
        <button
          type="button"
          onClick={copy}
          className={button}
          aria-label={copied ? "Link copiado" : "Copiar link do artigo"}
        >
          {copied ? <Check size={16} aria-hidden className="text-brand-ink" /> : <Link2 size={16} aria-hidden />}
          {!compact && (copied ? "Link copiado" : "Copiar link")}
        </button>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Link copiado" : ""}
      </span>
    </div>
  );
}
