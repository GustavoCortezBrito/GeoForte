import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import PostCard from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/blog";

/**
 * Os três artigos mais recentes do blog, na home: muda sozinho quando sai um
 * artigo novo. Entre 640 e 1024 px a grade tem duas colunas, então o terceiro
 * cartão some para a fileira não ficar com um cartão sozinho.
 */
export default function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-titulo" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHead
            id="blog-titulo"
            title="Artigos técnicos"
            lead="Estacas, sondagem, projeto e execução de fundações, em linguagem direta."
          />
          <Link
            href="/blog"
            className="tap inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
          >
            Todos os artigos do blog
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            // grid: o cartão ocupa a altura da fileira e as bases ficam alinhadas
            <div key={post.slug} className={i === 2 ? "grid sm:max-lg:hidden" : "grid"}>
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
