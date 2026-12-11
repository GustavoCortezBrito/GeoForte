// Modelo do e-mail da pesquisa de satisfação (rota /api/satisfacao), separado
// para poder ser visto antes de enviar. Só tabelas e estilos em linha, para abrir
// igual no Gmail e no Outlook.

const escapeHtml = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export interface SatisfacaoEmail {
  name: string;
  company: string;
  email: string;
  obra: string;
  nps: number;
  notas: readonly (readonly [string, number | null])[];
  melhorar: string;
  depoimento: string;
  autoriza: boolean;
  publicacao: string;
}

export function satisfacaoEmailHtml({
  name,
  company,
  email,
  obra,
  nps,
  notas,
  melhorar,
  depoimento,
  autoriza,
  publicacao,
}: SatisfacaoEmail) {
  const site = "https://www.geoforte.com.br";
  const perfil = nps >= 9 ? "Promotor" : nps >= 7 ? "Neutro" : "Crítico";
  const perfilCor = nps >= 9 ? "#1f9d55" : nps >= 7 ? "#b7791f" : "#dc2626";
  const estrelas = (n: number | null) =>
    n === null
      ? `<span style="color:#9aa0a8;font-size:13px">sem nota</span>`
      : `<span style="color:#ef6c1a;font-size:17px;letter-spacing:2px">${"★".repeat(n)}</span><span style="color:#d6d4cf;font-size:17px;letter-spacing:2px">${"★".repeat(5 - n)}</span> <span style="color:#696f7a;font-size:12px">&nbsp;${n} de 5</span>`;
  const dado = (k: string, v: string) =>
    `<tr><td style="padding:7px 16px 7px 0;color:#696f7a;font-size:13px;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:7px 0;font-size:14px;color:#22252a"><strong>${escapeHtml(v)}</strong></td></tr>`;
  const bloco = (titulo: string, corpo: string) =>
    `<tr><td style="padding:22px 28px 0">
       <p style="margin:0 0 8px;font-size:11px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:#696f7a">${titulo}</p>
       ${corpo}
     </td></tr>`;

  const html = `
  <div style="background:#f1f0ec;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-collapse:collapse">
      <tr><td style="background:#22252a;padding:22px 28px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          <td style="vertical-align:middle">
            <img src="${site}/marca/geoforte-simbolo.png" width="24" height="34" alt="Geoforte" style="display:inline-block;vertical-align:middle;border:0">
            <span style="display:inline-block;vertical-align:middle;margin-left:10px;color:#fafaf8;font-size:17px;font-weight:bold;letter-spacing:0.5px">GEOFORTE</span>
          </td>
          <td style="text-align:right;vertical-align:middle;color:#a8adb6;font-size:12px">Pesquisa de satisfação</td>
        </tr></table>
      </td></tr>
      <tr><td style="height:3px;background:#ef6c1a;line-height:3px;font-size:0">&nbsp;</td></tr>

      <tr><td style="padding:26px 28px 4px">
        <p style="margin:0;font-size:20px;font-weight:bold;color:#22252a">${escapeHtml(company)}${obra ? ` <span style="color:#696f7a;font-weight:normal">· ${escapeHtml(obra)}</span>` : ""}</p>
        <p style="margin:6px 0 0;font-size:14px;color:#555b66">Respondida por <strong>${escapeHtml(name)}</strong>${email ? ` (${escapeHtml(email)})` : ""}</p>
      </td></tr>

      <tr><td style="padding:20px 28px 0">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#22252a;border-collapse:collapse"><tr>
          <td style="padding:18px 22px;width:110px;vertical-align:middle;border-right:1px solid #3a3f47">
            <span style="font-size:44px;line-height:1;font-weight:bold;color:#ef6c1a">${nps}</span><span style="font-size:16px;color:#8d939d">/10</span>
          </td>
          <td style="padding:18px 22px;vertical-align:middle">
            <p style="margin:0;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#a8adb6">Recomendaria a Geoforte</p>
            <p style="margin:6px 0 0"><span style="display:inline-block;padding:4px 10px;background:${perfilCor};color:#ffffff;font-size:12px;font-weight:bold">${perfil}</span></p>
          </td>
        </tr></table>
      </td></tr>

      ${bloco(
        "Avaliação",
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${notas
          .map(
            ([label, n]) =>
              `<tr><td style="padding:9px 0;border-bottom:1px solid #ebeae6;font-size:14px;color:#22252a">${label}</td><td style="padding:9px 0;border-bottom:1px solid #ebeae6;text-align:right;white-space:nowrap">${estrelas(n)}</td></tr>`,
          )
          .join("")}</table>`,
      )}

      ${bloco(
        "O que podemos melhorar",
        `<p style="margin:0;padding:14px 16px;background:#f7f6f3;border-left:3px solid #d6d4cf;white-space:pre-wrap;font-size:14px;line-height:1.55;color:#22252a">${escapeHtml(melhorar) || "—"}</p>`,
      )}

      ${bloco(
        "Comentário / depoimento",
        `<p style="margin:0;padding:14px 16px;background:#f7f6f3;border-left:3px solid #ef6c1a;white-space:pre-wrap;font-size:14px;line-height:1.55;color:#22252a">${escapeHtml(depoimento) || "—"}</p>
         ${
           publicacao
             ? `<p style="margin:10px 0 0;padding:10px 14px;font-size:13px;font-weight:bold;${autoriza ? "background:#e8f6ee;color:#1f7a45" : "background:#fdecec;color:#b42323"}">${escapeHtml(publicacao)}</p>`
             : ""
         }`,
      )}

      ${bloco(
        "Dados",
        `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${[
          dado("Nome", name),
          dado("Empresa", company),
          dado("E-mail", email || "não informado"),
          dado("Obra", obra || "não informada"),
        ].join("")}</table>`,
      )}

      <tr><td style="padding:26px 28px;border-top:1px solid #ebeae6;margin-top:22px">
        <p style="margin:18px 0 0;font-size:12px;line-height:1.5;color:#8d939d">
          Enviado pela pesquisa de satisfação do site (${site}/satisfacao).
          ${email ? "Responda este e-mail para falar direto com quem respondeu." : "Quem respondeu não informou e-mail."}
        </p>
      </td></tr>
    </table>
  </div>`;
  return html;
}
