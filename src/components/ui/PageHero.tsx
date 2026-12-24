import type { ReactNode } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import Breadcrumbs, { type Crumb } from "@/components/ui/Breadcrumbs";

export interface HeroImage {
  src: string;
  /** Descreve só o que se vê na foto. */
  alt: string;
  focus?: string;
}

export interface HeroFact {
  term: string;
  value: ReactNode;
  icon?: LucideIcon;
}

const gridBg =
  "linear-gradient(rgba(250,250,248,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(250,250,248,0.05) 1px, transparent 1px)";

/**
 * Topo das páginas internas: faixa grafite da marca (a mesma família do topo da
 * home e do blog), com a trilha, o fio cravado, o título em escala de abertura,
 * a linha de apoio, os botões e uma ficha de fatos em fios no pé da faixa.
 *
 * As fotos de obra são quase todas verticais e de resolução média, então não
 * vão esticadas no fundo: ficam num painel à direita (uma foto) ou num mosaico
 * (três fotos). Uma estaca laranja desce rente ao painel — o símbolo da marca
 * cravado ao lado da obra, uma vez, no carregamento.
 *
 * `accent`: trecho do título em laranja (texto grande sobre grafite, como em
 * "Fundações, explicadas" no blog).
 */
export default function PageHero({
  crumbs,
  title,
  accent,
  lead,
  images,
  caption,
  facts,
  actions,
}: {
  crumbs: Crumb[];
  title: string;
  accent?: string;
  lead?: string;
  /** 1 foto (painel) ou 3 fotos (mosaico). */
  images: HeroImage[];
  /** Legenda curta sob as fotos. */
  caption?: string;
  facts?: HeroFact[];
  actions?: ReactNode;
}) {
  const at = accent ? title.lastIndexOf(accent) : -1;
  const heading =
    at >= 0 ? (
      <>
        {title.slice(0, at)}
        <span className="text-brand">{accent}</span>
        {title.slice(at + (accent?.length ?? 0))}
      </>
    ) : (
      title
    );

  const mosaic = images.length >= 3;

  return (
    <section className="on-graphite relative isolate overflow-hidden bg-graphite">
      {/* Malha técnica que se apaga para a direita. Sem halo laranja: o laranja
          fica para o botão, o fio e a estaca (regra do laranja escasso). */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: gridBg,
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(80% 110% at 0% 0%, #000 0%, transparent 72%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-5 pt-28 sm:pt-32">
        <Breadcrumbs items={crumbs} />

        <div className="mt-10 grid gap-x-14 gap-y-12 lg:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
          <div>
            <div className="rule-driven geoforte-rule-in max-w-64" aria-hidden />
            <h1
              className={`mt-7 font-display font-bold leading-[1.02] tracking-[-0.035em] text-ink text-balance ${
                title.length > 32
                  ? "text-[clamp(2.3rem,4.6vw,3.6rem)]"
                  : "text-[clamp(2.5rem,5.6vw,4.4rem)]"
              }`}
            >
              {heading}
            </h1>
            {lead && (
              <p className="mt-7 text-ink-2 text-[17px] sm:text-lg leading-relaxed max-w-[52ch]">
                {lead}
              </p>
            )}
            {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>

          <figure className="relative">
            {/* A estaca: fio laranja que desce rente ao painel e termina em ponta */}
            <div aria-hidden className="absolute -left-5 top-10 bottom-[-2.5rem] hidden lg:block">
              <div className="geoforte-drive h-full w-[3px] origin-top bg-brand" />
              <div
                className="absolute left-1/2 -bottom-[11px] h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[11px] border-x-transparent border-t-brand"
              />
            </div>

            {mosaic ? (
              <div className="grid aspect-[5/4] grid-cols-3 grid-rows-2 gap-2.5 sm:gap-3 lg:aspect-square lg:grid-cols-2">
                {images.slice(0, 3).map((img, i) => (
                  <div
                    key={img.src}
                    className={`relative overflow-hidden bg-graphite-raised ${
                      i === 0 ? "col-span-2 row-span-2 lg:col-span-1" : ""
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      loading="eager"
                      fetchPriority={i === 0 ? "high" : "auto"}
                      sizes={i === 0 ? "(min-width: 1024px) 230px, 66vw" : "(min-width: 1024px) 230px, 33vw"}
                      className="object-cover"
                      style={{ objectPosition: img.focus }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative aspect-4/3 overflow-hidden bg-graphite-raised sm:aspect-16/10 lg:aspect-square">
                <Image
                  src={images[0].src}
                  alt={images[0].alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: images[0].focus }}
                />
              </div>
            )}
            {caption && (
              <figcaption className="mt-3 text-[13px] leading-snug text-ink-3">{caption}</figcaption>
            )}
          </figure>
        </div>

        {facts && facts.length > 0 ? (
          <dl className="mt-14 grid grid-cols-2 border-t border-rule-strong lg:mt-16 lg:grid-cols-4">
            {facts.map((f, i) => {
              const Icon = f.icon;
              return (
                // Cada grupo do <dl> só pode ter <dt> e <dd> (Lighthouse): o quadro do
                // ícone fica dentro do <dt>, posicionado à esquerda do texto, e o
                // recuo de 54 px (quadro de 40 + espaço de 14) alinha termo e valor.
                <div
                  key={f.term}
                  className={`min-w-0 py-5 pr-5 lg:py-6 ${i % 2 === 1 ? "pl-5 border-l border-rule" : ""} ${
                    i >= 2 ? "border-t border-rule lg:border-t-0" : ""
                  } ${i >= 1 ? "lg:border-l lg:border-rule lg:pl-6" : ""}`}
                >
                  <dt className={`relative flex items-center gap-1.5 font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3 ${Icon ? "sm:pl-[54px]" : ""}`}>
                    {Icon && (
                      <span
                        aria-hidden
                        className="absolute left-0 top-0.5 hidden h-10 w-10 items-center justify-center border border-rule-strong text-brand sm:flex"
                      >
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                    )}
                    {Icon && <Icon size={13} strokeWidth={2} aria-hidden className="text-brand sm:hidden" />}
                    {f.term}
                  </dt>
                  <dd className={`mt-1.5 font-display font-semibold text-[15px] sm:text-base leading-snug text-ink ${Icon ? "sm:pl-[54px]" : ""}`}>
                    {f.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        ) : (
          <div className="h-16 lg:h-20" />
        )}
      </div>
    </section>
  );
}
