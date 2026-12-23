"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Drill,
  HardHat,
  Layers,
  LayoutGrid,
  Search,
  ShieldCheck,
  X,
  type LucideIcon,
} from "lucide-react";
import PostCard from "@/components/blog/PostCard";
import PostCover from "@/components/blog/PostCover";
import { THEME_NOTES, formatDate, normalize, themeRank, type PostMeta } from "@/lib/blog-shared";

const ALL = "Todos";
/** Posts por página: 3 colunas × 2 linhas. */
const PAGE_SIZE = 6;

/** Ícone de cada tema nos cartões do filtro. */
const THEME_ICONS: Record<string, LucideIcon> = {
  Todos: LayoutGrid,
  Fundações: Layers,
  Projeto: Compass,
  Técnicas: Drill,
  Qualidade: ShieldCheck,
  Obra: HardHat,
};

/** Atalhos de busca: assuntos que os artigos tratam. */
const SUGGESTIONS = ["hélice contínua", "sondagem", "contenção", "custo"];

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
  // Contagem única: o destaque conta como o artigo 1 da visão padrão, então a
  // paginação usa o mesmo total do topo da página e do cartão "Todos".
  const offset = hasFeatured ? 1 : 0;
  const firstShown = showFeatured ? 1 : start + 1 + offset;
  const lastShown = Math.min(start + PAGE_SIZE, list.length) + offset;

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
      {/* Bancada de filtros: busca e ordem; temas em cartões com ícone, contagem e assunto */}
      <div className="bg-canvas-sunk border-b border-rule">
        <div className="max-w-6xl mx-auto px-5 pt-10 pb-8 sm:pt-12">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:justify-between">
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="lg:w-[min(100%,34rem)]"
            >
              <label htmlFor="blog-busca" className="sr-only">
                Buscar artigos
              </label>
              <div className="relative">
                <Search
                  size={20}
                  aria-hidden
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-ink pointer-events-none"
                />
                <input
                  id="blog-busca"
                  type="search"
                  value={query}
                  onChange={(e) => update({ query: e.target.value })}
                  placeholder="Buscar assunto ou técnica…"
                  autoComplete="off"
                  enterKeyHint="search"
                  className="w-full h-14 pl-12 pr-12 bg-card border border-rule-strong text-ink text-[16px] placeholder:text-ink-3 outline-none transition-colors focus:border-brand [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => update({ query: "" })}
                    aria-label="Limpar busca"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-ink-3 hover:text-ink transition-colors"
                  >
                    <X size={17} aria-hidden />
                  </button>
                )}
              </div>
              <p className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1.5 text-[13px] text-ink-3">
                <span className="mr-1.5">Buscas comuns:</span>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update({ query: s, category: ALL })}
                    className="border border-rule px-2.5 py-1 font-display font-medium text-[13px] text-ink-2 hover:border-ink hover:text-ink transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </p>
            </form>

            <div role="group" aria-label="Ordenar por data" className="flex items-start gap-3">
              <span className="hidden sm:inline pt-4 text-ink-3 text-[13px] font-display font-medium">
                Ordem
              </span>
              <div className="flex flex-1 lg:flex-none">
                {orders.map((o, i) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => update({ order: o.value })}
                    aria-pressed={order === o.value}
                    className={`flex-1 lg:flex-none h-14 px-4 border text-[13px] font-display font-medium transition-colors ${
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

          {/* Temas: cartões em grade no desktop; no celular rolam na horizontal */}
          <div
            role="group"
            aria-label="Filtrar por tema"
            className="mt-8 -mx-5 px-5 scroll-px-5 flex gap-2 overflow-x-auto snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:px-0 lg:grid lg:grid-cols-6 lg:gap-3 lg:overflow-visible"
          >
            {[[ALL, posts.length] as const, ...categories].map(([name, count]) => {
              const active = category === name;
              const Icon = THEME_ICONS[name] ?? LayoutGrid;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => update({ category: name })}
                  aria-pressed={active}
                  className={`group relative flex min-w-[10.5rem] shrink-0 snap-start flex-col gap-5 border p-4 text-left transition-colors lg:min-w-0 ${
                    active
                      ? "on-graphite border-graphite bg-graphite"
                      : "border-rule bg-card hover:border-rule-strong"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-[3px] bg-brand origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                  <span className="flex items-start justify-between gap-3">
                    <Icon
                      size={20}
                      strokeWidth={1.75}
                      aria-hidden
                      className={active ? "text-brand" : "text-brand-ink"}
                    />
                    <span
                      className={`font-display font-bold text-[26px] leading-none tabular-nums ${
                        active ? "text-ink" : "text-ink-3 group-hover:text-ink transition-colors"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                  <span className="block">
                    <span className="block font-display font-bold text-[15px] text-ink">{name}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-ink-3 line-clamp-2">
                      {name === ALL ? "Todos os artigos do blog." : THEME_NOTES[name]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 pt-4 border-t-2 border-ink flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p role="status" aria-live="polite" className="text-ink-2 text-[13px]">
              {status}
            </p>
            {filtering && (
              <button
                type="button"
                onClick={() => update({ query: "", category: ALL })}
                className="inline-flex items-center gap-1.5 font-display font-semibold text-[13px] text-brand-ink hover:underline underline-offset-4"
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
                      className="text-ink-3 transition-[color,transform] group-hover:translate-x-1 group-hover:text-brand-ink"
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
                  href="/contato#formulario"
                  className="px-5 py-3 border border-rule-strong text-ink text-[14px] font-display font-medium hover:border-ink transition-colors"
                >
                  Solicitar diagnóstico técnico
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
                Mostrando {firstShown}–{lastShown} de {filtered.length}
              </p>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
