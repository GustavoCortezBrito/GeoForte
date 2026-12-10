import type { NextRequest } from "next/server";
import { Resend } from "resend";

/**
 * Recebe a pesquisa de satisfação (/satisfacao) e envia por e-mail à equipe,
 * pelo mesmo Resend e pelos mesmos destinatários do formulário de diagnóstico
 * (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL; ver .env.example).
 * Nada fica gravado no site.
 */

const MAX = { name: 120, company: 120, email: 254, obra: 160, cargo: 120, text: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ASPECTS = [
  ["qualidade", "Qualidade técnica"],
  ["prazo", "Cumprimento do prazo"],
  ["atendimento", "Atendimento da equipe"],
  ["seguranca", "Segurança no canteiro"],
] as const;

// Freio contra abuso por IP (memória da instância, como no formulário de contato).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const score = (v: unknown, min: number, max: number) => {
  const n = typeof v === "number" ? v : Number.parseInt(String(v ?? ""), 10);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
};

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { error: "Muitas tentativas. Aguarde alguns minutos e tente de novo." },
      { status: 429 },
    );
  }

  const name = oneLine(text(body.name, MAX.name));
  const company = oneLine(text(body.company, MAX.company));
  const email = oneLine(text(body.email, MAX.email));
  const obra = oneLine(text(body.obra, MAX.obra));
  const nps = score(body.nps, 0, 10);
  const notas = ASPECTS.map(([key, label]) => [label, score(body[key], 1, 5)] as const);
  const melhorar = text(body.melhorar, MAX.text);
  const depoimento = text(body.depoimento, MAX.text);
  const autoriza = body.autoriza === true && depoimento !== "";
  const cargo = autoriza ? oneLine(text(body.cargo, MAX.cargo)) : "";

  if (!name || !company || nps === null || (email && !EMAIL_RE.test(email))) {
    return Response.json(
      { error: "Preencha nome, empresa e a nota de 0 a 10." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL ?? "")
    .split(/[,;\s]+/)
    .map((a) => a.trim())
    .filter((a) => EMAIL_RE.test(a));
  if (!apiKey || to.length === 0) {
    console.error("[satisfacao] RESEND_API_KEY ou CONTACT_TO_EMAIL não configurados.");
    return Response.json({ error: "Envio indisponível no momento. Tente mais tarde." }, { status: 500 });
  }
  const from = process.env.CONTACT_FROM_EMAIL || "Site Geoforte <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Nome", name],
    ["Empresa", company],
    ["E-mail", email || "não informado"],
    ["Obra", obra || "não informada"],
    ["Recomendaria (0 a 10)", String(nps)],
    ...notas.map(([label, n]) => [label, n === null ? "sem nota" : `${n} de 5`] as [string, string]),
  ];
  const publicacao = autoriza
    ? `AUTORIZA a publicação, com nome${cargo ? `, cargo (${cargo})` : ""} e empresa.`
    : depoimento
      ? "NÃO autorizou a publicação: o comentário é só para a equipe."
      : "";

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#22252a;max-width:560px">
      <h2 style="margin:0 0 16px;border-bottom:3px solid #ef6c1a;padding-bottom:12px">
        Pesquisa de satisfação respondida
      </h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px 8px 0;color:#696f7a;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:8px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">O que podemos melhorar</h3>
      <p style="white-space:pre-wrap;margin:0;line-height:1.5">${escapeHtml(melhorar) || "—"}</p>
      <h3 style="margin:24px 0 8px">Comentário / depoimento</h3>
      <p style="white-space:pre-wrap;margin:0;line-height:1.5">${escapeHtml(depoimento) || "—"}</p>
      ${publicacao ? `<p style="margin-top:12px;font-weight:bold">${escapeHtml(publicacao)}</p>` : ""}
    </div>`;

  const plain = [
    "Pesquisa de satisfação respondida",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "O que podemos melhorar:",
    melhorar || "—",
    "",
    "Comentário / depoimento:",
    depoimento || "—",
    publicacao,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      ...(email ? { replyTo: email } : {}),
      subject: `Pesquisa de satisfação — ${company} (${name}) — nota ${nps}`,
      html,
      text: plain,
    });
    if (error) {
      console.error("[satisfacao] Resend recusou o envio:", error);
      return Response.json({ error: "Não foi possível enviar agora. Tente de novo." }, { status: 502 });
    }
  } catch (err) {
    console.error("[satisfacao] Falha ao chamar o Resend:", err);
    return Response.json({ error: "Não foi possível enviar agora. Tente de novo." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
