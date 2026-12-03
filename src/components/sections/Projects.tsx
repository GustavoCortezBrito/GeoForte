import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { projects, workPhotos, type Project } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";

// Só entram as obras que já têm foto (ver `image` em lib/data.ts), agrupadas
// pelo tipo, na ordem em que cada tipo aparece pela primeira vez.
const groups = Object.entries(
  projects
    .filter((p) => p.image)
    .reduce<Record<string, Project[]>>((acc, p) => {
      (acc[p.type] ??= []).push(p);
      return acc;
    }, {})
);

function Photo({ p, sizes, className }: { p: Project; sizes: string; className: string }) {
  return (
    <div className={`relative w-full overflow-hidden bg-canvas-sunk ${className}`}>
      <Image
        src={p.image!}
        alt={p.alt ?? ""}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: p.focus }}
      />
    </div>
  );
}

function Caption({ p, large = false }: { p: Project; large?: boolean }) {
  return (
    <>
      <p
        className={`font-display font-bold leading-snug text-ink ${
          large ? "text-2xl" : "text-[17px]"
        }`}
      >
        {p.title}
      </p>
      {p.location && (
        <p className="flex items-center gap-1.5 text-ink-2 text-sm">
          <MapPin size={14} strokeWidth={1.75} aria-hidden className="shrink-0" />
          {p.location}
        </p>
      )}
    </>
  );
}

/** Retratos: fotos em pé mostradas inteiras (torre e equipamento sem corte). */
function PortraitRow({ items }: { items: Project[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
      {items.map((p) => (
        <figure key={p.title}>
          <Photo p={p} sizes="(min-width: 1024px) 270px, 50vw" className="aspect-3/4" />
          <figcaption className="mt-3.5 flex flex-col gap-1">
            <Caption p={p} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Paisagens: a primeira na largura toda, as demais em pares. */
function LandscapeGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-x-6 gap-y-9 md:grid-cols-2">
      {items.map((p, i) => {
        // Um item sozinho na última fileira também ocupa a largura toda.
        const wide = i === 0 || (i === items.length - 1 && i % 2 === 1);
        return (
          <figure key={p.title} className={wide ? "md:col-span-2" : ""}>
            <Photo
              p={p}
              sizes={
                wide ? "(min-width: 1152px) 1112px, 100vw" : "(min-width: 768px) 550px, 100vw"
              }
              className={wide ? "aspect-4/3 md:aspect-21/9" : "aspect-4/3"}
            />
            <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <Caption p={p} large={wide} />
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/** Tipo com uma só obra: foto menor ao lado do texto, sem virar destaque. */
function SingleRow({ p }: { p: Project }) {
  return (
    <figure className="grid items-end gap-x-6 gap-y-3.5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <Photo p={p} sizes="(min-width: 640px) 460px, 100vw" className="aspect-4/3" />
      <figcaption className="flex flex-col gap-1.5">
        <Caption p={p} />
      </figcaption>
    </figure>
  );
}

/** Obras agrupadas por tipo e a galeria de registros: a home e a página /projetos usam. */
export function ProjectsBody() {
  return (
        <div className="space-y-16 sm:space-y-20">
          {groups.map(([type, items]) => (
            <div key={type}>
              <h3 className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t-2 border-ink pt-4 font-display font-bold text-[19px] leading-snug text-ink">
                {type}
                {type.startsWith("Contenção") && (
                  <Link
                    href="/servicos/contencao-cortina-de-estacas"
                    className="font-semibold text-[13.5px] text-brand-ink hover:underline underline-offset-4"
                  >
                    Como executamos
                  </Link>
                )}
              </h3>
              {items.length === 1 ? (
                <SingleRow p={items[0]} />
              ) : items.every((p) => p.portrait) ? (
                <PortraitRow items={items} />
              ) : (
                <LandscapeGrid items={items} />
              )}
            </div>
          ))}

          {/* Fotos de obras ainda sem nome informado (ver workPhotos). */}
          <div>
            <h3 className="mb-7 border-t-2 border-ink pt-4 font-display font-bold text-[19px] leading-snug text-ink">
              Registros de obra
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {workPhotos.map((p) => (
                <div key={p.src} className="relative aspect-9/16 overflow-hidden bg-canvas-sunk">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHead
            title="Projetos de referência"
            lead="Alguns dos mais de 1.500 projetos executados em obras comerciais, industriais e residenciais em todo o Brasil."
          />
          <Link
            href="/projetos"
            className="inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
          >
            Página de projetos
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
        <div className="mt-14">
          <ProjectsBody />
        </div>
      </div>
    </section>
  );
}
