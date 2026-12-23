import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PostCover from "@/components/blog/PostCover";
import { formatDate, type PostMeta } from "@/lib/blog-shared";

/**
 * Cartão de artigo: capa, título, resumo e, na base, data e tempo de leitura.
 * O cartão inteiro é clicável (o link do título cobre o cartão), e o tema fica
 * na etiqueta da capa — nada acima do título.
 */
export default function PostCard({
  post,
  as: Heading = "h3",
  sizes = "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw",
}: {
  post: PostMeta;
  as?: "h2" | "h3";
  sizes?: string;
}) {
  return (
    <article className="group relative flex flex-col">
      <PostCover
        category={post.category}
        seed={post.slug}
        photo={post.cover}
        sizes={sizes}
        interactive
        className="aspect-16/9"
      />
      <div className="flex flex-1 flex-col pt-5">
        <Heading className="font-display font-bold text-[1.25rem] leading-snug tracking-[-0.015em] text-ink text-balance">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 transition-colors group-hover:text-brand-ink"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2.5 text-ink-2 text-[15px] leading-relaxed line-clamp-3">
          {post.description}
        </p>
        {/* mt-auto + pt: a base fica alinhada entre cartões de textos diferentes */}
        <div className="mt-auto pt-5">
          <p className="flex items-center justify-between gap-4 border-t border-rule pt-3.5 font-display font-semibold text-[13px] text-ink-3 tabular-nums">
            <span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden> · </span>
              {post.readingMinutes} min de leitura
            </span>
            <ArrowRight
              size={16}
              aria-hidden
              className="shrink-0 text-ink-3 transition-[color,transform] group-hover:translate-x-1 group-hover:text-brand-ink"
            />
          </p>
        </div>
      </div>
    </article>
  );
}
