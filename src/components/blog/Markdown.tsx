import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { plainText, slugify } from "@/lib/blog-shared";

/**
 * Renderizador de Markdown mínimo para os posts: títulos (## e ###), listas
 * (- e 1.), citações (>), parágrafos, **negrito**, *itálico* e [links](url).
 * Gera elementos React — nunca HTML cru —, então o texto não executa nada.
 * As âncoras dos títulos são as mesmas do índice "Neste artigo" (outline).
 */

const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    // Recursivo: um link pode ficar dentro do negrito ou do itálico
    // (**[texto](/endereço)**) sem aparecer como Markdown cru na página.
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{inline(part.slice(1, -1))}</em>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return /^(\/|#)/.test(href) ? (
        <Link key={i} href={href}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function Markdown({ source }: { source: string }) {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/);

  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        const first = lines[0];

        if (first.startsWith("### ")) {
          const t = first.slice(4);
          return (
            <h3 key={i} id={slugify(plainText(t))}>
              {inline(t)}
            </h3>
          );
        }
        if (first.startsWith("## ")) {
          const t = first.slice(3);
          return (
            <h2 key={i} id={slugify(plainText(t))}>
              {inline(t)}
            </h2>
          );
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.slice(2))}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\d+\.\s/, ""))}</li>
              ))}
            </ol>
          );
        }
        if (lines.every((l) => l.startsWith("> "))) {
          return (
            <blockquote key={i}>{inline(lines.map((l) => l.slice(2)).join(" "))}</blockquote>
          );
        }
        return <p key={i}>{inline(lines.join(" "))}</p>;
      })}
    </>
  );
}
