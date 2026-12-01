/**
 * Eventos do Google Analytics. `gtag` só existe depois que o visitante aceita os
 * cookies (ver components/analytics): sem o aceite, `track` não faz nada.
 * Nunca enviar dados pessoais (nome, e-mail, telefone, mensagem) como parâmetro.
 */
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEvent =
  /** Pedido de diagnóstico aceito pelo servidor. */
  | "generate_lead"
  | "clique_whatsapp"
  | "clique_telefone"
  | "clique_email";

export function track(event: AnalyticsEvent, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
}

/** Evento de contato correspondente a um link, se for um link de contato. */
export function contactEvent(href: string): AnalyticsEvent | null {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "clique_whatsapp";
  if (href.startsWith("tel:")) return "clique_telefone";
  if (href.startsWith("mailto:")) return "clique_email";
  return null;
}
