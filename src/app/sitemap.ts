import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { servicePages } from "@/lib/servicos";
import { SITE_URL } from "@/lib/site";

// Só entra aqui o que deve ser indexado. `lastModified` só onde a data é real:
// posts (última atualização, ou a data do artigo), /blog (a mais recente delas)
// e os documentos legais (data de atualização escrita na própria página). A
// home fica sem data, porque não há uma que seja confiável. /marca é noindex e
// não entra.
const LEGAL_UPDATED = "2026-12-09";
// A Política foi revista de novo em 10/12/2026 (pesquisa de satisfação).
const PRIVACY_UPDATED = "2026-12-10";
const SERVICES_UPDATED = "2026-12-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const lastChange = (p: (typeof posts)[number]) => p.updated ?? p.date;
  const newest = posts.map(lastChange).sort().at(-1);

  return [
    // Com a barra, como nos links do site: sem ela o Semrush tratava a home do
    // sitemap como outra página, sem links ("orphaned page"). Na canônica o Next
    // tira a barra da raiz, e as ferramentas leem as duas formas como a mesma URL.
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE_URL}/blog`,
      lastModified: newest,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...["/projetos", "/empresa", "/contato"].map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/servicos`,
      lastModified: SERVICES_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...servicePages.map((s) => ({
      url: `${SITE_URL}/servicos/${s.slug}`,
      lastModified: SERVICES_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      // Fotos reais de obra da página, para o Google Imagens.
      images: [s.cover.src, ...s.photos.map((p) => p.src)].map((src) => `${SITE_URL}${src}`),
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: lastChange(p),
      changeFrequency: "yearly" as const,
      priority: 0.7,
      ...(p.cover ? { images: [`${SITE_URL}${p.cover.src}`] } : {}),
    })),
    {
      url: `${SITE_URL}/politica-de-privacidade`,
      lastModified: PRIVACY_UPDATED,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/termos-de-uso`,
      lastModified: LEGAL_UPDATED,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
