// Avisa os buscadores do IndexNow (Bing e os parceiros do protocolo) que
// páginas do site foram criadas ou alteradas, para serem rastreadas logo.
//
// Uso, depois que o deploy estiver no ar:
//   npm run indexnow                      envia todas as URLs do sitemap publicado
//   npm run indexnow -- / /blog/um-post   envia só os caminhos indicados
//
// A chave é pública por definição do protocolo: o arquivo public/<chave>.txt
// prova que o envio vem do dono do site. Trocar a chave = trocar os dois.

const SITE = "https://www.geoforte.com.br";
const KEY = "2e532780a875586f289edccbf937d399";

const paths = process.argv.slice(2);
let urls;
if (paths.length > 0) {
  urls = paths.map((p) => (p.startsWith("http") ? p : `${SITE}${p.startsWith("/") ? "" : "/"}${p}`));
} else {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml respondeu ${res.status}`);
  const xml = await res.text();
  // Só <loc> das páginas; as fotos ficam em <image:loc>, que não casa aqui.
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

if (urls.length === 0) throw new Error("Nenhuma URL para enviar.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: urls,
  }),
});

// 200: recebido. 202: recebido, chave ainda em verificação. 403: o arquivo da
// chave não foi encontrado no site (o deploy ainda não terminou?).
console.log(`IndexNow: ${res.status} ${res.statusText} — ${urls.length} URL(s)`);
if (res.status >= 400) {
  console.log(await res.text());
  process.exit(1);
}
