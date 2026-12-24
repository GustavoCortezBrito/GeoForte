"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertCircle, ArrowRight, ArrowUpRight, Check, Clock, ShieldCheck, Star } from "lucide-react";
import GeoforteLogo from "@/components/ui/GeoforteLogo";

/**
 * Depoimento curto, aberto pelo botão no fim da pesquisa de satisfação do
 * sistema de gestão da Geoforte: as notas ficam no sistema; aqui o cliente deixa
 * o comentário (publicado só com autorização) e é convidado a avaliar no Google.
 *
 * O link pode vir preenchido: /satisfacao/depoimento?obra=Nome%20da%20obra&empresa=Construtora.
 * O convite do Google aparece para TODOS, sem depender de nota (o Google proíbe
 * pedir avaliação só a quem gostou), e só quando NEXT_PUBLIC_GOOGLE_REVIEW_URL existe.
 */

type Dados = {
  depoimento: string;
  autoriza: boolean;
  name: string;
  cargo: string;
  company: string;
  email: string;
  obra: string;
};

const GOOGLE_REVIEW_URL = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "";
const EMAIL_RE = /^\S+@\S+\.\S+$/;

const fieldLabel = "block mb-2 font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3";
const field =
  "w-full px-4 py-4 bg-card border border-rule-strong text-ink text-[16px] placeholder:text-ink-3 outline-none transition-colors focus:border-brand aria-[invalid=true]:border-[#dc2626]";
const focusRing =
  "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus-ring)]";

function Erro({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]">
      <AlertCircle size={12} aria-hidden />
      {children}
    </p>
  );
}

export default function TestimonialForm({ photo }: { photo: { src: string; focus?: string } }) {
  // Obra e empresa podem vir no link do sistema (a página envolve isto em <Suspense>).
  const params = useSearchParams();
  const [d, setD] = useState<Dados>(() => ({
    depoimento: "",
    autoriza: false,
    name: "",
    cargo: "",
    company: params.get("empresa")?.slice(0, 120) ?? "",
    email: "",
    obra: params.get("obra")?.slice(0, 160) ?? "",
  }));
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Dados>(k: K, v: Dados[K]) => setD((x) => ({ ...x, [k]: v }));

  const falta = {
    depoimento: d.depoimento.trim() === "",
    name: d.name.trim() === "",
    company: d.company.trim() === "",
    email: d.email !== "" && !EMAIL_RE.test(d.email),
  };
  const mostra = (k: keyof typeof falta) => tried && falta[k];

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Object.values(falta).some(Boolean)) {
      setTried(true);
      return;
    }
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/depoimento", {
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

  const firstName = d.name.trim().split(/\s+/)[0] ?? "";
  const contexto = [d.company.trim(), d.obra.trim()].filter(Boolean).join(" · ");

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Faixa da marca: no desktop, coluna fixa; no celular, cabeçalho curto */}
      <aside className="on-graphite relative overflow-hidden bg-graphite lg:sticky lg:top-0 lg:h-dvh">
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover opacity-30"
          style={{ objectPosition: photo.focus }}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-graphite/70 via-graphite/85 to-graphite" />

        <div className="relative flex h-full flex-col px-5 pt-5 pb-9 sm:px-8 lg:px-12 lg:py-10">
          <Link href="/" aria-label="Site da Geoforte" className="shrink-0 self-start">
            <GeoforteLogo variant="lockup" size={30} />
          </Link>

          <div className="mt-9 lg:mt-16">
            <div className="rule-driven max-w-48" aria-hidden />
            <h1 className="mt-5 font-display font-bold text-[1.8rem] leading-[1.08] tracking-[-0.03em] text-ink text-balance sm:text-[2.1rem] lg:mt-6 lg:text-[clamp(2rem,3.2vw,2.9rem)] lg:leading-[1.05]">
              Obrigado pela avaliação.
            </h1>
            {contexto && <p className="mt-3 text-[15px] text-ink-2 lg:mt-4">{contexto}</p>}
          </div>

          <div className="mt-auto hidden space-y-3 pt-10 text-[13px] text-ink-3 lg:block">
            <p className="flex items-center gap-2.5">
              <Clock size={16} strokeWidth={1.75} aria-hidden className="text-brand" />
              Cerca de 1 minuto
            </p>
            <p className="flex items-start gap-2.5">
              <ShieldCheck size={16} strokeWidth={1.75} aria-hidden className="mt-0.5 shrink-0 text-brand" />
              Seu comentário só é publicado com a sua autorização.
            </p>
          </div>
        </div>
      </aside>

      <section className="relative flex flex-col bg-canvas lg:min-h-dvh">
        <div ref={top} className="scroll-mt-0" />
        <div className="flex flex-1 items-start px-5 pt-10 pb-12 sm:px-10 sm:pt-12 lg:items-center lg:px-16 lg:py-12 xl:px-24">
          <div className="w-full max-w-2xl">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="flex h-14 w-14 items-center justify-center bg-brand text-graphite">
                  <Check size={28} strokeWidth={2.5} aria-hidden />
                </span>
                <h2 className="mt-7 font-display font-bold text-[clamp(2rem,4.5vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-ink">
                  Obrigado{firstName ? `, ${firstName}` : ""}!
                </h2>
                <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-ink-2">
                  Seu depoimento chegou à equipe da Geoforte.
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
                  <Link
                    href="/"
                    className="mt-10 inline-flex items-center gap-1.5 font-display font-semibold text-[14px] text-brand-ink underline-offset-4 hover:underline"
                  >
                    Ir para o site da Geoforte
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                )}
              </motion.div>
            ) : (
              <form noValidate onSubmit={enviar}>
                <h2 className="font-display font-bold text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.1] tracking-[-0.025em] text-ink text-balance">
                  Quer deixar um depoimento sobre a Geoforte?
                </h2>
                <p className="mt-3 max-w-[54ch] text-[15.5px] leading-relaxed text-ink-2">
                  Conte em poucas palavras como foi a obra. Com a sua autorização, o comentário pode
                  aparecer no site e nas redes sociais da Geoforte.
                </p>

                <input
                  ref={honeypot}
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />

                <div className="mt-8">
                  <label htmlFor="depoimento" className={fieldLabel}>
                    Seu comentário *
                  </label>
                  <textarea
                    id="depoimento"
                    rows={6}
                    value={d.depoimento}
                    onChange={(e) => set("depoimento", e.target.value.slice(0, 3000))}
                    aria-invalid={mostra("depoimento")}
                    aria-describedby={mostra("depoimento") ? "depoimento-erro" : undefined}
                    className={`${field} resize-none`}
                  />
                  {mostra("depoimento") && <Erro id="depoimento-erro">Escreva o seu comentário</Erro>}
                </div>

                <label
                  className={`mt-5 flex cursor-pointer items-start gap-4 border p-4 transition-colors ${
                    d.autoriza ? "border-brand bg-brand-wash" : "border-rule-strong bg-card hover:border-ink"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={d.autoriza}
                    onChange={(e) => set("autoriza", e.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors ${focusRing} ${
                      d.autoriza ? "border-brand bg-brand text-graphite" : "border-rule-strong"
                    }`}
                    aria-hidden
                  >
                    {d.autoriza && <Check size={14} strokeWidth={3} />}
                  </span>
                  <span className="text-[14.5px] leading-relaxed text-ink-2">
                    <strong className="block font-display text-[15px] text-ink">Pode publicar o meu comentário</strong>
                    No site e nas redes sociais da Geoforte, com meu nome, cargo e empresa. Posso pedir a
                    retirada a qualquer momento.
                  </span>
                </label>

                <div className="mt-8 grid gap-x-5 gap-y-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={fieldLabel}>
                      Seu nome *
                    </label>
                    <input
                      id="name"
                      autoComplete="name"
                      value={d.name}
                      onChange={(e) => set("name", e.target.value.slice(0, 120))}
                      aria-invalid={mostra("name")}
                      aria-describedby={mostra("name") ? "name-erro" : undefined}
                      className={field}
                    />
                    {mostra("name") && <Erro id="name-erro">Informe seu nome</Erro>}
                  </div>
                  {d.autoriza && (
                    <div>
                      <label htmlFor="cargo" className={fieldLabel}>
                        Seu cargo
                      </label>
                      <input
                        id="cargo"
                        autoComplete="organization-title"
                        value={d.cargo}
                        onChange={(e) => set("cargo", e.target.value.slice(0, 120))}
                        className={field}
                      />
                    </div>
                  )}
                  <div>
                    <label htmlFor="company" className={fieldLabel}>
                      Empresa *
                    </label>
                    <input
                      id="company"
                      autoComplete="organization"
                      value={d.company}
                      onChange={(e) => set("company", e.target.value.slice(0, 120))}
                      aria-invalid={mostra("company")}
                      aria-describedby={mostra("company") ? "company-erro" : undefined}
                      className={field}
                    />
                    {mostra("company") && <Erro id="company-erro">Informe a empresa</Erro>}
                  </div>
                  <div>
                    <label htmlFor="email" className={fieldLabel}>
                      E-mail (opcional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={d.email}
                      onChange={(e) => set("email", e.target.value.slice(0, 254))}
                      aria-invalid={mostra("email")}
                      aria-describedby={mostra("email") ? "email-erro" : undefined}
                      className={field}
                    />
                    {mostra("email") && <Erro id="email-erro">E-mail inválido</Erro>}
                  </div>
                  <div>
                    <label htmlFor="obra" className={fieldLabel}>
                      Obra (opcional)
                    </label>
                    <input
                      id="obra"
                      value={d.obra}
                      onChange={(e) => set("obra", e.target.value.slice(0, 160))}
                      className={field}
                    />
                  </div>
                </div>

                <p className="mt-6 text-[13px] leading-relaxed text-ink-3">
                  Usamos o seu comentário para melhorar o serviço e, só com a sua autorização, para
                  publicá-lo. Veja a{" "}
                  <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-ink">
                    Política de Privacidade
                  </Link>
                  .
                </p>

                <div aria-live="polite">
                  {error && (
                    <p
                      role="alert"
                      className="mt-6 flex items-start gap-2.5 border border-[#dc2626] px-5 py-4 text-sm font-display font-medium text-ink"
                    >
                      <AlertCircle size={17} aria-hidden className="mt-0.5 shrink-0 text-[#dc2626]" />
                      {error}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-col-reverse gap-5 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {GOOGLE_REVIEW_URL ? (
                    <a
                      href={GOOGLE_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 self-start font-display font-semibold text-[14px] text-ink-2 underline-offset-4 transition-colors hover:text-ink hover:underline sm:self-auto"
                    >
                      Prefere só avaliar no Google?
                      <ArrowUpRight size={15} aria-hidden />
                    </a>
                  ) : (
                    <span aria-hidden className="hidden sm:block" />
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="group inline-flex items-center justify-center gap-2.5 bg-brand px-7 py-4 font-display font-bold text-[15px] text-graphite transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:bg-ink-3"
                  >
                    {sending ? "Enviando…" : "Enviar depoimento"}
                    <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
