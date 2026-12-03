import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Phone, Mail } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import ProcessSteps from "@/components/ui/ProcessSteps";
import ChecklistGroups from "@/components/ui/ChecklistGroups";
import FaqList from "@/components/ui/FaqList";
import Contact from "@/components/sections/Contact";
import { companyInfo } from "@/lib/data";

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

const h2 =
  "font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance";

const whatsapp = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent(
  "Olá! Gostaria de solicitar um diagnóstico técnico com a Geoforte.",
)}`;

// O que enviar: o mesmo roteiro do artigo "Checklist: o que ter em mãos antes de
// contratar a fundação" (content/blog/checklist-antes-de-contratar-fundacoes.md).
const checklist = [
  {
    title: "Terreno",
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
    items: [
      {
        label: "Acesso",
        text: "ruas, rampas e entradas para equipamentos pesados e caminhões de concreto.",
      },
      { label: "Área de trabalho", text: "espaço para a perfuratriz, o aço e a circulação." },
      {
        label: "Vizinhança",
        text: "a situação das construções ao lado e as restrições de horário, ruído e vibração.",
      },
    ],
  },
  {
    title: "Prazo e escopo",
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
        contenção em cortina de estacas, melhoramento de solo, estruturas pré-fabricadas e
        projetos de fundação. Veja todos os <Link href="/servicos">serviços</Link>.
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

const channel =
  "group flex items-center gap-4 border-b border-rule py-4 transition-colors hover:bg-card sm:px-3 sm:-mx-3";

export default function ContatoPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 sm:pt-32">
        <div className="pb-20 sm:pb-24">
          <PageHeader
            crumbs={[{ name: "Início", href: "/" }, { name: "Contato" }]}
            title="Fale com a engenharia"
            lead="Conte o que você vai construir. A engenharia da Geoforte analisa o projeto e o subsolo e indica a solução de fundação mais adequada."
          />

          {/* Canais diretos + etapas do diagnóstico */}
          <div className="max-w-6xl mx-auto px-5 mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <h2 className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">
                Canais diretos
              </h2>
              <ul className="mt-3 border-t-2 border-ink">
                <li>
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={channel}>
                    <MessageCircle size={19} strokeWidth={1.75} aria-hidden className="text-brand-ink" />
                    <span className="flex-1 font-display font-bold text-[15.5px] text-ink group-hover:text-brand-ink transition-colors">
                      WhatsApp
                    </span>
                    <ArrowRight size={16} aria-hidden className="text-ink-3 transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
                <li>
                  <a href={`tel:+55${companyInfo.phone.replace(/\D/g, "")}`} className={channel}>
                    <Phone size={19} strokeWidth={1.75} aria-hidden className="text-brand-ink" />
                    <span className="flex-1 font-display font-bold text-[15.5px] text-ink tabular-nums group-hover:text-brand-ink transition-colors">
                      {companyInfo.phone}
                    </span>
                    <ArrowRight size={16} aria-hidden className="text-ink-3 transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${companyInfo.email}`} className={channel}>
                    <Mail size={19} strokeWidth={1.75} aria-hidden className="text-brand-ink" />
                    <span className="flex-1 font-display font-bold text-[15.5px] text-ink break-all group-hover:text-brand-ink transition-colors">
                      {companyInfo.email}
                    </span>
                    <ArrowRight size={16} aria-hidden className="text-ink-3 transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3">
                Como funciona o diagnóstico
              </h2>
              <div className="mt-3">
                <ProcessSteps
                  steps={[
                    {
                      title: "Você envia os dados",
                      text: "Pelo formulário abaixo ou pelo WhatsApp: a obra, a sondagem e o que mais já tiver.",
                    },
                    {
                      title: "A engenharia analisa",
                      text: "Projeto, cargas e subsolo, para definir a técnica e a abordagem de execução.",
                    },
                    {
                      title: "Você recebe a indicação",
                      text: "A solução recomendada e, se fizer sentido, a proposta comercial, formalizada à parte.",
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>

        <Contact />

        {/* O que ter em mãos */}
        <section aria-labelledby="o-que-enviar" className="py-20 sm:py-24">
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
                className="inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4"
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

        {/* Perguntas frequentes */}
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
            </div>
            <FaqList items={faq} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
