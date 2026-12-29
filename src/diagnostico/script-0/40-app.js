function isFlat(){return !!FLAT[curModelId()];}
function isList(){return curModelId()=="axpro"||isFlat();}
function C(){return curModelId()=="axpro"?CATS_AX:isFlat()?FLAT[curModelId()].cats:CATS;}
function labelsOf(c){return (curModelId()=="amt4010"&&c==3)?BUS4010:C()[c].labels;}

function detail(cat,k){
  if(curModelId()=="axpro")return CATS_AX[cat].det[k];
  if(isFlat())return FLAT[curModelId()].cats[cat].det[k];
  const d=detailBase(cat,k);
  if(curModelId()=="amt3010"&&d)return detail3010(cat,k,d);
  if(curModelId()=="amt4010")return detail4010(cat,k,d);
  if(curModelId()!="amt2018eg"||!d)return d;
  const x=JSON.parse(JSON.stringify(d));
  if(cat==4&&k==4){
    x.m=x.m.concat(["LED2 (ETH) na placa: 1 flash = conectado ao IP1, 2 flashes = IP2, piscando 0,5 s = não conectado","LED3 (GPRS) na placa: apagado = módulo GPRS sem comunicação com a central; piscando 0,5 s = sinal baixo ou antena desconectada","Status das conexões no XAT 2000 LCD: segure a tecla 9 por 2 s (Eth e GPRS, IP1 e IP2)","Nível de sinal GSM no XAT 2000 LCD: segure Anular por 2 s (escala de 1 a 10)"]);
    x.s=x.s.concat(["Ethernet: conferir cabo de rede, IP da central e servidores IP1/IP2 programados","GPRS (só EG): conferir chip, antena e LEDs LD1/LD2 (chip em uso) e LD3 (rede da operadora) na placa expansora"]);
  }
  if(cat==5)x.m=x.m.concat(["Na AMT 2018 E/EG: tecla 3 vale para as zonas 25 a 30 e tecla 5 para as zonas 41 a 48"]);
  return x;
}
function detail4010(cat,k,d){
  const AB=["Barramento A-B: cabo par trançado blindado 22–24 AWG, até 1 km, ligação em cascata, sem dividir conduíte com rede elétrica","Fios A e B invertidos","Jumper de casamento de impedância fechado só no último dispositivo do barramento","Fonte do dispositivo a no máximo 50 cm dele (12–15 VDC)","Endereço (jumper) repetido com outro dispositivo do mesmo tipo","Com a central desligada: A–B ≈ 120 Ω; A–GND e B–GND ≈ 2,5 kΩ (aba Testes)"];
  const TEST=["Teste de dispositivos: Enter + 59 + 0 + Enter (quadrado marcado = reconhecido)","Ligar o dispositivo direto na central (barramento e alimentação) para separar defeito de cabeamento","Varredura manual do barramento (versão 3.80 ou maior): Enter + 37 + Enter"];
  if(cat==3){
    const n=BUS4010[k]||("Dispositivo "+k);
    const idx=k<=4?k+4:k<=8?k+4:k+4;
    let m=AB.slice(),s=TEST.slice();
    if(k<=4){m=m.concat(["Receptor no A-B: jumper JP5 na posição A-B e habilitado em Enter + 517 (teclas 5 a 8)","Ao acionar um sensor, o LED do receptor deve piscar"]);}
    if(k>=5&&k<=8){s=s.concat(["Não aciona PGM: conferir a programação da PGM do expansor"]);}
    if(k>=9){s=s.concat(["Desde a versão 5.0 a central acusa falha do XEZ com cerca de 75% de falha de comunicação (antes, só com falha total): cabo, ruído e topologia passam a aparecer","Travamento, tamper/curto falso nas zonas ou disparo falso com oscilação de alimentação: atualizar o firmware do XEZ"]);}
    s=s.concat(["Dispositivo removido de vez: Enter + Anular + Enter"]);
    return {t:"Problema no "+n,sev:"warn",m:m,s:s,r:"guia unificado 4.10, 4.25 e 4.37 (índice "+idx+" no buffer de eventos); tutoriais Barramento A-B e Medidas do barramento A-B"};
  }
  const x=JSON.parse(JSON.stringify(d));
  if(cat==2&&k<=4){
    x.m=["No T1/T2: tensão no teclado 9–16 V, cabo 4 × 26 AWG até 100 m e até 10 Ω","No A-B (só XAT 4000 LCD): jumper JPR3 aberto, cabo de 6 vias no CN4 e teclado habilitado em Enter + 517 (teclas 1 a 4)"].concat(AB.slice(0,5));
    x.s=["Teclado apagado: falta de alimentação ou cabeamento","Teclado reiniciando (piscando): A e B invertidos, cabo inadequado ou central acessada pelo AMT Remoto","Teclado bloqueado: outro teclado em programação ou acesso remoto em andamento"].concat(TEST.slice(0,2));
  }
  if(cat==1)x.s=x.s.map(t=>t.replace("cabo de 4 vias fonte ↔ placa (J4)","conector da fonte chaveada na placa").replace("cabo de 4 vias","conector da fonte"));
  if(cat==1&&k==5)x.m=["Tensão na AUX com as cargas ligadas (fonte 14,5 VDC)","Corrente máxima da AUX: 1,2 A (datasheet); com ajuste de corrente, o limite segue a tabela do Enter + 56 (0,5 a 1,0 A)"];
  if(cat==4&&k==4){
    x.m=["Ethernet: IP local (segure a tecla 3 por 3 s), cabo de rede e servidores IP1/IP2","GPRS: chip habilitado (Enter + 832 + Enter, tecla 1 ou 2) e prioridade de comunicação (ex.: só GPRS = Enter + 191 + Enter)","Login, senha e APN da operadora (Enter + 8221 / 8231 / 8241 para o chip 1)","Nível de sinal: segure a tecla Anular (fora da programação)","Cobertura 2G no local: o módulo só trabalha em 2G (teste o chip num celular em modo só 2G)","Versão da central: segure a tecla 1 por 3 s"];
    x.s=["APN: TIM tim.br · Claro claro.com.br · Vivo zap.vivo.com.br · Oi gprs.oi.com.br","DNS do GPRS: Enter + 8281 + 008.008.008.008 + Enter (usa o DNS da operadora)","Sinal ruim: tempo de espera da conexão GPRS 90 s ou mais (Enter + 820 + 090 + Enter)","Sem sinal: desligar rede e bateria, religar e medir de novo; testar chip de outra operadora","Chip e cobertura bons e sem conexão: atualizar o firmware da central (bootloader)","Eventos de falha de link: 1 361 (Ethernet) e 1 360 (GPRS)"];
    x.r="guia unificado 2, 4.31 e 4.32; tutorial Resolvendo problemas com a conexão GPRS";
  }
  if(cat==5)x.s=x.s.filter(t=>!/Enter 51 2/.test(t));
  return x;
}
function detail3010(cat,k,d){
  const x=JSON.parse(JSON.stringify(d));
  const AJ="Ajuste de corrente (Enter + 56 + ajuste + Enter): 0 = sirene 1,0 A / AUX 0,5 A · 1 = 1,0 / 1,0 A · 2 = 1,3 / 0,7 A · 3 = 1,5 / 0,5 A";
  if(cat==1&&k==1){
    x.m=["Tensão AC nos bornes de alimentação da central: 16,5 VAC (secundário do transformador)","Primário do transformador: tensão da rede, disjuntor e tomada","Transformador recomendado: 16,5 VAC / 2,0 A","Aterramento ligado no terminal de terra da central"];
    x.s=["Sem 16,5 VAC com a rede presente: transformador com defeito (medir primário e secundário)","Secundário normal e a central acusa falta de rede: conferir bornes e a placa","Tempo para gerar o evento de falha de AC: Enter + 48 + XX + Enter (01–99 min)"];
  }
  if(cat==1&&k==5){
    x.m=["Tensão na AUX com as cargas ligadas (nominal 12 VDC)","Corrente total da AUX dentro do ajuste programado",AJ];
    x.s=["Somar o consumo das cargas da AUX e comparar com o ajuste","Aumentar o ajuste da AUX se a sirene permitir, ou reduzir as cargas","Tensão caindo: desligar as cargas uma a uma (não o teclado) até achar a que está em curto","Com a central ativada, esta falha dispara a sirene (Enter 51 5, tecla 1)"];
  }
  if(cat==1&&k==4)x.s=x.s.map(t=>t.replace("(cabo de 4 vias, sujeira ou placa)","(sujeira, conectores ou placa)"));
  if(cat==4&&(k==1||k==2)){
    x.m=x.m.concat(["Corrente da sirene dentro do ajuste programado. "+AJ]);
    x.s=x.s.map(t=>t.replace("Instalar o resistor de 2K2 Ω na sirene","Instalar o resistor de 2K2 Ω (vem com a central) junto da sirene"));
  }
  return x;
}
function detailBase(cat,k){
  const c=C()[cat];
  if(c.det[k]) return c.det[k];
  if(cat==2){
    const n="0"+(k>4?k-4:k);
    if(k<=4) return {t:"Problema no teclado "+n,sev:"warn",
      m:["Tensão no teclado, entre o fio vermelho (+) e o preto (−): 9 a 16 Vdc","Barramento T1 (verde) e T2 (amarelo): até 100 m, cabo 4 × 26 AWG ou maior, resistência total até 10 Ω","Endereço (jumper) do teclado "+n+": não pode repetir o de outro teclado","Emendas oxidadas ou soltas"],
      s:["Refazer as conexões do teclado","Tensão abaixo de 9 V: verificar a AUX e a queda no cabo","Corrigir o jumper de endereço","Teclado removido de vez: limpar a indicação com Enter + Anular + Enter"],r:"itens 4.4 e 5.21; Guia XAT 3000 LED/2000/4000 LCD; Manual XAT 2000 LCD"};
    return {t:"Tamper do teclado "+n,sev:"warn",
      m:["Tampa do teclado aberta ou mal encaixada","Fixação do teclado na parede"],
      s:["Fechar e fixar o teclado corretamente"],r:"item 4.4"};
  }
  if(cat==3){
    if(k==5) return {t:"Problema na cerca elétrica",sev:"warn",
      m:["Fios T1/T2 e alimentação da interface de cerca"],s:["Refazer as conexões da interface","Removida de vez: Enter + Anular + Enter"],r:"itens 4.4 e 5.21"};
    return {t:"Problema no receptor 0"+k,sev:"warn",
      m:["Fios T1/T2 do receptor (ex.: XAR 2000)","Alimentação do receptor na AUX","Umidade ou insetos dentro do receptor"],
      s:["Refazer as conexões e limpar o receptor","Receptor removido de vez: Enter + Anular + Enter"],r:"itens 4.4 e 5.21"};
  }
  if(cat==5){
    const a=(k-1)*10+1,b=k*10;
    return {t:"Bateria baixa em sensor sem fio · zonas "+a+"–"+b,sev:"info",
      m:["Digite "+k+" + Enter: a tecla acesa indica a zona dentro do grupo"],
      s:["Trocar a bateria do sensor e acioná-lo uma vez para a central receber","Sensor removido: Enter + Anular + Enter","Sensor de outro fabricante sem essa função: Enter 51 2, tecla 6"],r:"itens 4.4, 5.21 e 5.22"};
  }
  if(cat==6) return {t:"Tamper na zona "+k,sev:"crit",
    m:["Fiação da zona "+k+" interrompida","Tampa do sensor aberta"],
    s:["Fechar o sensor e refazer a fiação","Na AMT 2018, a tecla "+k+" vale para as zonas "+k+" e "+(10+k)],r:"item 4.4"};
  if(cat==7) return {t:"Curto-circuito na zona "+k,sev:"crit",
    m:["Resistência dos fios da zona "+k+" com o sensor desligado","Umidade, insetos ou fio esmagado"],
    s:["Eliminar o curto e secar ou limpar o sensor","Na AMT 2018, a tecla "+k+" vale para as zonas "+k+" e "+(10+k)],r:"item 4.4"};
}

const HOWTO={
  xat2000:"Pressione <span class='cmd'>F1</span> + <span class='cmd'>F1</span>. A tecla acesa é a categoria. Depois digite o número + <span class='cmd'>Enter</span> para ver o detalhe. A tela dura 1 minuto.",
  xat3000:"Pressione <span class='cmd'>▲</span> duas vezes. Os LEDs numéricos indicam a categoria; depois digite o número + <span class='cmd'>Enter</span> para ver o detalhe. Neste teclado, <span class='cmd'>▲</span> substitui o F1 e <span class='cmd'>Enter</span> substitui o Prog.",
  lcd:"Segure <span class='cmd'>▲</span> por 3 segundos. O ícone <span class='cmd'>!</span> fica aceso e o visor mostra o problema por escrito, um de cada vez."
};
const PROMPT={
  xat2000:["Depois do <span class='cmd'>F1 + F1</span>, toque nas teclas que acenderam.","Digite <span class='cmd'>{c} + Enter</span> no teclado e toque nas teclas que acenderam."],
  xat3000:["Depois do <span class='cmd'>▲ ▲</span>, toque nos LEDs numéricos que acenderam.","Digite <span class='cmd'>{c} + Enter</span> no teclado e toque nos LEDs que acenderam."],
  lcd:["Depois de segurar <span class='cmd'>▲</span>, toque na lista o tipo de problema que o visor mostrou.","Toque na lista o problema que o visor mostrou."]
};
const PAD=[
  {k:"F1",cls:"side f1"},{k:"1"},{k:"2"},{k:"3"},{k:"Apagar",cls:"side apagar"},
  {k:"4"},{k:"5"},{k:"6"},
  {k:"Prog",cls:"side prog"},{k:"7"},{k:"8"},{k:"9"},{k:"Enter",cls:"side enter"},
  {k:"Ativar",cls:"small"},{k:"0"},{k:"Anular",cls:"small"}
];

let st=null;
const esc=v=>String(v==null?"":v).replace(/&/g,"&amp;").replace(/'/g,"&#39;").replace(/"/g,"&quot;").replace(/</g,"&lt;");

const $=id=>document.getElementById(id);
const pad=$("pad");
PAD.forEach(p=>{
  const b=document.createElement("button");
  b.className="key "+(p.cls||"");b.textContent=p.k;b.dataset.k=p.k;
  b.setAttribute("aria-label","Tecla "+p.k);
  pad.appendChild(b);
});

// LEDs numéricos do XAT 3000 (1 a 0)
[1,2,3,4,5,6,7,8,9,0].forEach(n=>{
  const b=document.createElement("button");
  b.className="zled";b.dataset.k=n;b.innerHTML="<i></i>"+n;b.setAttribute("aria-label","LED "+n);
  $("zleds").appendChild(b);
});
$("zleds").addEventListener("click",e=>{const b=e.target.closest(".zled");if(b&&!b.disabled)toggle(+b.dataset.k);});
function renderLcdList(){
  $("lcdlist").innerHTML=Object.keys(C()).map(c=>{
    const ds=st.det[c]||new Set();
    const chips=Object.entries(labelsOf(c)).map(([k,v])=>"<button class='chip' data-cat='"+c+"' data-k='"+k+"' aria-pressed='"+ds.has(+k)+"'>"+v+"</button>").join("");
    return "<div class='lcdgroup'><h4>"+(isFlat()?"":c+" · ")+C()[c].name+"</h4><div class='chips'>"+chips+"</div></div>";
  }).join("");
}
$("lcdlist").addEventListener("click",e=>{
  const b=e.target.closest("[data-cat]");if(!b)return;
  const c=+b.dataset.cat,k=+b.dataset.k,ds=st.det[c]||(st.det[c]=new Set());
  if(ds.has(k)){ds.delete(k);if(!ds.size)st.cats.delete(c);}else{ds.add(k);st.cats.add(c);}
  st.last={c:c,k:k};render();
});
function renderLcd(){
  let l1="Sem problemas",l2="marcados";
  const cs=[...st.cats].sort((a,b)=>a-b);
  if(cs.length){
    const ls=(st.model!="lcd"&&st.step=="det"&&st.active)?(st.last&&st.last.c==st.active?st.last:{c:st.active}):(st.last&&st.cats.has(st.last.c)?st.last:{c:cs[cs.length-1]});
    const c=ls.c,ds=st.det[c]||new Set();
    const k=ls.k!=null&&ds.has(ls.k)?ls.k:(ds.size?[...ds].sort((a,b)=>a-b).pop():null);
    if(k!=null){l1=C()[c].name;l2=labelsOf(c)[k];}
    else{l1="Problema";l2=C()[c].name;}
  }
  $("lcd1").textContent=l1;$("lcd2").textContent=l2;
}

function labelsNow(){return st.step=="cat"?Object.fromEntries(Object.entries(C()).map(([k,v])=>[k,v.name])):labelsOf(st.active);}
function setNow(){if(st.step=="cat")return st.cats;return st.det[st.active]||(st.det[st.active]=new Set());}

function toggle(k){
  const L=labelsNow();if(!L[k])return;
  const s=setNow();s.has(k)?s.delete(k):s.add(k);
  st.last=st.step=="cat"?{c:k}:{c:st.active,k:k};
  if(st.step=="cat"&&!s.has(k))delete st.det[k];
  render();
}
function openCat(k){st.step="det";st.active=k;if(!st.cats.has(k))st.cats.add(k);render();}

pad.addEventListener("click",e=>{
  const b=e.target.closest(".key");if(!b)return;
  const k=b.dataset.k;
  if(k=="Apagar"){ if(st.step=="det"){st.step="cat";st.active=null;render();} return;}
  if(/^[1-8]$/.test(k))toggle(+k);
});
$("legend").addEventListener("click",e=>{
  const go=e.target.closest("[data-go]");
  if(go){openCat(+go.dataset.go);return;}
  const b=e.target.closest("button[data-k]");if(b)toggle(+b.dataset.k);
});
$("catchips").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b)openCat(+b.dataset.c);});
$("back").onclick=()=>{st.step="cat";st.active=null;render();};
$("reset").onclick=()=>{st.step="cat";st.active=null;st.cats=new Set();st.det={};render();};
$("model").addEventListener("click",e=>{
  const b=e.target.closest("[data-m]");if(!b)return;st.model=b.dataset.m;
  if(st.model=="lcd"){st.step="cat";st.active=null;}
  render();
});

function render(){
  const KB=(curModelId()=="amt4010"||isList())?["lcd"]:["xat2000","xat3000","lcd"];
  if(KB.indexOf(st.model)<0){st.model=KB[0];st.step="cat";st.active=null;}
  document.querySelectorAll("#model button").forEach(b=>{b.hidden=KB.indexOf(b.dataset.m)<0;});
  document.querySelectorAll("#model button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==st.model));
  $("howto").innerHTML=HOWTO[st.model];
  $("st1").classList.toggle("on",st.step=="cat");
  $("st2").classList.toggle("on",st.step=="det");
  $("back").hidden=st.step=="cat";
  const L=labelsNow(),S=setNow();
  const P=PROMPT[st.model]||PROMPT.xat2000;
  if(st.step=="cat"){
    $("prompt").innerHTML=curModelId()=="axpro"?"Abra o status da central no app e marque as falhas.":isFlat()?FLAT[curModelId()].note:P[0];
  }else{
    $("prompt").innerHTML="Categoria <strong>"+st.active+" · "+C()[st.active].name+"</strong>. "+P[1].replace("{c}",st.active);
  }
  ["xat2000","xat3000","lcd"].forEach(m=>{$("dev-"+m).hidden=m!=st.model;});
  $("zleds").querySelectorAll(".zled").forEach(b=>{
    const n=+b.dataset.k,usable=!!L[n];
    b.classList.toggle("lit",usable&&S.has(n));b.disabled=!usable;
  });
  const isAX=isList(),FL=FLAT[curModelId()];
  $("model").hidden=isAX;$("axbox").hidden=!isAX;$("lcdscreen").hidden=isAX;$("batinfo").hidden=isAX;
  $("axboxfixed").hidden=!!FL;$("axboxflat").hidden=!FL;if(FL)$("axboxflat").innerHTML=FL.box;
  $("lcdnote").textContent=FL?FL.note:isAX?"Toque nas falhas que o app mostrou. A orientação aparece logo abaixo.":"Toque na mensagem que o visor mostrou. Havendo mais de um problema, o visor mostra um de cada vez: marque todos.";
  $("howto").innerHTML=FL?FL.howto:isAX?"O AX PRO é uma central sem fio: não tem código de teclado. As falhas aparecem no app, na página web e nos avisos de voz da central.":HOWTO[st.model]+(curModelId()=="amt4010"?" O guia da AMT 4010 descreve a exibição de problemas pelo visor do XAT 2000 LCD / XAT 4000 LCD.":"");
  const isLcd=st.model=="lcd";
  $("steps").hidden=isLcd;$("allcats").hidden=isLcd;$("legend").hidden=isLcd;
  if(isLcd){$("back").hidden=true;renderLcdList();}
  $("lcd3010").hidden=curModelId()!="amt3010";
  renderLcd();
  pad.querySelectorAll(".key").forEach(b=>{
    const k=b.dataset.k,n=+k;
    const usable=/^[1-8]$/.test(k)&&L[n];
    b.classList.toggle("lit",!!(usable&&S.has(n)));
    b.disabled=!(usable||(k=="Apagar"&&st.step=="det"));
  });
  // chips
  const cc=$("catchips");
  if(st.step=="det"&&st.cats.size>1){
    cc.hidden=false;
    cc.innerHTML=[...st.cats].sort((a,b)=>a-b).map(c=>"<button class='chip' data-c='"+c+"' aria-pressed='"+(c==st.active)+"'>"+c+" · "+C()[c].name+"</button>").join("");
  }else cc.hidden=true;
  // legend
  $("legend").innerHTML=Object.entries(L).map(([k,v])=>{
    k=+k;const on=S.has(k);
    const go=(st.step=="cat"&&on)?"<span class='go' data-go='"+k+"' role='link' tabindex='0'>ver detalhe →</span>":"";
    return "<button data-k='"+k+"' aria-pressed='"+on+"'><span class='n'>"+k+"</span><span>"+v+"</span>"+go+"</button>";
  }).join("");
  renderResults();
  touch();
}

function card(d,catName){
  const li=a=>a.map(x=>"<li>"+mark(x)+"</li>").join("");
  const tag={crit:"Crítico",warn:"Atenção",info:"Manutenção"}[d.sev];
  return "<article class='card "+d.sev+"'><div class='top'><h3>"+d.t+"</h3><span class='pill'>"+tag+"</span></div>"+
    "<span class='eyebrow'>"+catName+"</span>"+
    "<div><h4>O que medir / verificar</h4><ul>"+li(d.m)+"</ul></div>"+
    "<div><h4>Solução</h4><ul>"+li(d.s)+"</ul></div>"+
    "<p class='ref'>"+srcLine(d)+"</p></article>";
}

const CATINFO={
  1:{what:"Falha na alimentação da central: rede elétrica, bateria ou saída auxiliar (AUX).",first:"Meça a AC no borne de rede, a bateria nos polos e a tensão da AUX (aba Testes)."},
  2:{what:"Um teclado parou de se comunicar com a central ou está com a tampa aberta (tamper).",first:"Confira os fios T1/T2 e a alimentação do teclado na AUX."},
  3:{what:"Um dispositivo do barramento (receptor sem fio ou interface de cerca) parou de responder.",first:"Confira os fios T1/T2 e a alimentação do receptor ou da cerca na AUX."},
  4:{what:"Problema na fiação da sirene, na linha telefônica ou no envio de eventos para o monitoramento.",first:"Confira a fiação da sirene e se o local ainda usa linha telefônica."},
  5:{what:"Algum sensor sem fio está com a bateria fraca.",first:"Descubra a zona e troque a bateria do sensor."},
  6:{what:"A fiação ou a tampa de um sensor com fio foi violada (tamper).",first:"Confira a tampa do sensor e a fiação da zona indicada."},
  7:{what:"A fiação de uma zona está em curto-circuito.",first:"Meça a fiação da zona indicada com o sensor desligado."}
};
function catCard(c){
  const ds=st.det[c]||new Set(),L=labelsOf(c);
  const btns=Object.entries(L).map(([k,v])=>"<button class='chip' data-cat='"+c+"' data-k='"+k+"' aria-pressed='"+ds.has(+k)+"'>"+k+" · "+v+"</button>").join("");
  return "<article class='card info catcard'><div class='top'><h3>Categoria "+c+" · "+C()[c].name+"</h3><span class='pill'>"+(ds.size?ds.size+" marcada"+(ds.size>1?"s":""):"Falta o detalhe")+"</span></div>"+
    "<p>"+(curModelId()=="axpro"?CATINFO_AX:CATINFO)[c].what+"</p>"+
    "<p><strong>Primeira verificação:</strong> "+(curModelId()=="axpro"?CATINFO_AX:CATINFO)[c].first+"</p>"+
    (curModelId()=="axpro"?"<div><h4>Qual falha o app mostrou?</h4></div>":st.model=="lcd"?"<div><h4>Qual mensagem o visor mostrou?</h4></div>":"<div><h4>"+(st.model=="xat3000"?"Qual LED acendeu?":"Qual tecla acendeu?")+"</h4><p class='ref'>Digite <span class='cmd'>"+c+" + Enter</span> no teclado e toque aqui "+(st.model=="xat3000"?"no mesmo LED":"na mesma tecla")+":</p></div>")+
    "<div class='chips'>"+btns+"</div></article>";
}
function renderResults(){
  const out=[];
  [...st.cats].sort((a,b)=>a-b).forEach(c=>{
    if(!isFlat())out.push(catCard(c));
    const ds=st.det[c];
    if(ds&&ds.size)[...ds].sort((a,b)=>a-b).forEach(k=>out.push(card(detail(c,k),(isFlat()?"":c+" · ")+C()[c].name)));
  });
  $("results").innerHTML=out.length?out.join(""):"<p class='empty'>Nenhuma tecla marcada. Com o LED Problema piscando, faça o comando acima e toque nas teclas que acenderam. A orientação aparece aqui.</p>";
  const p=st.det[1]||new Set();
  let combo="";
  if(p.has(4)&&p.has(5)&&["amt2010","amt2018eg"].indexOf(curModelId())>=0){
    combo="<div class='note'><strong>Combinação "+(p.has(1)?"1 + ":"")+"4 + 5: leitura suspeita</strong>"+
      "<span>Quando a central acusa bateria em curto e sobrecarga juntas, mas a AC está presente e a AUX mede perto de 14,5 V, a placa está lendo errado. Nesse caso: 1) limpe as placas com álcool isopropílico; 2) reencaixe o cabo de 4 vias fonte ↔ placa (J4) e o conector da bateria; 3) teste sem bateria: se aparecer 4 mesmo assim, o defeito é da fonte ou da placa.</span></div>";
  }
  $("combo").innerHTML=combo;
}
$("results").addEventListener("click",e=>{
  const b=e.target.closest("[data-cat]");if(!b)return;
  const c=+b.dataset.cat,k=+b.dataset.k,ds=st.det[c]||(st.det[c]=new Set());
  ds.has(k)?ds.delete(k):ds.add(k);st.last={c:c,k:k};render();
});
$("legend").addEventListener("keydown",e=>{const g=e.target.closest("[data-go]");if(g&&(e.key=="Enter"||e.key==" ")){e.preventDefault();openCat(+g.dataset.go);}});

// tabs
document.querySelector(".tabs").addEventListener("click",e=>{
  const b=e.target.closest("[data-tab]");if(!b)return;
  document.querySelectorAll(".tabs button").forEach(x=>x.setAttribute("aria-selected",x==b));
  ["diag","meas","rep","ref"].forEach(t=>$("panel-"+t).hidden=t!=b.dataset.tab);
  if(b.dataset.tab=="rep")buildReport();
});

// ---------- testes ----------
const MEAS=[
  {id:"ac",label:"Rede AC no borne",unit:"V~",ph:"220",hint:"Faixa aceita pela central: 90 a 265 V."},
  {id:"fonte",label:"Saída da fonte / cabo 4 vias",unit:"V=",ph:"14,8",hint:"Vermelho × preto no conector J4. Fonte nominal 14,5 V / 1,8 A."},
  {id:"aux",label:"Saída AUX",unit:"V=",ph:"14,5",hint:"Com as cargas ligadas. Corrente máxima 1,2 A."},
  {id:"bat",label:"Bateria nos polos",unit:"V=",ph:"12,7",hint:"Em repouso: desconectada há pelo menos 30 min."},
  {id:"tec",label:"Tensão no teclado",unit:"V=",ph:"13,5",hint:"Fio vermelho (+) × preto (−) no teclado. Faixa: 9 a 16 Vdc."}
];
const QUICK=["Fusível 1,0 A","Teste de sirene","Resistor 2K2 na sirene","Teste das zonas","Tamper dos sensores","Controles remotos","Comunicação com monitoramento","Aterramento","Cabo 4 vias (J4)","Teste sem bateria","Endereço do teclado (jumper)","Barramento T1/T2"];
const num=v=>{v=(v||"").replace(",",".").trim();return v===""?null:parseFloat(v);};
const RULES={
  ac:v=>v<90?["crit","Abaixo de 90 V: a central não reconhece a rede. Verificar disjuntor, tomada e cabo."]:v>265?["crit","Acima de 265 V: fora da faixa da fonte. Verificar a instalação."]:["ok","Dentro da faixa (90–265 V). Se a central acusa falta de rede, verificar fusível, cabo de 4 vias e placa."],
  fonte:v=>v<13?["crit","Baixa para uma fonte de 14,5 V: suspeitar da fonte ou de sobrecarga."]:v>15.5?["warn","Acima do esperado para 14,5 V nominal. Acompanhar a temperatura da bateria."]:["ok","Compatível com a fonte de 14,5 V nominal. A saída de potência está boa."],
  aux:v=>v<12?["crit","Baixa: sobrecarga real ou fonte fraca. Desligar as cargas uma a uma (não o teclado)."]:v<13?["warn","Um pouco baixa. Conferir o consumo total (máximo 1,2 A)."]:["ok","Tensão normal. Se a central acusa sobrecarga, a leitura é falsa: verificar conector J4 e placa."],
  tec:v=>v<9?["crit","Abaixo de 9 V: o teclado pode falhar. Verificar a AUX e a queda de tensão no cabo."]:v>16?["crit","Acima de 16 V: fora da faixa do teclado."]:["ok","Dentro da faixa do teclado (9 a 16 Vdc)."],
  bat:v=>v>13.2?["warn","Acima do repouso de uma bateria de 12 V: ela acabou de sair da carga. Espere 30 min desconectada e meça de novo."]:v>=12.6?["ok","Bateria boa e carregada."]:v>=12?["warn","Descarregada. Deixar carregar 24 h com a rede normal e medir de novo."]:v>=10.5?["crit","Bateria fraca. Trocar por 12 V / 7 Ah selada."]:["crit","Bateria morta ou com célula em curto. Trocar."]
};
const statusHTML=s=>"<div class='status'><button type='button' data-s='ok' aria-pressed='"+(s=="ok")+"'>OK</button><button type='button' data-s='nok' aria-pressed='"+(s=="nok")+"'>Não OK</button></div>";

const MEAS3010={
  ac:{label:"Tensão AC do transformador",unit:"V~",ph:"16,5",hint:"Nos bornes de alimentação da central. Nominal 16,5 VAC (transformador 16,5 VAC / 2,0 A)."},
  aux:{label:"Saída AUX",unit:"V=",ph:"12,5",hint:"Com as cargas ligadas. Nominal 12 VDC; corrente máxima conforme o ajuste (Enter + 56)."}
};
const RULES3010={
  ac:v=>v<12?["crit","Muito abaixo de 16,5 VAC: transformador ou rede com problema."]:v<15?["warn","Abaixo do nominal de 16,5 VAC. Medir o primário e conferir o transformador."]:v>19.5?["warn","Acima do esperado para 16,5 VAC. Conferir o primário (127/220 V) do transformador."]:["ok","Próximo do nominal de 16,5 VAC. Em vazio, o secundário mede um pouco acima."],
  aux:v=>v<11?["crit","Baixa: sobrecarga real ou alimentação fraca. Desligar as cargas uma a uma (não o teclado)."]:v<11.8?["warn","Um pouco baixa. Conferir o consumo contra o ajuste de corrente."]:["ok","Tensão normal para a saída de 12 VDC."]
};
const MEAS4010=[
  {id:"ab",label:"Barramento A–B (central desligada)",unit:"Ω",ph:"120",hint:"Resistência entre os bornes A e B, sem rede e sem bateria. Referência 120 Ω."},
  {id:"agnd",label:"Borne A × GND (central desligada)",unit:"Ω",ph:"2500",hint:"Referência 2,5 kΩ (2500 Ω)."},
  {id:"bgnd",label:"Borne B × GND (central desligada)",unit:"Ω",ph:"2500",hint:"Referência 2,5 kΩ (2500 Ω)."}
];
const RULES4010={
  fonte:RULES.fonte,
  ab:v=>near(v,120),agnd:v=>near(v,2500),bgnd:v=>near(v,2500)
};
function near(v,ref){const d=Math.abs(v-ref)/ref;return d<=0.2?["ok","Perto da referência de "+ref+" Ω."]:d<=0.5?["warn","Afastado da referência de "+ref+" Ω. Repetir a medição com a central totalmente desligada."]:["crit","Muito longe de "+ref+" Ω. O tutorial manda encaminhar o equipamento à assistência técnica Intelbras."];}
const MEASAX=[{id:"rssi",label:"Sinal do periférico (RSSI)",unit:"",ph:"90",hint:"Valor mostrado no app para o detector ou sirene. O manual do AX PRO mudou a escala entre as versões; o teste usa a mais exigente das duas e pede para conferir a cor no app."}];
// Duas escalas do manual: v1.2.7 (forte >120, médio 81–120, fraco 60–80, inválido <60) e v1.2.9 de 2023 (forte ≥66, médio 50–65, fraco 40–49, inválido <40).
// A regra só aprova o que as duas aprovam.
const RULESAX={rssi:v=>v>80?["ok",v>120?"Forte nas duas versões do manual: pode instalar.":"Pode instalar: forte na versão 1.2.9 do manual e médio na 1.2.7."]:v>=66?["warn","Depende da versão do painel: forte na 1.2.9, fraco na 1.2.7. Olhe a cor no app: verde pode instalar; vermelho, mude o painel de lugar ou ponha repetidor."]:v>=50?["warn","Não recomendado nas duas versões do manual (médio na 1.2.9, fraco ou inválido na 1.2.7). Mude o painel de lugar ou ponha repetidor."]:["crit","Fraco ou inválido nas duas versões do manual: não instale aí."]};
function measList(){
  if(curModelId()=="axpro")return MEASAX;
  if(isFlat())return FLAT[curModelId()].meas;
  if(curModelId()=="amt4010")return MEAS.map(m=>m.id=="fonte"?Object.assign({},m,{label:"Saída da fonte chaveada",hint:"No conector de alimentação da placa. Fonte 14,5 VDC / 1,8 A."}):m).concat(MEAS4010);
  if(curModelId()!="amt3010")return MEAS;
  return MEAS.filter(m=>m.id!="fonte").map(m=>MEAS3010[m.id]?Object.assign({},m,MEAS3010[m.id]):m);
}
function renderMeas(){
  $("meas").innerHTML=measList().map(m=>{
    const d=st.meas[m.id]||{};
    return "<div class='field' data-id='"+m.id+"'><label for='m-"+m.id+"'>"+m.label+(m.unit?" ("+m.unit+")":"")+"</label>"+
      "<input id='m-"+m.id+"' inputmode='decimal' placeholder='"+m.ph+"' value='"+esc(d.v||"")+"'>"+
      "<span class='hint'>"+m.hint+"</span><div class='verdict' id='v-"+m.id+"'></div>"+statusHTML(d.s)+"</div>";
  }).join("");
  measList().forEach(m=>verdict(m.id));
}
function verdict(id){
  const d=st.meas[id]||{},o=$("v-"+id),v=num(d.v);
  if(v==null||isNaN(v)){o.className="verdict";o.textContent="";return null;}
  const R=(isFlat()&&RULESFLAT[id])||(curModelId()=="axpro"&&RULESAX[id])||(curModelId()=="amt3010"&&RULES3010[id])||(curModelId()=="amt4010"&&RULES4010[id])||RULES[id];
  const [c,t]=R(v);o.className="verdict "+c;o.textContent=t;return c;
}
$("meas").addEventListener("input",e=>{
  const f=e.target.closest(".field");if(!f)return;const id=f.dataset.id;
  const d=st.meas[id]||(st.meas[id]={});d.v=e.target.value;
  const c=verdict(id);
  if(!d.manual){d.s=c=="ok"?"ok":c=="crit"?"nok":"";f.querySelectorAll(".status button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.s==d.s));}
  touch();
});
$("meas").addEventListener("click",e=>{
  const b=e.target.closest(".status button");if(!b)return;
  const f=b.closest(".field"),d=st.meas[f.dataset.id]||(st.meas[f.dataset.id]={});
  d.s=d.s==b.dataset.s?"":b.dataset.s;d.manual=true;
  f.querySelectorAll(".status button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.s==d.s));
  touch();
});

function renderTests(){
  $("tests").innerHTML=st.tests.length?st.tests.map((t,i)=>
    "<div class='test' data-i='"+i+"'><input class='nm' id='t-n-"+i+"' aria-label='Nome do teste' placeholder='Teste' value='"+esc(t.n)+"'>"+
    "<input class='val' id='t-v-"+i+"' aria-label='Valor ou resultado' placeholder='Valor' value='"+esc(t.v)+"'>"+statusHTML(t.s)+
    "<button type='button' class='del'>Remover</button></div>").join(""):"<p class='empty'>Nenhum teste extra. Toque numa sugestão abaixo ou em Adicionar teste.</p>";
  const Q=isFlat()?FLAT[curModelId()].quick:curModelId()=="axpro"?["Teste de caminhada (Walk Test)","Status dos dispositivos no app","Sinal (RSSI) dos periféricos","Bateria dos detectores","Notificação de alarme e tamper","Conexão LAN / Wi-Fi / 4G","Hik-Connect online","Teste de sinalização com a monitoramento","Sirene","Aterramento"]:curModelId()=="amt4010"?QUICK.filter(q=>!/Cabo 4 vias|Teste sem bateria/.test(q)).concat(["Teste de dispositivos (Enter 59 0)","Varredura do barramento (Enter 37)","Jumper de casamento (último dispositivo)","Versão da central (tecla 1 por 3 s)","IP local (tecla 3 por 3 s)","Chip / APN / sinal GPRS"]):curModelId()=="amt3010"?QUICK.filter(q=>!/Fusível 1,0 A|Cabo 4 vias/.test(q)).concat(["Transformador 16,5 VAC","Ajuste de corrente (Enter 56)"]):curModelId()=="amt2018eg"?QUICK.concat(["LED ETH da placa","LED GPRS da placa","Status IP1/IP2 (tecla 9 por 2 s)","Nível de sinal GSM (Anular 2 s)"]):QUICK;
  $("quick").innerHTML=Q.filter(q=>!st.tests.some(t=>t.n==q)).map(q=>"<button type='button' data-q='"+esc(q)+"'>+ "+q+"</button>").join("");
}
$("tests").addEventListener("input",e=>{
  const r=e.target.closest(".test");if(!r)return;const t=st.tests[+r.dataset.i];
  if(e.target.classList.contains("nm"))t.n=e.target.value;else t.v=e.target.value;touch();
});
$("tests").addEventListener("click",e=>{
  const r=e.target.closest(".test");if(!r)return;const i=+r.dataset.i;
  if(e.target.closest(".del")){st.tests.splice(i,1);renderTests();touch();return;}
  const b=e.target.closest(".status button");if(!b)return;
  const t=st.tests[i];t.s=t.s==b.dataset.s?"":b.dataset.s;
  r.querySelectorAll(".status button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.s==t.s));touch();
});
function addTest(n){st.tests.push({n:n||"",v:"",s:""});renderTests();touch();const i=st.tests.length-1;const el=$(n?"t-v-"+i:"t-n-"+i);if(el)el.focus();}
$("addtest").onclick=()=>addTest("");
$("quick").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(b)addTest(b.dataset.q);});

// ---------- relatório ----------
const RF=["data","tecnico","cliente","endereco","equip","relato","diag","serv","recom"];
function renderForm(){RF.forEach(k=>{$("r-"+k).value=st.rep[k]||"";});$("exbanner").hidden=!st.example;}
RF.forEach(k=>$("r-"+k).addEventListener("input",e=>{st.rep[k]=e.target.value;touch();buildReport();}));

function fmtDate(v){if(!v)return "";const [y,m,d]=v.split("-");return d+"/"+m+"/"+y;}
const ST={ok:"OK",nok:"NÃO OK"};
function buildReport(){
  const r=st.rep,L=[];
  const line=(k,v)=>{if(v&&v.trim())L.push(k+": "+v.trim());};
  L.push("RELATÓRIO DE ATENDIMENTO TÉCNICO");
  L.push("Sistema de alarme");
  L.push(GIBA.nome+" · "+GIBA.fone);
  L.push("");
  line("Data",fmtDate(r.data));line("Técnico",r.tecnico);line("Cliente",r.cliente);line("Endereço",r.endereco);line("Fabricante / modelo",modelLabel());line("Equipamento",r.equip);
  if(r.relato&&r.relato.trim()){L.push("");L.push("RELATO DO CLIENTE");L.push(r.relato.trim());}
  const probs=[];
  [...st.cats].sort((a,b)=>a-b).forEach(c=>{
    const ds=st.det[c];
    if(!ds||!ds.size)probs.push("- Categoria "+c+" ("+C()[c].name+")");
    else [...ds].sort((a,b)=>a-b).forEach(k=>probs.push("- "+c+"."+k+" "+detail(c,k).t));
  });
  if(probs.length){L.push("");L.push("FALHAS INDICADAS PELA CENTRAL");L.push(...probs);}
  const tl=[];
  measList().forEach(m=>{const d=st.meas[m.id];if(d&&(d.v||d.s))tl.push("- "+m.label+": "+(d.v?(d.v.trim()+(m.unit?" "+m.unit:"")):"—")+(d.s?" ["+ST[d.s]+"]":""));});
  st.tests.forEach(t=>{if(t.n||t.v)tl.push("- "+(t.n||"Teste")+": "+(t.v||"—")+(t.s?" ["+ST[t.s]+"]":""));});
  if(tl.length){L.push("");L.push("TESTES E MEDIÇÕES");L.push(...tl);}
  [["DIAGNÓSTICO",r.diag],["SERVIÇOS REALIZADOS",r.serv],["RECOMENDAÇÕES",r.recom]].forEach(([h,v])=>{if(v&&v.trim()){L.push("");L.push(h);L.push(v.trim());}});
  L.push("");
  L.push("Referências: "+manualDoModelo()+"; ABNT NBR 5410; NR-10.");
  $("preview").value=L.join("\n");
  return $("preview").value;
}
$("copy").onclick=()=>{
  const txt=buildReport();
  const done=m=>{$("copied").textContent=m;setTimeout(()=>{$("copied").textContent="";},3000);};
  const fallback=()=>{const p=$("preview");p.focus();p.select();done("Texto selecionado. Use Copiar do celular.");};
  try{navigator.clipboard.writeText(txt).then(()=>done("Relatório copiado."),fallback);}catch(e){fallback();}
};
const askNew=()=>{$("confirmrow").hidden=false;};
$("novo").onclick=askNew;
$("novo2").onclick=()=>{askNew();$("confirmrow").scrollIntoView({block:"center"});};
$("confirmno").onclick=()=>{$("confirmrow").hidden=true;};
$("confirmyes").onclick=()=>{
  st=blank();st.rep.tecnico=keepTec;$("confirmrow").hidden=true;
  renderAll();touch();
};
let keepTec="";

// ---------- estado ----------
function today(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function blank(){return {model:st?st.model:"xat2000",step:"cat",cats:new Set(),active:null,det:{},meas:{},tests:[],rep:{data:today()},example:false};}
function example(){
  const s=blank();s.example=true;
  s.cats.add(1);s.det[1]=new Set([1,4,5]);
  s.meas={ac:{v:"220",s:"ok"},fonte:{v:"14,8",s:"ok"},aux:{v:"14,5",s:"ok"},bat:{v:"14,28",s:""}};
  s.tests=[{n:"Fusível 1,0 A",v:"Íntegro",s:"ok"},{n:"Teste sem bateria",v:"Indicou 1, 4 e 5",s:"nok"},{n:"Limpeza e reencaixe dos conectores",v:"Defeito persistiu",s:"nok"},{n:"Fiação das zonas",v:"Zona com fio solto",s:"nok"}];
  s.rep={data:today(),tecnico:"",cliente:"",endereco:"",
    equip:"Central Intelbras AMT 2010 (firmware 4.25), teclado XAT 2000, receptor XAR 2000, fonte 14,5 V / 1,8 A",
    relato:"LED Problema piscando no teclado. Disparos ocasionais do alarme.",
    diag:"A central indica falta de rede, bateria em curto e sobrecarga na saída auxiliar de forma intermitente, mas a rede, a fonte, a saída AUX e a bateria mediram normais. O circuito de monitoramento de alimentação da placa está lendo errado. Também foi encontrada uma zona com fio solto, causa provável dos disparos ocasionais.",
    serv:"Medições elétricas, limpeza das placas com álcool isopropílico, reencaixe dos conectores e testes com e sem bateria.",
    recom:"Substituir a central por um modelo monitorável. Refazer a emenda da zona com fio solto. Instalar aterramento e DPS no circuito da central (ABNT NBR 5410)."};
  return s;
}
function ser(){const d={};Object.assign(d,st);d.cats=[...st.cats];d.det=Object.fromEntries(Object.entries(st.det).map(([k,v])=>[k,[...v]]));return JSON.stringify(d);}
let loadedModel="amt2010";
function curModelId(){return (typeof nav!=="undefined"&&nav&&nav.model)||loadedModel;}
function stKey(){return loadedModel=="amt2010"?"amt-app-v3":"amt-app-v3:"+loadedModel;}
function load(){
  try{const raw=localStorage.getItem(stKey());if(!raw)return null;const d=JSON.parse(raw);
    d.cats=new Set(d.cats);d.det=Object.fromEntries(Object.entries(d.det||{}).map(([k,v])=>[k,new Set(v)]));
    d.meas=d.meas||{};d.tests=d.tests||[];d.rep=d.rep||{};return d;}catch(e){return null;}
}
function touch(){keepTec=st.rep.tecnico||keepTec;try{localStorage.setItem(stKey(),ser());}catch(e){}}
