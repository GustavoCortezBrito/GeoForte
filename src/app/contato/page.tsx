import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarRange,
  Check,
  ClipboardList,
  Clock,
  Compass,
  HardHat,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Gallery from "@/components/ui/Gallery";
import ChecklistGroups from "@/components/ui/ChecklistGroups";
import FaqList from "@/components/ui/FaqList";
import { ContactForm } from "@/components/sections/Contact";
import { companyInfo, googleMapsUrl, officePhotos } from "@/lib/data";
import { mark } from "@/lib/brand";

const description =
  "Fale com a engenharia da Geoforte Fundações em Salvador: como funciona o diagnóstico técnico, o que enviar, WhatsApp, telefone e e-mail.";

export const metadata: Metadata = {
  title: "Contato e diagnóstico técnico",
  description,
  alternates: { canonical: "/contato" },
  openGraph: {
    type: "website",
    url: "/contato",
    title: "Contato | Geoforte Fundações",
    description,
    locale: "pt_BR",
    siteName: companyInfo.name,
    images: ["/opengraph-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contato | Geoforte Fundações",
    description,
    images: ["/opengraph-image.png"],
  },
};

// O que enviar: o mesmo roteiro do artigo "Checklist: o que ter em mãos antes de
// contratar a fundação" (content/blog/checklist-antes-de-contratar-fundacoes.md).
const checklist = [
  {
    title: "Terreno",
    icon: Mountain,
    items: [
      {
        label: "Sondagem",
        text: "o relatório de sondagem, de preferência com os furos localizados em planta.",
      },
      { label: "Levantamento topográfico", text: "cotas e dimensões do terreno." },
      {
        label: "Interferências",
        text: "redes enterradas, fundações antigas, poços e o que possa atrapalhar a perfuração ou a cravação.",
      },
    ],
  },
  {
    title: "Projeto",
    icon: Compass,
    items: [
      {
        label: "Cargas da estrutura",
        text: "carga por pilar e esforços previstos, do projeto estrutural.",
      },
      {
        label: "Projeto de fundação",
        text: "quando já existe, com tipo de estaca, diâmetros e profundidades.",
      },
      {
        label: "Cotas de escavação",
        text: "para contenções, a profundidade dos subsolos e a posição das divisas.",
      },
    ],
  },
  {
    title: "Canteiro e entorno",
    icon: HardHat,
    items: [
      {
        label: "Acesso",
        text: "ruas, rampas e entradas para equipamentos pesados e caminhões de concreto.",
      },
      {
        label: "Área de trabalho",
        text: "terreno plano e desimpedido, com espaço para a perfuratriz, o aço e a circulação.",
      },
      {
        label: "Água e energia",
        text: "água e energia elétrica trifásica perto dos pontos de trabalho.",
      },
      { label: "Bota-fora", text: "para onde vai o solo retirado nas escavações." },
      {
        label: "Vizinhança",
        text: "a situação das construções ao lado e as restrições de horário, ruído e vibração.",
      },
    ],
  },
  {
    title: "Prazo e escopo",
    icon: CalendarRange,
    items: [
      { label: "Cronograma", text: "a data de início desejada e os marcos que dependem da fundação." },
      {
        label: "Escopo",
        text: "o que a proposta deve incluir: equipamentos, mão de obra, concreto, aço, mobilização, ensaios e relatórios.",
      },
    ],
  },
];

// Respostas tiradas das páginas de serviço, dos artigos e dos Termos de Uso.
const faq = [
  {
    q: "Preciso ter a sondagem antes de pedir o diagnóstico?",
    a: (
      <>
        É o ideal: a sondagem é a base para escolher a fundação, e com ela a engenharia consegue
        recomendar a solução mais segura e econômica. Se ainda não tiver, envie o que já tem: a
        engenharia orienta sobre o que providenciar. Entenda{" "}
        <Link href="/blog/sondagem-spt-antes-do-projeto-de-fundacao">
          por que a sondagem vem antes do projeto
        </Link>
        .
      </>
    ),
  },
  {
    q: "Enviar o formulário já é um orçamento?",
    a: (
      <>
        Não. O formulário e o WhatsApp iniciam uma conversa técnica sobre o seu projeto. Proposta
        comercial e contrato são formalizados depois da análise da engenharia (veja os{" "}
        <Link href="/termos-de-uso">Termos de Uso</Link>).
      </>
    ),
  },
  {
    q: "Quanto custa uma fundação?",
    a: (
      <>
        Não existe preço único por metro de estaca: o custo depende do solo, da carga, da técnica
        e do escopo. Veja{" "}
        <Link href="/blog/quanto-custa-uma-fundacao">o que realmente pesa no preço</Link>.
      </>
    ),
  },
  {
    q: "Quais técnicas a Geoforte executa?",
    a: (
      <>
        Estacas hélice contínua monitorada, escavadas, Franki, metálicas e pré-moldadas,
        contenção em cortina de estacas, estruturas pré-fabricadas e projetos de fundações,
        contenções e estruturas. Veja todos os <Link href="/servicos">serviços</Link>.
      </>
    ),
  },
  {
    q: "Não sei qual técnica é a ideal para o meu terreno. E agora?",
    a: (
      <>
        É justamente o que o diagnóstico resolve: a escolha começa na análise do projeto e do
        subsolo. Para entender os critérios, leia{" "}
        <Link href="/blog/como-escolher-o-tipo-de-estaca">como escolher o tipo de estaca</Link>.
      </>
    ),
  },
  {
    q: "A Geoforte emite ART?",
    a: (
      <>
        Sim. Nas contratações de projeto e execução, a Anotação de Responsabilidade Técnica no CREA,
        referente ao projeto e à execução, faz parte do escopo da Geoforte.
      </>
    ),
  },
  {
    q: "O que fica a cargo da obra?",
    a: (
      <>
        Em geral: área plana e desimpedida, sondagens, água e energia, locação das estacas, bota-fora
        e os blocos de coroamento. Veja a lista completa em{" "}
        <Link href="/servicos#escopo">o que fica a cargo da obra</Link>; o escopo de cada obra é
        definido na proposta.
      </>
    ),
  },
  {
    q: "O que acontece com os dados que eu envio?",
    a: (
      <>
        São usados só para responder ao seu pedido e chegam por e-mail à equipe da Geoforte, sem
        banco de dados no site. Os detalhes estão na{" "}
        <Link href="/politica-de-privacidade">Política de Privacidade</Link>.
      </>
    ),
  },
];

const h2 =
  "font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance";

const tel = `tel:+55${companyInfo.phone.replace(/\D/g, "")}`;
const whatsapp = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
  "Olá! Gostaria de solicitar um diagnóstico técnico com a Geoforte.",
)}`;
const addr = companyInfo.address;

// Os quatro caminhos para falar com a engenharia, do mais rápido ao mais completo.
const channels: {
  icon: LucideIcon;
  label: string;
  value: string;
  action: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Conversa direta",
    action: "Abrir conversa",
    href: whatsapp,
    external: true,
  },
  { icon: Phone, label: "Telefone", value: companyInfo.phone, action: "Ligar", href: tel },
  {
    icon: Mail,
    label: "E-mail",
    value: companyInfo.email,
    action: "Escrever",
    href: `mailto:${companyInfo.email}`,
  },
  {
    icon: ClipboardList,
    label: "Formulário",
    value: "Diagnóstico técnico",
    action: "Solicitar",
    href: "#formulario",
  },
];

const steps = [
  {
    title: "Você envia os dados",
    text: "Pelo formulário ou pelo WhatsApp: a obra, a sondagem e o que mais já tiver.",
  },
  {
    title: "A engenharia analisa",
    text: "Projeto, cargas e subsolo, para definir a técnica e a abordagem de execução.",
  },
  {
    title: "Você recebe a indicação",
    text: "A solução recomendada e, se fizer sentido, a proposta comercial, formalizada à parte.",
  },
];

// Os itens que mais pesam na análise (resumo do checklist completo, mais abaixo).
const essentials = [
  "Relatório de sondagem",
  "Cargas da estrutura, por pilar",
  "Projeto de fundação, se já existir",
  "Profundidade da escavação, em contenções",
  "Acesso e área livre para os equipamentos",
];

export default function ContatoPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1 · Abertura com os canais de contato */}
        <section className="on-graphite relative overflow-hidden bg-graphite pt-28 pb-16 sm:pt-32 sm:pb-20">
          <svg
            viewBox={mark.viewBox}
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-10 h-[125%] w-auto text-ink opacity-[0.06]"
            fill="currentColor"
          >
            <path d={mark.ring} />
            <rect {...mark.bar} />
            <path d={mark.pile} />
          </svg>

          <div className="relative max-w-6xl mx-auto px-5">
            <Breadcrumbs items={[{ name: "Início", href: "/" }, { name: "Contato" }]} />
            <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end">
              <div>
                <div className="rule-driven max-w-64" aria-hidden />
                <h1 className="mt-7 font-display font-bold text-[clamp(2.6rem,6vw,4.4rem)] leading-[1.02] tracking-[-0.035em] text-ink text-balance">
                  Fale com a <span className="text-brand">engenharia</span>
                </h1>
                <p className="mt-6 max-w-[46ch] text-ink-2 text-[17px] leading-relaxed">
                  Conte o que você vai construir. A engenharia da Geoforte analisa o projeto e o
                  subsolo e indica a solução de fundação mais adequada.
                </p>
                <p className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-[13px] text-ink">
                  <Clock size={15} strokeWidth={2} aria-hidden className="text-brand" />
                  Resposta da engenharia em até 1 dia útil
                </p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {channels.map((c) => {
                  const Icon = c.icon;
                  return (
                    <li key={c.label}>
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group relative flex h-full items-center gap-4 overflow-hidden border border-rule bg-graphite-raised p-4 transition-colors hover:border-rule-strong sm:flex-col sm:items-stretch sm:gap-5 sm:p-5"
                      >
                        <span className="flex items-start justify-between gap-4">
                          <span className="flex h-11 w-11 items-center justify-center bg-graphite text-brand">
                            <Icon size={20} strokeWidth={1.75} aria-hidden />
                          </span>
                          <ArrowUpRight
                            size={18}
                            aria-hidden
                            className="hidden text-ink-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand sm:block"
                          />
                        </span>
                        <span className="block min-w-0 flex-1">
                          <span className="block font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">
                            {c.label}
                          </span>
                          <span className="mt-1 block break-words font-display font-bold text-[16px] sm:mt-1.5 sm:text-[17px] leading-snug text-ink tabular-nums">
                            {c.value}
                          </span>
                          <span className="mt-1 hidden text-[13px] text-ink-2 group-hover:text-ink transition-colors sm:block">
                            {c.action}
                          </span>
                        </span>
                        <ArrowUpRight size={18} aria-hidden className="shrink-0 text-ink-3 sm:hidden" />
                        <span
                          aria-hidden
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-brand origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* 2 · Formulário na faixa grafite, como na home, com o passo a passo ao lado */}
        <section
          id="formulario"
          aria-labelledby="formulario-titulo"
          className="on-graphite scroll-mt-20 border-t border-rule bg-graphite py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 grid gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div>
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 id="formulario-titulo" className={`mt-7 ${h2}`}>
                Envie os dados da obra
              </h2>
              <p className="mt-4 max-w-[56ch] text-ink-2 text-[16px] leading-relaxed">
                Os campos com * são obrigatórios. Se ainda não tiver a sondagem ou o projeto,
                envie o que já tem: a engenharia orienta o resto.
              </p>
              <div className="mt-10">
                <ContactForm className="shadow-[0_30px_60px_-24px_rgba(0,0,0,0.45)]" />
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <h3 className="font-display font-bold text-[19px] leading-snug text-ink">
                Como funciona o diagnóstico
              </h3>
              <ol className="mt-6 border-t-2 border-ink">
                {steps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 border-b border-rule py-5">
                    <span className="font-display font-bold text-[22px] leading-none tabular-nums text-brand-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block font-display font-bold text-[15.5px] text-ink">{s.title}</span>
                      <span className="mt-1.5 block text-[14.5px] leading-relaxed text-ink-2">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-10 bg-canvas-sunk p-6">
                <p className="font-display font-bold text-[15.5px] text-ink">O que mais ajuda na análise</p>
                <ul className="mt-4 space-y-2.5">
                  {essentials.map((e) => (
                    <li key={e} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-ink-2">
                      <Check size={16} strokeWidth={2.25} aria-hidden className="mt-0.5 shrink-0 text-brand-ink" />
                      {e}
                    </li>
                  ))}
                </ul>
                <a
                  href="#o-que-enviar"
                  className="tap mt-5 inline-flex items-center gap-1.5 font-display font-semibold text-[13px] text-brand-ink hover:underline underline-offset-4"
                >
                  Ver a lista completa
                  <ArrowDown size={14} aria-hidden />
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* 3 · Onde estamos */}
        <section aria-labelledby="escritorio" className="bg-canvas-sunk border-t border-rule py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
            <div>
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 id="escritorio" className={`mt-7 ${h2}`}>
                Onde estamos
              </h2>
              <address className="mt-6 not-italic">
                <p className="font-display font-bold text-[17px] text-ink">{addr.complement}</p>
                <p className="mt-1 text-[15.5px] leading-relaxed text-ink-2">
                  {addr.street}
                  <br />
                  {addr.neighborhood}, {addr.city} – {addr.state}
                  <br />
                  CEP {addr.cep}
                </p>
              </address>
              <dl className="mt-7 border-t-2 border-ink">
                <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                  <dt className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">Telefone</dt>
                  <dd>
                    <a href={tel} className="font-display font-semibold text-[15px] text-ink tabular-nums hover:text-brand-ink transition-colors">
                      {companyInfo.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                  <dt className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">E-mail</dt>
                  <dd>
                    <a href={`mailto:${companyInfo.email}`} className="font-display font-semibold text-[15px] text-ink break-all hover:text-brand-ink transition-colors">
                      {companyInfo.email}
                    </a>
                  </dd>
                </div>
              </dl>
              <a
                href={googleMapsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 border border-rule-strong px-5 py-3.5 font-display font-semibold text-[14px] text-ink hover:border-ink transition-colors"
              >
                <MapPin size={16} aria-hidden className="text-brand-ink" />
                Abrir no Google Maps
              </a>
            </div>

            {/* Fotos reais do complexo onde fica o escritório (não de um bloco específico). */}
            <Gallery
              label="Fotos do Hangar Business Park"
              aspect="aspect-4/5"
              columns="grid-cols-2"
              sizes="(min-width: 1024px) 330px, 50vw"
              photos={officePhotos.map((p, i) => ({
                ...p,
                caption: i === 0 ? "Hangar Business Park" : "Área externa do complexo",
                note: "Onde fica o escritório",
              }))}
            />
          </div>
        </section>

        {/* 4 · O que ter em mãos */}
        <section aria-labelledby="o-que-enviar" className="scroll-mt-20 py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <div>
                <div className="rule-driven max-w-64" aria-hidden />
                <h2 id="o-que-enviar" className={`mt-7 ${h2}`}>
                  O que ter em mãos
                </h2>
                <p className="mt-4 max-w-[60ch] text-ink-2 text-[16px] leading-relaxed">
                  Quanto mais completas as informações, mais precisa a análise. Se faltar algum
                  item, envie o que já tem.
                </p>
              </div>
              <Link
                href="/blog/checklist-antes-de-contratar-fundacoes"
                className="tap inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
              >
                Checklist completo no blog
                <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
            <div className="mt-12">
              <ChecklistGroups groups={checklist} />
            </div>
          </div>
        </section>

        {/* 5 · Perguntas frequentes */}
        <section
          aria-labelledby="perguntas"
          className="bg-canvas-sunk border-t border-rule py-20 sm:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="rule-driven max-w-64" aria-hidden />
              <h2 id="perguntas" className={`mt-7 ${h2}`}>
                Perguntas frequentes
              </h2>
              <p className="mt-4 text-ink-2 text-[15.5px] leading-relaxed">
                Não achou a resposta?{" "}
                {/* Na cor do texto, sublinhado: o laranja queimado sobre canvas-sunk dá 4,4:1. */}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4 hover:text-brand-ink transition-colors">
                  Pergunte no WhatsApp
                </a>
                .
              </p>
            </div>
            <FaqList items={faq} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
