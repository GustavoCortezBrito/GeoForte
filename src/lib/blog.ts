import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { PostMeta } from "./blog-shared";

export { formatDate } from "./blog-shared";
export type { PostMeta } from "./blog-shared";

/**
 * Blog em arquivos: cada post é um `content/blog/<slug>.md` com um cabeçalho
 * (frontmatter) simples e o texto em Markdown. Para publicar, basta criar o
 * arquivo — a lista, a página, o sitemap e o SEO saem dele.
 *
 *   ---
 *   title: Título do post
 *   description: Resumo de uma ou duas frases (aparece no Google).
 *   category: Fundações
 *   date: 2026-10-19
 *   featured: true        (opcional: é o destaque do /blog; sem ele, o mais recente)
 *   seoTitle: Título curto   (opcional: título para o Google, até ~49 caracteres)
 *   updated: 2026-12-01      (opcional: só quando o conteúdo mudou de fato;
 *                             vira "Atualizado em" e o dateModified do Google)
 *   related: slug-a, slug-b, slug-c   (opcional: até 3 artigos de "Continue
 *                             lendo", do mais ao menos próximo do assunto)
 *   image: /images/obras/foto.jpg   (opcional: imagem da capa, em public/)
 *   imageAlt: O que se vê na foto   (obrigatório quando há image)
 *   imageFocus: 50% 60%             (opcional: ponto que não sai do recorte)
 *   imageKind: ilustrativa          (quando a imagem foi gerada por IA e não é
 *                                    obra da Geoforte; o artigo avisa sob a capa)
 *   ---
 *
 * Capa: foto real de obra quando ela mostra o assunto; senão, uma imagem
 * ilustrativa (public/images/blog/<slug>.jpg). Sem imagem nenhuma, o post fica
 * com a capa desenhada da marca (PostCover).
 */

const DIR = join(process.cwd(), "content", "blog");

export interface Post extends PostMeta {
  body: string;
  /** Título curto para o Google (até ~49 caracteres); sem ele, vale o título. */
  seoTitle?: string;
  /** ISO, AAAA-MM-DD: data da última mudança de conteúdo, quando houve. */
  updated?: string;
  /** Slugs dos artigos de "Continue lendo", em ordem de proximidade. */
  related: string[];
}

function parse(slug: string, raw: string): Post {
  const match = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`Post "${slug}" sem cabeçalho (---) no início do arquivo.`);

  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }

  for (const key of ["title", "description", "category", "date"]) {
    if (!data[key]) throw new Error(`Post "${slug}": falta "${key}" no cabeçalho.`);
  }
  if (Number.isNaN(Date.parse(data.date))) {
    throw new Error(`Post "${slug}": data inválida "${data.date}" (use AAAA-MM-DD).`);
  }
  if (data.image && !data.imageAlt) {
    throw new Error(`Post "${slug}": "image" precisa de "imageAlt" no cabeçalho.`);
  }
  if (data.updated && Number.isNaN(Date.parse(data.updated))) {
    throw new Error(`Post "${slug}": "updated" inválida "${data.updated}" (use AAAA-MM-DD).`);
  }
  if (data.updated && data.updated < data.date) {
    throw new Error(`Post "${slug}": "updated" não pode ser anterior a "date".`);
  }
  if (data.imageKind && data.imageKind !== "ilustrativa") {
    throw new Error(`Post "${slug}": "imageKind" só aceita "ilustrativa".`);
  }

  const body = match[2].trim();
  const words = body.split(/\s+/).length;

  return {
    slug,
    title: data.title,
    description: data.description,
    category: data.category,
    date: data.date,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    featured: data.featured === "true",
    seoTitle: data.seoTitle || undefined,
    updated: data.updated || undefined,
    related: data.related
      ? data.related
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    cover: data.image
      ? {
          src: data.image,
          alt: data.imageAlt,
          focus: data.imageFocus || undefined,
          illustrative: data.imageKind === "ilustrativa",
        }
      : undefined,
    body,
  };
}

/** Todos os posts, do mais recente para o mais antigo. */
export function getAllPosts(): Post[] {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.replace(/\.md$/, ""), readFileSync(join(DIR, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "pt-BR"));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/**
 * Artigos de "Continue lendo": primeiro os indicados em `related`, na ordem
 * escrita; se faltar, completa com os mais recentes do mesmo tema e, por fim,
 * com os mais recentes. Um slug que não existe derruba o build, para o erro de
 * digitação não virar link quebrado.
 */
export function getRelated(post: Post, count = 3): Post[] {
  const all = getAllPosts();
  const bySlug = new Map(all.map((p) => [p.slug, p]));

  const chosen = post.related.map((slug) => {
    const p = bySlug.get(slug);
    if (!p) throw new Error(`Post "${post.slug}": related "${slug}" não existe em content/blog.`);
    if (p.slug === post.slug) throw new Error(`Post "${post.slug}": related aponta para si mesmo.`);
    return p;
  });

  const rest = all.filter((p) => p.slug !== post.slug && !chosen.includes(p));
  const sameTopic = rest.filter((p) => p.category === post.category);
  const others = rest.filter((p) => p.category !== post.category);

  return [...chosen, ...sameTopic, ...others].slice(0, count);
}

