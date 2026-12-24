import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Markdown from "@/components/blog/Markdown";
import PostCover from "@/components/blog/PostCover";
import PostCard from "@/components/blog/PostCard";
import ArticleToc from "@/components/blog/ArticleToc";
import ShareBar from "@/components/blog/ShareBar";
import { companyInfo } from "@/lib/data";
import { formatDate, getAllPosts, getPost, getRelated } from "@/lib/blog";
import { outline, themeAnchor } from "@/lib/blog-shared";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Só os posts que existem em content/blog; qualquer outro endereço é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    // Título curto para o Google; o H1 da página continua o completo.
    title: post.seoTitle ?? post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      locale: "pt_BR",
      siteName: companyInfo.name,
      url: `/blog/${post.slug}`,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

const articleBody =
  "[&>p:first-child]:mt-0 [&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28 [&_h2]:mt-14 [&_h2]:pt-6 [&_h2]:border-t [&_h2]:border-rule [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-[1.65rem] [&_h2]:leading-tight [&_h2]:tracking-[-0.025em] [&_h2]:text-ink [&_h2]:text-balance [&_h3]:mt-9 [&_h3]:font-display [&_h3]:font-bold [&_h3]:text-[1.15rem] [&_h3]:text-ink [&_p]:mt-5 [&_p]:text-ink-2 [&_p]:text-[17px] [&_p]:leading-[1.75] [&_ul]:mt-5 [&_ul]:space-y-3 [&_ol]:mt-5 [&_ol]:space-y-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:marker:text-ink-3 [&_ol]:marker:font-bold [&_li]:text-ink-2 [&_li]:text-[17px] [&_li]:leading-[1.7] [&_ul>li]:relative [&_ul>li]:pl-6 [&_ul>li]:before:content-[''] [&_ul>li]:before:absolute [&_ul>li]:before:left-0 [&_ul>li]:before:top-[0.7em] [&_ul>li]:before:w-2 [&_ul>li]:before:h-2 [&_ul>li]:before:bg-ink-3 [&_a]:text-brand-ink [&_a]:underline [&_a]:underline-offset-[3px] [&_a:hover]:text-ink [&_strong]:text-ink [&_strong]:font-semibold [&_blockquote]:mt-8 [&_blockquote]:border-t-2 [&_blockquote]:border-ink [&_blockquote]:pt-5 [&_blockquote]:font-display [&_blockquote]:text-xl [&_blockquote]:text-ink";

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Artigos do mesmo assunto (campo `related` do post), não os mais recentes.
  const more = getRelated(post, 3);
  const toc = outline(post.body);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "pt-BR",
    articleSection: post.category,
    // A capa (1920 px, boa para o Google Discover) e o cartão social do post.
    image: [
      ...(post.cover ? [`${SITE_URL}${post.cover.src}`] : []),
      `${SITE_URL}/blog/${post.slug}/opengraph-image`,
    ],
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Organization", "@id": `${SITE_URL}/#empresa`, name: companyInfo.name, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#empresa`,
      name: companyInfo.name,
      legalName: companyInfo.fullName,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/marca/geoforte-simbolo.png` },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main className="pt-28 sm:pt-32">
        <article>
          {/* Abertura: o mesmo desenho das páginas de serviço (fio cravado, título, resumo) */}
          <header className="max-w-6xl mx-auto px-5">
            <Breadcrumbs
              items={[
                { name: "Início", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: post.seoTitle ?? post.title },
              ]}
            />
            <div className="mt-8 max-w-[52rem]">
              <div className="rule-driven max-w-64" aria-hidden />
              <h1 className="mt-7 font-display font-bold text-[clamp(2.1rem,4.8vw,3.5rem)] leading-[1.04] tracking-[-0.032em] text-ink text-balance">
                {post.title}
              </h1>
              <p className="mt-6 text-ink-2 text-[18px] sm:text-[19px] leading-relaxed max-w-[60ch]">
                {post.description}
              </p>
              <p className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1 font-display font-medium text-[13px] text-ink-3 tabular-nums">
                {/* Vai para a lista do tema no índice do /blog: link sem ?tema=, que os
                    robôs liam como uma página com parâmetro. */}
                <Link
                  href={`/blog#${themeAnchor(post.category)}`}
                  className="font-semibold text-brand-ink hover:underline underline-offset-4"
                >
                  {post.category}
                </Link>
                <span aria-hidden>·</span>
                <span>Por {companyInfo.name}</span>
                <span aria-hidden>·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated && post.updated !== post.date && (
                  <>
                    <span aria-hidden>·</span>
                    <span>
                      Atualizado em <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                    </span>
                  </>
                )}
                <span aria-hidden>·</span>
                <span>{post.readingMinutes} min de leitura</span>
              </p>
            </div>
          </header>

          <figure className="max-w-6xl mx-auto px-5 mt-11">
            <PostCover
              category={post.category}
              seed={post.slug}
              photo={post.cover}
              sizes="(min-width: 1152px) 1112px, 100vw"
              preload
              showCategory={false}
              className="aspect-16/9 lg:aspect-[2/1]"
            />
            {post.cover?.illustrative && (
              <figcaption className="mt-3 text-[13px] leading-snug text-ink-3">
                Imagem ilustrativa, gerada por inteligência artificial: não retrata uma obra da
                Geoforte.
              </figcaption>
            )}
          </figure>

          <div className="max-w-6xl mx-auto px-5 mt-12 sm:mt-14 pb-24 grid gap-x-16 lg:grid-cols-[13rem_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-10">
                <ArticleToc items={toc} />
                <ShareBar url={`${SITE_URL}/blog/${post.slug}`} title={post.title} compact />
              </div>
            </aside>

            <div className="max-w-[68ch]">
              <div className={articleBody}>
                <Markdown source={post.body} />
              </div>

              <div className="mt-14 border-t border-rule pt-6">
                <ShareBar url={`${SITE_URL}/blog/${post.slug}`} title={post.title} />
              </div>

              <aside className="on-graphite mt-16 bg-graphite p-7 sm:p-9">
                <div className="rule-driven max-w-40" aria-hidden />
                <p className="mt-6 font-display font-bold text-2xl leading-snug text-ink text-balance">
                  Quer uma recomendação para a sua obra?
                </p>
                <p className="mt-3 text-ink-2 text-[15.5px] leading-relaxed">
                  Envie os dados do projeto e a sondagem. A engenharia da Geoforte indica a solução
                  de fundação mais adequada.
                </p>
                <Link
                  href="/contato#formulario"
                  className="group mt-6 inline-flex items-center gap-2.5 px-7 py-4 bg-brand hover:bg-brand-deep text-graphite text-[15px] font-display font-bold transition-colors"
                >
                  Solicitar diagnóstico técnico
                  <ArrowRight
                    size={17}
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </aside>
            </div>
          </div>
        </article>

        {more.length > 0 && (
          <section
            aria-labelledby="mais-artigos"
            className="bg-canvas-sunk border-t border-rule py-20 sm:py-24"
          >
            <div className="max-w-6xl mx-auto px-5">
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <div>
                  <div className="rule-driven max-w-64" aria-hidden />
                  <h2
                    id="mais-artigos"
                    className="mt-7 font-display font-bold text-[clamp(1.8rem,3.4vw,2.5rem)] leading-[1.06] tracking-[-0.03em] text-ink"
                  >
                    Continue lendo
                  </h2>
                </div>
                {/* Sobre o fundo canvas-sunk o laranja queimado dá 4,4:1 (abaixo de 4,5):
                    o link vai na cor do texto e fica laranja no hover. */}
                <Link
                  href="/blog"
                  className="tap inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-ink hover:text-brand-ink hover:underline underline-offset-4 transition-colors"
                >
                  Todos os artigos
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
              <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {more.map((p) => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
