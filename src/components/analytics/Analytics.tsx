"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { contactEvent, track } from "@/lib/analytics";
import { setConsent, useConsent, useConsentPanel } from "@/lib/consent";
import { GA_MEASUREMENT_ID } from "@/lib/site";

// Etiqueta do Google Analytics 4, precedida do Consent Mode: tudo negado por
// padrão e só a medição liberada (publicidade continua negada).
const SETUP = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', '${GA_MEASUREMENT_ID}');
`;

/** Apaga os cookies do Google Analytics deste domínio e dos domínios acima. */
function clearAnalyticsCookies() {
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

const choiceButton =
  "flex-1 px-5 py-3 border border-ink text-ink font-display font-bold text-sm cursor-pointer hover:bg-ink hover:text-canvas transition-colors";

/**
 * Google Analytics com consentimento: o aviso aparece para quem ainda não
 * escolheu, e a etiqueta só carrega depois do "Aceitar". Recusar tem o mesmo
 * destaque que aceitar. As páginas de proposta (links privados de clientes)
 * ficam fora da medição.
 */
export default function Analytics() {
  const pathname = usePathname();
  const consent = useConsent();
  const reopened = useConsentPanel();
  const panel = useRef<HTMLElement>(null);

  // Recusou depois de aceitar (aqui ou em outra aba): a etiqueta já está na
  // página, então desliga, apaga os cookies e recarrega sem ela.
  useEffect(() => {
    if (consent !== "denied" || !window.gtag) return;
    window.gtag("consent", "update", { analytics_storage: "denied" });
    clearAnalyticsCookies();
    window.location.reload();
  }, [consent]);

  // Cliques em links de contato (WhatsApp, telefone, e-mail) viram eventos.
  // Um ouvinte só no documento cobre todos os links do site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const event = link && contactEvent(link.getAttribute("href") ?? "");
      if (event) track(event, { pagina: window.location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Quando o visitante reabre o aviso pelo rodapé, o foco vai até ele.
  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  if (pathname.startsWith("/propostas")) return null;

  const show = consent === "unset" || (reopened && consent !== "pending");

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="google-consent" strategy="afterInteractive">
            {SETUP}
          </Script>
          <Script
            id="google-tag"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          />
        </>
      )}

      {show && (
        <section
          ref={panel}
          tabIndex={-1}
          aria-labelledby="cookies-titulo"
          className="fixed inset-x-0 bottom-0 z-[70] border-t-2 border-ink bg-canvas p-5 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:border sm:border-t-2 sm:border-rule-strong sm:border-t-ink sm:p-6"
        >
          <h2 id="cookies-titulo" className="font-display font-bold text-[17px] leading-snug text-ink">
            Cookies de análise
          </h2>
          <p className="mt-2 text-ink-2 text-[15px] leading-relaxed">
            Usamos o Google Analytics para medir as visitas e melhorar o site. Ele só é ativado se
            você aceitar.{" "}
            <Link
              href="/politica-de-privacidade#cookies"
              className="text-brand-ink underline underline-offset-2"
            >
              Política de Privacidade
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => setConsent("denied")} className={choiceButton}>
              Recusar
            </button>
            <button type="button" onClick={() => setConsent("granted")} className={choiceButton}>
              Aceitar
            </button>
          </div>
        </section>
      )}
    </>
  );
}
