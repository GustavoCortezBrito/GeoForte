/** Tipos e utilitários do blog que também rodam no navegador (sem `fs`). */

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** ISO, AAAA-MM-DD. */
  date: string;
  readingMinutes: number;
  /** Post em destaque do /blog (campo `featured: true` no cabeçalho). */
  featured: boolean;
  /** Foto da capa; sem ela, a capa é o desenho da marca (ver PostCover). */
  cover?: {
    src: string;
    /** Descreve só o que se vê na foto. */
    alt: string;
    /** Ponto da foto que não pode sair do recorte (CSS object-position). */
    focus?: string;
    /**
     * Imagem gerada por IA para ambientar o assunto (`imageKind: ilustrativa`).
     * Não é obra da Geoforte: a página do artigo diz isso sob a capa.
     */
    illustrative?: boolean;
  };
}

/** Temas do blog na ordem de leitura: do que é uma fundação até a obra. Tema novo vai para o fim. */
export const THEME_ORDER = ["Fundações", "Projeto", "Técnicas", "Qualidade", "Obra"];

/** Uma linha sobre o que cada tema reúne (índice do /blog). */
export const THEME_NOTES: Record<string, string> = {
  Fundações: "Os tipos de fundação e como se escolhe entre eles.",
  Projeto: "O que o projeto precisa saber do solo antes de definir a fundação.",
  Técnicas: "Como cada estaca e contenção é executada, e quando faz sentido usar.",
  Qualidade: "Ensaios e controles que confirmam o desempenho da fundação.",
  Obra: "Custo, segurança, vizinhança e o que preparar antes de contratar.",
};

export const themeRank = (theme: string) => {
  const i = THEME_ORDER.indexOf(theme);
  return i < 0 ? THEME_ORDER.length : i;
};

/** Âncora do tema no índice do /blog (`#tema-tecnicas`). */
export const themeAnchor = (theme: string) => `tema-${normalize(theme).replace(/[^a-z0-9]+/g, "-")}`;

/** `2026-10-19` → `19 de outubro de 2026` (UTC, para o dia não mudar com o fuso). */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Minúsculas e sem acentos, para a busca ignorar "Fundação" x "fundacao". */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/** \u00c2ncora de um t\u00edtulo do artigo: `## Como \u00e9 executada` \u2192 `como-e-executada`. */
export const slugify = (s: string) =>
  normalize(s)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Texto de um t\u00edtulo sem a marca\u00e7\u00e3o de negrito, it\u00e1lico e link. */
export const plainText = (s: string) =>
  s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*?([^*]+)\*\*?/g, "$1");

/** Os t\u00edtulos `##` do artigo, na ordem, para o \u00edndice "Neste artigo". */
export function outline(body: string): { id: string; text: string }[] {
  return body
    .replace(/\r\n/g, "\n")
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const text = plainText(l.slice(3).trim());
      return { id: slugify(text), text };
    });
}
