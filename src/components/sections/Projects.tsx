import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects, registroPhotos } from "@/lib/data";
import { servicePages } from "@/lib/servicos";
import SectionHead from "@/components/ui/SectionHead";
import ProjectShowcase, { type ShowcaseItem } from "@/components/ui/ProjectShowcase";

// Ordem do mosaico (ver `cells` em ProjectShowcase): o destaque horizontal, as
// fotos em pé em pares e as horizontais numa fileira. Obra nova com foto entra
// no fim, sem precisar mexer aqui.
const order = [
  "Mana Kai",
  "Adorato Cabula",
  "Beach Class Jagauribe",
  "Nouvelle Blues",
  "Imbuí Class",
  "Parque Shopping",
  "Villaggio Jardins",
  "Poços Carmópolis",
];
const rank = (title: string) => {
  const i = order.indexOf(title);
  return i < 0 ? order.length : i;
};

// Na foto aparece a técnica (o nome curto da página de serviço) ou, sem ela, o tipo da obra.
const items: ShowcaseItem[] = projects
  .filter((p) => p.image)
  .sort((a, b) => rank(a.title) - rank(b.title))
  .map((p) => ({
    title: p.title,
    src: p.image!,
    alt: p.alt ?? "",
    focus: p.focus,
    technique: servicePages.find((s) => s.slug === p.service)?.name ?? p.type,
    location: p.location,
  }));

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
            className="tap inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
          >
            Página de projetos
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
        <p className="mt-8 text-[13.5px] text-ink-3">Toque em uma obra para ver a foto inteira.</p>
        <div className="mt-5">
          <ProjectShowcase
            items={items}
            registros={[registroPhotos[0], registroPhotos[1], registroPhotos[2]]}
            registrosCount={registroPhotos.length}
          />
        </div>
      </div>
    </section>
  );
}
