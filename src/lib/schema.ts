import { companyInfo, googleMapsUrl, services } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

/**
 * A empresa nos dados estruturados (schema.org), em um lugar só: a home publica
 * este nó e as páginas de serviço o repetem como `provider`. Antes o serviço
 * levava uma versão resumida com o mesmo @id, e o Google a lia como uma empresa
 * local sem endereço nem imagem (aviso no Teste de pesquisa aprimorada e no Ahrefs).
 * Tudo vem de companyInfo; o nome é a marca e a razão social vai em legalName.
 */
const a = companyInfo.address;

export const businessJsonLd = {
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
    { "@type": "City", name: "Maceió" },
    { "@type": "City", name: "Ilhéus" },
    { "@type": "City", name: "Feira de Santana" },
    { "@type": "City", name: "Vitória da Conquista" },
    { "@type": "City", name: "Recife" },
    { "@type": "City", name: "Florianópolis" },
    { "@type": "State", name: "Bahia" },
    { "@type": "State", name: "Alagoas" },
    { "@type": "State", name: "Pernambuco" },
    { "@type": "State", name: "Santa Catarina" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: companyInfo.phone,
    email: companyInfo.email,
    areaServed: "BR",
    availableLanguage: "Portuguese",
  },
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
  // Perfis oficiais da empresa (os mesmos do rodapé), para o Google e as IAs
  // ligarem o site às redes. Conferidos em 24/12/2026.
  sameAs: Object.values(companyInfo.social),
};
