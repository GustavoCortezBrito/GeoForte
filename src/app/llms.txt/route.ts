import { companyInfo, services } from "@/lib/data";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

/**
 * /llms.txt (llmstxt.org): um resumo do site em Markdown para assistentes de IA,
 * com os links das páginas principais. Sai no build, dos mesmos dados das
 * páginas, e por isso acompanha um serviço ou um artigo novo sem edição à mão.
 * Só entra o que o site já publica; dados ainda sem confirmação da equipe
 * (como o número de equipamentos) ficam de fora.
 */
export const dynamic = "force-static";

const url = (path: string) => `${SITE_URL}${path}`;

export function GET() {
  const a = companyInfo.address;
  const lines = [
    `# ${companyInfo.name}`,
    "",
    "> Fundações profundas e contenções, do projeto à execução, com equipe e equipamentos próprios. Sede em Salvador (BA), com atuação na Bahia, em Alagoas, Pernambuco e Santa Catarina. No mercado desde 1995, com mais de 1.500 projetos executados e mais de 200 clientes ativos.",
    "",
    `Contato: telefone ${companyInfo.phone}, e-mail ${companyInfo.email}. Endereço: ${a.street}, ${a.complement}, ${a.neighborhood}, ${a.city} - ${a.state}, CEP ${a.cep}.`,
    "",
    "## Serviços",
    "",
    ...services.map((s) => `- [${s.title}](${url(s.page ?? s.article ?? "/servicos")}): ${s.description}`),
    `- [Todos os serviços](${url("/servicos")}): as soluções, o que vem incluído numa contratação de projeto e execução e o que fica a cargo da obra.`,
    "",
    "## Empresa",
    "",
    `- [Sobre a Geoforte](${url("/empresa")}): quem somos, missão e princípios, Solução Integrada, segurança e responsabilidade técnica, selo GeoSelos e trajetória.`,
    `- [Projetos de referência](${url("/projetos")}): obras de contenção em cortina de estacas, de fundações em estacas metálicas e hélice contínua e registros de campo.`,
    `- [Contato](${url("/contato")}): telefone, WhatsApp, e-mail, endereço e o formulário de diagnóstico técnico, com resposta da engenharia em até 1 dia útil.`,
    "",
    "## Artigos técnicos",
    "",
    ...getAllPosts().map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.description}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
