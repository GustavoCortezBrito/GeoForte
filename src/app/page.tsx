import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { companyInfo } from "@/lib/data";
import { businessJsonLd } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

// Dados estruturados (schema.org): o site (WebSite, de onde o Google tira o
// "nome do site" no resultado) e a empresa (lib/schema.ts, a mesma das páginas de serviço).
const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  name: companyInfo.name,
  alternateName: "Geoforte",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  publisher: { "@id": `${SITE_URL}/#empresa` },
};
const jsonLd = { "@context": "https://schema.org", "@graph": [websiteJsonLd, businessJsonLd] };

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <LoadingScreen />
      <Navbar />
      {/* A home resume e leva às páginas: cada bloco completo vive numa página só
          (soluções em /servicos; Solução Integrada, trajetória e selo em /empresa). */}
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
