"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { companyInfo } from "@/lib/data";
import { Check } from "lucide-react";
import SectionHead from "@/components/ui/SectionHead";

/** `title`: na página /empresa o H1 já diz "Sobre a Geoforte", então a seção usa outro título. */
export default function About({ title = "Sobre a Geoforte" }: { title?: string }) {
  return (
    <section id="empresa" className="py-24 sm:py-32 bg-canvas-sunk">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:sticky lg:top-28"
        >
          {/* Foto real enviada pela equipe, sem tratamento: só recorte. */}
          <div className="relative w-full h-[480px] sm:h-[600px] overflow-hidden bg-canvas border border-rule">
            <Image
              src="/images/obras/perfuratriz-geoforte.jpg"
              alt="Perfuratriz com a marca Geoforte e trado helicoidal, com a equipe de capacete em volta"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              style={{ objectPosition: "50% 66%" }}
            />
          </div>
          {/* Placa de obra: tinta sólida, numeral laranja — sempre no
              contraste máximo com a página, claro ou escuro. */}
          <div className="absolute -bottom-6 right-0 sm:right-6 bg-ink px-6 py-5 flex items-baseline gap-3.5">
            <span className="font-display font-bold text-4xl text-brand leading-none tabular-nums">
              30
            </span>
            <span className="font-display font-bold text-[11px] uppercase tracking-[0.16em] text-canvas leading-tight">
              Anos
              <br />
              de mercado
            </span>
          </div>
        </motion.div>

        <div className="mt-10 lg:mt-0">
          <SectionHead title={title} />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mt-5 text-ink-2 text-[17px] leading-relaxed">
              No mercado desde 1995, a Geoforte é reconhecida por sua excelência
              técnica e confiabilidade operacional. São mais de 1.500 projetos
              executados em todo o Brasil, com mais de 250 clientes recorrentes.
            </p>

            <figure className="mt-10">
              <div className="rule-driven max-w-40" aria-hidden />
              <blockquote className="mt-5 font-display text-[19px] leading-[1.5] text-ink text-balance">
                {companyInfo.mission}
              </blockquote>
              <figcaption className="mt-3 text-[11px] font-display font-bold uppercase tracking-[0.16em] text-ink-3">
                Missão Geoforte
              </figcaption>
            </figure>

            <h3 className="mt-14 font-display font-bold text-xl leading-snug text-ink">
              Princípios fundamentais
            </h3>
            <ul className="mt-4">
              {companyInfo.principles.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3.5 py-3.5 border-t border-rule text-[15px] leading-relaxed text-ink-2"
                >
                  <Check
                    size={17}
                    strokeWidth={2.25}
                    aria-hidden
                    className="text-brand-ink shrink-0 mt-[3px]"
                  />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
