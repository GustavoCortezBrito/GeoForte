import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import ThemeFilterLink from "@/components/blog/ThemeFilterLink";
import { THEME_NOTES, themeAnchor, themeRank, type PostMeta } from "@/lib/blog-shared";

/**
 * Índice de todos os artigos, agrupado por tema, com um link de texto para
 * cada um. A lista do BlogExplorer pagina no navegador, então só a primeira
 * página chega no HTML do servidor; este índice garante que o leitor e os
 * buscadores alcancem todos os artigos a partir do /blog.
 *
 * Mesma composição da seção Serviços da home: o título fica fixo à esquerda
 * (com o sumário dos temas, no padrão do índice de capítulos da marca) e os
 * temas descem à direita em linhas separadas por fios.
 */
export default function AllPosts({ posts }: { posts: PostMeta[] }) {
  // Dentro de cada tema, do mais antigo ao mais novo: lê-se como um roteiro.
  const sorted = [...posts].sort(
    (a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "pt-BR"),
  );
  const groups = new Map<string, PostMeta[]>();
  for (const p of sorted) groups.set(p.category, [...(groups.get(p.category) ?? []), p]);
  const themes = [...groups.keys()].sort(
    (a, b) => themeRank(a) - themeRank(b) || a.localeCompare(b, "pt-BR"),
  );

  return (
    <section
      aria-label="Todos os artigos, por tema"
      className="bg-canvas-sunk border-t border-rule py-24 sm:py-32"
    >
      <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHead
            title="Todos os artigos, por tema"
            lead={`Os ${posts.length} artigos do blog em ${themes.length} temas, do conceito à obra.`}
          />

          {/* Sumário dos temas (índice de capítulos da marca); no celular os temas já vêm em seguida */}
          <nav aria-label="Temas do blog" className="mt-10 hidden lg:block">
            <ul className="border-l-2 border-rule">
              {themes.map((theme) => (
                <li key={theme}>
                  <a
                    href={`#${themeAnchor(theme)}`}
                    className="-ml-[2px] flex items-baseline justify-between gap-4 border-l-2 border-transparent py-2 pl-4 pr-1 font-display font-medium text-[14px] text-ink-2 transition-colors hover:border-brand hover:text-ink"
                  >
                    {theme}
                    <span className="font-semibold text-[13px] text-ink-3 tabular-nums">
                      {groups.get(theme)?.length}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-16">
          {themes.map((theme) => {
            const list = groups.get(theme) ?? [];
            const note = THEME_NOTES[theme];
            return (
              <div key={theme} id={themeAnchor(theme)} className="scroll-mt-28">
                <div className="border-t-2 border-ink pt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-display font-bold text-[1.45rem] leading-tight tracking-[-0.02em] text-ink">
                    {theme}
                  </h3>
                  <ThemeFilterLink
                    theme={theme}
                    className="tap font-display font-semibold text-[13px] text-ink transition-colors hover:text-brand-ink hover:underline underline-offset-4"
                  >
                    Ver com capas
                  </ThemeFilterLink>
                </div>
                <p className="mt-2 text-ink-2 text-[15px] leading-relaxed">
                  {note && <>{note} </>}
                  <span className="font-display font-semibold text-[13px] text-ink-3 tabular-nums">
                    {list.length} {list.length === 1 ? "artigo" : "artigos"}
                  </span>
                </p>

                <ul className="mt-4">
                  {list.map((p) => (
                    <li key={p.slug} className="border-t border-rule">
                      <Link
                        href={`/blog/${p.slug}`}
                        className="group flex items-baseline gap-4 py-3.5 transition-colors hover:bg-card sm:px-3 sm:-mx-3"
                      >
                        <span className="flex-1 font-display font-medium text-[16px] leading-snug text-ink transition-colors group-hover:text-brand-ink">
                          {p.title}
                        </span>
                        <span className="shrink-0 font-display font-semibold text-[13px] text-ink-3 tabular-nums">
                          {p.readingMinutes} min
                        </span>
                        <ArrowRight
                          size={15}
                          aria-hidden
                          className="shrink-0 self-center text-ink-3 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-brand-ink"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
