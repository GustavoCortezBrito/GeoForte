import { Suspense } from "react";
import type { Metadata } from "next";
import TestimonialForm from "@/components/sections/TestimonialForm";
import { campoPhotos } from "@/lib/data";

// Página privada, aberta pelo botão no fim da pesquisa de satisfação do sistema
// de gestão da Geoforte. Como a /satisfacao: fora do Google (noindex) e do robots
// (Disallow de /satisfacao), sem link no menu, sem menu e sem rodapé.
export const metadata: Metadata = {
  title: "Depoimento",
  description: "Depoimento dos clientes da Geoforte Fundações.",
  robots: { index: false, follow: false },
};

export default function DepoimentoPage() {
  const foto = campoPhotos.helice1;
  return (
    <main>
      <Suspense fallback={<div className="min-h-dvh bg-graphite" />}>
        <TestimonialForm photo={{ src: foto.src, focus: foto.focus }} />
      </Suspense>
    </main>
  );
}
