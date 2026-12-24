// Modelo do e-mail do depoimento (rota /api/depoimento), no mesmo desenho do
// e-mail da pesquisa de satisfação. Só tabelas e estilos em linha, para abrir
// igual no Gmail e no Outlook.

const escapeHtml = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export interface DepoimentoEmail {
  name: string;
  company: string;
  cargo: string;
  email: string;
  obra: string;
  depoimento: string;
  autoriza: boolean;
  publicacao: string;
}

export function depoimentoEmailHtml({
  name,
  company,
  cargo,
  email,
  obra,
  depoimento,
  autoriza,
  publicacao,
}: DepoimentoEmail) {
  const site = "https://www.geoforte.com.br";
  const dado = (k: string, v: string) =>
    `<tr><td style="padding:7px 16px 7px 0;color:#696f7a;font-size:13px;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:7px 0;font-size:14px;color:#22252a"><strong>${escapeHtml(v)}</strong></td></tr>`;
  const bloco = (titulo: string, corpo: string) =>
    `<tr><td style="padding:22px 28px 0">
       <p style="margin:0 0 8px;font-size:11px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:#696f7a">${titulo}</p>
       ${corpo}
     </td></tr>`;

  return `
  <div style="background:#f1f0ec;padding:24px 12px;font-family:Arial,Helvetica,sans-serif">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-collapse:collapse">
      <tr><td style="background:#22252a;padding:22px 28px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          <td style="vertical-align:middle">
            <img src="${site}/marca/geoforte-simbolo.png" width="24" height="34" alt="Geoforte" style="display:inline-block;vertical-align:middle;border:0">
            <span style="display:inline-block;vertical-align:middle;margin-left:10px;color:#fafaf8;font-size:17px;font-weight:bold;letter-spacing:0.5px">GEOFORTE</span>
          </td>
          <td style="text-align:right;vertical-align:middle;color:#a8adb6;font-size:12px">Depoimento</td>
        </tr></table>
      </td></tr>
      <tr><td style="height:3px;background:#ef6c1a;line-height:3px;font-size:0">&nbsp;</td></tr>

      <tr><td style="padding:26px 28px 4px">
        <p style="margin:0;font-size:20px;font-weight:bold;color:#22252a">${escapeHtml(company)}${obra ? ` <span style="color:#696f7a;font-weight:normal">· ${escapeHtml(obra)}</span>` : ""}</p>
        <p style="margin:6px 0 0;font-size:14px;color:#555b66">Enviado por <strong>${escapeHtml(name)}</strong>${cargo ? `, ${escapeHtml(cargo)}` : ""}${email ? ` (${escapeHtml(email)})` : ""}</p>
      </td></tr>

      ${bloco(
        "Depoimento",
        `<p style="margin:0;padding:14px 16px;background:#f7f6f3;border-left:3px solid #ef6c1a;white-space:pre-wrap;font-size:15px;line-height:1.6;color:#22252a">${escapeHtml(depoimento)}</p>
         <p style="margin:10px 0 0;padding:10px 14px;font-size:13px;font-weight:bold;${autoriza ? "background:#e8f6ee;color:#1f7a45" : "background:#fdecec;color:#b42323"}">${escapeHtml(publicacao)}</p>`,
      )}

      ${bloco(
        "Dados",
        `<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${[
          dado("Nome", name),
          ...(cargo ? [dado("Cargo", cargo)] : []),
          dado("Empresa", company),
          dado("E-mail", email || "não informado"),
          dado("Obra", obra || "não informada"),
        ].join("")}</table>`,
      )}

      <tr><td style="padding:26px 28px;border-top:1px solid #ebeae6">
        <p style="margin:18px 0 0;font-size:12px;line-height:1.5;color:#8d939d">
          Enviado pela página de depoimento do site (${site}/satisfacao/depoimento), que o cliente abre no fim da pesquisa de satisfação.
          ${email ? "Responda este e-mail para falar direto com quem escreveu." : "Quem escreveu não informou e-mail."}
        </p>
      </td></tr>
    </table>
  </div>`;
}
