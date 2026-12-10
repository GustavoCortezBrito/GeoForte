"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Check, Send, Star } from "lucide-react";

type Values = {
  name: string;
  company: string;
  email: string;
  obra: string;
  qualidade: string;
  prazo: string;
  atendimento: string;
  seguranca: string;
  nps: string;
  melhorar: string;
  depoimento: string;
  autoriza: boolean;
  cargo: string;
  website?: string;
};

const ASPECTS = [
  { key: "qualidade", label: "Qualidade técnica do serviço" },
  { key: "prazo", label: "Cumprimento do prazo" },
  { key: "atendimento", label: "Atendimento da equipe" },
  { key: "seguranca", label: "Segurança no canteiro" },
] as const;

const label = "block mb-2 font-display font-bold text-[11px] uppercase tracking-[0.14em] text-ink-3";
const field =
  "w-full px-4 py-3.5 bg-canvas-sunk border border-rule-strong text-ink text-[15px] placeholder:text-ink-3 outline-none transition-colors focus:bg-canvas focus:border-brand";
const chip = (on: boolean) =>
  `flex h-11 min-w-11 items-center justify-center border px-3 font-display font-bold text-[14px] tabular-nums transition-colors ${
    on ? "border-graphite bg-graphite text-paper" : "border-rule-strong text-ink-2 hover:border-ink hover:text-ink"
  }`;

/** Link do Perfil da Empresa no Google para avaliar (variável pública; sem ela, o botão não aparece). */
const GOOGLE_REVIEW_URL = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "";

/**
 * Pesquisa de satisfação enviada por link aos clientes. O link pode vir
 * preenchido: /satisfacao?obra=Nome%20da%20obra&empresa=Construtora.
 * Ao final, o convite para avaliar no Google aparece para TODOS que responderam,
 * qualquer que seja a nota (o Google proíbe pedir avaliação só a quem gostou).
 */
export default function SatisfactionForm() {
  const { register, handleSubmit, setValue, control, reset, formState: { errors } } = useForm<Values>({
    defaultValues: { autoriza: false },
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const watched = useWatch({ control });

  // Preenche obra e empresa a partir do link personalizado.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const obra = p.get("obra");
    const empresa = p.get("empresa");
    if (obra) setValue("obra", obra.slice(0, 160));
    if (empresa) setValue("company", empresa.slice(0, 120));
  }, [setValue]);

  const onSubmit = async (v: Values) => {
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/satisfacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...v,
          nps: Number(v.nps),
          ...Object.fromEntries(ASPECTS.map((a) => [a.key, v[a.key] ? Number(v[a.key]) : null])),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Não foi possível enviar agora.");
      }
      setSent(true);
      reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível enviar agora.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="border border-rule bg-card p-7 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center bg-graphite text-brand">
          <Check size={24} strokeWidth={2.25} aria-hidden />
        </span>
        <h2 className="mt-6 font-display font-bold text-[1.6rem] leading-tight text-ink">
          Obrigado pela resposta
        </h2>
        <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-ink-2">
          Sua avaliação chegou à equipe da Geoforte e vai ser lida com atenção.
        </p>
        {GOOGLE_REVIEW_URL && (
          <div className="mt-8 border-t border-rule pt-6">
            <p className="font-display font-bold text-[16px] text-ink">Pode nos ajudar com mais um minuto?</p>
            <p className="mt-1.5 max-w-[52ch] text-[15px] leading-relaxed text-ink-2">
              Uma avaliação pública no Google, com a sua opinião sincera, ajuda outras empresas a
              conhecer o nosso trabalho.
            </p>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 bg-brand px-6 py-3.5 font-display font-bold text-[15px] text-graphite transition-colors hover:bg-brand-deep"
            >
              Avaliar no Google
              <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
        )}
      </div>
    );
  }

  const nps = watched.nps;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative border border-rule bg-card p-7 sm:p-10" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden {...register("website")} className="absolute left-[-9999px] h-0 w-0 opacity-0" />

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Seu nome *</label>
          <input id="name" className={field} {...register("name", { required: "Informe seu nome" })} />
          {errors.name && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]"><AlertCircle size={12} aria-hidden />{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="company" className={label}>Empresa *</label>
          <input id="company" className={field} {...register("company", { required: "Informe a empresa" })} />
          {errors.company && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]"><AlertCircle size={12} aria-hidden />{errors.company.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className={label}>E-mail (opcional)</label>
          <input id="email" type="email" className={field} {...register("email", { pattern: { value: /^\S+@\S+\.\S+$/, message: "E-mail inválido" } })} />
          {errors.email && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]"><AlertCircle size={12} aria-hidden />{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="obra" className={label}>Obra (opcional)</label>
          <input id="obra" className={field} {...register("obra")} />
        </div>
      </div>

      {/* Notas de 1 a 5 */}
      <fieldset className="mt-10">
        <legend className="font-display font-bold text-[17px] text-ink">Como você avalia</legend>
        <p className="mt-1 text-[13.5px] text-ink-3">De 1 (ruim) a 5 (excelente). Pule o que não se aplica.</p>
        <div className="mt-5 border-t border-rule">
          {ASPECTS.map((a) => (
            <div key={a.key} role="radiogroup" aria-label={a.label} className="flex flex-col gap-3 border-b border-rule py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[15px] text-ink">{a.label}</span>
              <span className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => {
                  const on = Number(watched[a.key]) >= n;
                  return (
                    <label key={n} className="cursor-pointer">
                      <input type="radio" value={n} className="peer sr-only" {...register(a.key)} />
                      <span className={`flex h-10 w-10 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus-ring)] ${on ? "border-brand bg-brand text-graphite" : "border-rule-strong text-ink-3 hover:border-ink"}`}>
                        <Star size={17} strokeWidth={2} fill={on ? "currentColor" : "none"} aria-hidden />
                        <span className="sr-only">{n} de 5</span>
                      </span>
                    </label>
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      </fieldset>

      {/* Recomendação de 0 a 10 */}
      <fieldset className="mt-10">
        <legend className="font-display font-bold text-[17px] text-ink">
          De 0 a 10, quanto você recomendaria a Geoforte a um colega? *
        </legend>
        <div role="radiogroup" className="mt-4 flex flex-wrap gap-1.5">
          {Array.from({ length: 11 }, (_, n) => (
            <label key={n} className="cursor-pointer">
              <input type="radio" value={n} className="peer sr-only" {...register("nps", { required: "Escolha uma nota de 0 a 10" })} />
              <span className={`${chip(nps === String(n))} peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus-ring)]`}>{n}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 flex justify-between text-[12px] text-ink-3 max-w-[34rem]">
          <span>0 = não recomendaria</span>
          <span>10 = recomendaria com certeza</span>
        </p>
        {errors.nps && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#dc2626]"><AlertCircle size={12} aria-hidden />{errors.nps.message}</p>}
      </fieldset>

      <div className="mt-10">
        <label htmlFor="melhorar" className={label}>O que podemos melhorar?</label>
        <textarea id="melhorar" rows={4} className={`${field} resize-none`} {...register("melhorar")} />
      </div>

      <div className="mt-8 border-t border-rule pt-8">
        <label htmlFor="depoimento" className={label}>Um comentário sobre o trabalho da Geoforte (opcional)</label>
        <textarea id="depoimento" rows={4} className={`${field} resize-none`} {...register("depoimento")} />
        <label className="mt-4 flex cursor-pointer items-start gap-3 text-[14.5px] leading-relaxed text-ink-2">
          <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-brand)]" {...register("autoriza")} />
          Autorizo a Geoforte a publicar este comentário no site e nas redes sociais, com meu nome,
          cargo e empresa. Posso pedir a retirada a qualquer momento.
        </label>
        {watched.autoriza && (
          <div className="mt-4 sm:max-w-sm">
            <label htmlFor="cargo" className={label}>Seu cargo</label>
            <input id="cargo" className={field} {...register("cargo")} />
          </div>
        )}
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2.5 bg-brand px-8 py-4 font-display font-bold text-[15px] text-graphite transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:bg-ink-3"
        >
          <Send size={16} aria-hidden />
          {sending ? "Enviando…" : "Enviar avaliação"}
        </button>
        <p className="text-[13px] text-ink-3">
          Usamos as respostas só para melhorar o serviço. Veja a{" "}
          <Link href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-ink">
            Política de Privacidade
          </Link>
          .
        </p>
      </div>

      <div aria-live="polite">
        {error && (
          <p role="alert" className="mt-6 flex items-start gap-2.5 border border-[#dc2626] px-5 py-4 text-sm font-display font-medium text-ink">
            <AlertCircle size={17} aria-hidden className="mt-0.5 shrink-0 text-[#dc2626]" />
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
