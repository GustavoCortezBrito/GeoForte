import type { NextRequest } from "next/server";
import { Resend } from "resend";
import { depoimentoEmailHtml } from "@/lib/email/depoimento";

/**
 * Recebe o depoimento da página /satisfacao/depoimento, que o cliente abre pelo
 * botão no fim da pesquisa de satisfação do sistema de gestão da Geoforte, e
 * envia por e-mail à equipe, pelo mesmo Resend e pelos mesmos destinatários do
 * formulário de diagnóstico (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL;
 * ver .env.example). Nada fica gravado no site.
 */

const MAX = { name: 120, company: 120, cargo: 120, email: 254, obra: 160, text: 3000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Freio contra abuso por IP (memória da instância, como nos outros formulários).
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

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("corpo inválido");
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  // Campo-isca: gente não vê nem preenche; robô preenche e "recebe" um ok.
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
  const depoimento = text(body.depoimento, MAX.text);
  const autoriza = body.autoriza === true;
  const cargo = autoriza ? oneLine(text(body.cargo, MAX.cargo)) : "";

  if (!depoimento || !name || !company) {
    return Response.json(
      { error: "Preencha o comentário, o seu nome e a empresa." },
      { status: 400 },
    );
  }
  if (email && !EMAIL_RE.test(email)) {
    return Response.json({ error: "Confira o e-mail informado." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL ?? "")
    .split(/[,;\s]+/)
    .map((a) => a.trim())
    .filter((a) => EMAIL_RE.test(a));
  if (!apiKey || to.length === 0) {
    console.error("[depoimento] RESEND_API_KEY ou CONTACT_TO_EMAIL não configurados.");
    return Response.json({ error: "Envio indisponível no momento. Tente mais tarde." }, { status: 500 });
  }
  const from = process.env.CONTACT_FROM_EMAIL || "Site Geoforte <onboarding@resend.dev>";

  const publicacao = autoriza
    ? `AUTORIZA a publicação, com nome${cargo ? `, cargo (${cargo})` : ""} e empresa.`
    : "NÃO autorizou a publicação: o comentário é só para a equipe.";

  const html = depoimentoEmailHtml({ name, company, cargo, email, obra, depoimento, autoriza, publicacao });
  const plain = [
    "Depoimento enviado pelo site",
    "",
    `Nome: ${name}`,
    ...(cargo ? [`Cargo: ${cargo}`] : []),
    `Empresa: ${company}`,
    `E-mail: ${email || "não informado"}`,
    `Obra: ${obra || "não informada"}`,
    "",
    "Depoimento:",
    depoimento,
    "",
    publicacao,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      ...(email ? { replyTo: email } : {}),
      subject: `Depoimento — ${company} (${name})${autoriza ? " — autoriza publicar" : ""}`,
      html,
      text: plain,
    });
    if (error) {
      console.error("[depoimento] Resend recusou o envio:", error);
      return Response.json({ error: "Não foi possível enviar agora. Tente de novo." }, { status: 502 });
    }
  } catch (err) {
    console.error("[depoimento] Falha ao chamar o Resend:", err);
    return Response.json({ error: "Não foi possível enviar agora. Tente de novo." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
