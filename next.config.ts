import type { NextConfig } from "next";

// Política de conteúdo (CSP): o navegador só carrega scripts, estilos, imagens,
// fontes e conexões do próprio site e do Google Analytics. 'unsafe-inline' fica
// em script e style porque o Next e o framer-motion usam código inline e a
// alternativa (nonce por requisição) tornaria todas as páginas dinâmicas. Vale
// só no site de produção: o `next dev` usa eval e as prévias da Vercel carregam
// a barra de comentários (vercel.live), que a política bloquearia.
// O GA4 envia cada evento também para www.google.com/g/collect (visto no teste
// local de 24/12/2026), por isso entram os domínios do Google além dos do Analytics.
const GOOGLE = [
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://*.googletagmanager.com",
  "https://*.g.doubleclick.net",
  "https://*.google.com",
  "https://*.google.com.br",
].join(" ");
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${GOOGLE}`,
  "font-src 'self' data:",
  `connect-src 'self' ${GOOGLE}`,
  "media-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");
const aplicarCsp = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

const nextConfig: NextConfig = {
  experimental: {
    // Lembra de upgrades de segurança do Next (política "security").
    agentUpgrade: "security",
  },
  images: {
    // As imagens de public/ são pré-geradas por scripts/gen-images.mjs e servidas como arquivo
    // (image-loader.ts), sem passar pelo otimizador da Vercel: ele respondia 402 (cota do plano) e
    // nenhuma foto aparecia. A qualidade é fixa na geração, então não há `qualities` aqui.
    loader: "custom",
    loaderFile: "./image-loader.ts",
    // Iguais a WIDTHS em image-loader.ts e scripts/gen-images.mjs. 3840 é para o hero do blog (4K).
    deviceSizes: [640, 1080, 1920, 3840],
    imageSizes: [384],
  },
  // Endereços dos sites antigos (2009–2016, vistos no Wayback Machine em 02/12/2026) que
  // hoje dariam 404: cada um vai para o trecho equivalente do site novo. Maiúsculas e
  // minúsculas em separado, porque a comparação de caminhos diferencia as duas.
  async redirects() {
    const antigo = (source: string, destination: string) => ({
      source,
      destination,
      permanent: true,
    });
    return [
      antigo("/index.html", "/"),
      antigo("/index.htm", "/"),
      antigo("/index.php", "/"),
      antigo("/interna.php", "/"),
      antigo("/geofortebkp", "/"),
      antigo("/geofortebkp/:path*", "/"),
      antigo("/Aempresa.htm", "/empresa"),
      antigo("/aempresa.htm", "/empresa"),
      antigo("/missao.htm", "/empresa"),
      antigo("/visao.htm", "/empresa"),
      antigo("/servicos.htm", "/servicos"),
      antigo("/empreendimentos.htm", "/projetos"),
      antigo("/Contato.htm", "/contato"),
      antigo("/contato.htm", "/contato"),
      antigo("/contato.php", "/contato"),
      antigo("/Localizacao.htm", "/empresa#escritorio"),
      antigo("/localizacao.htm", "/empresa#escritorio"),
    ];
  },
  // Propostas comerciais são links privados: fora do Google, inclusive o PDF
  // e os vídeos servidos de public/propostas (que não têm <meta robots>) e as
  // versões geradas das fotos delas em /_img/<largura>/propostas.
  async headers() {
    const privado = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];
    const seguranca = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      ...(aplicarCsp ? [{ key: "Content-Security-Policy", value: csp }] : []),
    ];
    // PDF não tem <link rel="canonical">: o cabeçalho Link faz o mesmo papel
    // (aviso "Canonicals: Missing" do Screaming Frog).
    const pdfCanonico = (arquivo: string) => ({
      source: `/docs/${arquivo}`,
      headers: [{ key: "Link", value: `<https://www.geoforte.com.br/docs/${arquivo}>; rel="canonical"` }],
    });
    return [
      { source: "/:path*", headers: seguranca },
      { source: "/propostas/:path*", headers: privado },
      { source: "/_img/:largura/propostas/:path*", headers: privado },
      pdfCanonico("geoforte-identidade-visual-conceitos.pdf"),
    ];
  },
};

export default nextConfig;
