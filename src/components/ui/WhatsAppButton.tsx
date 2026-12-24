"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import { companyInfo } from "@/lib/data";
import { track } from "@/lib/analytics";
import { useTheme } from "@/lib/theme";

/** Botão fixo no canto inferior direito, em todas as páginas (vem do layout). */
export default function WhatsAppButton() {
  const theme = useTheme();
  const pathname = usePathname();
  // Só no cliente: o widget depende de window e não deve ir no HTML do servidor.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Propostas comerciais e a pesquisa de satisfação são links privados, com foco próprio.
  const hidden = pathname.startsWith("/propostas") || pathname.startsWith("/satisfacao");

  // A biblioteca deixa a caixa de conversa sempre com aria-hidden, e fechada ela
  // continua com o campo e os botões no Tab (Lighthouse: aria-hidden-focus).
  // Enquanto fechada (classe "close" da própria biblioteca), a caixa fica
  // `inert`: sai do Tab e da leitura; ao abrir, volta ao normal.
  useEffect(() => {
    if (!mounted || hidden) return;
    const root = document.querySelector('[class*="floatingWhatsapp"]');
    if (!root) return;
    const sync = () => {
      root.querySelectorAll<HTMLElement>('[class*="whatsappChatBox"]').forEach((box) => {
        box.inert = /_close__/.test(box.className);
      });
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [mounted, hidden]);

  if (!mounted || hidden) return null;

  return (
    <FloatingWhatsApp
      phoneNumber={companyInfo.whatsapp}
      accountName={companyInfo.name}
      avatar="/geoforte-avatar.svg"
      statusMessage="Online | Atendimento Especializado"
      chatMessage="Olá! Como podemos ajudar com sua fundação?"
      placeholder="Digite sua mensagem para nossa equipe..."
      darkMode={theme === "dark"}
      // O widget abre o WhatsApp sozinho; aqui só contamos o contato (sem o texto).
      onSubmit={() => track("clique_whatsapp", { pagina: window.location.pathname })}
      allowClickAway={false}
      allowEsc={true}
      notification={true}
      notificationSound={false}
      buttonClassName="!bottom-6 !right-6 !z-50 shadow-2xl hover:scale-105 transition-transform"
      chatboxClassName="!bottom-24 !right-6 !z-50 shadow-2xl !rounded-2xl overflow-hidden"
    />
  );
}
