// Teste automático do Giba Alarmes: abre as duas páginas num navegador simulado (jsdom),
// passa por todos os fabricantes e modelos, marca todas as falhas, preenche medições e
// relatório, e falha se aparecer qualquer erro de script.
// Uso: npm install jsdom   e depois   node tests/teste-app.js
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const RAIZ = path.resolve(__dirname, "..");
let falhas = 0;
const ok = (cond, msg) => { if (!cond) { falhas++; console.log("FALHOU: " + msg); } };

function abrir(arquivo) {
  const erros = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", e => erros.push(String(e && (e.stack || e.message) || e).split("\n")[0]));
  vc.on("error", e => erros.push("console.error: " + e));
  const html = fs.readFileSync(path.join(RAIZ, arquivo), "utf8");
  const dom = new JSDOM(html, {
    url: "https://teste.local/" + arquivo,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(w) {
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = () => {};
      w.matchMedia = w.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {} }));
      w.print = () => { w.__imprimiu = (w.__imprimiu || 0) + 1; };
      w.alert = m => { w.__alertas = (w.__alertas || []).concat(String(m)); };
      w.confirm = () => true;
      w.open = () => null;
    }
  });
  return { dom, w: dom.window, d: dom.window.document, erros };
}
const clicar = (w, el) => el.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
const digitar = (w, el, v) => { el.value = v; el.dispatchEvent(new w.Event("input", { bubbles: true })); el.dispatchEvent(new w.Event("change", { bubbles: true })); };

// ---------- diagnóstico ----------
{
  const { w, d, erros } = abrir("index.html");
  const marcas = [...d.querySelectorAll("#brands .brand")].map(b => b.dataset.b);
  ok(marcas.length >= 3, "tela inicial mostra os fabricantes");
  const modelos = [];
  for (const b of marcas) {
    clicar(w, d.querySelector(`#brands .brand[data-b="${b}"]`));
    const ms = [...d.querySelectorAll("#models .model")].filter(m => m.getAttribute("aria-disabled") != "true").map(m => m.dataset.m);
    ok(ms.length > 0, "fabricante " + b + " tem modelos");
    for (const m of ms) {
      const casa = d.querySelector("#crumbs [data-nav=home]");
      if (casa) clicar(w, casa);
      clicar(w, d.querySelector(`#brands .brand[data-b="${b}"]`));
      const bt = d.querySelector(`#models .model[data-m="${m}"]`);
      clicar(w, bt);
      ok(!d.getElementById("view-model").hidden, m + ": abre a tela do modelo");
      // marca tudo o que der para marcar
      for (const sel of ["#lcdlist [data-cat]", "#pad [data-k]", "#pad button", "#zleds .zled"]) {
        d.querySelectorAll(sel).forEach(x => { if (!x.disabled) clicar(w, x); });
        d.querySelectorAll("#results [data-k], #catchips [data-c]").forEach(x => clicar(w, x));
      }
      // medições
      d.querySelectorAll("#meas input").forEach((inp, i) => digitar(w, inp, String(10 + i)));
      // relatório
      const nome = "<b>Zé & Cia \"Ltda\"</b>";
      digitar(w, d.getElementById("r-cliente"), nome);
      digitar(w, d.getElementById("r-diag"), "Teste automático");
      const rep = d.getElementById("preview").value;
      ok(rep.includes("Zé & Cia"), m + ": relatório traz o cliente");
      ok(rep.length > 100, m + ": relatório tem conteúdo");
      modelos.push({ m, rep });
      ["meas", "rep", "ref", "diag"].forEach(t => { const tb = d.querySelector(`.tabs [data-tab=${t}]`); if (tb) clicar(w, tb); });
      ok(d.getElementById("refbody").innerHTML.length > 50, m + ": aba Comandos tem conteúdo");
      if (w.__teste_extra) w.__teste_extra(m);
    }
  }
  console.log("diagnóstico: " + modelos.length + " modelos percorridos: " + modelos.map(x => x.m).join(", "));
  module.exports.modelos = modelos;
  module.exports.janela = { w, d };
  ok(erros.length == 0, "diagnóstico sem erro de script:\n  " + erros.slice(0, 5).join("\n  "));
  if (process.env.MOSTRAR) modelos.forEach(x => { if (x.m == process.env.MOSTRAR) console.log(x.rep); });
}

// ---------- Bancada ----------
// Navega como um técnico curioso: clica em tudo o que ainda não clicou; quando não
// sobra nada novo na tela, abre a Bancada de novo do começo.
{
  const sig = x => x.tagName + JSON.stringify(x.dataset);
  const vistos = new Set();
  const todosErros = [];
  let cliques = 0, aberturas = 0;
  const LIMITE = +(process.env.LIMITE_BANCADA || 1500);
  while (cliques < LIMITE && aberturas < 60) {
    const { w, d, erros } = abrir("consulta.html");
    aberturas++;
    if (aberturas == 1) ok(d.body.textContent.length > 200, "Bancada abre com conteúdo");
    let andou = false;
    for (let passo = 0; passo < 200 && cliques < LIMITE; passo++) {
      const alvo = [...d.querySelectorAll("*")].find(x => x.dataset && Object.keys(x.dataset).length && !vistos.has(sig(x)) && !x.matches("input,textarea,select"));
      if (!alvo) break;
      vistos.add(sig(alvo));
      try { clicar(w, alvo); } catch (e) { erros.push(String(e)); }
      cliques++; andou = true;
    }
    todosErros.push(...erros);
    w.close();
    if (!andou) break;
  }
  console.log("Bancada: " + cliques + " cliques em " + vistos.size + " botões diferentes");
  ok(todosErros.length == 0, "Bancada sem erro de script:\n  " + [...new Set(todosErros)].slice(0, 5).join("\n  "));
}

if (falhas) { console.log(falhas + " falha(s)"); process.exit(1); }
console.log("tudo certo");
