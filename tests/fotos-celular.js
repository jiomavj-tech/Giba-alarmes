// Tira fotos das principais telas num celular de 390 x 844 (tamanho de um iPhone comum).
// Uso: npm install playwright  e  npx playwright install chromium  e  node tests/fotos-celular.js
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");
const RAIZ = path.resolve(__dirname, "..");
const SAIDA = path.join(RAIZ, "fotos-celular");
const TELAS = [
  ["inicio", "index.html"],
  ["bancada", "consulta.html"],
  ["porteiro-ip", "consulta.html#mod=hvp:home"],
  ["alarme-axpro", "consulta.html#mod=axp:home"],
  ["cameras-ip", "consulta.html#mod=cip:home"],
  ["hikvision", "consulta.html#mod=hikp:home"],
  ["ligar", "consulta.html#mod=lig:home"],
  ["manuais", "consulta.html#mod=man:home"]
];
(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const erros = [];
  pag.on("pageerror", e => erros.push(String(e)));
  let largas = 0;
  for (const [nome, url] of TELAS) {
    await pag.goto("file://" + path.join(RAIZ, url.split("#")[0]) + (url.includes("#") ? "#" + url.split("#")[1] : ""));
    await pag.waitForTimeout(1200);
    const larg = await pag.evaluate(() => document.documentElement.scrollWidth);
    if (larg > 392) { largas++; console.log("TELA MAIS LARGA QUE O CELULAR: " + nome + " (" + larg + " px)"); }
    const cortados = await pag.evaluate(() => [...document.querySelectorAll(".bar-in .btn")].filter(b => b.getBoundingClientRect().right > innerWidth + 1 || b.scrollWidth > b.clientWidth + 1).map(b => b.textContent.trim()));
    if (cortados.length) { largas++; console.log("BOTÃO CORTADO NA BARRA DE BAIXO: " + nome + ": " + cortados.join(", ")); }
    await pag.screenshot({ path: path.join(SAIDA, nome + ".png"), fullPage: true });
    console.log("foto: " + nome);
  }
  await nav.close();
  if (erros.length) { console.log("ERROS DE SCRIPT:\n" + erros.join("\n")); process.exit(1); }
  if (largas) process.exit(1);
  console.log("fotos prontas, nenhuma tela sai da largura do celular");
})();
