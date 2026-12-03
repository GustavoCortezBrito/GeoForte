import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import IntegratedSolution from "@/components/sections/IntegratedSolution";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Timeline from "@/components/sections/Timeline";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { companyInfo, googleMapsUrl, services } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

// Dados estruturados (schema.org), todos vindos de companyInfo: o site (WebSite, de
// onde o Google tira o "nome do site" no resultado) e a empresa. O nome é a marca;
// a razão social vai em legalName.
const a = companyInfo.address;
const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  name: companyInfo.name,
  alternateName: "Geoforte",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  publisher: { "@id": `${SITE_URL}/#empresa` },
};
const businessJsonLd = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#empresa`,
  name: companyInfo.name,
  legalName: companyInfo.fullName,
  taxID: companyInfo.cnpj,
  logo: `${SITE_URL}/marca/geoforte-simbolo.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  slogan: companyInfo.slogan,
  url: SITE_URL,
  telephone: companyInfo.phone,
  email: companyInfo.email,
  hasMap: googleMapsUrl(),
  foundingDate: "1995",
  areaServed: [
    { "@type": "City", name: "Salvador" },
    { "@type": "State", name: "Bahia" },
    { "@type": "Country", name: "Brasil" },
  ],
  // Os serviços vêm da mesma lista exibida na página (src/lib/data.ts).
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de fundações",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.description },
    })),
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: `${a.street}, ${a.complement}`,
    addressLocality: a.city,
    addressRegion: a.state,
    postalCode: a.cep,
    addressCountry: "BR",
  },
  // sameAs (perfis nas redes) entra quando os perfis existirem de fato.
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
      <main>
        <Hero />
        <Services />
        <IntegratedSolution />
        <Projects />
        <About />
        <Timeline />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
