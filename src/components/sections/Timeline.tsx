"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import SectionHead from "@/components/ui/SectionHead";

const milestones = [
  {
    year: "1995",
    title: "Fundação da Geoforte",
    subtitle: "Início das operações em Salvador, BA",
    description:
      "A Geoforte nasce com a missão de elevar os padrões da engenharia geotécnica, focada no rigor técnico de projetos e fundações sólidas.",
  },
  {
    year: "2003",
    title: "Pioneirismo em hélice contínua",
    subtitle: "Inovação tecnológica e telemetria",
    description:
      "Aquisição das primeiras perfuratrizes para execução de estacas hélice contínua com monitoramento eletrônico em tempo real, garantindo máxima produtividade e controle de vibrações.",
  },
  {
    year: "2012",
    title: "Marco de 500 obras & infraestrutura",
    subtitle: "Expansão para grandes empreendimentos",
    description:
      "Consolidação no atendimento a grandes shopping centers, galpões industriais e condomínios empresariais de alta complexidade em múltiplos estados.",
  },
  {
    year: "2018",
    title: "Frota própria e autonomia operacional",
    subtitle: "26 equipamentos pesados",
    description:
      "Ampliação estratégica do parque de máquinas próprias de última geração, assegurando pontualidade logística sem dependência de terceiros.",
  },
  {
    year: "Hoje",
    title: "Mais de 1.500 obras executadas",
    subtitle: "+3,3 milhões de metros de estacas",
    description:
      "Referência na entrega da Solução Integrada Geoforte, da análise técnica do solo à execução final, com mais de 200 clientes ativos e atuação na Bahia, em Alagoas, Pernambuco e Santa Catarina.",
  },
];

function Milestone({ year, title, subtitle, description }: (typeof milestones)[number]) {
  const ref = useRef<HTMLLIElement>(null);
  // A margem enorme no topo faz o marco contar como alcançado também quando a
  // rolagem passa direto por ele (clique no menu, rolagem rápida): antes, o
  // marco pulado ficava cinza para sempre.
  const reached = useInView(ref, { once: true, margin: "9999px 0px -45% 0px" });

  return (
    <li
      ref={ref}
      className="group relative grid grid-cols-[2px_1fr] sm:grid-cols-[104px_2px_1fr] gap-x-5 sm:gap-x-7"
    >
      {/* Ano — coluna própria a partir de sm */}
      <span
        className={`hidden sm:block pt-6 text-right font-display font-bold text-2xl leading-none tabular-nums transition-colors duration-500 ${
          reached ? "text-brand-ink" : "text-ink-3"
        }`}
      >
        {year}
      </span>

      {/* Marcador na espinha */}
      <div className="relative">
        <motion.span
          aria-hidden
          initial={{ scale: 0 }}
          animate={reached ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -left-[5px] top-[30px] w-3 h-3 bg-brand ring-4 ring-canvas"
        />
      </div>

      <div className="min-w-0 border-t border-rule py-6 group-first:border-t-2 group-first:border-ink md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-10">
        <div>
          <p className="sm:hidden mb-1 font-display font-bold text-xl text-brand-ink tabular-nums">
            {year}
          </p>
          <h3 className="font-display font-bold text-xl leading-snug text-ink text-balance">
            {title}
          </h3>
          <p className="mt-1.5 font-display font-medium text-sm text-brand-ink">{subtitle}</p>
        </div>
        <p className="mt-3 md:mt-0.5 text-ink-2 text-[15px] leading-relaxed max-w-[62ch]">
          {description}
        </p>
      </div>
    </li>
  );
}

export default function Timeline() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 75%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });
  const tipTop = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section id="historia" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-5">
        <SectionHead
          title="Nossa trajetória"
          lead="Os principais marcos da Geoforte, da fundação em 1995 às grandes obras de fundações profundas de hoje."
        />

        <div ref={track} className="relative mt-14">
          {/* Espinha: fio inerte + estaca laranja que desce com a rolagem */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-0 sm:left-[132px] w-[2px] bg-rule"
          >
            <motion.div
              style={{ scaleY: progress }}
              className="absolute inset-0 origin-top bg-brand"
            />
            {/* Ponta da estaca, no fim do trecho já cravado */}
            <motion.span
              style={{ top: tipTop }}
              className="absolute -left-[4px] w-0 h-0 border-l-[5px] border-r-[5px] border-l-transparent border-r-transparent border-t-[14px] border-t-ink"
            />
          </div>

          <ol>
            {milestones.map((m) => (
              <Milestone key={m.year} {...m} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
