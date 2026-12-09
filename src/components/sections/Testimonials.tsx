"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Layers,
  Quote,
  Truck,
  type LucideIcon,
} from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";
import { mark } from "@/lib/brand";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  /** Assunto do depoimento, tirado do próprio texto. */
  topic: string;
  icon: LucideIcon;
  text: string;
  /**
   * Logo da empresa (arquivo em public/). Só com autorização escrita da empresa;
   * sem logo, aparece o monograma com as iniciais de quem falou.
   */
  logo?: string;
}

// Pendente: a equipe ainda precisa confirmar que os depoimentos são reais e
// autorizados (planos/perguntas-reuniao.md, pergunta 1).
const testimonials: Testimonial[] = [
  {
    name: "Roberto Mendes",
    role: "Diretor de Engenharia",
    company: "Construtora Atlântico",
    topic: "Prazo e qualidade",
    icon: CalendarCheck,
    text: "A Geoforte entregou a fundação do nosso empreendimento com qualidade impecável e dentro do prazo. A equipe técnica demonstrou total domínio das soluções aplicadas.",
  },
  {
    name: "Patrícia Santos",
    role: "Gerente de Projetos",
    company: "MRV Engenharia",
    topic: "Solução integrada",
    icon: Layers,
    text: "Trabalhamos com a Geoforte em múltiplos projetos na Bahia. A solução integrada deles simplifica toda a gestão da etapa de fundação, do projeto à execução final.",
  },
  {
    name: "Carlos Oliveira",
    role: "Engenheiro Civil",
    company: "OAS Construtora",
    topic: "Monitoramento em tempo real",
    icon: Activity,
    text: "O monitoramento em tempo real das estacas hélice contínua e os relatórios diários de produtividade nos dão total controle e transparência sobre a execução.",
  },
  {
    name: "Juliana Prado",
    role: "Coordenadora de Obras",
    company: "Grupo Conquista",
    topic: "Logística de insumos",
    icon: Truck,
    text: "Cronograma cumprido sem uma única parada por insumo. A logística completa da Geoforte tirou da nossa mesa o risco mais caro da obra.",
  },
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Logo autorizado da empresa ou, sem ele, o monograma com as iniciais. */
function Badge({ t, size }: { t: Testimonial; size: "sm" | "lg" }) {
  const box = size === "lg" ? "h-14 w-14 text-[17px]" : "h-11 w-11 text-[14px]";
  if (t.logo) {
    return (
      <span className={`relative block shrink-0 overflow-hidden bg-paper ${box}`}>
        <Image src={t.logo} alt={t.company} fill sizes="56px" className="object-contain p-1.5" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center font-display font-bold tracking-[0.02em] ${box} ${
        size === "lg" ? "bg-brand text-graphite" : "border border-current"
      }`}
    >
      {initials(t.name)}
    </span>
  );
}

const ROTATE_MS = 8000;

/**
 * Depoimentos: o painel grafite mostra um por vez (aspas, assunto, texto e
 * autor) e a lista ao lado, no estilo do índice de capítulos da marca, escolhe
 * qual. Passa sozinho a cada 8 s; para de vez quando a pessoa escolhe um, e
 * pausa com o mouse ou o foco em cima. Com "reduzir movimento", não passa sozinho.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const count = testimonials.length;

  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [auto, paused, count]);

  const choose = useCallback(
    (i: number, focus = false) => {
      const next = (i + count) % count;
      setAuto(false);
      setActive(next);
      if (focus) tabs.current[next]?.focus();
    },
    [count],
  );

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: count - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      choose(keys[e.key], true);
    }
  };

  const t = testimonials[active];
  const Icon = t.icon;

  return (
    <section aria-labelledby="depoimentos-titulo" className="py-24 sm:py-32 bg-canvas-sunk">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHead
            id="depoimentos-titulo"
            title="O que nossos parceiros dizem"
            lead="Mais de 250 clientes corporativos recorrentes confiam na pontualidade e no rigor geotécnico da Geoforte."
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => choose(active - 1)}
              aria-label="Depoimento anterior"
              className="w-12 h-12 flex items-center justify-center bg-card border border-rule-strong text-ink hover:bg-brand hover:border-brand hover:text-graphite transition-colors"
            >
              <ArrowLeft size={19} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => choose(active + 1)}
              aria-label="Próximo depoimento"
              className="w-12 h-12 flex items-center justify-center bg-card border border-rule-strong text-ink hover:bg-brand hover:border-brand hover:text-graphite transition-colors"
            >
              <ArrowRight size={19} aria-hidden />
            </button>
          </div>
        </div>

        <div
          className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Painel: um depoimento por vez */}
          <div
            role="tabpanel"
            id="depoimento-painel"
            aria-labelledby={`depoimento-aba-${active}`}
            className="on-graphite relative flex min-h-[26rem] flex-col overflow-hidden bg-graphite p-7 sm:p-10"
          >
            {/* O símbolo da marca, cravado no canto, como marca d'água */}
            <svg
              viewBox={mark.viewBox}
              aria-hidden
              className="pointer-events-none absolute -right-10 -bottom-16 h-[115%] w-auto opacity-[0.07]"
              fill="#ef6c1a"
            >
              <path d={mark.ring} />
              <rect {...mark.bar} />
              <path d={mark.pile} />
            </svg>

            <div className="relative flex items-center justify-between gap-4">
              <Quote size={40} strokeWidth={1.5} aria-hidden className="text-brand" />
              <span className="font-display font-bold text-[12px] tabular-nums tracking-[0.08em] text-ink-3">
                {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative mt-7 flex flex-1 flex-col"
              >
                <p className="inline-flex items-center gap-2 self-start border border-rule-strong px-3 py-1.5 font-display font-bold text-[11px] uppercase tracking-[0.14em] text-brand">
                  <Icon size={14} strokeWidth={2} aria-hidden />
                  {t.topic}
                </p>
                <blockquote className="mt-6 mb-8 font-display font-medium text-[clamp(1.3rem,2.3vw,1.85rem)] leading-[1.3] tracking-[-0.015em] text-ink text-balance">
                  {t.text}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 border-t border-rule pt-6">
                  <Badge t={t} size="lg" />
                  <span className="min-w-0">
                    <cite className="block not-italic font-display font-bold text-[16px] text-ink">
                      {t.name}
                    </cite>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-2">
                      {t.role} · {t.company}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Lista: escolhe o depoimento (índice de capítulos da marca) */}
          <div role="tablist" aria-label="Depoimentos" aria-orientation="vertical" className="border-t-2 border-ink">
            {testimonials.map((item, i) => {
              const on = i === active;
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.name}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`depoimento-aba-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="depoimento-painel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(i)}
                  onKeyDown={onTabKey}
                  className={`group relative flex w-full items-center gap-4 border-b border-rule py-4 pl-5 pr-3 text-left transition-colors ${
                    on ? "text-ink" : "text-ink-3 hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0 h-full w-[2px] transition-colors ${
                      on ? "bg-brand" : "bg-rule group-hover:bg-rule-strong"
                    }`}
                  />
                  <span className={on ? "text-brand-ink" : ""}>
                    <Badge t={item} size="sm" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block font-display text-[15px] leading-snug ${on ? "font-bold" : "font-semibold"}`}>
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-ink-3">{item.company}</span>
                  </span>
                  <span
                    className={`hidden shrink-0 items-center gap-1.5 font-display font-semibold text-[12px] sm:inline-flex ${
                      on ? "text-brand-ink" : "text-ink-3"
                    }`}
                  >
                    <ItemIcon size={14} strokeWidth={2} aria-hidden />
                    <span className="hidden xl:inline">{item.topic}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
