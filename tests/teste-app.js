// Teste automático do Giba Alarmes: abre as duas páginas num navegador simulado (jsdom),
// passa por todos os fabricantes e modelos, marca todas as falhas, preenche medições e
// relatório, e falha se aparecer qualquer erro de script.
// Uso: npm install jsdom   e depois   node tests/teste-app.js
const fs = require("fs");
const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

const RAIZ = path.resolve(__dirname, "..");
let falhas = 0;
const pend = [];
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
      w.HTMLCanvasElement.prototype.getContext = () => null; // jsdom não desenha; o app trata contexto nulo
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
      if (m === "axpro") {
        const inp = d.getElementById("m-rssi"), r = v => { inp.value = String(v); inp.dispatchEvent(new w.Event("input", { bubbles: true })); return d.getElementById("v-rssi").className.replace("verdict", "").trim(); };
        ok(inp && r(130) === "ok" && r(90) === "ok" && r(70) === "warn" && r(55) === "warn" && r(45) === "crit" && r(30) === "crit",
          "Diagnóstico AX PRO: RSSI só aprova o que as duas escalas do manual aprovam");
        r(""); }
      // marca as falhas: nos modelos de lista, toca cada mensagem uma vez;
      // nos de teclado de teclas, marca a categoria 1
      const chips = [...d.querySelectorAll("#lcdlist [data-cat]")];
      if (chips.length) chips.forEach(x => clicar(w, x));
      else {
        const k1 = d.querySelector('#pad [data-k="1"]');
        if (k1) clicar(w, k1);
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
      ok(rep.includes("FALHAS INDICADAS"), m + ": relatório traz as falhas marcadas");
      ok(rep.includes("(48) 98476-2698"), m + ": relatório traz o telefone da Giba");
      ok(!/Referências: Manual Intelbras AMT 2010/.test(rep) || /^amt2010$/.test(m), m + ": referência é o manual do próprio modelo");
      // relatório em PDF (modelo Relatório 01)
      const bp = d.getElementById("pdf");
      ok(!!bp, m + ": tem o botão Relatório em PDF");
      if (bp) {
        clicar(w, bp);
        const pa = d.getElementById("print-area").innerHTML;
        ok(/Termo de entrega/.test(pa) && /Registro fotográfico/.test(pa) && /Identificação/.test(pa), m + ": PDF tem as seções do Relatório 01");
        ok(pa.includes("Zé &amp; Cia") && !pa.includes("<b>Zé"), m + ": PDF mostra o nome do cliente sem virar código");
        ok(pa.includes("98476-2698"), m + ": PDF tem o telefone da Giba");
        ok(/rg-t/.test(pa) && /Falha/.test(pa), m + ": PDF tem a tabela de falhas");
      }
      modelos.push({ m, rep });
      ["meas", "rep", "ref", "diag"].forEach(t => { const tb = d.querySelector(`.tabs [data-tab=${t}]`); if (tb) clicar(w, tb); });
      ok(d.getElementById("refbody").innerHTML.length > 50, m + ": aba Comandos tem conteúdo");
      if (w.__teste_extra) w.__teste_extra(m);
    }
  }
  console.log("diagnóstico: " + modelos.length + " modelos percorridos: " + modelos.map(x => x.m).join(", "));
  module.exports.modelos = modelos;
  module.exports.janela = { w, d };
  ok(["hvp","axp","cip","man","lig"].every(m => d.querySelector('a[href="consulta.html#mod=' + m + ':home"]')), "Início: atalhos para os projetos Hikvision, Ligar e Manuais");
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

// ---------- Bancada: decodificador Contact ID, relatório e backup ----------
{
  const { w, erros } = abrir("consulta.html");
  const ler = w.cidLer, FAB = w.eval("FAB");
  const comVerif = base => { const soma = base.split("").reduce((a, d) => a + (d === "0" ? 10 : +d), 0); let s = (15 - soma % 15) % 15; return base + (s === 0 ? "F" : s >= 10 ? "?" : String(s)); };
  let base = "123418130100015", msg = comVerif(base);
  if (/\d$/.test(msg)) {
    const r = ler(msg, FAB.intelbras);
    ok(r && r.ver === true, "Contact ID: dígito verificador confere");
    ok(r.conta == "1234" && r.ev == "301" && r.ccc == "015" && /AC/.test(r.desc), "Contact ID: separa conta, evento e zona");
    const errado = msg.slice(0, 15) + String((+msg[15] + 1) % 10);
    ok(ler(errado, FAB.intelbras).ver === false, "Contact ID: acusa verificador errado");
  }
  ok(/rede AC/i.test(ler("E301").desc), "Contact ID: forma E301");
  ok(ler("130", FAB.intelbras).fonteDesc == "tabela do fabricante", "Contact ID: usa a tabela da Intelbras primeiro");
  ok(ler("1 130 01 003", FAB.jfl).fonteDesc == "tabela do fabricante", "Contact ID: casa com o formato da JFL (1130)");
  ok(ler("401").quem == "Usuário", "Contact ID: 4xx mostra usuário");
  ok(!!ler("12").erro && ler("abc") === null, "Contact ID: texto incompleto dá aviso");
  const html = w.gerarHTMLRelatorio({ cliente: "<b>Zé</b>", endereco: "Rua \"A\"", data: "2026-12-27", checklist: [{ ok: true, item: "Sirene" }], criado: Date.now(), assinatura: "javascript:alert(1)" });
  ok(!html.includes("<b>Zé") && html.includes("&lt;b&gt;Zé"), "Bancada: relatório baixado não transforma o nome em código");
  ok(!html.includes("javascript:"), "Bancada: assinatura só aceita imagem");
  ok(html.includes("98476-2698"), "Bancada: relatório baixado tem o telefone da Giba");
  ok(erros.length == 0, "Bancada (testes de função) sem erro de script");
}

// ---------- Bancada: ligar dois aparelhos ----------
{
  const { w, d, erros } = abrir("consulta.html");
  const AP = w.eval("APARELHOS"), par = w.ligarPar, by = id => AP.find(a => a.id === id);
  ok(AP.length >= 12 && AP.every(a => a.fonte && a.fonte.length > 10), "Ligar: todo aparelho tem fonte (manual)");
  let total = 0;
  AP.forEach(A => AP.forEach(B => { if (A !== B) par(A, B).forEach(r => { total++;
    ok(r.passos.length > 0 && r.serve && ["direto", "rele", "nao"].includes(r.nivel), "Ligar: resultado completo " + r.chave); }); }));
  ok(total > 20, "Ligar: combinações geradas (" + total + ")");
  let semDesenho = [];
  AP.forEach(A => AP.forEach(B => { if (A !== B) par(A, B).forEach(r => {
    if (r.nivel != "nao" && r.esq != "forca") { const svg = w.ligEsquema(r); if (!svg.includes("<path")) semDesenho.push(r.chave); } }); }));
  ok(semDesenho.length == 0, "Ligar: toda ligação possível tem esquema desenhado: " + semDesenho.slice(0, 5).join(", "));
  const kf = par(by("kv6113"), by("fe20150"))[0];
  ok(kf && kf.nivel == "direto" && kf.passos.join(" ").includes("NF no + da fechadura"), "Ligar: porteiro IP no eletroímã usa o NF");
  const fa = par(by("iv7010hs"), by("fe20150")).find(r => r.s.id == "fa");
  ok(fa && fa.nivel == "nao", "Ligar: saída FA (pulso) não serve para eletroímã");
  const kb = par(by("kb2411"), by("fe20150"))[0];
  ok(kb && kb.nivel == "direto" && kb.avisos.join(" ").includes("corpo do relé"), "Ligar: relé de fechadura sem corrente no manual manda ler o corpo do relé");
  ok(par(by("gennocloud"), by("fe20150")).length == 0 && par(by("ecr18"), by("kv6113")).length == 0, "Ligar: saída de estado (sirene, cerca) não abre porta");
  ok(par(by("kv6113"), by("elc6012")).length == 0, "Ligar: relé de porteiro não arma cerca");
  const pk = par(by("amt2018eg"), by("kv6113"))[0];
  ok(pk && pk.nivel == "rele" && pk.passos.join(" ").includes("290 Ω"), "Ligar: PGM de 50 mA pede relé e calcula a bobina");
  const el = par(by("amt2018eg"), by("elc6012")).find(r => r.e.id == "entliga");
  ok(el && el.nivel == "direto" && el.conf == "doc", "Ligar: PGM Intelbras no ENT. LIGA é direto e documentado");
  ok(par(by("elc6012"), by("amt2018eg")).every(r => r.nivel == "direto"), "Ligar: status do ELC na zona é direto");
  w.ligReceitas().forEach(r => ok(par(by(r.a), by(r.b)).length > 0, "Ligar: receita tem resultado: " + r.t));
  const kf2 = par(by("k1t342mfx"), by("fe20150"))[0];
  ok(kf2 && kf2.nivel == "rele" && kf2.avisos.join(" ").includes("multímetro"), "Ligar: terminal facial sem corrente no datasheet vai pela fonte e pede medir o contato");
  w.location.hash = "#lig=amt2018eg:elc6012"; w.eval("abrirAtalho();render();");
  ok(d.body.textContent.includes("ENT. LIGA") && d.body.textContent.includes("Liga direto"), "Ligar: atalho #lig abre o par");
  const bt = d.querySelector("[data-lgt]"); clicar(w, bt);
  ok(Object.keys(w.lsGet("lig_testes", {})).length == 1 && d.body.textContent.includes("Testado em campo"), "Ligar: marca testado em campo");
  clicar(w, d.querySelector("[data-lgt]"));
  ok(Object.keys(w.lsGet("lig_testes", {})).length == 0, "Ligar: desmarca o teste");
  w.__imprimiu = 0; clicar(w, d.querySelector("[data-lgp]"));
  ok(w.__imprimiu == 1 && d.getElementById("lig-print").textContent.includes("98476-2698") && d.getElementById("lig-print").innerHTML.includes("<svg"), "Ligar: salvar em PDF monta a folha com esquema e telefone");
  const sa = d.getElementById("lga"); sa.value = "kv6113"; sa.dispatchEvent(new w.Event("change", { bubbles: true }));
  const sb = d.getElementById("lgb"); sb.value = "fc1210t"; sb.dispatchEvent(new w.Event("change", { bubbles: true }));
  ok(d.getElementById("ligres").textContent.includes("Botão (NA)"), "Ligar: escolher pelos menus mostra a ligação");
  clicar(w, d.querySelector("[data-lgw]"));
  ok(w.eval("S.lig.a") == "fc1210t" && w.eval("S.lig.b") == "kv6113", "Ligar: trocar a ordem");
  clicar(w, d.querySelector('[data-go="lig:manuais"]'));
  ok(d.body.textContent.includes("Faltam") && d.body.textContent.includes("PPA"), "Ligar: tela de manuais lista o que falta");
  ok(erros.length == 0, "Ligar sem erro de script:\n  " + erros.slice(0, 3).join("\n  "));

  // ── Projeto de vídeo porteiro IP (Hikvision) ──
  w.location.hash = "#mod=hvp:home"; w.eval("abrirAtalho();render();");
  ok(d.body.textContent.includes("Vídeo porteiro IP Hikvision") && d.body.textContent.includes("192.168.1.200"), "Porteiro IP: abre pelo atalho com o plano de IP");
  ok(d.getElementById("voltadiag").style.display === "none", "Botão flutuante do diagnóstico some fora do início da Bancada");
  const mudar = (sel, val) => { const e = d.querySelector(sel); e.value = val; e.dispatchEvent(new w.Event("change", { bubbles: true })); };
  mudar('[data-hvi="cliente"]', "Cliente Teste");
  for (let i = 0; i < 3; i++) clicar(w, d.querySelector('[data-hvn="1"]'));
  ok(w.eval("S.hvp.monitores.length") == 4 && d.body.textContent.includes("Extensão 3"), "Porteiro IP: 4 monitores (1 principal + 3 extensões)");
  for (let i = 0; i < 5; i++) clicar(w, d.querySelector('[data-hvn="1"]'));
  ok(w.eval("S.hvp.monitores.length") == 6, "Porteiro IP: para em 6 monitores (até 5 extensões, guia 1.2.4)");
  clicar(w, d.querySelector('[data-hvn="-1"]')); clicar(w, d.querySelector('[data-hvn="-1"]'));
  mudar('[data-hvm="1"]', "Cozinha");
  ok(d.body.textContent.includes("Tela da extensão 1 (Cozinha):") && d.body.textContent.includes("IP 192.168.1.202, máscara"), "Porteiro IP: extensão ganha nome e IP");
  mudar('[data-hvi="tempo"]', "500");
  ok(d.body.textContent.includes("tempo de porta aberta 225 s"), "Porteiro IP: tempo limitado a 225 s como no manual");
  mudar('[data-hvi="tempo"]', "7");
  clicar(w, d.querySelector('[data-hvta]')); clicar(w, d.querySelector('[data-hvta]'));
  mudar('[data-hvtag="0:nome"]', "Maria"); mudar('[data-hvtag="1:num"]', "123456");
  ok(w.eval("S.hvp.tags.length") == 2 && w.eval("S.hvp.tags[0].nome") == "Maria", "Porteiro IP: TAGs cadastradas");
  clicar(w, d.querySelector('[data-hvf="fecho"]'));
  ok(d.body.textContent.includes("NO e COM"), "Porteiro IP: fecho elétrico usa NO e COM (manual 2.2.1)");
  clicar(w, d.querySelector('[data-hvt="facial"]'));
  ok(d.body.textContent.includes("não faz reconhecimento facial"), "Porteiro IP: avisa que o KV6113 não tem facial");
  mudar('[data-hvi="rede"]', "10.0.0");
  ok(d.body.textContent.includes("10.0.0.201"), "Porteiro IP: muda a faixa da rede");
  mudar('[data-hvi="rede"]', "abc");
  ok(d.body.textContent.includes("três números separados"), "Porteiro IP: avisa faixa de rede errada");
  mudar('[data-hvi="rede"]', "192.168.0");
  mudar('[data-hvi="cams"]', "2");
  ok(d.body.textContent.includes("Câmera 2 (para ver no monitor)") && d.body.textContent.includes("Gerenciamento de dispositivos → + → nome, IP e senha"), "Porteiro IP: câmeras no monitor com IP e passo do guia 1.2.5");
  w.__imprimiu = 0; clicar(w, d.querySelector('[data-hvp]'));
  const fp = d.getElementById("lig-print").textContent;
  ok(w.__imprimiu == 1 && fp.includes("98476-2698") && fp.includes("Cliente Teste") && fp.includes("Maria") && fp.includes("192.168.0.200"), "Porteiro IP: PDF com telefone, cliente, IPs e TAGs");
  ok(fp.includes("888999") && fp.includes("Group Network Settings"), "Porteiro IP: PDF traz o roteiro pela tela e o da Hikvision do Brasil");
  ok(fp.includes("Se der problema") && fp.includes("Call Management Center"), "Porteiro IP: PDF traz o que fazer se der problema");
  ok(w.eval('hvpMateriais(S.hvp).some(x=>/Potência PoE: pelo menos/.test(x))'), "Porteiro IP: material traz a potência PoE");
  ok(w.eval('hvpPassos(S.hvp).some(g=>g.t==="Integrar com outros sistemas")'), "Porteiro IP: seção de integração com outros sistemas");
  ok(w.eval('hvpPassos(S.hvp)[0].t').startsWith("Na visita"), "Porteiro IP: roteiro começa pelas perguntas da visita");
  ok(w.eval('hvpPassos(S.hvp).find(g=>g.t==="Integrar com outros sistemas").itens.some(x=>x.p.includes("/Streaming/channels/101")&&x.p.includes(hvpIPs(S.hvp).externo))'), "Porteiro IP: endereço RTSP com o IP do módulo externo");
  const ipAntes = w.eval('hvpIPs(S.hvp).monitores.map(m=>m.ip).join(",")+"|"+hvpIPs(S.hvp).externo');
  w.eval('S.hvp.ext2=true;S.hvp.ext2nome="Garagem";');
  const ipDepois = w.eval('hvpIPs(S.hvp).monitores.map(m=>m.ip).join(",")+"|"+hvpIPs(S.hvp).externo');
  ok(w.eval('!!hvpIPs(S.hvp).externo2') && ipAntes === ipDepois, "Porteiro IP: segundo módulo ganha IP sem mudar os outros");
  ok(w.eval('hvpPassos(S.hvp).some(g=>/Segundo módulo externo \\(Garagem\\)/.test(g.t))') && w.eval('hvpMateriais(S.hvp)[0].startsWith("2 módulos externos")'), "Porteiro IP: roteiro e material do segundo módulo");
  w.eval('S.hvp.ext2=false;');
  { const antes = w.eval('JSON.stringify(hvpIPs(S.hvp).monitores.map(m=>m.ip))+hvpIPs(S.hvp).externo');
    clicar(w, d.querySelector('[data-hvt="wifi"]'));
    const I = w.eval('hvpIPs(S.hvp)'), todos = [I.externo, ...I.monitores.map(m => m.ip), ...I.cams.map(c => c.ip), I.externoWifi, ...I.monitores.map(m => m.ipWifi)];
    ok(w.eval('JSON.stringify(hvpIPs(S.hvp).monitores.map(m=>m.ip))+hvpIPs(S.hvp).externo') === antes && I.externoWifi && I.monitores.every(m => m.ipWifi) && new Set(todos).size === todos.length,
      "Porteiro IP: Wi-Fi dá um IP a mais por aparelho, sem repetir nem mudar os do cabo");
    w.__imprimiu = 0; clicar(w, d.querySelector('[data-hvp]'));
    ok(d.getElementById("lig-print").textContent.includes("IP do Wi-Fi") && d.getElementById("lig-print").textContent.includes(I.monitores[0].ipWifi), "Porteiro IP: PDF com coluna do IP do Wi-Fi");
    clicar(w, d.querySelector('[data-hvt="wifi"]')); }
  { Object.defineProperty(w.navigator, "standalone", { value: true, configurable: true });
    w.eval("imprimir()"); w.eval("avisoImprimir()");
    ok(!!d.getElementById("aviso-imprimir"), "Imprimir: no iPhone em modo app aparece o aviso do Safari");
    clicar(w, d.querySelector("[data-avimp]")); ok(!d.getElementById("aviso-imprimir"), "Imprimir: aviso fecha no Ok");
    Object.defineProperty(w.navigator, "standalone", { value: undefined, configurable: true }); }
  { clicar(w, d.querySelector('[data-hvmon="kh6110"]'));
    const tx = w.eval('JSON.stringify(hvpPassos(S.hvp))+JSON.stringify(hvpMateriais(S.hvp))+JSON.stringify(orcItensHvp(S.hvp))');
    ok(w.eval('S.hvp.monModelo') === "kh6110" && tx.includes("DS-KH6110-WE1") && !tx.includes("NO1/COM1") && tx.includes("até 4 W cada") && tx.includes("AIN1 campainha") && tx.includes("Toque em Finish") && tx.includes("Passo 7, módulo externo") && !tx.includes("75 × 75 × 50"),
      "Porteiro IP: monitor DS-KH6110-WE1 troca potência, caixa, entradas e não promete relé");
    clicar(w, d.querySelector('[data-hvmon="kh6320"]'));
    ok(w.eval('JSON.stringify(hvpPassos(S.hvp))').includes("NO1/COM1"), "Porteiro IP: volta ao DS-KH6320-WTE1"); }
  const tagsAntes = w.eval('JSON.stringify(S.hvp.tags)');
  w.eval('S.hvp.tags=[{nome:"Diarista",num:"",ini:"2027-01-04",fim:"2027-03-31",hor:"seg a sex, 8h às 17h"}];');
  ok(w.eval('hvpValTxt(S.hvp.tags[0])')==="de 04/01/2027 até 31/03/2027 · seg a sex, 8h às 17h", "Porteiro IP: validade e horário da TAG em texto");
  ok(w.eval('hvpPassos(S.hvp).some(g=>g.itens.some(x=>/Agenda de acesso/.test(x.p)))'), "Porteiro IP: roteiro traz agenda de acesso");
  ok(w.eval('hvpPassos(S.hvp).some(g=>/firmware novo/.test(g.t) && g.itens.some(x=>/Press Button to Call/.test(x.p)))'), "Porteiro IP: roteiro traz os menus do firmware novo");
  w.eval('S.hvp.tags=' + tagsAntes);
  w.eval('S.hvp.externo="kb8113"');
  ok(w.eval('hvpPassos(S.hvp).some(g=>g.itens.some(x=>/limite do relé deste módulo externo \\(Campainha DS-KB8113/.test(x.p)))'), "Porteiro IP: campainha KB8113 avisa que o limite do relé não está confirmado");
  ok(w.eval('hvpPassos(S.hvp).some(g=>g.itens.some(x=>/não fala de leitor de cartão/.test(x.p)))'), "Porteiro IP: KB8113 não promete leitor de TAG");
  w.eval('S.hvp.externo="kv6113"');
  clicar(w, d.querySelector('[data-hvs]'));
  ok(w.lsGet("hvp_lista", []).length == 1, "Porteiro IP: salva o projeto");
  clicar(w, d.querySelector('[data-hvx]'));
  ok(w.eval("S.hvp.cliente") == "" && w.eval("S.hvp.monitores.length") == 1, "Porteiro IP: novo projeto limpo");
  clicar(w, d.querySelector('[data-go="hvp:lista"]'));
  ok(d.body.textContent.includes("Cliente Teste"), "Porteiro IP: lista de salvos");
  clicar(w, d.querySelector('[data-hvo]'));
  ok(w.eval("S.hvp.cliente") == "Cliente Teste" && w.eval("S.hvp.tags.length") == 2, "Porteiro IP: abre o salvo");
  clicar(w, d.querySelector('[data-go="hvp:lista"]')); clicar(w, d.querySelector('[data-hvd]'));
  ok(w.lsGet("hvp_lista", []).length == 1, "Porteiro IP: apagar pede segundo toque");
  clicar(w, d.querySelector('[data-hvd]'));
  ok(w.lsGet("hvp_lista", []).length == 0, "Porteiro IP: apaga no segundo toque");
  clicar(w, d.querySelector('[data-go="hvp:home"]'));
  clicar(w, d.querySelector('[data-lgr]'));
  ok(w.eval("S.mod") == "lig" && d.body.textContent.includes("Ligar dois aparelhos"), "Porteiro IP: atalho para conferir a fechadura");

  // ── Projeto de alarme AX PRO (Hikvision) ──
  w.eval('lsSet("axp_atual",null);S.axp=null;');
  w.location.hash = "#mod=axp:home"; w.eval("abrirAtalho();render();");
  ok(d.getElementById("view").textContent.includes("Projeto de alarme Hikvision AX PRO") && d.getElementById("view").textContent.includes("Zonas: 2 de 96"), "AX PRO: abre pelo atalho com 2 zonas de 96");
  mudar('[data-axi="cliente"]', "Cliente Alarme");
  mudar('[data-axi="entrada"]', "60");
  ok(d.getElementById("view").textContent.includes("não passar de 45 s"), "AX PRO: avisa tempo de entrada acima de 45 s (manual)");
  mudar('[data-axi="entrada"]', "30");
  ok(!d.getElementById("view").textContent.includes("não passar de 45 s"), "AX PRO: aviso some com 30 s");
  mudar('[data-axz="0:tipo"]', "instant");
  ok(d.getElementById("view").textContent.includes("Nenhuma zona temporizada") && d.getElementById("view").textContent.includes("Tem porta de entrada como instantânea"), "AX PRO: avisa porta de entrada instantânea");
  mudar('[data-axz="0:tipo"]', "delay");
  clicar(w, d.querySelector('[data-axzn]'));
  ok(w.eval("S.axp.zonas.length") == 3 && d.getElementById("view").textContent.includes("Zonas: 3 de 96"), "AX PRO: + zona");
  mudar('[data-axi="reles"]', "95");
  ok(d.getElementById("view").textContent.includes("Zonas e relés somam 98"), "AX PRO: avisa limite de 96 zonas ou saídas (datasheet)");
  mudar('[data-axi="sirenes"]', "7");
  ok(d.getElementById("view").textContent.includes("7 sirenes: a central aceita até 6"), "AX PRO: avisa sirenes acima do limite (datasheet)");
  mudar('[data-axi="sirenes"]', "1");
  mudar('[data-axi="reles"]', "1");
  ok(d.getElementById("view").textContent.includes("contactora") && d.querySelector('[data-lgr="pm1o1lwb:cp1001"]'), "AX PRO: relé traz contactora e ligação com o portão");
  clicar(w, d.querySelector('[data-axan="1"]'));
  ok(w.eval("S.axp.areas.length") == 2 && d.querySelector('[data-axz="0:area"]'), "AX PRO: segunda área mostra escolha de área por zona");
  clicar(w, d.querySelector('[data-axt="lan"]'));
  ok(d.getElementById("view").textContent.includes("Sem rede, Wi-Fi nem chip"), "AX PRO: avisa sem comunicação");
  clicar(w, d.querySelector('[data-axt="chip"]'));
  ok(w.eval("axpMateriais(S.axp).some(x=>/Chip de celular/.test(x))") && w.eval("axpMateriais(S.axp).some(x=>/1 × Contato magnético/.test(x))"), "AX PRO: material conta aparelhos e chip");
  w.__imprimiu = 0; clicar(w, d.querySelector('[data-axp]'));
  const fax = d.getElementById("lig-print").textContent;
  ok(w.__imprimiu == 1 && fax.includes("98476-2698") && fax.includes("Cliente Alarme") && fax.includes("Temporizada") && fax.includes("escreva à mão"), "AX PRO: PDF com telefone, cliente, zonas e linha de senha à mão");
  clicar(w, d.querySelector('[data-axs]'));
  ok(w.eval("axpLista().length") >= 1, "AX PRO: salva na lista");
  clicar(w, d.querySelector('[data-axx]'));
  ok(w.eval("S.axp.cliente") === "", "AX PRO: novo projeto limpa");
  w.location.hash = "#mod=axp:lista"; w.eval("abrirAtalho();render();");
  clicar(w, d.querySelector('[data-axo]'));
  ok(w.eval("S.axp.cliente") === "Cliente Alarme", "AX PRO: abre o salvo");
  w.location.hash = "#mod=home:home"; w.eval("abrirAtalho();render();");
  ok(d.querySelector('[data-go="axp:home"]'), "AX PRO: atalho na tela inicial da Bancada");
  { const P = 'Object.assign(axpNovo(),{zonas:[{nome:"Cerca",tipo:"24h",disp:AXP_TRANSM,area:0},{nome:"Porta",tipo:"delay",disp:"Contato magnético",area:0}]})';
    const ps = w.eval('axpPassos(' + P + ')'), sec = ps.find(s => s.t.startsWith("Transmissor sem fio"));
    ok(sec && sec.link === "elc6012:pm1i1wb" && w.eval('axpMateriais(' + P + ')').join(" ").includes("Transmissor DS-PM1-I1-WB") && w.eval('orcItensAxp(' + P + ')').some(x => x.n.startsWith("Transmissor DS-PM1-I1-WB")), "AX PRO: zona com transmissor mostra o DS-PM1-I1-WB, a ligação e o material"); }
  { const ps = w.eval('axpPassos(Object.assign(axpNovo(),{zonas:[{nome:"Porta",tipo:"delay",disp:"Contato magnético",area:0},{nome:"Sala",tipo:"follow",disp:"Infravermelho com câmera (PIRCAM)",area:0}]}))');
    const ap = ps.find(s => s.t.startsWith("Aparelhos de referência")), tx = ap ? ap.itens.map(i => i.p).join(" ") : "";
    ok(ap && tx.includes("DS-PDMC-EG2-WB(B)") && tx.includes("43 mm") && tx.includes("DS-PDPC12P-EG2-WB(B)") && tx.includes("1,8 e 2,4 m") && ap.itens.some(i => i.f === "MC"), "AX PRO: aparelhos de referência com a ficha de cada sensor"); }
  { const ps = w.eval('axpPassos(Object.assign(axpNovo(),{cliente:"Casa X",lan:false,wifi:true,entrada:30,saida:40}))'), tt = ps.map(s => s.t), txt = JSON.stringify(ps);
    ok(tt.some(t => t.startsWith("No celular: criar o local")) && tt.includes("Central só no Wi-Fi (sem cabo)") && tt.some(t => t.startsWith("No celular: passar"))
      && txt.includes("Delay Zone") && txt.includes("Follow Zone") && txt.includes("Entry Delay Time em 30 s") && txt.includes("Exit Delay Time em 40 s") && txt.includes("Casa X") && txt.includes("Panel Fault Check") && txt.includes("Network Settings → Wi-Fi")
      && tt.indexOf("Entrega") === tt.length - 1, "AX PRO: passo a passo no celular com tipo de zona do app, tempos, Wi-Fi e entrega ao cliente");
    ok(w.eval('axpFonteTxt({f:"U 5.1.1",prov:"desenho do ícone"})').includes("provável, confira na tela"), "AX PRO: nome não confirmado aparece como provável"); }
  { const h = w.eval('textoEmPassos("1. Evite metal. 2. Evite o chão. 3. Vertical.")'), q = w.eval('textoEmPassos("Pergunta 1: por quê? Resposta: veja. Pergunta 2: e agora? Resposta: troque.")');
    ok((h.match(/<li>/g) || []).length === 3 && h.includes("<li>Evite metal.</li>") && (q.match(/<p /g) || []).length === 4 && q.includes("<b>Resposta:</b>"), "Texto do manual corrido vira lista numerada e perguntas separadas"); }
  { const ps = w.eval('cipPassos(cipNovo())'), sc = ps.find(s => s.t === "Gravador, pelo celular (Hik-Partner Pro)");
    ok(sc && JSON.stringify(sc).includes("Auto Add") && JSON.stringify(sc).includes("Hand Over by Transferring"), "Câmeras IP: gravador pelo celular com Activate, Auto Add e entrega");
    ok(w.eval('cipFonteTxt({f:"x",prov:"ordem"})').includes("provável, confira na tela"), "Câmeras IP: nome não confirmado aparece como provável"); }
  { const x = w.eval('FAB.intelbras.extras.find(e=>e.t.startsWith("AMT 8000 sem fio"))');
    ok(x && x.passos.length >= 12 && JSON.stringify(x).includes("Enter + 61 + zona") && JSON.stringify(x).includes("Enter + 42 + 01"), "Intelbras: AMT 8000 tecla a tecla com cadastro, zonas e tempos"); }
  { const x = w.eval('FAB.jfl.extras.find(e=>e.t.startsWith("Active 8, 20 e 32"))');
    ok(x && x.passos.length >= 9 && JSON.stringify(x).includes("883") && JSON.stringify(x).includes("ESC por 3 segundos"), "JFL: Active tecla a tecla com zonas, tempos, sem fio e senhas"); }
  { const x = w.eval('FAB.jfl.extras.find(e=>e.t.startsWith("Cerca ECR 18 Plus"))');
    ok(x && x.passos.length >= 9 && JSON.stringify(x).includes("SENSIBIL") && JSON.stringify(x).includes("APRENDER"), "JFL: cerca ECR 18 Plus pelos botões"); }
  { const n = w.eval('novidades().itens.filter(x=>x.ex)'); ok(n.length === 2 && n.every(x => w.eval('!!achaExtra(' + JSON.stringify(x.ex.split(":")[0]) + ',' + JSON.stringify(x.ex.split(":")[1]) + ')')), "Novidades: atalhos para AMT 8000 e JFL abrem o caso certo"); }
  { const ps = w.eval('hvpPassos(Object.assign(hvpNovo(),{facial:true}))'), sf = ps.find(s => s.t === "Reconhecimento facial");
    ok(sf && JSON.stringify(sf).includes("Face Picture") && JSON.stringify(sf).includes("cujo manual não abriu"), "Porteiro IP: facial com cadastro do rosto passo a passo e aviso de modelo"); }
  ok(w.eval('axpPassos(S.axp)[0].t').startsWith("Na visita") && w.eval('cipPassos(cipNovo())[0].t').startsWith("Na visita"), "AX PRO e câmeras: roteiro começa pelas perguntas da visita");

  // ── Projeto de câmeras IP (Hikvision) ──
  w.eval('lsSet("cip_atual",null);S.cip=null;');
  w.location.hash = "#mod=cip:home"; w.eval("abrirAtalho();render();");
  ok(d.getElementById("view").textContent.includes("Projeto de câmeras IP Hikvision") && d.getElementById("view").textContent.includes("Câmeras: 2 de 8"), "Câmeras IP: abre com gravador de 8 canais");
  ok(d.getElementById("view").textContent.includes("Faltou o consumo ou a taxa"), "Câmeras IP: avisa quando usa o consumo e a taxa sugeridos");
  mudar('[data-cic="0:w"]', "6,5"); mudar('[data-cic="0:mbps"]', "4"); mudar('[data-cic="1:w"]', "7"); mudar('[data-cic="1:mbps"]', "6");
  ok(Math.abs(w.eval("cipContas(S.cip).w") - 13.5) < 0.01 && w.eval("cipContas(S.cip).mb") == 10 && !d.getElementById("view").textContent.includes("Faltou o consumo"), "Câmeras IP: soma consumo com vírgula e taxa");
  { const C = w.eval('cipContas({nvr:"k2_8p",hd:1,hdTb:"4",cams:[{nome:"Garagem",w:"18"},{nome:"Fundos",w:"30"},{w:"6,5"}]})');
    const av = w.eval('cipAvisos({nvr:"k2_8p",hd:1,hdTb:"4",cams:[{nome:"Garagem",w:"18"},{nome:"Fundos",w:"30"},{w:"6,5"}]})').map(a => a.p).join(" | ");
    ok(C.precisaAt.join() === "Garagem" && C.passaAt.join() === "Fundos" && av.includes("PoE+ (IEEE 802.3at): Garagem") && av.includes("na ponta: Fundos"), "Câmeras IP: avisa câmera que pede PoE+ e câmera acima do PoE+"); }
  ok(Math.abs(w.eval("cipContas(S.cip).dias") - 2*4e12*0.93/(10e6/8*86400)) < 0.01, "Câmeras IP: dias de gravação pela conta");
  mudar('[data-cic="1:w"]', "80");
  ok(d.getElementById("view").textContent.includes("entrega até 80 W"), "Câmeras IP: avisa PoE acima do limite do gravador");
  mudar('[data-cic="1:w"]', "7");
  mudar('[data-cic="1:mbps"]', "90");
  ok(d.getElementById("view").textContent.includes("banda de entrada do gravador é 80 Mbps"), "Câmeras IP: avisa banda acima do limite");
  mudar('[data-cic="1:mbps"]', "6");
  mudar('[data-cic="1:m"]', "120");
  ok(d.getElementById("view").textContent.includes("acima de 100 m"), "Câmeras IP: avisa cabo acima de 100 m");
  clicar(w, d.querySelector('[data-cin="k1_4p"]'));
  ok(w.eval("S.cip.hd") == 1 && d.getElementById("view").textContent.includes("Câmeras: 2 de 4"), "Câmeras IP: trocar para 4 canais limita a 1 HD");
  clicar(w, d.querySelector('[data-cicn]')); clicar(w, d.querySelector('[data-cicn]'));
  ok(w.eval("S.cip.cams.length") == 4 && d.querySelector('[data-cicn]').disabled, "Câmeras IP: + câmera para no limite de canais");
  clicar(w, d.querySelector('[data-cin="k2_8p"]')); clicar(w, d.querySelector('[data-cicn]'));
  ok(w.eval("S.cip.cams.length") == 5 && d.querySelector('[data-lgr="cam2346g3:amt2018eg"]'), "Câmeras IP: 5 câmeras no de 8 canais e ligação com a central");
  mudar('[data-cii="cliente"]', "Cliente Camera");
  w.__imprimiu = 0; clicar(w, d.querySelector('[data-cip]'));
  const fcx = d.getElementById("lig-print").textContent;
  ok(w.__imprimiu == 1 && fcx.includes("98476-2698") && fcx.includes("Cliente Camera") && fcx.includes("DS-7608NXI-K2/8P") && fcx.includes("escreva à mão"), "Câmeras IP: PDF com telefone, cliente, gravador e linha de senha");
  clicar(w, d.querySelector('[data-cis]'));
  clicar(w, d.querySelector('[data-cix]'));
  w.location.hash = "#mod=cip:lista"; w.eval("abrirAtalho();render();");
  clicar(w, d.querySelector('[data-cio]'));
  ok(w.eval("S.cip.cliente") === "Cliente Camera", "Câmeras IP: abre o salvo");
  w.location.hash = "#mod=home:home"; w.eval("abrirAtalho();render();");
  w.location.hash = "#mod=cip:home"; w.eval("abrirAtalho();render();");
  clicar(w, d.querySelector('[data-cipdiag="dvr"]'));
  ok(w.eval("S.mod") == "dvr" && w.eval("S.tela") == "diag" && w.eval("!!S.no"), "Câmeras IP: abre o diagnóstico do gravador");
  w.location.hash = "#mod=axp:home"; w.eval("abrirAtalho();render();");
  clicar(w, d.querySelector('#view [data-arv="hik"]'));
  ok(w.eval("S.mod") == "alarme", "AX PRO: abre o diagnóstico do AX PRO");
  w.location.hash = "#mod=home:home"; w.eval("abrirAtalho();render();");
  ok(d.querySelector('[data-go="cip:home"]'), "Câmeras IP: atalho na tela inicial da Bancada");
  { const tx = p => w.eval('cipPassos(' + p + ').map(s=>s.itens.map(i=>i.p).join(" ")).join(" ")');
    ok(tx('Object.assign(cipNovo(),{nvr:"i2_8p"})').includes("não faz análise de imagem") && !tx('Object.assign(cipNovo(),{nvr:"i2_8p"})').includes("Comparação de rosto")
      && tx('Object.assign(cipNovo(),{nvr:"k2_8p"})').includes("Comparação de rosto") && w.eval('cipContas(Object.assign(cipNovo(),{nvr:"i2_8p"})).N.poeW') === 120, "Câmeras IP: gravador I2 sem análise de imagem e com 120 W de PoE"); }
  { // Modelo da câmera na lista preenche o consumo pela ficha oficial e entra no material.
    w.eval('S.cip=cipNovo();S.cip.nvr="k2_8p";S.cip.cams=[{nome:"Frente"},{nome:"Fundos"},{nome:"Lado"}];');
    w.location.hash = "#mod=cip:home"; w.eval("abrirAtalho();render();");
    const sel = i => d.querySelector('[data-cicmod="' + i + '"]');
    sel(0).value = "2346g3"; sel(0).dispatchEvent(new w.Event("change", { bubbles: true }));
    sel(1).value = "1123g3"; sel(1).dispatchEvent(new w.Event("change", { bubbles: true }));
    sel(2).value = "1123g3"; sel(2).dispatchEvent(new w.Event("change", { bubbles: true }));
    const mat = w.eval("cipMateriais(S.cip)").join(" | ");
    ok(w.eval("S.cip.cams[0].w") === "18" && w.eval("S.cip.cams[1].w") === "7,5" && mat.includes("2 câmera(s) IP DS-2CD1123G3-LIU") && mat.includes("1 câmera(s) IP DS-2CD2346G3-IZS2UY/SL")
      && d.getElementById("view").textContent.includes("PoE+ (IEEE 802.3at): Frente") && d.getElementById("view").textContent.includes("14/05/2026"), "Câmeras IP: modelo da lista preenche o consumo da ficha e agrupa o material"); }
  { // Relatório de entrega a partir do projeto: cliente, material e testes, tudo desmarcado.
    w.eval('RFOTOS=[{src:"x",leg:"",capa:true}];S.hvp=hvpNovo();S.hvp.cliente="Cliente Rel";S.hvp.endereco="Rua A, 1";');
    w.location.hash = "#mod=hvp:home"; w.eval("abrirAtalho();render();");
    clicar(w, d.querySelector('[data-relproj="hvp"]'));
    const ck = w.eval("RELF.checklist.map(c=>c.item)");
    ok(w.eval("S.tela") === "relForm" && w.eval("RELF.cliente") === "Cliente Rel" && d.getElementById("rl_endereco").value === "Rua A, 1"
      && ck.some(t => t.startsWith("Instalado: 1 × Monitor DS-KH6320")) && ck.some(t => t.startsWith("Chame do módulo externo")) && ck.includes(w.eval("CHECKLIST_PADRAO[0]"))
      && w.eval("RELF.checklist.every(c=>!c.ok)") && w.eval("RFOTOS.length") === 0, "Relatório: abre do projeto de porteiro com cliente, material e testes, sem fotos de outro relatório");
    { w.eval('S.hvp.wifi=true;S.hvp.rede="192.168.0";'); w.location.hash = "#mod=hvp:home"; w.eval("abrirAtalho();render();"); clicar(w, d.querySelector('[data-relproj="hvp"]'));
      ok(w.eval("RELF.rede.length") === 2 && w.eval("RELF.rede[1].wifi") !== "" && d.getElementById("rl_rc_1").value === w.eval("RELF.rede[1].cabo") && w.eval("RELF.redeGw") === "192.168.0.1",
        "Relatório: endereços na rede vêm do projeto, com IP do cabo e do Wi-Fi");
      d.getElementById("rl_rc_1").value = "192.168.0.51"; clicar(w, d.querySelector('[data-relrede="add"]'));
      d.getElementById("rl_ra_2").value = "Ponto de acesso"; d.getElementById("rl_rc_2").value = "192.168.0.48";
      w.__imprimiu = 0; clicar(w, d.querySelector("[data-relpdf]"));
      const fr = d.getElementById("lig-print").textContent;
      ok(w.__imprimiu == 1 && fr.includes("Endereços na rede") && fr.includes("192.168.0.51") && fr.includes("Ponto de acesso") && fr.includes("IP do Wi-Fi") && fr.includes("escrita à mão"),
        "Relatório: PDF com a tabela de rede corrigida e a linha da senha em branco");
      w.eval('S.hvp.wifi=false;'); }
    w.eval('S.axp=axpNovo();'); w.location.hash = "#mod=axp:home"; w.eval("abrirAtalho();render();"); clicar(w, d.querySelector('[data-relproj="axp"]'));
    const ck2 = w.eval("RELF.checklist.map(c=>c.item)");
    w.eval('S.cip=cipNovo();S.cip.cams=[{nome:"A"}];'); w.location.hash = "#mod=cip:home"; w.eval("abrirAtalho();render();"); clicar(w, d.querySelector('[data-relproj="cip"]'));
    const ck3 = w.eval("RELF.checklist.map(c=>c.item)");
    ok(ck2.some(t => t.includes("Central AX PRO")) && !ck2.some(t => /senhas à mão/.test(t)) && ck3.some(t => t.startsWith("Instalado: 1 × Gravador")) && ck3.includes("HD reconhecido pelo gravador e gravando"), "Relatório: abre do AX PRO e das câmeras"); }
    // PDF do relatório no modelo Relatório 01: material numa tabela, testes noutra, termo no fim.
    w.eval('RELF.checklist[0].ok=true; RFOTOS=[{src:"data:image/png;base64,AAAA",leg:"Gravador",capa:true}];');
    w.__imprimiu = 0; clicar(w, d.querySelector('[data-relpdf]'));
    const pf = d.getElementById("lig-print").textContent.replace(/\s+/g, " ");
    ok(w.__imprimiu === 1 && pf.includes("Relatório de entrega") && pf.includes("Sistema instalado") && pf.includes("Gravador DS-7608NXI-K2/8P") && pf.includes("Testes e conferências na entrega")
      && pf.includes("Foto 1 · Gravador") && pf.includes("Termo de entrega") && d.querySelectorAll("#lig-print .rg-s h2").length >= 4, "Relatório: PDF no modelo Relatório 01 com material, testes, fotos e termo");
    w.eval('RFOTOS=[];');
  { w.eval('S.orcItens=[];S.pFam="amt8000";S.pComp=["cerca","pgm"];S.mod="proj";S.tela="resultado";render();');
    clicar(w, d.querySelector('[data-orcmat="proj"]'));
    const nm = w.eval("S.orcItens.map(x=>x.nome)");
    ok(w.eval("S.tela") === "orcamento" && nm.includes("Central Intelbras AMT 8000 (sem fio)") && nm.includes("Transmissor universal TX 8000") && nm.includes("Atuador sem fio PGM 8000"), "Projeto: material do montador vai para o orçamento");
    w.eval('S.orcItens=[];lsSet("orc_rascunho",[]);S.orcAviso=null;'); }
  { const falta = w.eval('FAMILIAS.flatMap(f=>COMPONENTES.map(c=>f.id+"__"+c.id)).filter(k=>!INTEG[k]||!VIAB[INTEG[k].v])');
    ok(falta.length === 0 && w.eval('FAMILIAS.some(f=>f.id==="amt8000")'), "Projeto: toda central tem ficha para todo periférico (faltam: " + falta.join(", ") + ")"); }
  { w.eval('lsSet("nov_visto","");'); w.location.hash = "#mod=home:home"; w.eval("abrirAtalho();render();");
    const goN = [...d.querySelectorAll("#view [data-go]")].filter(b => /Novidades/.test(b.closest(".block") ? b.closest(".block").textContent : "")).map(b => b.getAttribute("data-go"));
    const temN = d.getElementById("view").textContent.includes("Novidades de");
    clicar(w, d.querySelector('[data-novok]'));
    ok(temN && goN.length >= 5 && !d.getElementById("view").textContent.includes("Novidades de"), "Início: novidades aparecem e somem no Já vi");
    goN.forEach(g => { w.location.hash = "#mod=" + g; w.eval("abrirAtalho();render();"); });
    ok(goN.every(g => /^(eu|hikp|hvp|axp|cip|proj):/.test(g)), "Início: novidades levam a telas que existem"); }
  { const av = o => w.eval('refAvaliar("' + o + '",{central:"amt8000",com:"nenhuma",dvr:"mhdx1100",vp:"iv7010",cerca:"sim",net:"boa"})');
    const tx = r => (r.t + " " + r.passos.join(" ") + " " + r.mat.join(" "));
    ok(tx(av("o_cerca")).includes("TX 8000") && tx(av("o_portao")).includes("PGM 8000") && tx(av("o_intrusao")).includes("Multi-box") && !/zona com fio livre|ENTER \+ 50/.test(["o_cerca","o_portao","o_intrusao","o_vpalarme","o_camalarme"].map(o => tx(av(o))).join(" ")),
      "Reforma: AMT 8000 sem fio usa TX 8000 e PGM 8000, sem falar de zona com fio"); }
  { w.location.hash = "#mod=casos:home"; w.eval("abrirAtalho();render();");
    const cards = [...d.querySelectorAll('#view [data-go^="casos:"]')];
    ok(cards.length === 3, "Casos de campo: três casos na lista");
    clicar(w, d.querySelector('[data-go="casos:fechadura"]'));
    const tx = d.getElementById("view").textContent;
    ok(tx.includes("1N4007") && tx.includes("30 Vcc e 2 A") && !!d.querySelector("#view svg") && tx.includes("sugestão da Giba"), "Casos de campo: fechadura com diodo, limite do relé e desenho");
    clicar(w, d.querySelector('[data-go="casos:home"]')); clicar(w, d.querySelector('[data-go="casos:toque"]'));
    ok(d.getElementById("view").textContent.includes("15 a 60 segundos"), "Casos de campo: tempo de toque pelo manual");
    w.location.hash = "#mod=hikp:home"; w.eval("abrirAtalho();render();");
    ok(!!d.querySelector('#view [data-go="casos:home"]'), "Hikvision: índice leva aos casos de campo"); }
  { // Material do projeto de câmeras vai para o orçamento, com preço de Meus preços quando o nome bate.
    w.eval('S.orcItens=[];lsSet("orc_rascunho",[]);PRECOS.itens=[{nome:"câmera ip",preco:350},{nome:"Conector RJ-45",preco:2.5}];');
    w.eval('S.cip=cipNovo();S.cip.nvr="k1_4p";S.cip.hd=1;S.cip.hdTb="2";S.cip.cams=[{nome:"Frente",m:"40"},{nome:"Fundos",m:"60"}];');
    w.location.hash = "#mod=cip:home"; w.eval("abrirAtalho();render();");
    clicar(w, d.querySelector('[data-orcmat="cip"]'));
    const it = w.eval("JSON.parse(JSON.stringify(S.orcItens))"), ach = n => it.find(x => x.nome.startsWith(n)) || {};
    ok(w.eval("S.tela") === "orcamento" && ach("Gravador DS-7604NXI-K1/4P").qtd === 1 && ach("Câmera IP").preco === 350 && ach("Câmera IP").qtd === 2
      && ach("Conector RJ-45").qtd === 4 && ach("Conector RJ-45").preco === 2.5 && ach("Cabo de rede").qtd === 110 && ach("HD 2 TB").preco === 0,
      "Orçamento: material das câmeras entra com quantidade e preço de Meus preços");
    ok(d.getElementById("view").textContent.includes("ficaram sem preço"), "Orçamento: avisa os itens sem preço");
    { const inp0 = d.querySelector('[data-orcpr="1"]'); inp0.value = "690"; inp0.dispatchEvent(new w.Event("change", { bubbles: true }));
      w.location.hash = "#mod=cip:home"; w.eval("abrirAtalho();render();"); clicar(w, d.querySelector('[data-orcmat="cip"]'));
      const it2 = w.eval("JSON.parse(JSON.stringify(S.orcItens))"), a2 = n => it2.find(x => x.nome.startsWith(n)) || {};
      ok(a2("Câmera IP").qtd === 2 && a2("HD 2 TB").preco === 690 && it2.length === it.length, "Orçamento: levar o mesmo projeto de novo não dobra e guarda o preço digitado"); }
    const inp = d.querySelector('[data-orcpr="0"]'); inp.value = "1.290,50"; inp.dispatchEvent(new w.Event("change", { bubbles: true }));
    ok(Math.abs(w.eval("S.orcItens[0].preco") - 1290.5) < 0.001 && w.eval('lsGet("orc_rascunho")[0].preco') === 1290.5, "Orçamento: preço digitado na linha com vírgula");
    { const nome = w.eval("S.orcItens[0].nome"); clicar(w, d.querySelector('[data-orcguarda="0"]'));
      ok(w.eval('lsGet("precos").itens').some(x => x.nome === nome && Math.abs(x.preco - 1290.5) < 0.001) && !d.querySelector('[data-orcguarda="0"]'), "Orçamento: guardar o preço da linha em Meus preços"); }
    w.eval('S.hvp=hvpNovo();'); w.location.hash = "#mod=hvp:home"; w.eval("abrirAtalho();render();"); clicar(w, d.querySelector('[data-orcmat="hvp"]'));
    w.eval('S.axp=axpNovo();'); w.location.hash = "#mod=axp:home"; w.eval("abrirAtalho();render();"); clicar(w, d.querySelector('[data-orcmat="axp"]'));
    const n2 = w.eval("S.orcItens.map(x=>x.nome)");
    ok(n2.some(x => x.startsWith("Monitor DS-KH6320")) && n2.includes("Central AX PRO DS-PWA96-M-WB") && w.eval("S.orcItens.every(x=>x.qtd>0)"), "Orçamento: material do porteiro e do AX PRO também entra");
    // PDF para o cliente: margem embutida em cada linha, total pela soma das linhas.
    w.eval('S.orcItens=[{nome:"Câmera IP",preco:100,qtd:3},{nome:"HD 2 TB",preco:0,qtd:1}];ORC.margem=15;ORC.horas=2;PRECOS.horaValor=80;lsSet("orc_cliente","Cliente Teste");');
    w.location.hash = "#mod=eu:orcamento"; w.eval("abrirAtalho();render();");
    w.__imprimiu = 0; clicar(w, d.querySelector('[data-orcpdf]'));
    const fo = d.getElementById("lig-print").textContent.replace(/\s+/g, " ");
    ok(w.__imprimiu === 1 && fo.includes("Cliente Teste") && fo.includes("R$ 115,00") && fo.includes("R$ 345,00") && fo.includes("Mão de obra (2 h)") && fo.includes("R$ 184,00")
      && fo.includes("R$ 529,00") && fo.includes("a combinar") && !/margem/i.test(fo), "Orçamento: PDF para o cliente com margem dentro do preço e sem mostrar margem");
    w.location.hash = "#mod=eu:precos"; w.eval("abrirAtalho();render();");
    d.getElementById("pr_validade").value = "15 dias"; d.getElementById("pr_pagamento").value = "50% na aprovação e 50% na entrega";
    clicar(w, d.querySelector('[data-prcond]'));
    const fo2 = w.eval("orcFolha()").replace(/\s+/g, " ");
    ok(w.eval('lsGet("precos").validade') === 15 && fo2.includes("Validade deste orçamento: 15 dias") && fo2.includes("50% na aprovação e 50% na entrega"), "Orçamento: validade e pagamento de Meus preços saem no PDF");
    w.eval('PRECOS.validade=0;PRECOS.pagamento="";salvarPRECOS();');
    w.eval('ORC.margem=0;ORC.horas=0;PRECOS.horaValor=0;lsSet("orc_cliente","");');
    w.eval('S.orcItens=[];lsSet("orc_rascunho",[]);PRECOS.itens=[];S.orcAviso=null;'); }
  // Backup leva os projetos Hikvision
  w.eval('baixar=(n,c)=>{window.__bk=c;}');
  w.location.hash = "#mod=eu:backup"; w.eval("abrirAtalho();render();");
  ok(d.getElementById("view").textContent.includes("de alarme AX PRO"), "Backup: mostra quantos projetos Hikvision tem");
  clicar(w, d.querySelector('[data-bkexport]'));
  const bk = JSON.parse(w.__bk || "{}");
  ok(Array.isArray(bk.porteiros) && bk.alarmesAxpro.length >= 1 && bk.cameras.length >= 1, "Backup: exportar leva porteiro, alarme e câmeras");
  w.eval('lsSet("axp_lista",[]);lsSet("cip_lista",[]);');
  ok(bk.orcamento && Array.isArray(bk.orcamento.itens), "Backup: exportar leva o orçamento em andamento");
  bk.orcamento = { itens: [{ nome: "Câmera IP", preco: 350, qtd: 2 }, "lixo", { nome: "", preco: 1, qtd: 1 }, { nome: "Cabo", preco: -5, qtd: 0 }], cliente: "Cliente Bk" };
  bk.cameras.push({id:"x",cams:[null,{nome:"ok"}]}); bk.alarmesAxpro.push("lixo");
  w.confirm = () => true; w.alert = () => {};
  const inp = d.getElementById("bk_file");
  Object.defineProperty(inp, "files", { value: [new w.File([JSON.stringify(bk)], "bk.json", { type: "application/json" })] });
  clicar(w, d.querySelector('[data-bkimport]'));
  pend.push(new Promise(r => setTimeout(() => {
    ok(JSON.stringify(w.eval("S.orcItens")) === JSON.stringify([{ nome: "Câmera IP", preco: 350, qtd: 2 }, { nome: "Cabo", preco: 0, qtd: 1 }]) && w.eval('lsGet("orc_cliente")') === "Cliente Bk", "Backup: importar devolve o orçamento e limpa item estragado");
    ok(w.eval("axpLista().length") == bk.alarmesAxpro.length - 1 && w.eval("cipLista().length") == bk.cameras.length && w.eval('cipLista().find(x=>x.id==="x").cams.length') == 1, "Backup: importar devolve os projetos Hikvision e descarta item estragado");
    r(); }, 400)));
  w.location.hash = "#mod=eu:home"; w.eval("abrirAtalho();render();");
  ok(d.querySelector('#view [data-go="hikp:home"]'), "Minha bancada: atalho para os projetos Hikvision");
  // Botões que estavam fora da lista do clique (Minha bancada, Reforma, Automação etc.)
  [["eu:home",'[data-eu="backup"]',"eu","backup"],["eu:home",'[data-eu="orcamento"]',"eu","orcamento"],["eu:home",'[data-eu="relLista"]',"eu","relLista"]].forEach(([h,sel,m,t]) => {
    w.location.hash = "#mod=" + h; w.eval("abrirAtalho();render();");
    clicar(w, d.querySelector(sel));
    ok(w.eval("S.mod") == m && w.eval("S.tela") == t, "Clique responde: " + sel);
  });
  w.location.hash = "#mod=eu:relLista"; w.eval("abrirAtalho();render();");
  clicar(w, d.querySelector('[data-relnovo]'));
  w.eval('RELF.assinaturaData="data:image/png;base64,xx"');
  w.eval("ligaAssinatura()");
  if (d.querySelector('[data-sigclear]')) clicar(w, d.querySelector('[data-sigclear]'));
  ok(w.eval("S.tela") == "relForm" && w.eval("RELF.assinaturaData") === "", "Relatório: Limpar assinatura apaga a assinatura");
  w.eval('baixar=(n,c)=>{window.__relNome=n;window.__relHtml=c;}');
  const nrel = w.eval("RELAT.length");
  const cli = d.querySelector('#view input[id*="cliente"], #view input[placeholder="Nome do cliente"]');
  if (cli) { cli.value = "Cliente Rel"; cli.dispatchEvent(new w.Event("input", { bubbles: true })); cli.dispatchEvent(new w.Event("change", { bubbles: true })); }
  clicar(w, d.querySelector('[data-relgerar]'));
  ok(w.eval("RELAT.length") == nrel + 1 && /^relatorio-.*\.html$/.test(w.__relNome || "") && (w.__relHtml || "").length > 500 && w.eval("S.tela") == "relLista", "Relatório: Gerar e baixar salva e baixa o HTML");
  // Meus preços e Orçamento (telas que voltaram a responder em 28/12)
  ok(w.eval('[numBR("2,50"),numBR("1.200,50"),numBR("1.200"),numBR("R$ 35"),numBR("35.5"),numBR("abc")].join("|")') == "2.5|1200.5|1200|35|35.5|0", "Número digitado com vírgula vira número certo");
  w.eval('PRECOS={itens:[],horaValor:0};S.orcItens=[];ORC.horas=0;ORC.margem=0;');
  w.location.hash = "#mod=eu:precos"; w.eval("abrirAtalho();render();");
  d.getElementById("pr_hora").value = "80,00"; clicar(w, d.querySelector('[data-prhora]'));
  d.getElementById("pr_nome").value = "Sensor infravermelho"; d.getElementById("pr_preco").value = "89,90"; clicar(w, d.querySelector('[data-pradd]'));
  ok(w.eval("PRECOS.horaValor") == 80 && w.eval("PRECOS.itens.length") == 1 && w.eval("PRECOS.itens[0].preco") == 89.9, "Meus preços: aceita valor com vírgula");
  clicar(w, d.querySelector('[data-eu="orcamento"]'));
  clicar(w, d.querySelector('[data-orcuse="0"]')); clicar(w, d.querySelector('[data-orcmais="0"]'));
  w.eval('baixar=(n,c)=>{window.__orcNome=n;window.__orcTxt=c;}');
  clicar(w, d.querySelector('[data-orcbaixar]'));
  ok(w.eval("S.orcItens[0].qtd") == 2 && /TOTAL: R\$ 179,80/.test(w.__orcTxt || ""), "Orçamento: soma itens e baixa o arquivo com o total");
  { const src = d.documentElement.innerHTML; const m = src.match(/closest\("\[data-nor\][\s\S]*?\);/);
    const sel = new Set((m ? m[0] : "").match(/data-[a-z0-9-]+/g) || []);
    const i0 = src.indexOf(m ? m[0] : "@@"), corpo = src.slice(i0, src.indexOf("\n});", i0));
    const usados = new Set([...corpo.matchAll(/(?:else )?if\(d\.([a-z0-9]+)\b/g)].map(x => "data-" + x[1]));
    const fora = [...usados].filter(a => !sel.has(a) && src.includes(a + "="));
    ok(fora.length == 0, "Todo botão tratado no clique principal está na lista: faltam " + fora.join(", ")); }
  w.location.hash = "#mod=home:home"; w.eval("abrirAtalho();render();");
  // ── Hikvision: o que dá para fazer ──
  w.location.hash = "#mod=hikp:home"; w.eval("abrirAtalho();render();");
  ok(d.getElementById("view").textContent.includes("Hikvision: o que dá para fazer") && d.querySelectorAll("#view [data-lgr]").length >= 6, "Hikvision: índice lista as ligações com Hikvision");
  ok(["hvp:home","axp:home","cip:home","camal:home","man:home"].every(g => d.querySelector('#view [data-go="' + g + '"]')) && d.querySelector('#view [data-fab="hikvision"]'), "Hikvision: índice leva aos projetos, câmera como alarme, manuais e instalação");
  clicar(w, d.querySelector('[data-hikp="elev"]'));
  ok(w.eval("S.mod") == "cam" && w.eval("S.tela") == "ficha" && d.getElementById("view").textContent.includes("DS-3WF0BC"), "Hikvision: abre a ficha da ponte do elevador");
  w.location.hash = "#mod=hikp:home"; w.eval("abrirAtalho();render();");
  clicar(w, d.querySelector('#view [data-lgr]'));
  ok(w.eval("S.mod") == "lig" && w.eval("S.lig.a") && w.eval("S.lig.b"), "Hikvision: ligação abre em Ligar dois aparelhos");
  w.eval('lsSet("cip_lista",[cipNovo()])'); w.location.hash = "#mod=hikp:home"; w.eval("abrirAtalho();render();");
  clicar(w, d.querySelector('#view [data-go="cip:lista"]'));
  ok(w.eval("S.mod") == "cip" && w.eval("S.tela") == "lista", "Hikvision: atalho para os projetos de câmeras salvos");
  w.location.hash = "#mod=home:home"; w.eval("abrirAtalho();render();");
  ok(d.querySelector('[data-go="hikp:home"]'), "Hikvision: atalho na tela inicial da Bancada");
  ok(erros.length == 0, "Porteiro IP sem erro de script:\n  " + erros.slice(0, 3).join("\n  "));
  // ── Manuais oficiais ──
  w.location.hash = "#mod=man:home"; w.eval("S.busca='';abrirAtalho();render();");
  const links = [...d.querySelectorAll('a.card[href]')].map(a => a.getAttribute("href"));
  ok(links.length >= 30 && links.every(u => /^https:\/\/(www\.hikvision\.com|assets\.hikvision\.com|us-legacy\.hikvision\.com|pinfo\.hikvision\.com|enpinfo\.hikvision\.com|backend\.intelbras\.com|cs\.ind\.br)\//.test(u)), "Manuais: todos os links são de site oficial (" + links.length + ")");
  const sc = d.getElementById("sc"); sc.value = "elevador"; sc.dispatchEvent(new w.Event("input", { bubbles: true }));
  ok(d.querySelectorAll('a.card[href]').length == 2 && d.body.textContent.includes("DS-3WF0BC-2NT"), "Manuais: busca filtra");
  ok(erros.length == 0, "Manuais sem erro de script:\n  " + erros.slice(0, 3).join("\n  "));
}

// Links do diagnóstico para a Bancada: todo "mod=" tem que ser um módulo que a Bancada desenha.
{ const con = fs.readFileSync(path.join(RAIZ, "consulta.html"), "utf8"), idx = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
  const mods = new Set([...con.matchAll(/S\.mod===?"(\w+)"/g)].map(m => m[1]));
  const usados = [...new Set([...idx.matchAll(/consulta\.html#mod=(\w+):/g)].map(m => m[1]))];
  const ruins = usados.filter(m => !mods.has(m));
  ok(usados.length > 3 && ruins.length == 0, "Diagnóstico: link para módulo que não existe na Bancada: " + ruins.join(", ")); }

Promise.all(pend).then(() => {
  if (falhas) { console.log(falhas + " falha(s)"); process.exit(1); }
  console.log("tudo certo");
});
