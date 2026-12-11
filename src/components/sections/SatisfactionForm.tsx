"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, ShieldCheck, Star } from "lucide-react";
import GeoforteLogo from "@/components/ui/GeoforteLogo";

/**
 * Pesquisa de satisfação em etapas: uma pergunta por tela, como um
 * questionário. Começa pela pergunta que mais importa (0 a 10) e deixa os
 * dados de quem responde para o fim, o que reduz desistência.
 *
 * O link pode vir preenchido: /satisfacao?obra=Nome%20da%20obra&empresa=Construtora.
 * Ao final, o convite para avaliar no Google aparece para TODOS que responderam,
 * qualquer que seja a nota (o Google proíbe pedir avaliação só a quem gostou).
 */

type Dados = {
  nps: number | null;
  qualidade: number | null;
  prazo: number | null;
  atendimento: number | null;
  seguranca: number | null;
  melhorar: string;
  depoimento: string;
  autoriza: boolean;
  cargo: string;
  name: string;
  company: string;
  email: string;
  obra: string;
};

const ASPECTS = [
  { key: "qualidade", label: "Qualidade técnica do serviço" },
  { key: "prazo", label: "Cumprimento do prazo" },
  { key: "atendimento", label: "Atendimento da equipe" },
  { key: "seguranca", label: "Segurança no canteiro" },
] as const;

const WORDS = ["", "Ruim", "Regular", "Bom", "Muito bom", "Excelente"];

const STEPS = [
  { key: "nps", short: "Recomendação" },
  { key: "avaliacao", short: "Avaliação" },
  { key: "melhorar", short: "Melhorias" },
  { key: "depoimento", short: "Comentário" },
  { key: "dados", short: "Seus dados" },
] as const;

const GOOGLE_REVIEW_URL = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "";
const EMAIL_RE = /^\S+@\S+\.\S+$/;

const fieldLabel = "block mb-2 font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3";
const field =
  "w-full px-4 py-4 bg-card border border-rule-strong text-ink text-[16px] placeholder:text-ink-3 outline-none transition-colors focus:border-brand";
const focusRing =
  "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus-ring)]";

function Pergunta({ n, title, lead, children }: { n: number; title: string; lead?: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-display font-bold text-[13px] tabular-nums tracking-[0.08em] text-brand-ink">
        {String(n).padStart(2, "0")} <span className="text-ink-3">/ {String(STEPS.length).padStart(2, "0")}</span>
      </p>
      <h2 className="mt-3 font-display font-bold text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance">
        {title}
      </h2>
      {lead && <p className="mt-3 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-2">{lead}</p>}
      <div className="mt-8 sm:mt-10">{children}</div>
    </div>
  );
}

export default function SatisfactionForm({ photo }: { photo: { src: string; alt: string; focus?: string } }) {
  // Obra e empresa podem vir no link personalizado (a página envolve isto em <Suspense>).
  const params = useSearchParams();
  const [d, setD] = useState<Dados>(() => ({
    nps: null,
    qualidade: null,
    prazo: null,
    atendimento: null,
    seguranca: null,
    melhorar: "",
    depoimento: "",
    autoriza: false,
    cargo: "",
    name: "",
    company: params.get("empresa")?.slice(0, 120) ?? "",
    email: "",
    obra: params.get("obra")?.slice(0, 160) ?? "",
  }));
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const honeypot = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Dados>(k: K, v: Dados[K]) => setD((x) => ({ ...x, [k]: v }));

  const dadosOk = d.name.trim() !== "" && d.company.trim() !== "" && (d.email === "" || EMAIL_RE.test(d.email));
  const podeAvancar = step === 0 ? d.nps !== null : step === 4 ? dadosOk : true;
  const feitas = [
    d.nps !== null,
    ASPECTS.some((a) => d[a.key] !== null),
    d.melhorar.trim() !== "",
    d.depoimento.trim() !== "",
    dadosOk,
  ];

  const ir = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
    setTried(false);
    setError(null);
    top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  const enviar = async () => {
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/satisfacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...d, website: honeypot.current?.value ?? "" }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Não foi possível enviar agora.");
      }
      setSent(true);
      top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível enviar agora.");
    } finally {
      setSending(false);
    }
  };

  const continuar = () => {
    if (!podeAvancar) {
      setTried(true);
      return;
    }
    if (step === STEPS.length - 1) void enviar();
    else ir(step + 1);
  };

  // Enter avança (menos dentro das caixas de texto, onde quebra linha).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && !(e.target instanceof HTMLTextAreaElement) && !(e.target instanceof HTMLButtonElement)) {
      e.preventDefault();
      continuar();
    }
  };

  const npsLabel = d.nps === null ? "" : d.nps >= 9 ? "Recomendaria" : d.nps >= 7 ? "Talvez recomendaria" : "Não recomendaria";
  const firstName = d.name.trim().split(/\s+/)[0] ?? "";

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Faixa da marca: no desktop, coluna fixa com o índice das etapas; no celular, barra no topo */}
      <aside className="on-graphite relative overflow-hidden bg-graphite lg:sticky lg:top-0 lg:h-dvh">
        <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover opacity-30" style={{ objectPosition: photo.focus }} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-graphite/70 via-graphite/85 to-graphite" />

        <div className="relative flex h-full flex-col px-5 py-5 sm:px-8 lg:px-12 lg:py-10">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" aria-label="Site da Geoforte" className="shrink-0">
              <GeoforteLogo variant="lockup" size={30} />
            </Link>
            <p className="font-display font-semibold text-[13px] tabular-nums text-ink-2 lg:hidden">
              {sent ? "Concluída" : `${step + 1} de ${STEPS.length}`}
            </p>
          </div>

          <div className="hidden lg:mt-16 lg:block">
            <div className="rule-driven max-w-48" aria-hidden />
            <h1 className="mt-6 font-display font-bold text-[clamp(2rem,3.2vw,2.9rem)] leading-[1.05] tracking-[-0.03em] text-ink text-balance">
              Como foi trabalhar com a <span className="text-brand">Geoforte</span>?
            </h1>
            {(d.obra || d.company) && (
              <p className="mt-4 text-[15px] text-ink-2">
                {[d.company, d.obra].filter(Boolean).join(" · ")}
              </p>
            )}

            <ol className="mt-12 border-l-2 border-rule">
              {STEPS.map((s, i) => {
                const atual = !sent && i === step;
                const feito = sent || (feitas[i] && i !== step);
                return (
                  <li key={s.key}>
                    <button
                      type="button"
                      onClick={() => !sent && i < step && ir(i)}
                      disabled={sent || i >= step}
                      className={`-ml-[2px] flex w-full items-center gap-3 border-l-2 py-2.5 pl-5 text-left font-display text-[14.5px] transition-colors disabled:cursor-default ${
                        atual ? "border-brand font-semibold text-ink" : "border-transparent text-ink-3 enabled:hover:text-ink"
                      }`}
                    >
                      <span className={`w-6 tabular-nums ${atual ? "text-brand" : ""}`}>
                        {feito ? <Check size={15} strokeWidth={2.5} className="text-brand" aria-hidden /> : String(i + 1).padStart(2, "0")}
                      </span>
                      {s.short}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-auto hidden space-y-3 pt-10 text-[13.5px] text-ink-3 lg:block">
            <p className="flex items-center gap-2.5">
              <Clock size={16} strokeWidth={1.75} aria-hidden className="text-brand" />
              Cerca de 2 minutos
            </p>
            <p className="flex items-start gap-2.5">
              <ShieldCheck size={16} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0 text-brand" />
              Nada do que você responder é publicado sem a sua autorização.
            </p>
          </div>
        </div>

        {/* Progresso no celular */}
        <div className="relative h-[3px] bg-white/10 lg:hidden" aria-hidden>
          <div
            className="h-full bg-brand transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${sent ? 100 : ((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </aside>

      {/* Pergunta da vez */}
      <section className="relative flex min-h-[calc(100dvh-4.5rem)] flex-col bg-canvas lg:min-h-dvh" onKeyDown={onKeyDown}>
        <div ref={top} className="scroll-mt-0" />
        <div className="hidden h-[3px] bg-rule lg:block" aria-hidden>
          <div
            className="h-full bg-brand transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${sent ? 100 : ((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>

        <input ref={honeypot} type="text" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px] h-0 w-0 opacity-0" />

        <div className="flex flex-1 items-start px-5 pt-8 pb-10 sm:px-10 sm:pt-12 lg:items-center lg:px-16 lg:py-10 xl:px-24">
          <div className="w-full max-w-2xl">
            {sent ? (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <span className="flex h-14 w-14 items-center justify-center bg-brand text-graphite">
                  <Check size={28} strokeWidth={2.5} aria-hidden />
                </span>
                <h2 className="mt-7 font-display font-bold text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-ink">
                  Obrigado{firstName ? `, ${firstName}` : ""}!
                </h2>
                <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-ink-2">
                  Sua avaliação chegou à equipe da Geoforte e vai ser lida com atenção.
                </p>
                {GOOGLE_REVIEW_URL ? (
                  <div className="mt-10 border-t border-rule pt-8">
                    <p className="font-display font-bold text-[19px] text-ink">Pode nos ajudar com mais um minuto?</p>
                    <p className="mt-2 max-w-[50ch] text-[15.5px] leading-relaxed text-ink-2">
                      Uma avaliação pública no Google, com a sua opinião sincera, ajuda outras empresas a
                      conhecer o nosso trabalho.
                    </p>
                    <a
                      href={GOOGLE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2.5 bg-brand px-7 py-4 font-display font-bold text-[15px] text-graphite transition-colors hover:bg-brand-deep"
                    >
                      <Star size={17} fill="currentColor" aria-hidden />
                      Avaliar no Google
                      <ArrowUpRight size={17} aria-hidden />
                    </a>
                  </div>
                ) : (
                  <Link href="/" className="mt-10 inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink hover:underline underline-offset-4">
                    Ir para o site da Geoforte
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                )}
              </motion.div>
            ) : (
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div
                  key={step}
                  custom={dir}
                  initial={{ opacity: 0, x: 28 * dir }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 * dir }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {step === 0 && (
                    <Pergunta n={1} title="De 0 a 10, quanto você recomendaria a Geoforte a um colega?">
                      <div role="radiogroup" aria-label="Nota de 0 a 10" className="grid grid-cols-6 gap-2 sm:grid-cols-11">
                        {Array.from({ length: 11 }, (_, n) => {
                          const on = d.nps === n;
                          return (
                            <label key={n} className="cursor-pointer">
                              <input type="radio" name="nps" value={n} checked={on} onChange={() => set("nps", n)} className="peer sr-only" />
                              <span
                                className={`flex aspect-square items-center justify-center border font-display font-bold text-[18px] tabular-nums transition-colors sm:aspect-[4/5] ${focusRing} ${
                                  on ? "border-graphite bg-graphite text-brand" : "border-rule-strong bg-card text-ink-2 hover:border-ink hover:text-ink"
                                }`}
                              >
                                {n}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                      <div className="mt-3 flex justify-between font-display font-semibold text-[12.5px] text-ink-3" aria-hidden>
                        <span>Não recomendaria</span>
                        <span>Recomendaria com certeza</span>
                      </div>
                      <p className="mt-6 min-h-6 font-display font-semibold text-[16px] text-ink" aria-live="polite">
                        {d.nps !== null && (
                          <>
                            Sua nota: <span className="text-brand-ink tabular-nums">{d.nps}</span> · {npsLabel}
                          </>
                        )}
                      </p>
                    </Pergunta>
                  )}

                  {step === 1 && (
                    <Pergunta n={2} title="Como foi a obra?" lead="De 1 a 5 estrelas. Pule o que não se aplica.">
                      <div className="border-t-2 border-ink">
                        {ASPECTS.map((a) => {
                          const value = d[a.key] ?? 0;
                          return (
                            <div key={a.key} role="radiogroup" aria-label={a.label} className="flex flex-col gap-2 border-b border-rule py-4 sm:flex-row sm:items-center sm:justify-between">
                              <span className="text-[16px] text-ink">{a.label}</span>
                              <span className="flex items-center gap-3">
                                <span className="flex">
                                  {[1, 2, 3, 4, 5].map((n) => {
                                    const on = value >= n;
                                    return (
                                      <label key={n} className="cursor-pointer">
                                        <input type="radio" name={a.key} value={n} checked={d[a.key] === n} onChange={() => set(a.key, n)} className="peer sr-only" />
                                        <span className={`flex h-11 w-11 items-center justify-center transition-colors ${focusRing} ${on ? "text-brand" : "text-rule-strong hover:text-ink-3"}`}>
                                          <Star size={28} strokeWidth={1.5} fill={on ? "currentColor" : "none"} aria-hidden />
                                          <span className="sr-only">{n} de 5, {WORDS[n]}</span>
                                        </span>
                                      </label>
                                    );
                                  })}
                                </span>
                                <span className="w-20 font-display font-semibold text-[13px] text-brand-ink">{WORDS[value]}</span>
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </Pergunta>
                  )}

                  {step === 2 && (
                    <Pergunta n={3} title="O que podemos melhorar?" lead="Opcional, mas é o que mais nos ajuda. Pode ser direto.">
                      <label htmlFor="melhorar" className="sr-only">O que podemos melhorar?</label>
                      <textarea id="melhorar" rows={6} value={d.melhorar} onChange={(e) => set("melhorar", e.target.value.slice(0, 3000))} className={`${field} resize-none`} autoFocus />
                    </Pergunta>
                  )}

                  {step === 3 && (
                    <Pergunta n={4} title="Quer deixar um comentário sobre o nosso trabalho?" lead="Opcional. Se autorizar, ele pode aparecer no site como depoimento.">
                      <label htmlFor="depoimento" className="sr-only">Comentário</label>
                      <textarea id="depoimento" rows={5} value={d.depoimento} onChange={(e) => set("depoimento", e.target.value.slice(0, 3000))} className={`${field} resize-none`} autoFocus />
                      <label
                        className={`mt-5 flex cursor-pointer items-start gap-4 border p-4 transition-colors ${
                          d.autoriza ? "border-brand bg-brand-wash" : "border-rule-strong bg-card hover:border-ink"
                        }`}
                      >
                        <input type="checkbox" checked={d.autoriza} onChange={(e) => set("autoriza", e.target.checked)} className="peer sr-only" />
                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors ${focusRing} ${d.autoriza ? "border-brand bg-brand text-graphite" : "border-rule-strong"}`} aria-hidden>
                          {d.autoriza && <Check size={14} strokeWidth={3} />}
                        </span>
                        <span className="text-[14.5px] leading-relaxed text-ink-2">
                          <strong className="block font-display text-[15px] text-ink">Pode publicar o meu comentário</strong>
                          No site e nas redes sociais da Geoforte, com meu nome, cargo e empresa. Posso pedir a retirada a qualquer momento.
                        </span>
                      </label>
                      {d.autoriza && (
                        <div className="mt-4 sm:max-w-sm">
                          <label htmlFor="cargo" className={fieldLabel}>Seu cargo</label>
                          <input id="cargo" autoComplete="organization-title" value={d.cargo} onChange={(e) => set("cargo", e.target.value.slice(0, 120))} className={field} />
                        </div>
                      )}
                    </Pergunta>
                  )}

                  {step === 4 && (
                    <Pergunta n={5} title="Para fechar, quem está respondendo?">
                      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className={fieldLabel}>Seu nome *</label>
                          <input id="name" autoComplete="name" value={d.name} onChange={(e) => set("name", e.target.value.slice(0, 120))} className={field} autoFocus />
                          {tried && !d.name.trim() && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]"><AlertCircle size={12} aria-hidden />Informe seu nome</p>}
                        </div>
                        <div>
                          <label htmlFor="company" className={fieldLabel}>Empresa *</label>
                          <input id="company" autoComplete="organization" value={d.company} onChange={(e) => set("company", e.target.value.slice(0, 120))} className={field} />
                          {tried && !d.company.trim() && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]"><AlertCircle size={12} aria-hidden />Informe a empresa</p>}
                        </div>
                        <div>
                          <label htmlFor="email" className={fieldLabel}>E-mail (opcional)</label>
                          <input id="email" type="email" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value.slice(0, 254))} className={field} />
                          {tried && d.email !== "" && !EMAIL_RE.test(d.email) && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]"><AlertCircle size={12} aria-hidden />E-mail inválido</p>}
                        </div>
                        <div>
                          <label htmlFor="obra" className={fieldLabel}>Obra (opcional)</label>
                          <input id="obra" value={d.obra} onChange={(e) => set("obra", e.target.value.slice(0, 160))} className={field} />
                        </div>
                      </div>
                      <p className="mt-6 text-[13px] leading-relaxed text-ink-3">
                        Usamos as respostas só para melhorar o serviço. Veja a{" "}
                        <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-ink">Política de Privacidade</Link>.
                      </p>
                    </Pergunta>
                  )}
                </motion.div>
              </AnimatePresence>
            )}

            {!sent && (
              <>
                <div aria-live="polite">
                  {tried && step === 0 && d.nps === null && (
                    <p className="mt-6 flex items-center gap-2 text-sm text-[#dc2626]"><AlertCircle size={15} aria-hidden />Escolha uma nota de 0 a 10 para continuar.</p>
                  )}
                  {error && (
                    <p role="alert" className="mt-6 flex items-start gap-2.5 border border-[#dc2626] px-5 py-4 text-sm font-display font-medium text-ink">
                      <AlertCircle size={17} aria-hidden className="mt-0.5 shrink-0 text-[#dc2626]" />
                      {error}
                    </p>
                  )}
                </div>

                <div className="mt-10 flex items-center justify-between gap-4 border-t border-rule pt-6">
                  {step > 0 ? (
                    <button type="button" onClick={() => ir(step - 1)} className="inline-flex items-center gap-2 px-1 py-3 font-display font-semibold text-[14.5px] text-ink-2 transition-colors hover:text-ink">
                      <ArrowLeft size={17} aria-hidden />
                      Voltar
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="button"
                    onClick={continuar}
                    disabled={sending}
                    className="group inline-flex items-center gap-2.5 bg-brand px-7 py-4 font-display font-bold text-[15px] text-graphite transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:bg-ink-3"
                  >
                    {step === STEPS.length - 1
                      ? sending
                        ? "Enviando…"
                        : "Enviar avaliação"
                      : (step === 2 && !d.melhorar.trim()) || (step === 3 && !d.depoimento.trim())
                        ? "Pular"
                        : "Continuar"}
                    <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
                <p className="mt-3 hidden text-right text-[12px] text-ink-3 sm:block">ou pressione Enter</p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
