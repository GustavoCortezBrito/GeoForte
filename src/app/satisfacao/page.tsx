import { Suspense } from "react";
import type { Metadata } from "next";
import SatisfactionForm from "@/components/sections/SatisfactionForm";
import { campoPhotos } from "@/lib/data";

// Página privada: enviada por link aos clientes. Fora do Google (noindex), do
// sitemap e do robots (Disallow), e sem link no menu. Sem menu e sem rodapé de
// propósito: o cliente chega para responder, e nada compete com a pergunta.
export const metadata: Metadata = {
  title: "Pesquisa de satisfação",
  description: "Pesquisa de satisfação dos clientes da Geoforte Fundações.",
  robots: { index: false, follow: false },
};

export default function SatisfacaoPage() {
  const foto = campoPhotos.helice1;
  return (
    <main>
      <h1 className="sr-only">Pesquisa de satisfação da Geoforte</h1>
      <Suspense fallback={<div className="min-h-dvh bg-graphite" />}>
        <SatisfactionForm photo={{ src: foto.src, alt: foto.alt, focus: foto.focus }} />
      </Suspense>
    </main>
  );
}
