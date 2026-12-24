"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { campoPhotos } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";

// A empresa por inteiro está em /empresa; aqui vai o resumo e o caminho até cada
// parte. A Solução Integrada não entra na lista porque já aparece na home.
const empresaLinks = [
  { href: "/empresa#empresa", title: "Quem somos, missão e princípios" },
  { href: "/empresa#seguranca", title: "Segurança e responsabilidade técnica" },
  { href: "/empresa#historia", title: "Nossa trajetória" },
  { href: "/empresa#selo", title: "Selo GeoSelos de capacitação técnica" },
];

// Foto real enviada pela equipe: a perfuratriz da Geoforte exposta em feira. A
// perfuratriz em obra abre /empresa, para a mesma foto não abrir duas páginas.
const photo = campoPhotos.equip4;

/** Resumo da empresa na home, com links para as seções de /empresa. */
export default function About({ title = "Sobre a Geoforte" }: { title?: string }) {
  return (
    <section id="empresa" className="py-24 sm:py-32 bg-canvas-sunk">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative w-full h-[480px] sm:h-[600px] overflow-hidden bg-canvas border border-rule">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
              style={{ objectPosition: photo.focus }}
            />
          </div>
          {/* Placa de obra: placa grafite com o numeral laranja, nos dois temas. */}
          <div className="absolute -bottom-6 right-0 sm:right-6 on-graphite bg-graphite border border-rule px-6 py-5 flex items-baseline gap-3.5">
            <span className="font-display font-bold text-4xl text-brand leading-none tabular-nums">
              30
            </span>
            <span className="font-display font-bold text-[11px] uppercase tracking-[0.16em] text-ink leading-tight">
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
              executados e mais de 200 clientes ativos, com atuação na Bahia, em
              Alagoas, Pernambuco e Santa Catarina.
            </p>
            <p className="mt-4 text-ink-2 text-[17px] leading-relaxed">
              A empresa desenvolve o projeto geotécnico e executa a fundação ou a
              contenção com equipe e equipamentos próprios: a mesma engenharia que
              define a solução acompanha a obra até a entrega. As obras são
              gerenciadas em software, com relatórios digitais, e o cliente acessa a
              pasta digital da sua obra, com toda a documentação e o histórico em
              tempo real.
            </p>

            <ul className="mt-10 border-t-2 border-ink">
              {empresaLinks.map((l) => (
                <li key={l.href} className="border-b border-rule">
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between gap-4 py-4 font-display font-bold text-[15.5px] leading-snug text-ink transition-colors hover:text-brand-ink sm:px-3 sm:-mx-3 hover:bg-card"
                  >
                    {l.title}
                    <ArrowRight
                      size={16}
                      aria-hidden
                      className="shrink-0 text-ink-3 transition-[color,transform] group-hover:translate-x-1 group-hover:text-brand-ink"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
