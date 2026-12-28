// Confere se os links da tela Manuais oficiais ainda abrem (os fabricantes trocam os PDFs de lugar).
// Só informa: imprime os que falharam e nunca derruba o teste.
// Uso: node tests/links-manuais.js   (precisa de Node 18 ou mais novo, que tem fetch)
const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(__dirname, "..", "src/bancada/script-0/515-MANUAIS.js"), "utf8");
const MANUAIS_OFICIAIS = new Function(src + "\nreturn MANUAIS_OFICIAIS;")();
const itens = MANUAIS_OFICIAIS.flatMap(m => m.itens.map(x => ({ marca: m.marca, ...x })));
async function testa(u) {
  for (const metodo of ["HEAD", "GET"]) {
    try {
      const r = await fetch(u, { method: metodo, redirect: "follow", headers: { "User-Agent": "Mozilla/5.0", Range: "bytes=0-1023" }, signal: AbortSignal.timeout(30000) });
      if (r.status < 400) return { ok: true, st: r.status, tipo: r.headers.get("content-type") || "" };
      if (metodo === "GET") return { ok: false, st: r.status };
    } catch (e) { if (metodo === "GET") return { ok: false, st: String(e.cause && e.cause.code || e.name) }; }
  }
}
(async () => {
  let ruins = 0;
  for (const x of itens) {
    const r = await testa(x.u);
    const linha = (r.ok ? "OK   " : "FALHA") + " " + r.st + " · " + x.marca + " · " + x.n + (r.ok && !/pdf|octet/.test(r.tipo) ? " (não veio como PDF: " + r.tipo + ")" : "");
    if (!r.ok) ruins++;
    console.log(linha + (r.ok ? "" : "\n      " + x.u));
  }
  console.log("\n" + (itens.length - ruins) + " de " + itens.length + " links abriram.");
})();
