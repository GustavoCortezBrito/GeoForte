"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, X } from "lucide-react";
import PostCard from "@/components/blog/PostCard";
import PostCover from "@/components/blog/PostCover";
import { formatDate, normalize, themeRank, type PostMeta } from "@/lib/blog-shared";

const ALL = "Todos";
/** Posts por página: 3 colunas × 2 linhas. */
const PAGE_SIZE = 6;

/** Evento disparado pelos atalhos de tema do índice (ThemeFilterLink). */
export const THEME_EVENT = "geoforte:blog-tema";

type Order = "recent" | "oldest";
const orders: { value: Order; label: string }[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "oldest", label: "Mais antigos" },
];

interface ViewState {
  query: string;
  category: string;
  order: Order;
  page: number;
}

const DEFAULT: ViewState = { query: "", category: ALL, order: "recent", page: 1 };

/** Estado a partir do endereço (`?tema=Técnicas&q=estaca&ordem=antigos&pagina=2`). */
function fromUrl(themes: Set<string>): ViewState {
  const p = new URLSearchParams(window.location.search);
  const tema = p.get("tema") ?? "";
  const pagina = Number.parseInt(p.get("pagina") ?? "1", 10);
  return {
    query: p.get("q") ?? "",
    category: themes.has(tema) ? tema : ALL,
    order: p.get("ordem") === "antigos" ? "oldest" : "recent",
    page: Number.isFinite(pagina) && pagina > 0 ? pagina : 1,
  };
}

/** Endereço a partir do estado: só o que difere do padrão, para o link ficar limpo. */
function toUrl(s: ViewState) {
  const p = new URLSearchParams();
  if (s.category !== ALL) p.set("tema", s.category);
  if (s.query.trim()) p.set("q", s.query.trim());
  if (s.order === "oldest") p.set("ordem", "antigos");
  if (s.page > 1) p.set("pagina", String(s.page));
  const qs = p.toString();
  return `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
}

const pagerButton =
  "w-11 h-11 flex items-center justify-center border border-rule-strong text-ink hover:bg-brand hover:border-brand hover:text-graphite disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:border-rule-strong disabled:hover:text-ink disabled:cursor-not-allowed transition-colors";

const chip = (active: boolean) =>
  `shrink-0 inline-flex items-center gap-2 px-4 py-2.5 border text-[13.5px] font-display font-medium transition-colors ${
    active
      ? "bg-graphite border-graphite text-paper"
      : "border-rule-strong bg-card text-ink-2 hover:border-ink hover:text-ink"
  }`;

/**
 * Busca, tema e ordem numa bancada só, sempre à vista; lista de posts e
 * paginação. Tudo roda no navegador sobre título, resumo, categoria e data — o
 * texto completo dos posts não vai para o cliente. O estado vai para o
 * endereço (?tema=…), então um filtro pode ser compartilhado e o "voltar"
 * do navegador o restaura.
 */
export default function BlogExplorer({ posts }: { posts: PostMeta[] }) {
  const [view, setView] = useState<ViewState>(DEFAULT);
  const { query, category, order, page } = view;
  // O primeiro render (visão padrão) não escreve no endereço: só depois de lido.
  const wroteOnce = useRef(false);
  const listTop = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return [...counts].sort((a, b) => themeRank(a[0]) - themeRank(b[0]) || a[0].localeCompare(b[0], "pt-BR"));
  }, [posts]);
  const themeSet = useMemo(() => new Set(categories.map(([name]) => name)), [categories]);

  const update = useCallback((patch: Partial<ViewState>) => {
    setView((v) => ({ ...v, page: 1, ...patch }));
  }, []);

  // Lê o endereço ao abrir, ao usar o "voltar" e quando um atalho de tema do
  // índice pede um filtro. (O HTML do servidor sai sempre na visão padrão.)
  useEffect(() => {
    const sync = () => setView(fromUrl(themeSet));
    const onTheme = (e: Event) => {
      const theme = (e as CustomEvent<string>).detail;
      setView((v) => ({ ...v, category: themeSet.has(theme) ? theme : ALL, query: "", page: 1 }));
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener(THEME_EVENT, onTheme);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(THEME_EVENT, onTheme);
    };
  }, [themeSet]);

  // Estado → endereço, sem criar uma entrada de histórico por tecla digitada.
  useEffect(() => {
    if (!wroteOnce.current) {
      wroteOnce.current = true;
      return;
    }
    const url = toUrl(view);
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, "", url);
    }
  }, [view]);

  const filtered = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    const dir = order === "recent" ? -1 : 1;
    return posts
      .filter((p) => {
        if (category !== ALL && p.category !== category) return false;
        const haystack = normalize(`${p.title} ${p.description} ${p.category}`);
        return terms.every((t) => haystack.includes(t));
      })
      .sort(
        (a, b) =>
          dir * a.date.localeCompare(b.date) || a.title.localeCompare(b.title, "pt-BR"),
      );
  }, [posts, query, category, order]);

  const filtering = query.trim() !== "" || category !== ALL;

  // Destaque: o post marcado com featured ou, sem marca, o mais recente.
  // Aparece só na visão padrão (sem busca, tema nem ordem invertida) e sai da
  // grade, para não repetir.
  const featuredPost = useMemo(
    () => posts.find((p) => p.featured) ?? [...posts].sort((a, b) => b.date.localeCompare(a.date))[0],
    [posts],
  );
  const hasFeatured = !filtering && order === "recent" && featuredPost !== undefined;
  const list = hasFeatured ? filtered.filter((p) => p.slug !== featuredPost.slug) : filtered;

  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * PAGE_SIZE;
  const visible = list.slice(start, start + PAGE_SIZE);
  const showFeatured = hasFeatured && current === 1;

  const goTo = (n: number) => {
    setView((v) => ({ ...v, page: n }));
    // Leva o leitor de volta ao topo da lista, abaixo da barra fixa.
    listTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const orderLabel = order === "recent" ? "do mais recente ao mais antigo" : "do mais antigo ao mais recente";
  const status =
    filtered.length === 0
      ? "Nenhum artigo encontrado"
      : `${filtered.length} ${filtered.length === 1 ? "artigo" : "artigos"}${
          category !== ALL ? ` em ${category}` : ""
        }${query.trim() ? ` para “${query.trim()}”` : ""}, ${orderLabel}`;

  return (
    <section id="artigos" aria-label="Artigos" className="scroll-mt-20">
      {/* Bancada de filtros: busca e ordem na primeira linha, temas na segunda */}
      <div className="bg-canvas-sunk border-b border-rule">
        <div className="max-w-6xl mx-auto px-5 pt-9 pb-7 sm:pt-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-stretch md:justify-between">
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="md:w-[min(100%,30rem)]"
            >
              <label htmlFor="blog-busca" className="sr-only">
                Buscar artigos
              </label>
              <div className="relative">
                <Search
                  size={19}
                  aria-hidden
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-3 pointer-events-none"
                />
                <input
                  id="blog-busca"
                  type="search"
                  value={query}
                  onChange={(e) => update({ query: e.target.value })}
                  placeholder="Buscar assunto ou técnica…"
                  autoComplete="off"
                  enterKeyHint="search"
                  className="w-full pl-12 pr-12 py-3.5 bg-card border border-rule-strong text-ink text-[16px] placeholder:text-ink-3 outline-none transition-colors focus:border-brand [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => update({ query: "" })}
                    aria-label="Limpar busca"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-ink-3 hover:text-ink transition-colors"
                  >
                    <X size={17} aria-hidden />
                  </button>
                )}
              </div>
            </form>

            <div role="group" aria-label="Ordenar por data" className="flex items-center gap-3">
              <span className="hidden sm:inline text-ink-3 text-[13px] font-display font-medium">
                Ordem
              </span>
              <div className="flex flex-1 md:flex-none">
                {orders.map((o, i) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => update({ order: o.value })}
                    aria-pressed={order === o.value}
                    className={`flex-1 md:flex-none px-4 py-3 border text-[13.5px] font-display font-medium transition-colors ${
                      i > 0 ? "-ml-px" : ""
                    } ${
                      order === o.value
                        ? "relative z-10 bg-graphite border-graphite text-paper"
                        : "border-rule-strong bg-card text-ink-2 hover:border-ink hover:text-ink"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Temas: rolam na horizontal no celular, sem quebrar em várias linhas */}
          <div
            role="group"
            aria-label="Filtrar por tema"
            className="mt-5 -mx-5 px-5 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:flex-wrap"
          >
            {[[ALL, posts.length] as const, ...categories].map(([name, count]) => {
              const active = category === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => update({ category: name })}
                  aria-pressed={active}
                  className={chip(active)}
                >
                  {name}
                  <span
                    className={`tabular-nums text-[12px] ${active ? "text-paper/70" : "text-ink-3"}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t-2 border-ink flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p role="status" aria-live="polite" className="text-ink-2 text-[13.5px]">
              {status}
            </p>
            {filtering && (
              <button
                type="button"
                onClick={() => update({ query: "", category: ALL })}
                className="inline-flex items-center gap-1.5 font-display font-semibold text-[13.5px] text-brand-ink hover:underline underline-offset-4"
              >
                <X size={14} aria-hidden />
                Limpar busca e tema
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Posts + paginação */}
      <div className="py-14 sm:py-20">
        <div ref={listTop} className="max-w-6xl mx-auto px-5 scroll-mt-28">
          {showFeatured && (
            <article
              aria-label="Artigo em destaque"
              className="group relative mb-16 sm:mb-20 grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end"
            >
              <PostCover
                category={featuredPost.category}
                seed={featuredPost.slug}
                photo={featuredPost.cover}
                sizes="(min-width: 1024px) 660px, 100vw"
                interactive
                className="aspect-16/9 lg:aspect-3/2"
              />
              <div className="lg:pb-1">
                <div className="rule-driven max-w-40" aria-hidden />
                <h2 className="mt-6 font-display font-bold text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.08] tracking-[-0.025em] text-ink text-balance">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="after:absolute after:inset-0 transition-colors group-hover:text-brand-ink"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="mt-4 text-ink-2 text-[16.5px] leading-relaxed">
                  {featuredPost.description}
                </p>
                <p className="mt-6 flex items-center justify-between gap-4 border-t border-rule pt-3.5 font-display font-semibold text-[13px] text-ink-3 tabular-nums">
                  <span>
                    <time dateTime={featuredPost.date}>{formatDate(featuredPost.date)}</time>
                    <span aria-hidden> · </span>
                    {featuredPost.readingMinutes} min de leitura
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-2 text-ink">
                    <span className="hidden sm:inline">Ler artigo</span>
                    <ArrowRight
                      size={16}
                      aria-hidden
                      className="text-brand-ink transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </p>
              </div>
            </article>
          )}

          {visible.length > 0 && (
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((post) => (
                <PostCard key={post.slug} post={post} as="h2" />
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="border border-rule-strong bg-card p-8 sm:p-10 max-w-2xl">
              <p className="font-display font-bold text-xl text-ink">Nenhum artigo encontrado</p>
              <p className="mt-3 text-ink-2 text-[15.5px] leading-relaxed">
                Não achamos resultados para o que você buscou. Tente outro termo, escolha outro
                tema ou fale direto com a nossa engenharia.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => update({ query: "", category: ALL })}
                  className="px-5 py-3 bg-graphite text-paper text-[14px] font-display font-bold hover:bg-ink transition-colors"
                >
                  Limpar busca e tema
                </button>
                <Link
                  href="/#contato"
                  className="px-5 py-3 border border-rule-strong text-ink text-[14px] font-display font-medium hover:border-ink transition-colors"
                >
                  Falar com a engenharia
                </Link>
              </div>
            </div>
          )}

          {pageCount > 1 && (
            <nav
              aria-label="Paginação"
              className="mt-16 pt-10 border-t-2 border-ink flex flex-col items-center gap-5"
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  disabled={current === 1}
                  aria-label="Página anterior"
                  className={pagerButton}
                >
                  <ArrowLeft size={18} aria-hidden />
                </button>

                {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => goTo(n)}
                    aria-label={`Página ${n}`}
                    aria-current={n === current ? "page" : undefined}
                    className={`w-11 h-11 border font-display font-bold text-[15px] tabular-nums transition-colors ${
                      n === current
                        ? "bg-graphite border-graphite text-paper"
                        : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink"
                    }`}
                  >
                    {n}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => goTo(current + 1)}
                  disabled={current === pageCount}
                  aria-label="Próxima página"
                  className={pagerButton}
                >
                  <ArrowRight size={18} aria-hidden />
                </button>
              </div>

              <p className="text-ink-3 text-sm tabular-nums">
                Mostrando {start + 1}–{Math.min(start + PAGE_SIZE, list.length)} de{" "}
                {list.length}
              </p>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
