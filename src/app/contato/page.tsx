import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import Contact from "@/components/sections/Contact";
import { companyInfo } from "@/lib/data";

const description =
  "Fale com a engenharia da Geoforte Fundações em Salvador: pedido de diagnóstico técnico, WhatsApp, telefone, e-mail e endereço.";

export const metadata: Metadata = {
  title: "Contato e diagnóstico técnico",
  description,
  alternates: { canonical: "/contato" },
  openGraph: {
    type: "website",
    url: "/contato",
    title: "Contato | Geoforte Fundações",
    description,
    locale: "pt_BR",
    siteName: companyInfo.name,
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contato | Geoforte Fundações",
    description,
    images: ["/opengraph-image.png"],
  },
};

/** Endereço próprio para o contato: o mesmo formulário da home, com o cabeçalho da página. */
export default function ContatoPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-32">
        <div className="pb-16 sm:pb-20">
          <PageHeader
            crumbs={[{ name: "Início", href: "/" }, { name: "Contato" }]}
            title="Fale com a engenharia"
            lead={`Envie os dados da sua obra pelo formulário, chame no WhatsApp ou ligue para ${companyInfo.phone}.`}
          />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
