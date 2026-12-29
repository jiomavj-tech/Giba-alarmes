// Lê número digitado do jeito brasileiro: "2,50", "1.200,50", "1.200", "R$ 35" ou "35.5".
// Texto do manual com "1. ... 2. ..." ou "Pergunta 1: ... Resposta: ..." corrido vira lista ou parágrafos.
function textoEmPassos(t){
  t=String(t||"");
  if(/(^|\s)1\.\s\S/.test(t)&&/\s2\.\s\S/.test(t)){
    const partes=t.split(/(?:^|\s)(?=\d{1,2}\.\s\S)/).map(x=>x.trim()).filter(Boolean);
    const ini=/^\d{1,2}\.\s/.test(partes[0])?"":partes.shift();
    return (ini?`<p class="porque">${esc(ini)}</p>`:"")+`<ol class="porque">${partes.map(x=>`<li>${esc(x.replace(/^\d{1,2}\.\s/,""))}</li>`).join("")}</ol>`;
  }
  if(/Pergunta \d+:/.test(t)) return t.split(/\s(?=Pergunta \d+:|Resposta:)/).map(x=>`<p class="porque">${/^(Pergunta \d+:|Resposta:)/.test(x)?x.replace(/^(Pergunta \d+:|Resposta:)(.*)$/,(m,a,b)=>"<b>"+esc(a)+"</b>"+esc(b)):esc(x)}</p>`).join("");
  return `<p class="porque">${esc(t)}</p>`;
}
function numBR(v){
  let t=String(v==null?"":v).replace(/R\$|\s/g,"");
  if(t.includes(",")) t=t.replace(/\./g,"").replace(",",".");
  else if(/^\d{1,3}(\.\d{3})+$/.test(t)) t=t.replace(/\./g,"");
  const n=parseFloat(t); return isNaN(n)||n<0?0:n;
}

function cidResultado(txt,fab){
  const r=cidLer(txt,fab);
  if(!r)return '<p class="porque">Digite a mensagem que a monitoradora recebeu (16 dígitos), ou só o código do evento.</p>';
  if(r.erro)return '<p class="porque">'+esc(r.erro)+'</p>';
  const L=[];
  if(r.conta)L.push(["Conta",r.conta]);
  if(r.mt)L.push(["Tipo de mensagem",r.mt+(r.mt==="18"||r.mt==="98"?" (Contact ID)":"")]);
  if(r.q)L.push(["Qualificador",r.q+" · "+r.qual]);
  L.push(["Evento",r.ev+(r.desc?" · "+r.desc:" · código fora das tabelas")]);
  if(r.sia)L.push(["Equivalente SIA",r.sia]);
  if(r.gg)L.push(["Partição",r.gg]);
  if(r.ccc)L.push([r.quem,r.ccc]);
  if(r.ver!==undefined)L.push(["Dígito verificador",r.ver?"confere":"NÃO confere: a mensagem pode ter chegado com erro"]);
  return '<table class="tb">'+L.map(([a,b])=>'<tr><td>'+esc(a)+'</td><td>'+esc(b)+'</td></tr>').join("")+'</table>'+
    (r.avisoMt?'<p class="porque">'+esc(r.avisoMt)+'</p>':'')+
    (r.fonteDesc?'<p class="src">Descrição: '+esc(r.fonteDesc)+'. Para 400 a 409, qualificador 1 = desarmou e 3 = armou.</p>':'');
}

// ══════ ESTADO GLOBAL ══════
let _ultima="";
function ligaAssinatura(){
  const cv=$("sigpad");
  if(!cv||!cv.getContext) return;
  const lb=document.querySelector("[data-sigclear]");
  if(lb) lb.onclick=()=>{ try{const c=cv.getContext("2d"); if(c) c.clearRect(0,0,cv.width,cv.height);}catch(e){} RELF.assinaturaData=""; };
  try{
    const ctx=cv.getContext("2d");
    ctx.lineWidth=2.4; ctx.lineCap="round"; ctx.strokeStyle="#111";
    // A tela é redesenhada quando se marca um item ou se põe foto: repõe a assinatura já feita.
    if(RELF.assinaturaData&&/^data:image\/png;base64,/.test(RELF.assinaturaData)){
      const im=new Image(); im.onload=()=>{ try{ctx.drawImage(im,0,0,cv.width,cv.height);}catch(e){} }; im.src=RELF.assinaturaData; }
    let desenhando=false;
    function pos(e){
      const rect=cv.getBoundingClientRect();
      const sx=cv.width/rect.width, sy=cv.height/rect.height;
      const cx=(e.touches?e.touches[0].clientX:e.clientX);
      const cy=(e.touches?e.touches[0].clientY:e.clientY);
      return {x:(cx-rect.left)*sx, y:(cy-rect.top)*sy};
    }
    function down(e){desenhando=true;const p=pos(e);ctx.beginPath();ctx.moveTo(p.x,p.y);e.preventDefault&&e.preventDefault();}
    function move(e){if(!desenhando)return;const p=pos(e);ctx.lineTo(p.x,p.y);ctx.stroke();e.preventDefault&&e.preventDefault();}
    function up(){if(!desenhando)return;desenhando=false;try{RELF.assinaturaData=cv.toDataURL("image/png");}catch(e){}}
    cv.addEventListener("pointerdown",down); cv.addEventListener("pointermove",move);
    window.addEventListener("pointerup",up);
    cv.addEventListener("touchstart",down,{passive:false});
    cv.addEventListener("touchmove",move,{passive:false});
    cv.addEventListener("touchend",up);
  }catch(e){}
}
function ligaLote(){
  document.querySelectorAll("[data-lotenomei]").forEach(el=>{
    el.onchange=()=>{ const i=+el.dataset.lotenomei; if(LOTE[i]) LOTE[i].nome=el.value; };
  });
}
function syncEQF(){
  const g=id=>{const e=$(id); return (e&&e.value!==undefined)?e.value:undefined;};
  ["nome","marca","specsTxt","comoTxt","avisosTxt","fonte"].forEach(k=>{
    const val=g("eq_"+k); if(val!==undefined) EQF[k]=val;
  });
}
function syncRELF(){
  const g=id=>{const e=$(id); return (e&&e.value!==undefined)?e.value:undefined;};
  const c=g("rl_cliente"), en=g("rl_endereco"), ex=g("rl_extras");
  if(c!==undefined)RELF.cliente=c; if(en!==undefined)RELF.endereco=en; if(ex!==undefined)RELF.extras=ex;
  relRedeSync();
}
function scrollSeMudou(){
  const k=S.mod+":"+S.tela+":"+(S.pInt||"")+":"+(S.f?S.f.id:"")+":"+(S.inst?S.inst.id:"")+":"+(S.aula?S.aula.id:"")+":"+(S.catAula?S.catAula.id:"");
  if(k!==_ultima){_ultima=k;window.scrollTo(0,0);}
}
const S={mod:"home",tela:"home",busca:"",orcItens:lsGet("orc_rascunho",[]),caMod:null,cdEco:0,refT:{central:"nenhuma",com:"nao_sei",dvr:"nenhum",vp:"nenhum",cerca:"nao",net:"boa"},refQ:[],refVer:null,eqVerId:null,projAtualId:null,relVerId:null,
  // alarme
  fab:null,modelo:null,esq:null,extra:null,hik:null,conc:null,eq:null,aula:null,
  sens:null,perif:null,sq:"",cidq:"",arv:null,no:null,pilha:[],vistas:new Set(),
  // categorias
  cat:null,catEq:null,catAula:null,
  // ferramentas
  f:null,
  // projeto
  pFam:null, pComp:[], pInt:null};

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nf=(n,d=2)=>n.toLocaleString("pt-BR",{minimumFractionDigits:d,maximumFractionDigits:d});
const cls=m=>({JFL:"t-jfl",Intelbras:"t-int",Hikvision:"t-hik"}[m]||"t-out");
const sig=m=>({JFL:"JFL",Intelbras:"INT",Hikvision:"HIK"}[m]||"—");

// categorias que compartilham a mesma estrutura
const CATS={
 cam:{d:null,nome:"Câmeras",sub:"Multi HD, IP e Turbo HD",cor:"t-int",
   diagSub:"Sem imagem, ruído, noite, tensão, IP",cheatSub:"Distâncias, tensões, lentes e limites",
   hikT:"O que muda na Hikvision",hikSub:"SADP, ativação e AcuSense",
   ph:"Ex.: tensão, balun, lente, PoE, HDCVI"},
 dvr:{d:null,nome:"DVR",sub:"Multi HD Intelbras e Turbo HD Hikvision",cor:"t-hik",
   diagSub:"Imagem, gravação, rede, senha, câmera IP",cheatSub:"Cabo, portas, limites e capacidades",
   hikT:"O que muda no Turbo HD",hikSub:"Alarme embutido, Coaxitron e ativação",
   ph:"Ex.: balun, coaxial, throughput, senha"},
 vp:{d:null,nome:"Vídeo porteiro",sub:"Analógico Intelbras e IP Hikvision",cor:"t-out",
   diagSub:"Imagem, áudio, fechadura, campainha, integração",cheatSub:"Distância, bitola, chaves e jumpers",
   hikT:"O que muda no vídeo porteiro IP",hikSub:"PoE, SADP e terminais de acesso",
   ph:"Ex.: balun, fechadura, S2, 100 metros"}};
CATS.cam.d=CAM; CATS.dvr.d=DVR; CATS.vp.d=VP;

// calculadoras
const R={f1:2,f2:2,f3:2,f4:10};
const Q={v:12,i:210,d:30,b:5};
const B={cap:7,cons:350,res:50};
const H={ch:4,perfil:5,hdia:24,dias:15,folga:20};
const F={itens:[{c:0,q:4},{c:2,q:1}],folga:30};
const L={r:1,ang:109,d:10};
const PT={tipo:"desl",mat:"tubo",larg:4,alt:2,folga:20,uso:"res"};
const NB={itens:[{c:0,q:1},{c:1,q:1},{c:2,q:4}],fp:0.5,folga:30,ah:7,nbat:2,dod:35};
let cdEcoTmp=0;
const ORC={horas:0,margem:0};
let LOTE=[{nome:"Câmera 1",d:20,i:210,b:4},{nome:"Câmera 2",d:35,i:210,b:4}];
let EQF={id:null,cat:"sensor",lig:"Com fio",fam:"",nome:"",marca:"",specsTxt:"",comoTxt:"",avisosTxt:"",fonte:""};
let RELF={cliente:"",endereco:"",checklist:CHECKLIST_PADRAO.map(t=>({item:t,ok:false})),extras:"",assinaturaData:null,rede:[],redeGw:""};

function leds(a,b,c,d,txt){
  [["L1",a],["L2",b],["L3",c],["L4",d]].forEach(([i,v])=>{
    const base=$(i).className.split(" ")[1];
    $(i).className="led "+base+(v?" on":"")+(v==="p"?" pulse":"");});
  $("rackTxt").textContent=txt;
}
function busca(ph){
  return `<h2>Buscar</h2><input class="search" id="sc" placeholder="${esc(ph)}" value="${esc(S.busca)}" autocomplete="off">`;
}
function ligaBusca(){
  const sc=$("sc"); if(!sc)return;
  sc.oninput=e=>{S.busca=e.target.value;const p=e.target.selectionStart;render();
    const n=$("sc");if(n){n.focus();n.setSelectionRange(p,p);}};
}
function blocoAula(a,attr){
  return `<button class="aula ${S.vistas.has(a.id)?"done":""}" ${attr}="${a.id}">
    <span class="aula-n">${a.n}</span><span class="aula-b">
    <span class="aula-t">${esc(a.t)}</span><span class="aula-s">${esc(a.dur)}</span>
    </span><span class="chev">›</span></button>`;
}
function telaAula(a,total,voltar,prox,attr){
  return `<div class="hd"><div class="eyebrow">Etapa ${a.n} de ${String(total).padStart(2,"0")}</div>
      <h3>${esc(a.t)}</h3><div class="cap">${esc(a.dur)}</div></div>
    <div class="block"><div class="block-t">Por que isso importa</div><p class="porque">${esc(a.porque)}</p></div>
    <div class="block"><div class="block-t">Como se faz</div>
      ${a.passos.map((p,n)=>`<div class="pass">
        <div class="pass-t"><span class="pass-n">${String(n+1).padStart(2,"0")}</span><span>${esc(p.t)}</span></div>
        <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
    <div class="block warn"><div class="block-t">O que dá errado na prática</div>
      ${a.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
    <div class="block ok"><div class="block-t">Como testar esta etapa</div><p class="porque">${esc(a.teste)}</p></div>
    <p class="src">Fonte: ${esc(a.fonte)}</p>`;
}
function telaSol(s){
  return `<div class="hd"><div class="eyebrow">Solução</div><h3>${esc(s.t)}</h3></div>
    ${s.causa&&s.causa.length?`<div class="block warn"><div class="block-t">Causa provável</div>
      ${s.causa.map(c=>`<div class="cause">${esc(c)}</div>`).join("")}</div>`:""}
    <div class="block"><div class="block-t">Na bancada</div>
      ${s.passos.map((p,i)=>`<div class="step"><span class="step-n">${String(i+1).padStart(2,"0")}</span><span>${esc(p)}</span></div>`).join("")}</div>
    ${s.fer&&s.fer.length?`<div class="block"><div class="block-t">Leve junto</div>
      <div class="chips">${s.fer.map(f=>`<span class="chip">${esc(f)}</span>`).join("")}</div></div>`:""}
    <div class="block ok"><div class="block-t">Resolvido quando</div><p class="porque">${esc(s.ok)}</p></div>
    <p class="src">Fonte: ${esc(s.fonte)}</p>`;
}

// ══════ CÁLCULOS ══════
function resValor(){const a=CORES[R.f1].v,b=CORES[R.f2].v,m=CORES[R.f3].m;
  return (a===null||b===null)?null:(a*10+b)*m;}
function fmtOhm(v){if(v===null)return"—";
  if(v>=1e6)return nf(v/1e6,v%1e6?2:0)+" MΩ";
  if(v>=1000)return nf(v/1000,v%1000?1:0)+" kΩ";
  return nf(v,v%1?1:0)+" Ω";}
function nomeCurto(v){if(v===null)return"";
  if(v>=1000){const k=v/1000;return k%1===0?k+"K":String(k).replace(".","K");}return v+"R";}
function quedaCalc(){const A=BITOLAS[Q.b].mm2,I=Q.i/1000,r=2*0.0172*Q.d/A,vq=r*I;
  return {rcabo:r,vq,vfim:Q.v-vq,pct:vq/Q.v*100};}
function bateriaCalc(){const u=B.cap*(B.res/100);return {util:u,h:u*1000/B.cons};}
function hdCalc(){const mbh=PERFIS[H.perfil].kbps*3600/8/1024;
  const gb=mbh*H.ch*H.hdia*H.dias/1024, cf=gb*(1+H.folga/100);
  return {mbh,gbTotal:gb,comFolga:cf,tb:cf/1024};}
function fonteCalc(){let ma=0;F.itens.forEach(it=>ma+=CARGAS[it.c].ma*it.q);
  const cf=ma*(1+F.folga/100);return {ma,comFolga:cf,a:cf/1000};}
function sld(lab,path,val,un,[min,max],step){
  return `<div class="sldbox"><div class="sldtop"><span class="sldlab">${lab}</span>
    <span class="sldval">${val} ${un}</span></div>
    <input class="sld" type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-sld="${path}"></div>`;
}

// ══════ RENDER ══════
function render(){
  const v=$("view"),b=$("bar");
  const T=S.mod+":"+S.tela;
  const vd=$("voltadiag"); if(vd) vd.style.display=(S.mod==="home")?"":"none";
  if(S.mod==="lig"){renderLig(v,b);scrollSeMudou();return;}
  if(S.mod==="hvp"){renderHvp(v,b);scrollSeMudou();return;}
  if(S.mod==="axp"){renderAxp(v,b);scrollSeMudou();return;}
  if(S.mod==="cip"){renderCip(v,b);scrollSeMudou();return;}
  if(S.mod==="hikp"){renderHikp(v,b);scrollSeMudou();return;}
  if(S.mod==="casos"){renderCasos(v,b);scrollSeMudou();return;}
  if(S.mod==="man"){renderMan(v,b);scrollSeMudou();return;}

  // ─── HOME GERAL ───
  if(S.mod==="home"){
    leds(1,0,0,0,"Bancada");
    v.innerHTML=`<h1>Bancada</h1>
      ${typeof novidadesHTML==="function"?novidadesHTML():""}
      <button class="card destaque" data-go="proj:home"><span class="tag t-jfl">◆</span><span class="card-b">
        <span class="card-t">Montar um projeto</span>
        <span class="card-s">Escolha a central e some os periféricos</span></span><span class="chev">›</span></button>
      <button class="card destaque" data-go="lig:home"><span class="tag t-int">⇄</span><span class="card-b">
        <span class="card-t">Ligar dois aparelhos</span>
        <span class="card-s">Central, cerca, porteiro, fonte e fechadura: o que liga em quê</span></span><span class="chev">›</span></button>
      <button class="card destaque" data-go="hikp:home"><span class="tag t-hik">HIK</span><span class="card-b">
        <span class="card-t">Hikvision: o que dá para fazer</span>
        <span class="card-s">Projetos, ligações com outras marcas, automação, elevador e manuais</span></span><span class="chev">›</span></button>
      <button class="card destaque" data-go="hvp:home"><span class="tag t-hik">▣</span><span class="card-b">
        <span class="card-t">Projeto de vídeo porteiro IP</span>
        <span class="card-s">Hikvision: monitores, IPs, TAGs, tempo da fechadura e roteiro pela tela</span></span><span class="chev">›</span></button>
      <button class="card destaque" data-go="axp:home"><span class="tag t-hik">◉</span><span class="card-b">
        <span class="card-t">Projeto de alarme AX PRO</span>
        <span class="card-s">Hikvision: zonas, áreas, periféricos e tempos, conferidos pelos limites da central</span></span><span class="chev">›</span></button>
      <button class="card destaque" data-go="cip:home"><span class="tag t-hik">◎</span><span class="card-b">
        <span class="card-t">Projeto de câmeras IP</span>
        <span class="card-s">Hikvision: gravador, PoE, banda e dias de gravação pelos datasheets</span></span><span class="chev">›</span></button>
      <button class="card destaque" data-go="ref:home"><span class="tag t-hik">⟳</span><span class="card-b">
        <span class="card-t">Reforma</span>
        <span class="card-s">O cliente já tem algo — o que falta para o que ele quer</span></span><span class="chev">›</span></button>
      <button class="card destaque2" data-go="mao:home"><span class="tag t-int">✋</span><span class="card-b">
        <span class="card-t">Mão na massa</span>
        <span class="card-s">Multímetro, emenda, borne, conector — do zero</span></span><span class="chev">›</span></button>
      <button class="card destaque3" data-go="eu:home"><span class="tag t-hik">☰</span><span class="card-b">
        <span class="card-t">Minha bancada</span>
        <span class="card-s">Seu equipamento, seus projetos, orçamento, relatório</span></span><span class="chev">›</span></button>
      <button class="card" data-go="sint:home"><span class="tag t-out">?</span><span class="card-b">
        <span class="card-t">O que está acontecendo?</span>
        <span class="card-s">Busca em todos os diagnósticos de uma vez</span></span><span class="chev">›</span></button>
      <button class="card" data-go="dig:home"><span class="tag t-hik">📱</span><span class="card-b">
        <span class="card-t">Configuração digital</span>
        <span class="card-s">Os apps de cada fabricante — instalador e cliente</span></span><span class="chev">›</span></button>
      <button class="card" data-go="man:home"><span class="tag t-hik">PDF</span><span class="card-b">
        <span class="card-t">Manuais oficiais</span>
        <span class="card-s">Links dos PDFs da Hikvision, Intelbras e CS</span></span><span class="chev">›</span></button>
      <h2>Equipamentos</h2>
      <button class="card" data-go="alarme:home"><span class="tag t-jfl">A</span><span class="card-b"><span class="card-t">Alarme</span></span><span class="chev">›</span></button>
      <button class="card" data-go="cam:home"><span class="tag t-int">C</span><span class="card-b"><span class="card-t">Câmeras</span></span><span class="chev">›</span></button>
      <button class="card" data-go="camal:home"><span class="tag t-hik">◉</span><span class="card-b"><span class="card-t">Câmera como alarme</span><span class="card-s">Luz, som, saída de alarme e botoeira</span></span><span class="chev">›</span></button>
      <button class="card" data-go="dvr:home"><span class="tag t-hik">D</span><span class="card-b"><span class="card-t">DVR</span></span><span class="chev">›</span></button>
      <button class="card" data-go="vp:home"><span class="tag t-out">V</span><span class="card-b"><span class="card-t">Vídeo porteiro</span></span><span class="chev">›</span></button>
      <button class="card" data-go="autom:home"><span class="tag t-jfl">⚙</span><span class="card-b"><span class="card-t">Automatizadores</span><span class="card-s">Dimensionar motor de portão</span></span><span class="chev">›</span></button>
      <button class="card" data-go="prot:home"><span class="tag t-hik">⚡</span><span class="card-b"><span class="card-t">Proteção elétrica</span><span class="card-s">DPS, surto, no-break, aterramento</span></span><span class="chev">›</span></button>
      <button class="card" data-go="condo:home"><span class="tag t-int">🏢</span><span class="card-b"><span class="card-t">Interfonia e condomínio</span><span class="card-s">MIP 1000, barramento e controle de acesso</span></span><span class="chev">›</span></button>
      <h2>Calcular</h2>
      <button class="card" data-ft="resistor"><span class="tag t-jfl">Ω</span><span class="card-b"><span class="card-t">Resistor por cores</span></span><span class="chev">›</span></button>
      <button class="card" data-ft="lente"><span class="tag t-int">◎</span><span class="card-b"><span class="card-t">Lente e reconhecimento</span></span><span class="chev">›</span></button>
      <button class="card" data-ft="queda"><span class="tag t-hik">V</span><span class="card-b"><span class="card-t">Queda de tensão</span></span><span class="chev">›</span></button>
      <button class="card" data-ft="hd"><span class="tag t-out">TB</span><span class="card-b"><span class="card-t">Armazenamento de HD</span></span><span class="chev">›</span></button>
      <button class="card" data-ft="bateria"><span class="tag t-out">Ah</span><span class="card-b"><span class="card-t">Autonomia de bateria</span></span><span class="chev">›</span></button>
      <button class="card" data-ft="fonte"><span class="tag t-out">mA</span><span class="card-b"><span class="card-t">Dimensionar fonte</span></span><span class="chev">›</span></button>
      <button class="card" data-go="prot:nobreak"><span class="tag t-hik">VA</span><span class="card-b"><span class="card-t">Nobreak</span></span><span class="chev">›</span></button>
      <h2>Entender</h2>
      <button class="card" data-go="normas:home"><span class="tag t-hik">§</span><span class="card-b"><span class="card-t">Normas e regulamentos</span></span><span class="chev">›</span></button>
      <button class="card" data-go="ferr:home"><span class="tag t-jfl">?</span><span class="card-b"><span class="card-t">Fundamentos técnicos</span></span><span class="chev">›</span></button>`;
    b.innerHTML="";
    scrollSeMudou(); return;
  }

  // ─── NORMAS ───
  if(S.mod==="normas"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Normas e regulamentos");
      const q=S.busca.toLowerCase().trim();
      const ns=q?NORMAS.filter(n=>(n.cod+" "+n.t+" "+n.area+" "+n.escopo+" "+n.pratica).toLowerCase().includes(q)):NORMAS;
      const areas=[...new Set(ns.map(n=>n.area))];
      v.innerHTML=`<h1>Normas</h1>
        <div class="block"><div class="block-t">${esc(NORMAS_INTRO.t)}</div>
          <p class="porque">${esc(NORMAS_INTRO.p)}</p></div>
        ${areas.map(ar=>`<h2>${esc(ar)}</h2>
          ${ns.filter(n=>n.area===ar).map(n=>`<button class="card" data-nor="${n.id}">
            <span class="badge ${TIPOS[n.tipo].c}" style="margin:0">${esc(TIPOS[n.tipo].t)}</span>
            <span class="card-b"><span class="card-t">${esc(n.cod)}</span>
            <span class="card-s">${esc(n.t)}</span></span><span class="chev">›</span></button>`).join("")}`).join("")
          ||'<p class="empty">Nada encontrado.</p>'}
        <h2>Leitura crítica</h2>
        <button class="card" data-nct="1"><span class="tag t-jfl">!</span><span class="card-b">
          <span class="card-t">${esc(NORMAS_CRITICA.t)}</span>
          <span class="card-s">O que obriga, o que orienta e o que é só marketing</span></span><span class="chev">›</span></button>
        ${busca("Ex.: cerca, aterramento, grau 2, LGPD")}
        <div class="block warn"><div class="block-t">Sobre o conteúdo</div>
          <p class="porque">${esc(NORMAS_INTRO.aviso)}</p></div>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
      ligaBusca();
    }
    else if(S.tela==="norma"){
      const n=S.norma, tp=TIPOS[n.tipo];
      leds(0,0,0,1,n.area);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(n.area)}</div>
        <h3>${esc(n.cod)}</h3><div class="cap">${esc(n.t)}</div></div>
        <div class="block"><span class="badge ${tp.c}">${esc(tp.t)}</span>
          <p class="porque" style="margin-top:10px">${esc(tp.d)}</p></div>
        <div class="block"><div class="block-t">Do que ela trata</div><p class="porque">${esc(n.escopo)}</p></div>
        <div class="block"><div class="block-t">O que isso significa na prática</div><p class="porque">${esc(n.pratica)}</p></div>
        ${n.trecho?`<div class="block warn"><div class="block-t">${esc(n.trecho.t)}</div><p class="porque">${esc(n.trecho.p)}</p></div>`:""}
        <div class="block warn"><div class="block-t">Atenção</div><p class="porque">${esc(n.atencao)}</p></div>
        <div class="block ok"><div class="block-t">Que peso ela tem</div><p class="porque">${esc(n.peso)}</p></div>
        <div class="block"><div class="block-t">Onde encontrar</div><p class="porque">${esc(n.onde)}</p></div>`;
      b.innerHTML=`<button class="btn" data-go="normas:home">Todas as normas</button>`;
    }
    else if(S.tela==="critica"){
      leds(0,"p",0,0,"Leitura crítica");
      v.innerHTML=`<div class="hd"><div class="eyebrow">Normas</div>
        <h3>${esc(NORMAS_CRITICA.t)}</h3></div>
        ${NORMAS_CRITICA.blocos.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <p class="porque">${esc(x.p)}</p></div>`).join("")}`;
      b.innerHTML=`<button class="btn" data-go="normas:home">Todas as normas</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── INTERFONIA E CONDOMÍNIO ───
  if(S.mod==="condo"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Condomínio");
      v.innerHTML=`<h1>Interfonia e condomínio</h1>
        <div class="block"><div class="block-t">${esc(CONDO.intro.t)}</div>
          <p class="porque">${esc(CONDO.intro.p)}</p></div>
        <h2>Etapas</h2>
        ${CONDO.etapas.map(a=>blocoAula(a,"data-cde")).join("")}
        <h2>Os ecossistemas</h2>
        ${CONDO.ecossistema.map((x,i)=>`<button class="card" data-cdeco="${i}">
          <span class="tag ${x.cor}">${sig(x.marca)}</span><span class="card-b">
          <span class="card-t">${esc(x.t)}</span><span class="card-s">${x.itens.length} equipamentos</span>
          </span><span class="chev">›</span></button>`).join("")}
        <button class="card" data-cdcrit="1"><span class="tag t-out">!</span><span class="card-b">
          <span class="card-t">${esc(CONDO.critica.t)}</span>
          <span class="card-s">Contrato, manutenção recorrente e LGPD</span></span><span class="chev">›</span></button>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }
    else if(S.tela==="etapa"){
      const a=S.aula, i=CONDO.etapas.indexOf(a);
      leds(0,"p",0,0,"Condomínio · "+a.n);
      v.innerHTML=telaAula(a,CONDO.etapas.length);
      b.innerHTML=`<button class="btn" data-go="condo:home">Etapas</button>
        ${i>0?`<button class="btn" data-cde="${CONDO.etapas[i-1].id}">Anterior</button>`:""}
        ${i<CONDO.etapas.length-1?`<button class="btn btn-p" data-cde="${CONDO.etapas[i+1].id}">Etapa ${CONDO.etapas[i+1].n}</button>`:`<button class="btn btn-p" data-go="condo:home">Concluir</button>`}`;
    }
    else if(S.tela==="eco"){
      const x=CONDO.ecossistema[S.cdEco];
      leds(1,0,0,0,x.marca);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(x.marca)}</div><h3>${esc(x.t)}</h3></div>
        ${x.itens.map(it=>`<div class="modrow ${it.conf?"mok":"mchk"}">
          <div class="modtop"><span class="modn">${esc(it.n)}</span></div>
          <div class="modnota">${esc(it.p)}</div></div>`).join("")}
        <div class="block"><div class="block-t">Capacidades</div>
          ${Object.entries(x.capacidade).map(([k,val])=>
            `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>
        <p class="src">Conforme manual e páginas de produto do fabricante.</p>`;
      b.innerHTML=`<button class="btn" data-go="condo:home">Voltar</button>`;
    }
    else if(S.tela==="critica"){
      leds(0,"p",0,0,"Contrato");
      v.innerHTML=`<div class="hd"><div class="eyebrow">Condomínio</div><h3>${esc(CONDO.critica.t)}</h3></div>
        ${CONDO.critica.blocos.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <p class="porque">${esc(x.p)}</p></div>`).join("")}`;
      b.innerHTML=`<button class="btn" data-go="condo:home">Voltar</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── AUTOMATIZADORES ───
  if(S.mod==="autom"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Automatizadores");
      v.innerHTML=`<h1>Automatizadores</h1>
        <div class="block"><div class="block-t">${esc(AUTOM.intro.t)}</div>
          <p class="porque">${esc(AUTOM.intro.p)}</p></div>
        <button class="card destaque" data-auc="1"><span class="tag t-jfl">kg</span><span class="card-b">
          <span class="card-t">Dimensionar o motor</span>
          <span class="card-s">Estima o peso pela medida e indica a faixa</span></span><span class="chev">›</span></button>
        <h2>Etapas</h2>
        ${AUTOM.etapas.map(a=>blocoAula(a,"data-aue")).join("")}
        <h2>Consulta</h2>
        <button class="card" data-aumarcas="1"><span class="tag t-int">4</span><span class="card-b">
          <span class="card-t">As marcas mais usadas</span><span class="card-s">PPA, Rossi, Garen e AGL</span></span><span class="chev">›</span></button>
        <button class="card" data-go="prot:home"><span class="tag t-hik">⚡</span><span class="card-b">
          <span class="card-t">Proteção elétrica</span><span class="card-s">DPS, surto, no-break e aterramento</span></span><span class="chev">›</span></button>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }
    else if(S.tela==="calc"){
      leds(0,"p",0,0,"Dimensionar motor");
      const mat=PORTAO_MAT.find(x=>x.id===PT.mat);
      const area=PT.larg*PT.alt, peso=area*mat.kgm2, comFolga=peso*(1+PT.folga/100);
      const faixa=PORTAO_FAIXAS.find(f=>f>=comFolga);
      const uso=PORTAO_USO.find(x=>x.id===PT.uso);
      const tipo=PORTAO_TIPO.find(x=>x.id===PT.tipo);
      const intensivo=uso.ciclos>=120;
      v.innerHTML=`<h1>Dimensionar o motor</h1>
        <p class="sub">Estimativa pela medida e pelo material. Confirme sempre no catálogo do modelo.</p>
        <div class="painel ${faixa?"pok":"pgrave"}">
          <div class="pval">${faixa?faixa+" kg":"acima de 1000 kg"}</div>
          <div class="plab">faixa de motor indicada</div>
          <div class="pdet">peso estimado ${nf(peso,0)} kg · com ${PT.folga}% de folga ${nf(comFolga,0)} kg · área ${nf(area,2)} m²</div></div>
        ${!faixa?`<div class="block warn"><div class="block-t">Fora das faixas comuns</div>
          <p class="porque">Passou de 1000 kg. Isso sai da linha residencial: consulte linha industrial ou reveja o projeto do portão com o serralheiro.</p></div>`:""}
        ${intensivo?`<div class="block warn"><div class="block-t">Uso intensivo — atenção ao ciclo de trabalho</div>
          <p class="porque">Com cerca de ${uso.ciclos} aberturas por dia, o peso deixa de ser o único critério. Confirme o ciclo por hora do modelo: linha residencial costuma ficar em torno de 30 ciclos por hora, e uso intensivo exige linha específica. Motor certo no peso e errado no ciclo queima em meses.</p></div>`:""}
        <h2>Tipo de portão</h2>
        <div class="chips">${PORTAO_TIPO.map(t=>`<button class="chip cbtn${PT.tipo===t.id?" sel":""}" data-auset="tipo:${t.id}">${esc(t.n)}</button>`).join("")}</div>
        <p class="leg">${esc(tipo.obs)}${PT.tipo==="piv"?" Calcule o peso de UMA folha — cada motor movimenta uma." :""}</p>
        <h2>Material da folha</h2>
        <div class="chips">${PORTAO_MAT.map(m=>`<button class="chip cbtn${PT.mat===m.id?" sel":""}" data-auset="mat:${m.id}">${esc(m.n)} · ${m.kgm2} kg/m²</button>`).join("")}</div>
        <p class="leg">${esc(mat.obs)}</p>
        ${sld("Largura da folha","PT.larg",PT.larg,"m",[1,10],0.1)}
        ${sld("Altura da folha","PT.alt",PT.alt,"m",[1,4],0.1)}
        ${sld("Folga de segurança","PT.folga",PT.folga,"%",[0,50],5)}
        <h2>Uso</h2>
        <div class="chips">${PORTAO_USO.map(u=>`<button class="chip cbtn${PT.uso===u.id?" sel":""}" data-auset="uso:${u.id}">${esc(u.n)}</button>`).join("")}</div>
        <p class="leg">${esc(uso.obs)} — cerca de ${uso.ciclos} aberturas por dia.</p>
        <div class="block"><div class="block-t">A conta usada</div>
          <p class="porque">Peso = largura × altura × peso por metro quadrado do material. Os valores por material são faixas de campo, não especificação de fabricante: reforços, travessas e pintura acumulada aumentam o peso real. Por isso a folga não é opcional.</p></div>
        <div class="block warn"><div class="block-t">Isto é estimativa</div>
          <p class="porque">Meça a folha inteira, não o vão. E antes de fechar, confirme no catálogo três dados do modelo exato: peso suportado, ciclos por hora e tensão. Esses três decidem, e mudam entre modelos da mesma marca.</p></div>`;
      b.innerHTML=`<button class="btn" data-go="autom:home">Início</button>
        <button class="btn btn-p" data-aue="p3">Instalação mecânica</button>`;
    }
    else if(S.tela==="etapa"){
      const a=S.aula, i=AUTOM.etapas.indexOf(a);
      leds(0,"p",0,0,"Automatizador · "+a.n);
      v.innerHTML=telaAula(a,AUTOM.etapas.length);
      b.innerHTML=`<button class="btn" data-go="autom:home">Etapas</button>
        ${i>0?`<button class="btn" data-aue="${AUTOM.etapas[i-1].id}">Anterior</button>`:""}
        ${i<AUTOM.etapas.length-1?`<button class="btn btn-p" data-aue="${AUTOM.etapas[i+1].id}">Etapa ${AUTOM.etapas[i+1].n}</button>`:`<button class="btn btn-p" data-go="autom:home">Concluir</button>`}`;
    }
    else if(S.tela==="marcas"){
      leds(1,0,0,0,"Marcas");
      v.innerHTML=`<h1>As marcas mais usadas</h1>
        ${AUTOM.marcas.map(m=>`<div class="modrow mchk">
          <div class="modtop"><span class="modn">${esc(m.n)}</span></div>
          <div class="modnota">${esc(m.obs)}</div></div>`).join("")}
        <div class="block warn"><div class="block-t">Leia com cuidado</div>
          <p class="porque">${esc(AUTOM.marcaAviso)}</p></div>`;
      b.innerHTML=`<button class="btn" data-go="autom:home">Voltar</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── PROTEÇÃO ELÉTRICA E CONECTIVIDADE ───
  if(S.mod==="prot"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Proteção elétrica");
      v.innerHTML=`<h1>Proteção elétrica</h1>
        <div class="block warn"><div class="block-t">${esc(PROTECAO.intro.t)}</div>
          <p class="porque">${esc(PROTECAO.intro.p)}</p></div>
        ${PROTECAO.itens.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <p class="porque">${esc(x.p)}</p>
          <p class="leg" style="margin-top:8px"><strong>Quando usar:</strong> ${esc(x.quando)}</p></div>`).join("")}
        <div class="block ok"><div class="block-t">O detalhe que passa despercebido</div>
          <p class="porque">${esc(PROTECAO.aviso)}</p></div>
        <h2>Calcular</h2>
        <button class="card destaque" data-go="prot:nobreak"><span class="tag t-hik">VA</span><span class="card-b">
          <span class="card-t">Dimensionar o nobreak</span>
          <span class="card-s">VA necessário e autonomia estimada</span></span><span class="chev">›</span></button>
        <h2>Conectividade</h2>
        <button class="card" data-go="prot:wifi"><span class="tag t-int">≈</span><span class="card-b">
          <span class="card-t">Módulo do equipamento ou PGM da central?</span>
          <span class="card-s">Quando cada caminho é o certo</span></span><span class="chev">›</span></button>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }
    else if(S.tela==="nobreak"){
      leds(0,"p",0,0,"Nobreak");
      let wTotal=0;
      NB.itens.forEach(it=>{ wTotal += NOBREAK.cargas[it.c].w * it.q; });
      const wComFolga = wTotal*(1+NB.folga/100);
      const vaNecessario = NB.fp>0 ? wComFolga/NB.fp : 0;
      const whUtil = 12*NB.ah*NB.nbat*(NB.dod/100)*0.9;
      const horas = wTotal>0 ? whUtil/wTotal : 0;
      v.innerHTML=`<h1>Nobreak</h1>
        <p class="sub">Some o que vai ficar protegido e descubra o VA necessário e quanto tempo dura.</p>
        <div class="painel ${wTotal>0?"pok":"palerta"}">
          <div class="pval">${nf(vaNecessario,0)} VA</div>
          <div class="plab">potência mínima do nobreak</div>
          <div class="pdet">${nf(wTotal,1)} W somados · ${nf(wComFolga,1)} W com ${NB.folga}% de folga · fator de potência ${NB.fp}</div></div>
        <div class="painel ${horas>=2?"pok":horas>=1?"palerta":"pgrave"}">
          <div class="pval">${horas>=1?nf(horas,1)+" h":nf(horas*60,0)+" min"}</div>
          <div class="plab">autonomia estimada</div>
          <div class="pdet">${NB.nbat}× bateria de ${NB.ah} Ah · ${nf(whUtil,0)} Wh utilizáveis</div></div>
        <div class="block warn"><div class="block-t">VA não é watt</div>
          <p class="porque">Watts = VA × fator de potência. Na linha de entrada o fator costuma ser 0,5, então um nobreak de 1440 VA entrega cerca de 720 W reais. Se você somar watts e comparar direto com o VA da caixa, compra metade do que precisa.</p></div>
        <h2>O que vai ficar protegido</h2>
        ${NB.itens.length?NB.itens.map((it,i)=>`<div class="linha">
          <span class="linhat">${esc(NOBREAK.cargas[it.c].n)}</span>
          <span class="linhaq">${it.q} × ${NOBREAK.cargas[it.c].w} W</span>
          <button class="mini" data-nbmenos="${i}">−</button><button class="mini" data-nbmais="${i}">+</button>
          <button class="del" data-nbdel="${i}">remover</button></div>`).join("")
          :'<p class="empty">Nada adicionado ainda.</p>'}
        <h2>Adicionar</h2>
        <div class="chips">${NOBREAK.cargas.map((c,i)=>
          `<button class="chip cbtn" data-nbadd="${i}">+ ${esc(c.n)} · ${c.w} W</button>`).join("")}</div>
        <h2>Fator de potência do nobreak</h2>
        <div class="chips">
          <button class="chip cbtn${NB.fp===0.5?" sel":""}" data-nbset="fp:0.5">0,5 — linha de entrada</button>
          <button class="chip cbtn${NB.fp===0.7?" sel":""}" data-nbset="fp:0.7">0,7 — quando não souber</button>
          <button class="chip cbtn${NB.fp===1?" sel":""}" data-nbset="fp:1">1,0 — senoidal pura profissional</button>
        </div>
        ${sld("Folga de segurança","NB.folga",NB.folga,"%",[0,60],5)}
        <h2>Bateria</h2>
        ${sld("Capacidade de cada bateria","NB.ah",NB.ah,"Ah",[7,100],1)}
        ${sld("Quantidade de baterias","NB.nbat",NB.nbat,"un",[1,8],1)}
        ${sld("Profundidade de descarga","NB.dod",NB.dod,"%",[20,60],5)}
        <div class="block"><div class="block-t">Por que 35% e não 100%</div>
          <p class="porque">Calibrei esta conta contra a tabela oficial de autonomia da linha XNB da Intelbras. Com 35% de profundidade de descarga e rendimento de 90%, o resultado bate com o que o fabricante publica — por exemplo, cerca de 2h24 para um gravador de 4 canais com 4 câmeras. Usar 100% da capacidade dá um número bonito no papel que não acontece na prática.</p></div>
        <div class="block warn"><div class="block-t">Três coisas que mudam o resultado</div>
          <div class="cause">Onda senoidal pura ou por aproximação: gravador e câmera IP usam fonte chaveada e trabalham melhor com senoidal pura. Confira na ficha — é o que mais muda o preço entre modelos de mesmo VA.</div>
          <div class="cause">Roteador e modem: proteger só o gravador mantém a gravação e perde a notificação. Se o cliente quer ser avisado durante a queda, eles precisam entrar na conta.</div>
          <div class="cause">A central de alarme já tem bateria própria de 12 V e 7 Ah. Ela não precisa do nobreak — o que precisa é gravador, switch, rede e monitor.</div></div>
        <p class="src">Consumos conforme os manuais indicados em cada item. Calibração conforme tabela de autonomia da linha XNB, Intelbras.</p>`;
      b.innerHTML=`<button class="btn" data-go="prot:home">Proteção elétrica</button>
        <button class="btn btn-p" data-go="ferr:home">Outras calculadoras</button>`;
    }
    else if(S.tela==="wifi"){
      leds(0,"p",0,0,"Conectividade");
      v.innerHTML=`<div class="hd"><div class="eyebrow">Conectividade</div>
        <h3>${esc(MODWIFI.intro.t)}</h3></div>
        <div class="block"><p class="porque">${esc(MODWIFI.intro.p)}</p></div>
        ${MODWIFI.comparacao.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <div class="uso"><span class="usom">A favor</span><span>${esc(x.bom)}</span></div>
          <div class="uso"><span class="usom" style="color:var(--red)">Contra</span><span>${esc(x.ruim)}</span></div></div>`).join("")}
        <div class="block warn"><div class="block-t">Antes de comprar o módulo</div>
          <p class="porque">${esc(MODWIFI.nota)}</p></div>`;
      b.innerHTML=`<button class="btn" data-go="prot:home">Voltar</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── CÂMERA COMO ALARME ───
  if(S.mod==="camal"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Câmera como alarme");
      v.innerHTML=`<h1>Câmera como alarme</h1>
        <div class="block"><div class="block-t">${esc(CAMALARME.intro.t)}</div>
          <p class="porque">${esc(CAMALARME.intro.p)}</p></div>
        <h2>As ${CAMALARME.modos.length} formas de usar</h2>
        ${CAMALARME.modos.map(m=>`<button class="aula" data-camod="${m.id}">
          <span class="aula-n">${m.n}</span><span class="aula-b">
          <span class="aula-t">${esc(m.t)}</span><span class="aula-s">${esc(m.quando)}</span>
          </span><span class="chev">›</span></button>`).join("")}
        <h2>Consulta</h2>
        <button class="card" data-camod="mods"><span class="tag t-hik">${CAMALARME.modelos.length}</span><span class="card-b">
          <span class="card-t">Modelos com essas funções</span>
          <span class="card-s">Hikvision e Intelbras, com os terminais confirmados</span></span><span class="chev">›</span></button>
        <button class="card" data-camod="crit"><span class="tag t-jfl">!</span><span class="card-b">
          <span class="card-t">${esc(CAMALARME.critica.t)}</span>
          <span class="card-s">Onde ela ganha da central e onde perde</span></span><span class="chev">›</span></button>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }
    else if(S.tela==="modo"){
      const m=CAMALARME.modos.find(x=>x.id===S.caMod), i=CAMALARME.modos.indexOf(m);
      leds(0,"p",0,0,"Modo "+m.n);
      v.innerHTML=`<div class="hd"><div class="eyebrow">Forma ${m.n} de ${String(CAMALARME.modos.length).padStart(2,"0")}</div>
        <h3>${esc(m.t)}</h3><div class="cap">${esc(m.quando)}</div></div>
        <div class="block"><div class="block-t">Como se monta</div>
          ${m.como.map((p,n)=>`<div class="pass">
            <div class="pass-t"><span class="pass-n">${String(n+1).padStart(2,"0")}</span><span>${esc(p.t)}</span></div>
            <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
        <div class="block warn"><div class="block-t">Os limites, para falar com o cliente</div>
          ${m.limites.map(x=>`<div class="cause">${esc(x)}</div>`).join("")}</div>
        <div class="block ok"><div class="block-t">Onde isso é a melhor escolha</div>
          <p class="porque">${esc(m.ideal)}</p></div>
        ${m.fonte?`<p class="src">Fonte: ${esc(m.fonte)}.</p>`:""}`;
      b.innerHTML=`<button class="btn" data-go="camal:home">Voltar</button>
        ${i<CAMALARME.modos.length-1?`<button class="btn btn-p" data-camod="${CAMALARME.modos[i+1].id}">Forma ${CAMALARME.modos[i+1].n}</button>`:`<button class="btn btn-p" data-camod="mods">Ver modelos</button>`}`;
    }
    else if(S.tela==="modelos"){
      leds(1,0,0,0,"Modelos");
      v.innerHTML=`<h1>Modelos</h1>
        <p class="sub">Com luz de alerta, aviso sonoro, áudio ou terminais de alarme.</p>
        ${CAMALARME.modelos.map(x=>`<div class="modrow ${x.conf?"mok":"mchk"}">
          <div class="modtop"><span class="modm">${esc(x.m)}</span><span class="modn">${esc(x.mod)}</span></div>
          <div class="modnota">${esc(x.tipo)}</div>
          ${Object.entries(x.specs).map(([k,val])=>
            `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}
          <div class="modfoot">${x.conf?"confirmado":"a confirmar"} · ${esc(x.fonte)}</div>
        </div>`).join("")}`;
      b.innerHTML=`<button class="btn" data-go="camal:home">Voltar</button>`;
    }
    else if(S.tela==="critica"){
      leds(0,"p",0,0,"Comparação");
      v.innerHTML=`<div class="hd"><div class="eyebrow">Câmera como alarme</div>
        <h3>${esc(CAMALARME.critica.t)}</h3></div>
        ${CAMALARME.critica.blocos.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <p class="porque">${esc(x.p)}</p></div>`).join("")}`;
      b.innerHTML=`<button class="btn" data-go="camal:home">Voltar</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── MODO REFORMA ───
  if(S.mod==="ref"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Reforma · o que já existe");
      v.innerHTML=`<h1>Reforma</h1>
        <p class="sub">Para quando o cliente já tem alguma coisa instalada e quer somar. Marque o que existe hoje.</p>
        ${REF_CAMPOS.map(c=>`<h2>${esc(c.t)}</h2>
          <div class="chips">${c.opcoes.map(o=>
            `<button class="chip cbtn${S.refT[c.id]===o.v?" sel":""}" data-reft="${c.id}:${o.v}">${esc(o.r)}</button>`).join("")}</div>`).join("")}
        <div class="block"><div class="block-t">Não sabe algum item?</div>
          <p class="porque">Marque a opção mais próxima e o app vai te dizer o que confirmar no local. É melhor uma resposta com ressalva do que nenhuma.</p></div>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>
        <button class="btn btn-p" data-go="ref:quer">O que ele quer</button>`;
    }
    else if(S.tela==="quer"){
      leds(0,"p",0,0,"Reforma · objetivos");
      v.innerHTML=`<h1>O que ele quer passar a ter</h1>
        <p class="sub">Marque tudo que o cliente pediu. O app avalia um por um.</p>
        <div class="grid2">${REF_OBJETIVOS.map(o=>{
          const on=S.refQ.includes(o.id);
          return `<button class="comp${on?" on":""}" data-refq="${o.id}">
            <span class="compt">${esc(o.nome)}</span></button>`;}).join("")}</div>
        <p class="leg">${S.refQ.length?S.refQ.length+" objetivo"+(S.refQ.length>1?"s":"")+" marcado"+(S.refQ.length>1?"s":""):"Nenhum marcado ainda"}</p>`;
      b.innerHTML=`<button class="btn" data-go="ref:home">O que já tem</button>
        ${S.refQ.length?`<button class="btn btn-p" data-go="ref:result">Avaliar</button>`:""}`;
    }
    else if(S.tela==="result"){
      leds(0,0,0,1,"Reforma · resultado");
      const avals=S.refQ.map(id=>({o:REF_OBJETIVOS.find(x=>x.id===id), r:refAvaliar(id,S.refT)}));
      avals.sort((a,b2)=>REF_V[a.r.v].o-REF_V[b2.r.v].o);
      const mats=[...new Set(avals.flatMap(a=>a.r.mat))];
      const bloq=avals.filter(a=>a.r.v==="nao");
      const trocas=avals.filter(a=>a.r.v==="troca");
      const cJa=avals.filter(a=>a.r.v==="ok"||a.r.v==="config").length;
      v.innerHTML=`<div class="hd"><div class="eyebrow">Avaliação</div>
        <h3>${avals.length} objetivo${avals.length>1?"s":""}</h3>
        <div class="cap">${cJa} já dá com o que tem · ${avals.length-cJa} precisa de algo</div></div>
        ${bloq.length?`<div class="block warn"><div class="block-t">Não dá desse jeito</div>
          ${bloq.map(a=>`<div class="cause"><strong>${esc(a.o.nome)}:</strong> ${esc(a.r.t)}</div>`).join("")}</div>`:""}
        ${trocas.length?`<div class="block"><div class="block-t">Exige comprar ou trocar equipamento</div>
          ${trocas.map(a=>`<div class="cause">${esc(a.o.nome)} — ${esc(a.r.t)}</div>`).join("")}</div>`:""}
        <h2>Objetivo por objetivo</h2>
        ${avals.map(a=>`<button class="card" data-refver="${a.o.id}">
          <span class="badge ${REF_V[a.r.v].c}" style="margin:0">${esc(REF_V[a.r.v].t.split(" ")[0])}</span>
          <span class="card-b"><span class="card-t">${esc(a.o.nome)}</span>
          <span class="card-s">${esc(a.r.t)}</span></span><span class="chev">›</span></button>`).join("")}
        ${mats.length?`<div class="block ok"><div class="block-t">Lista de compras consolidada</div>
          ${mats.map(m=>`<div class="step"><span class="step-n">·</span><span>${esc(m)}</span></div>`).join("")}
          <p class="leg" style="margin-top:12px">Some seus preços em Minha bancada para virar orçamento.</p></div>`:""}
        <div class="block warn"><div class="block-t">Antes de passar preço</div>
          <p class="porque">Confirme no local o modelo exato de cada equipamento que já está instalado. Este resultado vale para o que você marcou — se o gravador for outro modelo, ou a central for uma versão diferente, o caminho pode mudar.</p></div>`;
      b.innerHTML=`<button class="btn" data-go="ref:quer">Mudar objetivos</button>
        <button class="btn" data-go="ref:home">Mudar o que existe</button>`;
    }
    else if(S.tela==="ficha"){
      const o=REF_OBJETIVOS.find(x=>x.id===S.refVer), r=refAvaliar(S.refVer,S.refT), vb=REF_V[r.v];
      leds(0,0,0,1,o.nome);
      v.innerHTML=`<div class="hd"><div class="eyebrow">Objetivo</div>
        <h3>${esc(o.nome)}</h3></div>
        <div class="block ${r.v==="nao"?"warn":(r.v==="ok"||r.v==="config")?"ok":""}">
          <span class="badge ${vb.c}">${esc(vb.t)}</span>
          <p class="porque" style="margin-top:10px"><strong>${esc(r.t)}</strong></p></div>
        <div class="block"><div class="block-t">O caminho</div>
          ${r.passos.map((p,i)=>`<div class="step"><span class="step-n">${String(i+1).padStart(2,"0")}</span><span>${esc(p)}</span></div>`).join("")}</div>
        ${r.mat.length?`<div class="block"><div class="block-t">O que comprar</div>
          <div class="chips">${r.mat.map(m=>`<span class="chip">${esc(m)}</span>`).join("")}</div></div>`:""}
        ${r.avisos.length?`<div class="block warn"><div class="block-t">Atenção</div>
          ${r.avisos.map(x=>`<div class="cause">${esc(x)}</div>`).join("")}</div>`:""}`;
      b.innerHTML=`<button class="btn" data-go="ref:result">Voltar</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── CONFIGURAÇÃO DIGITAL ───
  if(S.mod==="dig"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Configuração digital");
      v.innerHTML=`<h1>Configuração digital</h1>
        <div class="block"><div class="block-t">${esc(DIGITAL.intro.t)}</div>
          <p class="porque">${esc(DIGITAL.intro.p)}</p></div>
        <h2>Escolha o fabricante</h2>
        ${DIGITAL.marcas.map(m=>`<button class="card" data-digm="${m.id}">
          <span class="tag ${m.cor}">${sig(m.nome)}</span><span class="card-b">
          <span class="card-t">${esc(m.nome)}</span><span class="card-s">${m.apps.length} apps · ${m.etapas.length} etapas</span></span><span class="chev">›</span></button>`).join("")}
        <button class="card" data-digcrit="1"><span class="tag t-out">!</span><span class="card-b">
          <span class="card-t">${esc(DIGITAL_CRITICA.t)}</span></span><span class="chev">›</span></button>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }
    else if(S.tela==="marca"){
      const m=DIGITAL.marcas.find(x=>x.id===S.digM);
      leds(0,"p",0,0,m.nome);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(m.nome)}</div>
        <h3>Configuração digital</h3><div class="cap">${esc(m.resumo)}</div></div>
        <h2>Os apps</h2>
        ${m.apps.map(a=>`<div class="block"><div class="block-t">${esc(a.nome)} · ${esc(a.papel)}</div>
          <p class="porque">${esc(a.cobre)}</p><p class="leg" style="margin-top:6px">${esc(a.obs)}</p></div>`).join("")}
        <h2>Passo a passo</h2>
        ${m.etapas.map(a=>blocoAula(a,"data-dige")).join("")}`;
      b.innerHTML=`<button class="btn" data-go="dig:home">Fabricantes</button>`;
    }
    else if(S.tela==="etapa"){
      const m=DIGITAL.marcas.find(x=>x.id===S.digM), a=S.aula, i=m.etapas.indexOf(a);
      leds(0,"p",0,0,m.nome+" · "+a.n);
      v.innerHTML=telaAula(a,m.etapas.length);
      b.innerHTML=`<button class="btn" data-go="dig:marca">Etapas</button>
        ${i>0?`<button class="btn" data-dige="${m.etapas[i-1].id}">Anterior</button>`:""}
        ${i<m.etapas.length-1?`<button class="btn btn-p" data-dige="${m.etapas[i+1].id}">Etapa ${m.etapas[i+1].n}</button>`:`<button class="btn btn-p" data-go="dig:marca">Concluir</button>`}`;
    }
    else if(S.tela==="critica"){
      leds(0,"p",0,0,"Comparação");
      v.innerHTML=`<div class="hd"><div class="eyebrow">Configuração digital</div>
        <h3>${esc(DIGITAL_CRITICA.t)}</h3></div>
        ${DIGITAL_CRITICA.blocos.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <p class="porque">${esc(x.p)}</p></div>`).join("")}`;
      b.innerHTML=`<button class="btn" data-go="dig:home">Fabricantes</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── MINHA BANCADA ───
  if(S.mod==="eu"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Minha bancada");
      v.innerHTML=`<h1>Minha bancada</h1>
        <p class="sub">Fica salvo neste aparelho. Exporte de vez em quando, em Backup.</p>
        ${!LS_OK?`<div class="block warn"><div class="block-t">Armazenamento local indisponível</div>
          <p class="porque">Este navegador não deixa salvar dados localmente — comum em aba anônima. Abra o arquivo num navegador normal para usar esta parte.</p></div>`:""}
        <button class="card" data-eu="equipLista"><span class="tag t-jfl">+</span><span class="card-b">
          <span class="card-t">Meu equipamento</span><span class="card-s">${EQ.length} cadastrado${EQ.length!==1?"s":""}</span></span><span class="chev">›</span></button>
        <button class="card" data-eu="projLista"><span class="tag t-int">◆</span><span class="card-b">
          <span class="card-t">Meus projetos</span><span class="card-s">${PROJ.length} salvo${PROJ.length!==1?"s":""}</span></span><span class="chev">›</span></button>
        <button class="card" data-go="hikp:home"><span class="tag t-hik">HIK</span><span class="card-b">
          <span class="card-t">Projetos Hikvision</span><span class="card-s">${hvpLista().length} de porteiro, ${axpLista().length} de alarme, ${cipLista().length} de câmeras</span></span><span class="chev">›</span></button>
        <button class="card" data-eu="orcamento"><span class="tag t-hik">R$</span><span class="card-b">
          <span class="card-t">Orçamento</span><span class="card-s">Seus preços, seu cálculo</span></span><span class="chev">›</span></button>
        <button class="card" data-eu="relLista"><span class="tag t-out">✓</span><span class="card-b">
          <span class="card-t">Relatório de entrega</span><span class="card-s">${RELAT.length} gerado${RELAT.length!==1?"s":""}</span></span><span class="chev">›</span></button>
        <button class="card" data-eu="backup"><span class="tag t-out">⇅</span><span class="card-b">
          <span class="card-t">Backup</span><span class="card-s">Exportar ou importar tudo</span></span><span class="chev">›</span></button>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }

    // ── MEU EQUIPAMENTO ──
    else if(S.tela==="equipLista"){
      leds(1,0,0,0,"Meu equipamento");
      v.innerHTML=`<h1>Meu equipamento</h1>
        <p class="sub">Anotações suas sobre equipamento que os manuais deste app não cobrem.</p>
        <button class="card destaque" data-eqnovo="1"><span class="tag t-jfl">+</span><span class="card-b">
          <span class="card-t">Novo equipamento</span></span><span class="chev">›</span></button>
        ${EQ.length?EQ.map(x=>{const c=CATS_EQ.find(cc=>cc.id===x.cat);
          return `<button class="card" data-eqver="${x.id}"><span class="tag t-out">${esc((c?c.nome:"?").slice(0,3).toUpperCase())}</span>
          <span class="card-b"><span class="card-t">${esc(x.nome||"(sem nome)")}</span>
          <span class="card-s">${esc(x.marca||"")}${x.marca&&c?" · ":""}${esc(c?c.nome:"")}</span></span><span class="chev">›</span></button>`;
        }).join(""):'<p class="empty">Nenhum equipamento cadastrado ainda.</p>'}`;
      b.innerHTML=`<button class="btn" data-eu="home">Minha bancada</button>`;
    }
    else if(S.tela==="equipForm"){
      leds(0,"p",0,0,EQF.id?"Editar equipamento":"Novo equipamento");
      v.innerHTML=`<h1>${EQF.id?"Editar":"Novo"} equipamento</h1>
        <p class="sub">Fica salvo só neste aparelho.</p>
        <h2>Categoria</h2>
        <div class="chips">${CATS_EQ.map(c=>`<button class="chip cbtn${EQF.cat===c.id?" sel":""}" data-eqchip="cat:${c.id}">${esc(c.nome)}</button>`).join("")}</div>
        <h2>Como se liga</h2>
        <div class="chips">${LIGACOES.map(l=>`<button class="chip cbtn${EQF.lig===l?" sel":""}" data-eqchip="lig:${l}">${esc(l)}</button>`).join("")}</div>
        <h2>Nome e fabricante</h2>
        <input class="search" id="eq_nome" placeholder="Nome do equipamento" value="${esc(EQF.nome||"")}">
        <div style="height:8px"></div>
        <input class="search" id="eq_marca" placeholder="Fabricante ou marca" value="${esc(EQF.marca||"")}">
        <h2>Ficha técnica</h2>
        <p class="leg">Uma informação por linha, assim: Campo: valor</p>
        <textarea class="ta" id="eq_specsTxt" rows="4" placeholder="Alimentação: 12 Vdc">${esc(EQF.specsTxt||"")}</textarea>
        <h2>Como instalar e ligar</h2>
        <p class="leg">Um passo por linha</p>
        <textarea class="ta" id="eq_comoTxt" rows="5" placeholder="Ligue o positivo em...">${esc(EQF.comoTxt||"")}</textarea>
        <h2>Avisos e cuidados</h2>
        <p class="leg">Um por linha</p>
        <textarea class="ta" id="eq_avisosTxt" rows="3" placeholder="Não inverter a polaridade">${esc(EQF.avisosTxt||"")}</textarea>
        <h2>Usei junto com</h2>
        <div class="chips">${[{id:"",nome:"Não especificar",marca:""}].concat(FAMILIAS).map(f=>`<button class="chip cbtn${EQF.fam===f.id?" sel":""}" data-eqchip="fam:${f.id}">${esc(f.nome||f.marca)}</button>`).join("")}</div>
        <h2>Fonte</h2>
        <input class="search" id="eq_fonte" placeholder="Manual, datasheet, ou como você descobriu" value="${esc(EQF.fonte||"")}">
        <p class="src">Isto é anotação sua. Não foi conferido por ninguém além de você.</p>`;
      b.innerHTML=`<button class="btn" data-eu="equipLista">Cancelar</button>
        <button class="btn btn-p" data-eqsave="1">Salvar</button>`;
    }
    else if(S.tela==="equipView"){
      const x=EQ.find(e=>e.id===S.eqVerId);
      if(!x){S.tela="equipLista";render();return;}
      const c=CATS_EQ.find(cc=>cc.id===x.cat), fam=FAMILIAS.find(f=>f.id===x.fam);
      leds(1,0,0,0,x.nome);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(x.marca||"Sem marca informada")}</div>
        <h3>${esc(x.nome)}</h3><div class="cap">${esc(c?c.nome:"")}${x.lig?" · "+esc(x.lig):""}</div></div>
        ${x.specs&&x.specs.length?`<div class="block"><div class="block-t">Ficha técnica</div>
          ${x.specs.map(s=>`<div class="spec"><span class="spec-k">${esc(s.k)}</span><span class="spec-v">${esc(s.v)}</span></div>`).join("")}</div>`:""}
        ${x.como&&x.como.length?`<div class="block"><div class="block-t">Como instalar e ligar</div>
          ${x.como.map((p,i)=>`<div class="step"><span class="step-n">${String(i+1).padStart(2,"0")}</span><span>${esc(p)}</span></div>`).join("")}</div>`:""}
        ${x.avisos&&x.avisos.length?`<div class="block warn"><div class="block-t">Avisos</div>
          ${x.avisos.map(a=>`<div class="cause">${esc(a)}</div>`).join("")}</div>`:""}
        ${fam?`<div class="block ok"><div class="block-t">Usado com</div><p class="porque">${esc(fam.nome)}</p></div>`:""}
        <p class="src">${x.fonte?esc(x.fonte):"Anotação própria, sem fonte registrada."}</p>`;
      b.innerHTML=`<button class="btn" data-eu="equipLista">Voltar</button>
        <button class="btn" data-eqeditar="${x.id}">Editar</button>
        <button class="btn" data-eqdel="${x.id}" style="color:var(--red)">Excluir</button>`;
    }

    // ── MEUS PROJETOS ──
    else if(S.tela==="projLista"){
      leds(1,0,0,0,"Meus projetos");
      v.innerHTML=`<h1>Meus projetos</h1>
        <p class="sub">${PROJ.length} salvo${PROJ.length!==1?"s":""} neste aparelho.</p>
        ${PROJ.length?PROJ.slice().reverse().map(p=>{const f=FAMILIAS.find(x=>x.id===p.famId);
          return `<button class="card" data-projver="${p.id}"><span class="tag ${f?f.cor:"t-out"}">${f?sig(f.marca):"?"}</span>
          <span class="card-b"><span class="card-t">${esc(p.cliente)}</span>
          <span class="card-s">${esc(p.data)} · ${f?esc(f.nome):""} · ${p.comp.length} periférico${p.comp.length!==1?"s":""}</span></span><span class="chev">›</span></button>`;
        }).join(""):'<p class="empty">Nenhum projeto salvo ainda. Salve um a partir de Projeto → Ver o projeto.</p>'}`;
      b.innerHTML=`<button class="btn" data-eu="home">Minha bancada</button>`;
    }

    // ── ORÇAMENTO ──
    else if(S.tela==="orcamento"){
      leds(0,"p",0,0,"Orçamento");
      const subtotal=S.orcItens.reduce((s,i)=>s+i.preco*i.qtd,0)+(ORC.horas||0)*(PRECOS.horaValor||0);
      const total=subtotal*(1+(ORC.margem||0)/100);
      v.innerHTML=`<h1>Orçamento</h1>
        <p class="sub">Seus preços, salvos neste aparelho.</p>
        <div class="painel pok"><div class="pval">R$ ${nf(total,2)}</div>
          <div class="plab">com margem de ${ORC.margem||0}%</div>
          <div class="pdet">subtotal R$ ${nf(subtotal,2)}</div></div>
        ${S.orcAviso?`<div class="block${S.orcAviso.sem?" warn":""}"><p class="porque">Entraram ${S.orcAviso.n} item(ns) do projeto de ${esc(S.orcAviso.origem)}.${S.orcAviso.sem?" "+S.orcAviso.sem+" ficaram sem preço: digite o valor na linha. O preço vem de Meus preços quando o nome cadastrado aparece no nome da peça.":" Os preços vieram de Meus preços."}</p></div>`:""}
        <h2>Cliente</h2>
        <input class="search" id="orc_cliente" value="${esc(lsGet("orc_cliente","")||"")}" placeholder="Nome do cliente (sai no PDF)" autocomplete="off">
        <h2>Itens deste orçamento</h2>
        ${S.orcItens.length?S.orcItens.map((it,i)=>`<div class="linha orcl">
          <span class="linhat">${esc(it.nome)}</span>
          <span class="linhaq">${it.qtd} × R$ <input class="search orcpr" data-orcpr="${i}" value="${it.preco?nf(it.preco,2):""}" placeholder="preço" inputmode="decimal" aria-label="Preço de ${esc(it.nome)}" autocomplete="off"></span>
          <button class="mini" data-orcmenos="${i}">−</button><button class="mini" data-orcmais="${i}">+</button>
          <button class="del" data-orcdel="${i}">remover</button>
          ${it.preco&&!PRECOS.itens.some(x=>orcNorm(x.nome)===orcNorm(it.nome))?`<button class="chip cbtn" data-orcguarda="${i}">Guardar em Meus preços</button>`:""}</div>`).join(""):'<p class="empty">Nenhum item ainda.</p>'}
        <h2>Mão de obra</h2>
        ${sld("Horas","ORC.horas",ORC.horas||0,"h",[0,80],1)}
        <p class="leg">Valor da hora: R$ ${nf(PRECOS.horaValor||0,2)} — ajuste em Meus preços</p>
        ${sld("Margem","ORC.margem",ORC.margem||0,"%",[0,100],5)}
        <p class="leg">O PDF para o cliente põe a margem dentro do preço de cada item e não mostra a palavra margem. O Baixar (texto) é para você e mostra a margem.</p>
        <h2>Adicionar do seu catálogo</h2>
        ${PRECOS.itens.length?`<div class="chips">${PRECOS.itens.map((it,i)=>`<button class="chip cbtn" data-orcuse="${i}">+ ${esc(it.nome)} · R$ ${nf(it.preco,2)}</button>`).join("")}</div>`
          :'<p class="leg">Cadastre preços em Meus preços, abaixo.</p>'}
        <button class="card" data-eu="precos"><span class="tag t-jfl">R$</span><span class="card-b">
          <span class="card-t">Meus preços</span><span class="card-s">${PRECOS.itens.length} item${PRECOS.itens.length!==1?"s":""} cadastrado${PRECOS.itens.length!==1?"s":""}</span></span><span class="chev">›</span></button>`;
      b.innerHTML=`<button class="btn" data-eu="home">Início</button>
        <button class="btn" data-orcbaixar="1">Baixar</button>
        <button class="btn btn-p" data-orcpdf="1">PDF</button>`;
    }
    else if(S.tela==="precos"){
      leds(1,0,0,0,"Meus preços");
      v.innerHTML=`<h1>Meus preços</h1>
        <p class="sub">Sua tabela pessoal. Fica só neste aparelho.</p>
        <h2>Valor da sua hora</h2>
        <input class="search" id="pr_hora" placeholder="R$ por hora" value="${PRECOS.horaValor||""}" inputmode="decimal">
        <button class="btn btn-p" data-prhora="1" style="width:100%;margin:8px 0 4px">Salvar valor da hora</button>
        <h2>Itens · ${PRECOS.itens.length}</h2>
        ${PRECOS.itens.length?PRECOS.itens.map((it,i)=>`<div class="linha"><span class="linhat">${esc(it.nome)}</span>
          <span class="linhaq">R$ ${nf(it.preco,2)}</span>
          <button class="del" data-prdel="${i}">remover</button></div>`).join(""):'<p class="empty">Nenhum item ainda.</p>'}
        <h2>Adicionar item</h2>
        <input class="search" id="pr_nome" placeholder="Ex.: Cabo UTP CAT5 (metro)">
        <div style="height:8px"></div>
        <input class="search" id="pr_preco" placeholder="Preço em R$" inputmode="decimal">
        <button class="btn btn-p" data-pradd="1" style="width:100%;margin-top:8px">Adicionar</button>
        <h2>Condições no PDF do orçamento</h2>
        <p class="leg">Em branco, o PDF sai com a linha para preencher à mão.</p>
        <input class="search" id="pr_validade" placeholder="Validade em dias (ex.: 15)" inputmode="numeric" value="${esc(String(PRECOS.validade||""))}">
        <div style="height:8px"></div>
        <input class="search" id="pr_pagamento" placeholder="Forma de pagamento (ex.: 50% na aprovação e 50% na entrega)" value="${esc(PRECOS.pagamento||"")}">
        <button class="btn btn-p" data-prcond="1" style="width:100%;margin-top:8px">Salvar condições</button>`;
      b.innerHTML=`<button class="btn" data-eu="orcamento">Voltar ao orçamento</button>`;
    }

    // ── RELATÓRIO DE ENTREGA ──
    else if(S.tela==="relLista"){
      leds(1,0,0,0,"Relatório de entrega");
      v.innerHTML=`<h1>Relatório de entrega</h1>
        <p class="sub">Checklist assinado pelo cliente, pra você guardar.</p>
        <button class="card destaque" data-relnovo="1"><span class="tag t-jfl">+</span><span class="card-b">
          <span class="card-t">Novo relatório</span></span><span class="chev">›</span></button>
        ${RELAT.length?RELAT.slice().reverse().map(r=>`<button class="card" data-relver="${r.id}"><span class="tag t-out">✓</span>
          <span class="card-b"><span class="card-t">${esc(r.cliente)}</span>
          <span class="card-s">${esc(r.data)} · ${r.checklist.filter(c=>c.ok).length}/${r.checklist.length} conferidos</span></span><span class="chev">›</span></button>`).join("")
          :'<p class="empty">Nenhum relatório gerado ainda.</p>'}`;
      b.innerHTML=`<button class="btn" data-eu="home">Minha bancada</button>`;
    }
    else if(S.tela==="relForm"){
      leds(0,"p",0,0,"Novo relatório");
      v.innerHTML=`<h1>Novo relatório</h1>
        <p class="sub">Marque o que você conferiu. Toque de novo para desmarcar.</p>
        <input class="search" id="rl_cliente" placeholder="Nome do cliente" value="${esc(RELF.cliente||"")}">
        <div style="height:8px"></div>
        <input class="search" id="rl_endereco" placeholder="Endereço" value="${esc(RELF.endereco||"")}">
        <h2>Checklist</h2>
        ${RELF.checklist.map((c,i)=>`<button class="chk${c.ok?" on":""}" data-relchk="${i}">
          <span class="chkbox">${c.ok?"✓":""}</span><span>${esc(c.item)}</span></button>`).join("")}
        <h2>Outros itens conferidos</h2>
        <p class="leg">Um por linha — entram já marcados</p>
        <textarea class="ta" id="rl_extras" rows="3" placeholder="Ex.: RSSI de todos os sensores acima de 66">${esc(RELF.extras||"")}</textarea>
        ${relRedeFormHTML()}
        <div class="block"><div class="block-t">Assinatura do cliente</div>
          <canvas id="sigpad" width="300" height="150" style="width:100%;height:150px;background:#fff;border-radius:8px;touch-action:none;display:block"></canvas>
          <button class="btn" data-sigclear="1" style="margin-top:8px">Limpar assinatura</button></div>
        ${relFotosHTML()}`;
      b.innerHTML=`<button class="btn" data-eu="relLista">Cancelar</button>
        <button class="btn" data-relpdf="1">PDF</button>
        <button class="btn btn-p" data-relgerar="1">Salvar e baixar</button>`;
    }
    else if(S.tela==="relView"){
      const r=RELAT.find(x=>x.id===S.relVerId);
      if(!r){S.tela="relLista";render();return;}
      leds(1,0,0,0,r.cliente);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(r.data)}</div>
        <h3>${esc(r.cliente)}</h3><div class="cap">${esc(r.endereco||"")}</div></div>
        <div class="block"><div class="block-t">Checklist</div>
          ${r.checklist.map(c=>`<div class="step"><span class="step-n">${c.ok?"✓":"—"}</span><span>${esc(c.item)}</span></div>`).join("")}</div>
        ${relRedeLimpa(r.rede).length?`<div class="block"><div class="block-t">Endereços na rede</div>${relRedeLimpa(r.rede).map(x=>`<div class="step"><span>${esc(x.ap)}: ${esc(x.cabo||"—")}${x.wifi?" · Wi-Fi "+esc(x.wifi):""}</span></div>`).join("")}${r.redeGw?`<div class="step"><span>Gateway: ${esc(r.redeGw)}</span></div>`:""}</div>`:""}
        ${r.assinatura?`<div class="block"><div class="block-t">Assinatura</div>
          <img src="${r.assinatura}" style="max-width:100%;background:#fff;border-radius:8px;padding:6px"></div>`:""}
        <h2>Agendar retorno</h2>
        <div class="chips">${[30,60,90,180].map(d=>`<button class="chip cbtn" data-lembrete="${d}|${esc(r.cliente)}">em ${d} dias</button>`).join("")}</div>`;
      b.innerHTML=`<button class="btn" data-eu="relLista">Voltar</button>
        <button class="btn" data-relpdfsalvo="${r.id}">PDF</button>
        <button class="btn" data-relbaixar="${r.id}">Baixar</button>
        <button class="btn" data-reldel="${r.id}" style="color:var(--red)">Excluir</button>`;
    }

    // ── BACKUP ──
    else if(S.tela==="backup"){
      leds(1,0,0,0,"Backup");
      const total=EQ.length+PROJ.length+RELAT.length+PRECOS.itens.length;
      v.innerHTML=`<h1>Backup</h1>
        <p class="sub">Tudo que está salvo neste aparelho: ${EQ.length} equipamento${EQ.length!==1?"s":""}, ${PROJ.length} projeto${PROJ.length!==1?"s":""}, ${RELAT.length} relatório${RELAT.length!==1?"s":""} e ${PRECOS.itens.length} preço${PRECOS.itens.length!==1?"s":""}.</p>
        <p class="sub">Projetos Hikvision: ${hvpLista().length} de porteiro IP, ${axpLista().length} de alarme AX PRO e ${cipLista().length} de câmeras IP. Também vão no arquivo.</p>
        <button class="card destaque" data-bkexport="1"><span class="tag t-jfl">↓</span><span class="card-b">
          <span class="card-t">Exportar tudo</span><span class="card-s">Baixa um arquivo para guardar ou transferir</span></span><span class="chev">›</span></button>
        <h2>Importar</h2>
        <p class="leg">Escolha um arquivo exportado antes. Isto substitui os dados atuais deste aparelho.</p>
        <input type="file" id="bk_file" accept="application/json" class="search" style="padding:12px">
        <button class="btn btn-p" data-bkimport="1" style="width:100%;margin-top:10px">Importar arquivo</button>
        <div class="block warn"><div class="block-t">Antes de trocar de aparelho</div>
          <p class="porque">Estes dados ficam só no navegador deste celular. Se você trocar de aparelho, limpar os dados do navegador, ou desinstalar e reinstalar, tudo isto some — a não ser que você tenha exportado antes. Vale o hábito de exportar depois de cadastrar algo importante.</p></div>`;
      b.innerHTML=`<button class="btn" data-eu="home">Início</button>`;
    }
    if(S.mod==="eu"&&S.tela==="relForm") setTimeout(ligaAssinatura,0);
    if(S.mod==="ferr"&&S.tela==="lote") setTimeout(ligaLote,0);
    scrollSeMudou(); return;
  }

  // ─── O QUE ESTÁ ACONTECENDO — busca cruzada de diagnóstico ───
  if(S.mod==="sint"){
    leds(1,0,0,0,"O que está acontecendo?");
    const q=(S.busca||"").toLowerCase().trim();
    let res=[];
    if(q){
      ["jfl","intelbras","as321"].forEach(k=>{
        const arv=DB.arvores[k]; if(!arv)return;
        Object.entries(arv.nos).forEach(([id,n])=>{ if(!n.sol) return;
          const txt=(n.sol.t+" "+(n.sol.causa||[]).join(" ")+" "+n.sol.passos.join(" ")).toLowerCase();
          if(txt.includes(q)) res.push({mod:"alarme",arv:k,area:arv.titulo,no:id,t:n.sol.t});
        });
      });
      Object.entries(HIK_DIAG.nos).forEach(([id,n])=>{ if(!n.sol) return;
        const txt=(n.sol.t+" "+(n.sol.causa||[]).join(" ")+" "+n.sol.passos.join(" ")).toLowerCase();
        if(txt.includes(q)) res.push({mod:"alarme",arv:"hik",area:HIK_DIAG.titulo,no:id,t:n.sol.t});
      });
      ["cam","dvr","vp"].forEach(k=>{
        const D=CATS[k].d;
        Object.entries(D.diag.nos).forEach(([id,n])=>{ if(!n.sol) return;
          const txt=(n.sol.t+" "+(n.sol.causa||[]).join(" ")+" "+n.sol.passos.join(" ")).toLowerCase();
          if(txt.includes(q)) res.push({mod:k,arv:"",area:CATS[k].nome,no:id,t:n.sol.t});
        });
      });
    }
    v.innerHTML=`<h1>O que está acontecendo?</h1>
      <p class="sub">Busca em todos os diagnósticos de uma vez: alarme, câmeras, DVR e vídeo porteiro.</p>
      <input class="search" id="sc" placeholder="Ex.: sem imagem, não arma, ruído, offline" value="${esc(S.busca||"")}" autocomplete="off">
      ${q?`<h2>Resultados · ${res.length}</h2>`+(res.length?res.map(r=>`<button class="card" data-sintir="${r.mod}|${r.arv}|${r.no}">
        <span class="tag t-out">${esc(r.area.slice(0,3).toUpperCase())}</span>
        <span class="card-b"><span class="card-t">${esc(r.t)}</span><span class="card-s">${esc(r.area)}</span></span><span class="chev">›</span></button>`).join(""):'<p class="empty">Nada encontrado. Tente outro termo.</p>'):""}`;
    b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    ligaBusca();
    scrollSeMudou(); return;
  }

  // ─── MÃO NA MASSA ───
  if(S.mod==="mao"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Mão na massa");
      v.innerHTML=`<h1>Mão na massa</h1>
        <p class="sub">Como se faz a conexão física, do zero. Para quem nunca mexeu com eletrônica.</p>
        <div class="block warn"><div class="block-t">${esc(MAO.aviso.t)}</div>
          <p class="porque">${esc(MAO.aviso.p)}</p></div>
        ${MAO.etapas.map(a=>blocoAula(a,"data-ma")).join("")}`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }
    else if(S.tela==="etapa"){
      const a=S.aula,i=MAO.etapas.indexOf(a);
      leds(0,"p",0,0,"Mão na massa · "+a.n);
      const des=DESENHOS[a.id];
      v.innerHTML=telaAula(a,MAO.etapas.length)
        +(des?`<h2>Como fica o desenho</h2>`+des.map(d=>
          `<div class="svgbox">${SVG[d.s]}</div><p class="leg">${esc(d.c)}</p>`).join(""):"");
      b.innerHTML=`<button class="btn" data-go="mao:home">Etapas</button>
        ${i>0?`<button class="btn" data-ma="${MAO.etapas[i-1].id}">Anterior</button>`:""}
        ${i<MAO.etapas.length-1?`<button class="btn btn-p" data-ma="${MAO.etapas[i+1].id}">Etapa ${MAO.etapas[i+1].n}</button>`:`<button class="btn btn-p" data-go="mao:home">Concluir</button>`}`;
    }
    scrollSeMudou(); return;
  }

  // ─── PROJETO ───
  if(S.mod==="proj"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Projeto · montar sistema");
      v.innerHTML=`<h1>Projeto</h1>
        <h2>Qual central?</h2>
        ${FAMILIAS.map(f=>`<button class="card" data-fam="${f.id}">
          <span class="tag ${f.cor}">${sig(f.marca)}</span><span class="card-b">
          <span class="card-t">${esc(f.nome)}</span><span class="card-s">${esc(f.modelos)}</span>
          </span><span class="chev">›</span></button>`).join("")}
        <p class="src">A forma de integrar muda por família de central, não por modelo.</p>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    }
    else if(S.tela==="montar"){
      const f=FAMILIAS.find(x=>x.id===S.pFam);
      leds(0,"p",0,0,"Selecionar · "+f.marca);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(f.marca)}</div>
        <h3>${esc(f.nome)}</h3><div class="cap">Marque tudo que vai no projeto</div></div>
        <div class="grid2">${COMPONENTES.map(cc=>{
          const on=S.pComp.includes(cc.id);
          return `<button class="comp${on?" on":""}" data-comp="${cc.id}">
            <span class="compt">${esc(cc.nome)}</span>
            <span class="comps">${esc(cc.sub)}</span></button>`;}).join("")}</div>
        <p class="leg">${S.pComp.length?S.pComp.length+" selecionado"+(S.pComp.length>1?"s":""):"Nenhum selecionado ainda"}</p>`;
      b.innerHTML=`<button class="btn" data-go="proj:home">Trocar central</button>
        ${S.pComp.length?`<button class="btn btn-p" data-go="proj:resultado">Ver o projeto</button>`:""}`;
    }
    else if(S.tela==="resultado"){
      const f=FAMILIAS.find(x=>x.id===S.pFam);
      leds(0,0,0,1,"Projeto · "+f.marca);
      const fichas=S.pComp.map(cc=>({c:cc,i:INTEG[f.id+"__"+cc]})).filter(x=>x.i);
      const bloq=fichas.filter(x=>x.i.v==="nao");
      const aten=fichas.filter(x=>x.i.v==="dificil"||x.i.v==="limite");
      const mats=[...new Set(fichas.flatMap(x=>x.i.mat))];
      const salvo=S.projAtualId?PROJ.find(p=>p.id===S.projAtualId):null;
      v.innerHTML=`<div class="hd"><div class="eyebrow">${salvo?"Salvo como "+esc(salvo.cliente):"Projeto montado"}</div>
        <h3>${esc(f.nome)}</h3><div class="cap">${fichas.length} periférico${fichas.length>1?"s":""}</div></div>
        ${bloq.length?`<div class="block warn"><div class="block-t">Não vai funcionar</div>
          ${bloq.map(x=>`<div class="cause"><strong>${esc(COMPONENTES.find(cc=>cc.id===x.c).nome)}:</strong> ${esc(x.i.resumo)}</div>`).join("")}</div>`:""}
        ${aten.length?`<div class="block"><div class="block-t">Atenção antes do orçamento</div>
          ${aten.map(x=>`<div class="cause">${esc(COMPONENTES.find(cc=>cc.id===x.c).nome)} — ${esc(VIAB[x.i.v].d)}</div>`).join("")}</div>`:""}
        <h2>Como ligar cada um</h2>
        ${fichas.map(x=>`<button class="card" data-int="${x.c}">
          <span class="badge ${VIAB[x.i.v].c}" style="margin:0">${VIAB[x.i.v].t.split(" ")[0]}</span>
          <span class="card-b"><span class="card-t">${esc(COMPONENTES.find(cc=>cc.id===x.c).nome)}</span>
          <span class="card-s">${x.i.como.length} passos · ${x.i.avisos.length} avisos</span></span><span class="chev">›</span></button>`).join("")}
        ${mats.length?`<div class="block ok"><div class="block-t">Material adicional</div>
          ${mats.map(m=>`<div class="step"><span class="step-n">·</span><span>${esc(m)}</span></div>`).join("")}
          <button class="chip cbtn" data-orcmat="proj">R$ Levar o material para o orçamento</button></div>`:""}
        <h2>Modelos para orçar</h2>
        ${MODELOS_CENTRAL[f.id]?`<div class="block"><div class="block-t">${esc(MODELOS_CENTRAL[f.id].t)}</div>
          ${MODELOS_CENTRAL[f.id].itens.map(x=>`<div class="spec"><span class="spec-k">${esc(x.mod)}</span><span class="spec-v">${esc(x.nota)}</span></div>`).join("")}</div>`:""}
        ${fichas.filter(x=>MODELOS[x.c]).map(x=>{
          const cc=COMPONENTES.find(y=>y.id===x.c), M=MODELOS[x.c];
          const conf=M.opcoes.filter(o=>o.conf);
          return `<div class="block"><div class="block-t">${esc(cc.nome)}</div>
            ${M.opcoes.slice(0,4).map(o=>`<div class="spec"><span class="spec-k">${esc(o.m)} ${esc(o.mod)}${o.conf?"":" ·"}</span><span class="spec-v">${esc(o.nota.split(".")[0])}.</span></div>`).join("")}
            <p class="leg" style="margin-top:10px">Abra a ficha de ${esc(cc.nome.toLowerCase())} acima para ver todos os modelos e o requisito técnico.</p></div>`;
        }).join("")}
        <div class="block warn"><div class="block-t">Antes de fechar o orçamento</div>
          <p class="porque">Os modelos marcados com ponto não tiveram o requisito confirmado nos manuais consultados — confira a ficha antes de comprar. E confirme disponibilidade e preço com o seu distribuidor: linha de produto muda, modelo sai de linha, e o que está aqui vem dos manuais, não da tabela de preços.</p></div>
        <div class="block"><div class="block-t">O que a central oferece</div>
          ${Object.entries(f.base).map(([k,val])=>
            `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>
        <p class="src">Integrações extraídas dos manuais de cada fabricante.</p>`;
      b.innerHTML=`<button class="btn" data-go="proj:montar">Mudar seleção</button>
        ${salvo?`<button class="btn" data-projdel="${salvo.id}" style="color:var(--red)">Excluir salvo</button>`
          :`<button class="btn btn-p" data-projsalvar="1">Salvar projeto</button>`}`;
    }
    else if(S.tela==="ficha"){
      const f=FAMILIAS.find(x=>x.id===S.pFam), c=COMPONENTES.find(x=>x.id===S.pInt);
      const i=INTEG[f.id+"__"+c.id], vb=VIAB[i.v];
      leds(0,0,0,1,f.marca+" + "+c.nome);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(f.marca)} + ${esc(c.nome)}</div>
        <h3>${esc(i.t)}</h3></div>
        <div class="block ${i.v==="nao"?"warn":i.v==="nativo"||i.v==="ok"?"ok":""}">
          <span class="badge ${vb.c}">${esc(vb.t)}</span>
          <p class="porque" style="margin-top:10px">${esc(i.resumo)}</p></div>
        ${i.modelo?`<div class="block warn"><div class="block-t">Modelo em que isso foi confirmado</div>
          <p class="porque">${esc(i.modelo)}</p></div>`:""}
        ${i.mat.length?`<div class="block"><div class="block-t">O que você precisa levar</div>
          <div class="chips">${i.mat.map(m=>`<span class="chip">${esc(m)}</span>`).join("")}</div></div>`:""}
        <div class="block"><div class="block-t">Como ligar e programar</div>
          ${i.como.map((p,n)=>`<div class="pass">
            <div class="pass-t"><span class="pass-n">${String(n+1).padStart(2,"0")}</span><span>${esc(p.t)}</span></div>
            <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
        ${i.avisos.length?`<div class="block warn"><div class="block-t">Antes de fechar com o cliente</div>
          ${i.avisos.map(a=>`<div class="cause">${esc(a)}</div>`).join("")}</div>`:""}
        ${MODELOS[c.id]?`<h2>Modelos que atendem</h2>
          <div class="block"><div class="block-t">O requisito técnico</div>
            <p class="porque">${esc(MODELOS[c.id].req)}</p></div>
          ${MODELOS[c.id].opcoes.map(o=>`<div class="modrow ${o.conf?"mok":"mchk"}">
            <div class="modtop"><span class="modm">${esc(o.m)}</span><span class="modn">${esc(o.mod)}</span></div>
            <div class="modnota">${esc(o.nota)}</div>
            <div class="modfoot">${o.conf?"confirmado em manual":"confirme na ficha antes de comprar"} · ${esc(o.fonte)}</div>
          </div>`).join("")}`:""}
        ${(()=>{const cen={jfl:"active32",amt:"amt2018eg",anm:"anm24"}[f.id];
          const outros={cerca:["elc6012","ecr18"],vp:["kv6113","iv7010hs","iv4010hs"],pgm:["cp1001","fc1210t","fa1220s"]}[c.id];
          if(!cen||!outros) return "";
          return `<h2>Borne a borne</h2>`+outros.map(o=>{const x=APARELHOS.find(a=>a.id===o); return x?`<a class="card" href="#lig=${cen}:${o}"><span class="tag t-out">⇄</span><span class="card-b"><span class="card-t">Ligar com ${esc(x.marca==="CS Comunicação e Segurança"?"CS":x.marca)} ${esc(ligCurto(x))}</span><span class="card-s">Esquema, relé e limites dos dois manuais</span></span><span class="chev">›</span></a>`:"";}).join("");})()}
        <p class="src">Fonte: ${esc(i.fonte)}</p>`;
      b.innerHTML=`<button class="btn" data-go="proj:resultado">Voltar ao projeto</button>`;
    }
    scrollSeMudou(); return;
  }

  // ─── CATEGORIAS: CÂMERAS, DVR, VÍDEO PORTEIRO ───
  if(CATS[S.mod]){
    const C=CATS[S.mod], D=C.d;
    if(S.tela==="home"){
      leds(1,0,0,0,C.nome);
      const q=S.busca.toLowerCase().trim();
      let et=D.etapas, eq=D.equipamentos, ch=[];
      if(q){
        et=et.filter(a=>(a.t+" "+a.porque+" "+a.passos.map(p=>p.t+p.d).join(" ")).toLowerCase().includes(q));
        eq=eq.filter(x=>(x.nome+" "+x.marca+" "+x.tipo+" "+Object.entries(x.specs).flat().join(" ")).toLowerCase().includes(q));
        ch=D.cheat.filter(l=>l.join(" ").toLowerCase().includes(q));
      }
      v.innerHTML=`<h1>${q?"Busca":esc(C.nome)}</h1>
        <p class="sub">${q?"Resultados em etapas, fichas e referência rápida.":esc(C.sub)+". Instalação e diagnóstico."}</p>
        ${!q?`<p class="prog">${D.etapas.filter(a=>S.vistas.has(a.id)).length} de ${D.etapas.length} etapas abertas</p>`:`<h2>Etapas · ${et.length}</h2>`}
        ${et.map(a=>blocoAula(a,"data-ca")).join("")}
        ${!q?`<h2>Consulta rápida</h2>
          <button class="card" data-ct="diag"><span class="tag t-out">◆</span><span class="card-b">
            <span class="card-t">Diagnóstico</span><span class="card-s">${esc(C.diagSub)}</span></span><span class="chev">›</span></button>
          <button class="card" data-ct="cheat"><span class="num">${D.cheat.length}</span><span class="card-b">
            <span class="card-t">Números de bolso</span><span class="card-s">${esc(C.cheatSub)}</span></span><span class="chev">›</span></button>
          <button class="card" data-ct="hik"><span class="tag t-hik">HIK</span><span class="card-b">
            <span class="card-t">${esc(C.hikT)}</span><span class="card-s">${esc(C.hikSub)}</span></span><span class="chev">›</span></button>`:""}
        ${q&&ch.length?`<h2>Referência rápida · ${ch.length}</h2><div class="block"><table class="tb">
          ${ch.map(l=>`<tr>${l.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>`:""}
        <h2>${q?`Equipamentos · ${eq.length}`:"Ficha técnica"}</h2>
        ${eq.length?eq.map(x=>`<button class="card" data-ce="${x.id}"><span class="tag ${cls(x.marca)}">${sig(x.marca)}</span>
          <span class="card-b"><span class="card-t">${esc(x.nome)}</span><span class="card-s">${esc(x.tipo)}</span></span>
          <span class="chev">›</span></button>`).join(""):'<p class="empty">Nada encontrado.</p>'}
        ${busca(C.ph)}
        <p class="src">Conteúdo extraído dos manuais dos fabricantes.</p>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
      ligaBusca();
    }
    else if(S.tela==="aula"){
      const a=S.catAula,i=D.etapas.indexOf(a);
      leds(0,"p",0,0,C.nome+" · etapa "+a.n);
      v.innerHTML=telaAula(a,D.etapas.length);
      b.innerHTML=`<button class="btn" data-ct="home">Etapas</button>
        ${i>0?`<button class="btn" data-ca="${D.etapas[i-1].id}">Anterior</button>`:""}
        ${i<D.etapas.length-1?`<button class="btn btn-p" data-ca="${D.etapas[i+1].id}">Etapa ${D.etapas[i+1].n}</button>`:`<button class="btn btn-p" data-ct="home">Concluir</button>`}`;
    }
    else if(S.tela==="ficha"){
      const x=S.catEq,i=D.equipamentos.indexOf(x);
      leds(1,0,0,0,x.marca+" · "+x.nome);
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(x.marca)}</div>
        <h3>${esc(x.nome)}</h3><div class="cap">${esc(x.tipo)}</div></div>
        <div class="block"><div class="block-t">Especificações</div>
          ${Object.entries(x.specs).map(([k,val])=>
            `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>
        <p class="src">Fonte: ${esc(x.fonte)}</p>`;
      b.innerHTML=`<button class="btn" data-ct="home">Início</button>
        ${i<D.equipamentos.length-1?`<button class="btn btn-p" data-ce="${D.equipamentos[i+1].id}">Próximo</button>`:""}`;
    }
    else if(S.tela==="cheat"){
      leds(0,1,0,0,C.nome+" · números");
      v.innerHTML=`<h1>Números de bolso</h1><p class="sub">O que costuma faltar na hora.</p>
        <div class="block"><table class="tb">
          ${D.cheat.map(l=>`<tr>${l.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>
        <p class="src">Extraído dos manuais dos fabricantes.</p>`;
      b.innerHTML=`<button class="btn" data-ct="home">Voltar</button>`;
    }
    else if(S.tela==="hik"){
      leds(0,0,0,1,"Hikvision");
      v.innerHTML=`<div class="hd"><div class="eyebrow">Hikvision</div><h3>${esc(C.hikT)}</h3></div>
        ${D.hik.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <p class="porque">${esc(x.p)}</p></div>`).join("")}
        ${S.mod==="vp"?`<button class="card destaque" data-go="hvp:home"><span class="tag t-hik">▣</span><span class="card-b"><span class="card-t">Montar o projeto do porteiro IP</span><span class="card-s">Monitores, IPs, TAGs, tempo da fechadura e roteiro pela tela</span></span><span class="chev">›</span></button>`:""}
        <p class="src">Fonte: manuais e datasheets Hikvision.</p>`;
      b.innerHTML=`<button class="btn" data-ct="home">Início</button>`;
    }
    else if(S.tela==="diag"){
      const A=D.diag,no=A.nos[S.no||A.raiz];
      if(no.sol){leds(0,0,0,1,"Solução");v.innerHTML=telaSol(no.sol);
        b.innerHTML=`<button class="btn" data-ct="volta">Voltar</button><button class="btn btn-p" data-ct="home">Início</button>`;}
      else{leds(0,"p",0,0,"Diagnóstico");
        v.innerHTML=`<h2>${esc(A.titulo)}</h2><p class="q">${esc(no.p)}</p>
          ${no.o.map((o,i)=>`<button class="opt" data-cop="${i}">${esc(o.t)}<span class="chev">›</span></button>`).join("")}`;
        b.innerHTML=S.pilha.length?`<button class="btn" data-ct="volta">Voltar</button><button class="btn" data-ct="home">Início</button>`
          :`<button class="btn" data-ct="home">Voltar</button>`;}
    }
    scrollSeMudou(); return;
  }

  // ─── FERRAMENTAS ───
  if(S.mod==="ferr"){
    if(S.tela==="home"){
      leds(1,0,0,0,"Ferramentas");
      const q=S.busca.toLowerCase().trim();
      const fs=q?FUND.filter(f=>(f.t+" "+f.sub+" "+f.blocos.map(x=>x.t+x.p).join(" ")).toLowerCase().includes(q)):FUND;
      const is=q?INSTR.filter(x=>(x.t+" "+x.marca+" "+x.sub+" "+x.resumo+" "+x.serve.join(" ")+" "+x.naoserve.join(" ")).toLowerCase().includes(q)):[];
      v.innerHTML=`<h1>Ferramentas</h1>
        <p class="sub">Calculadoras de campo e o porquê técnico por trás de cada regra.</p>
        ${!q?`<h2>Calcular</h2>
        <button class="card" data-ft="resistor"><span class="tag t-jfl">Ω</span><span class="card-b">
          <span class="card-t">Resistor por faixas de cor</span><span class="card-s">Toque nas cores e veja onde o valor é usado</span></span><span class="chev">›</span></button>
        <button class="card" data-ft="lente"><span class="tag t-int">◎</span><span class="card-b">
          <span class="card-t">Lente e reconhecimento</span><span class="card-s">O que a câmera realmente enxerga àquela distância</span></span><span class="chev">›</span></button>
        <button class="card" data-ft="queda"><span class="tag t-hik">V</span><span class="card-b">
          <span class="card-t">Queda de tensão e bitola</span><span class="card-s">Descobre se o cabo aguenta a distância</span></span><span class="chev">›</span></button>
        <button class="card" data-ft="hd"><span class="tag t-hik">TB</span><span class="card-b">
          <span class="card-t">Armazenamento de HD</span><span class="card-s">Quantos dias de gravação cabem</span></span><span class="chev">›</span></button>
        <button class="card" data-ft="bateria"><span class="tag t-out">Ah</span><span class="card-b">
          <span class="card-t">Autonomia de bateria</span><span class="card-s">Quanto tempo sobrevive sem energia</span></span><span class="chev">›</span></button>
        <button class="card" data-ft="fonte"><span class="tag t-out">mA</span><span class="card-b">
          <span class="card-t">Dimensionamento de fonte</span><span class="card-s">Soma o consumo de tudo</span></span><span class="chev">›</span></button>
        <button class="card" data-ft="lote"><span class="tag t-jfl">Σ</span><span class="card-b">
          <span class="card-t">Viabilidade em lote</span><span class="card-s">Várias câmeras de uma vez, tipo orçamento fechado</span></span><span class="chev">›</span></button>`:""}
        ${!q?`<h2>Instrumentos de bancada</h2>
        ${INSTR.map(x=>`<button class="card" data-in="${x.id}"><span class="tag ${x.cls}">${esc(x.tag)}</span><span class="card-b">
          <span class="card-t">${esc(x.t)}</span><span class="card-s">${esc(x.sub)}</span></span><span class="chev">›</span></button>`).join("")}
        <button class="card" data-ft="comparar"><span class="tag t-out">VS</span><span class="card-b">
          <span class="card-t">Comparar os três</span><span class="card-s">Qual usar em cada situação</span></span><span class="chev">›</span></button>`:""}
        ${q&&is.length?`<h2>Instrumentos · ${is.length}</h2>
        ${is.map(x=>`<button class="card" data-in="${x.id}"><span class="tag ${x.cls}">${esc(x.tag)}</span><span class="card-b">
          <span class="card-t">${esc(x.t)}</span><span class="card-s">${esc(x.sub)}</span></span><span class="chev">›</span></button>`).join("")}`:""}
        <h2>${q?`Fundamentos · ${fs.length}`:"Por que funciona assim"}</h2>
        ${fs.map(f=>`<button class="aula" data-fu="${f.id}"><span class="aula-n">${f.n}</span>
          <span class="aula-b"><span class="aula-t">${esc(f.t)}</span><span class="aula-s">${esc(f.sub)}</span></span>
          <span class="chev">›</span></button>`).join("")||'<p class="empty">Nada encontrado.</p>'}
        ${busca("Ex.: queda de tensão, resistor, impedância")}
        <p class="src">Fórmulas de eletricidade básica com valores de referência dos manuais. Toda estimativa deve ser confirmada em campo.</p>`;
      b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
      ligaBusca();
    }
    else if(S.tela==="resistor"){
      leds(0,"p",0,0,"Resistor");
      const val=resValor(),tol=CORES[R.f4].t,usos=val!==null?RES_USOS[String(val)]:null;
      v.innerHTML=`<h1>Resistor</h1><p class="sub">Toque nas faixas para montar o resistor que você tem na mão.</p>
        <div class="resbody"><div class="reswire"></div><div class="resbadge">
          ${[R.f1,R.f2,R.f3,R.f4].map(i=>`<span class="resfaixa" style="background:${CORES[i].hex}"></span>`).join("")}</div></div>
        <div class="resval">${fmtOhm(val)}${val!==null?` <span class="resnome">${nomeCurto(val)}</span>`:""}</div>
        <div class="restol">${tol?`±${tol}% · faixa real de ${fmtOhm(val*(1-tol/100))} a ${fmtOhm(val*(1+tol/100))}`:"tolerância não definida"}</div>
        ${usos?`<div class="block ok"><div class="block-t">Onde este valor é usado</div>
          ${usos.map(u=>`<div class="uso"><span class="usom">${esc(u[0])}</span><span>${esc(u[1])}</span></div>`).join("")}</div>`
          :`<div class="block"><div class="block-t">Uso em segurança eletrônica</div>
          <p class="porque">Este valor não é um dos usados nas centrais cobertas aqui. Os de referência são 1K, 2K2, 3K3 e 3K9.</p></div>`}
        ${[["1ª faixa","f1","v"],["2ª faixa","f2","v"],["Multiplicador","f3","m"],["Tolerância","f4","t"]].map(([lab,k,tipo])=>`
          <h2>${lab}</h2><div class="swatch">${CORES.map((c,i)=>{
            const ok=tipo==="v"?c.v!==null:tipo==="t"?c.t!==null:true;
            if(!ok)return"";
            const info=tipo==="v"?c.v:tipo==="m"?"×"+(c.m>=1000?fmtOhm(c.m).replace(" Ω",""):c.m):"±"+c.t+"%";
            return `<button class="sw${R[k]===i?" sel":""}" data-set="${k}:${i}">
              <span class="swc" style="background:${c.hex}"></span>
              <span class="swn">${esc(c.n)}</span><span class="swv">${info}</span></button>`;}).join("")}</div>`).join("")}
        <h2>Atalhos dos valores de alarme</h2>
        <div class="chips">${[["1K","1000"],["2K2","2200"],["3K3","3300"],["3K9","3900"]].map(([n,vv])=>
          `<button class="chip cbtn" data-preset="${vv}">${n}</button>`).join("")}</div>
        <div class="block warn"><div class="block-t">Antes de confiar na leitura</div>
          <p class="porque">Faixa desbotada, resistor sujo ou luz ruim fazem confundir marrom com vermelho e laranja com amarelo. Na dúvida, meça com o multímetro. E lembre que a tolerância é real: um 3K9 de 5% pode medir entre 3705 e 4095 Ω, e isso é normal.</p></div>
        <p class="src">Código de cores de 4 faixas. Usos conforme os manuais JFL e Intelbras.</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn btn-p" data-fu="f2">Por que o resistor detecta sabotagem</button>`;
    }
    else if(S.tela==="lente"){
      leds(0,"p",0,0,"Lente e reconhecimento");
      const larg=2*L.d*Math.tan(L.ang*Math.PI/180/2);
      const dens=RESOL[L.r].px/larg;
      const nivel=DORI.find(x=>dens>=x.px);
      const cor=nivel.px>=250?"pok":nivel.px>=125?"pok":nivel.px>=62?"palerta":"pgrave";
      v.innerHTML=`<h1>Lente e reconhecimento</h1>
        <p class="sub">Descobre o que a câmera realmente consegue fazer àquela distância, pelo critério da norma EN 62676-4.</p>
        <div class="painel ${cor}">
          <div class="pval">${esc(nivel.k)}</div>
          <div class="plab">é o máximo que essa câmera faz a ${L.d} m</div>
          <div class="pdet">${nf(dens,0)} pixels por metro · cena de ${nf(larg,1)} m de largura</div></div>
        <div class="block ${nivel.px>=125?"ok":nivel.px>=62?"":"warn"}"><div class="block-t">O que isso quer dizer</div>
          <p class="porque">${esc(nivel.d)}</p></div>
        <h2>Resolução da câmera</h2>
        <div class="chips">${RESOL.map((x,i)=>`<button class="chip cbtn${L.r===i?" sel":""}" data-set="L.r:${i}">${esc(x.n)}</button>`).join("")}</div>
        <h2>Lente</h2>
        <div class="chips">${LENTES.map(x=>`<button class="chip cbtn${L.ang===x.ang?" sel":""}" data-set="L.ang:${x.ang}">${esc(x.n)} · ${x.ang}°</button>`).join("")}</div>
        ${sld("Ângulo horizontal","L.ang",L.ang,"°",[10,120],1)}
        ${sld("Distância até o alvo","L.d",L.d,"m",[1,60],1)}
        <div class="block"><div class="block-t">A escala completa</div>
          <table class="tb">${DORI.filter(x=>x.px>0).map(x=>
            `<tr><td>${esc(x.k)}</td><td>${x.px} px/m</td><td>${dens>=x.px?"atende":"não atende"}</td></tr>`).join("")}</table>
          <p class="leg" style="margin-top:12px">Critério DORI, da norma EN 62676-4. É o padrão que a indústria usa para definir se uma câmera serve para determinado propósito.</p></div>
        <div class="block warn"><div class="block-t">O que a conta não sabe</div>
          <p class="porque">Ela considera condição ideal: luz boa, alvo parado e de frente, lente limpa e foco correto. À noite, com o alvo em movimento e de perfil, o resultado real é pior. Use este número como teto, não como promessa. E lembre que a imagem gravada pode ter resolução menor que a da câmera, se o gravador estiver configurado assim — nesse caso vale a resolução da gravação.</p></div>
        <div class="block"><div class="block-t">A conta usada</div>
          <p class="porque">Largura da cena = 2 × distância × tangente de metade do ângulo. Densidade = pixels horizontais ÷ largura da cena. Os ângulos das lentes vêm das fichas dos manuais Intelbras.</p></div>
        <p class="src">Ângulos conforme manuais VHD 1220 G6 e VIP 1230, Intelbras · critério DORI, norma EN 62676-4.</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn btn-p" data-go="cam:home">Módulo de câmeras</button>`;
    }
    else if(S.tela==="queda"){
      leds(0,"p",0,0,"Queda de tensão");
      const r=quedaCalc(),grave=r.pct>10,alerta=r.pct>5;
      v.innerHTML=`<h1>Queda de tensão</h1>
        <p class="sub">Quanta tensão o cabo come antes de chegar ao equipamento. Use a corrente do pior caso: câmera com IR aceso, sirene tocando, fechadura acionando.</p>
        <div class="painel ${grave?"pgrave":alerta?"palerta":"pok"}">
          <div class="pval">${nf(r.vfim,1)} V</div><div class="plab">chega no equipamento</div>
          <div class="pdet">queda de ${nf(r.vq,2)} V · ${nf(r.pct,1)}% · cabo com ${nf(r.rcabo,2)} Ω</div></div>
        <div class="block ${grave?"warn":alerta?"":"ok"}"><div class="block-t">Leitura</div>
          <p class="porque">${grave?"Queda acima de 10%. O equipamento provavelmente falha no pior caso de consumo. Aumente a bitola ou aproxime a fonte."
            :alerta?"Queda entre 5% e 10%. Funciona, mas sem margem."
            :"Queda abaixo de 5%. Margem confortável."}</p></div>
        ${sld("Tensão da fonte","Q.v",Q.v,"V",[5,24],1)}
        ${sld("Corrente do equipamento","Q.i",Q.i,"mA",[50,3000],10)}
        ${sld("Distância até o equipamento","Q.d",Q.d,"m",[1,300],1)}
        <h2>Bitola do cabo</h2>
        <div class="chips">${BITOLAS.map((x,i)=>`<button class="chip cbtn${Q.b===i?" sel":""}" data-set="Q.b:${i}">${esc(x.n)}</button>`).join("")}</div>
        <h2>Corrente de referência</h2>
        <div class="chips">${CARGAS.map(c=>`<button class="chip cbtn" data-set="Q.i:${c.ma}">${esc(c.n.split("(")[0].trim())} · ${c.ma} mA</button>`).join("")}</div>
        <div class="block"><div class="block-t">A conta usada</div>
          <p class="porque">Queda = 2 × 0,0172 × distância × corrente ÷ área do condutor. O fator 2 existe porque a corrente vai e volta. O 0,0172 é a resistividade do cobre em Ω·mm² por metro. Cabo aquecido ou de alumínio tem resistência maior.</p></div>
        <p class="src">Correntes de referência conforme os manuais indicados em cada item.</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn btn-p" data-fu="f3">Por que o cabo fino mata a câmera</button>`;
    }
    else if(S.tela==="hd"){
      leds(0,"p",0,0,"Armazenamento");
      const r=hdCalc();
      v.innerHTML=`<h1>Armazenamento</h1>
        <p class="sub">Estimativa de HD para o prazo de gravação que você vai prometer.</p>
        <div class="painel pok"><div class="pval">${r.tb>=1?nf(r.tb,2)+" TB":nf(r.comFolga,0)+" GB"}</div>
          <div class="plab">HD necessário, com folga de ${H.folga}%</div>
          <div class="pdet">${nf(r.gbTotal,0)} GB sem folga · ${nf(r.mbh,0)} MB/h por canal</div></div>
        <div class="block ok"><div class="block-t">HD comercial mais próximo</div>
          <p class="porque">${(()=>{const t=[1,2,4,6,8,10,12].find(x=>x>=r.tb);
            return t?`${t} TB atende. A série MHDX 1100 aceita um HD SATA de até 12 TB.`
              :`Passou de 12 TB, limite de um HD na série MHDX 1100. Reduza resolução, taxa de quadros ou dias, ou grave por evento.`})()}</p></div>
        ${sld("Número de câmeras","H.ch",H.ch,"canais",[1,32],1)}
        <h2>Perfil de gravação</h2>
        <div class="chips">${PERFIS.map((p,i)=>`<button class="chip cbtn${H.perfil===i?" sel":""}" data-set="H.perfil:${i}">${esc(p.n)}</button>`).join("")}</div>
        ${sld("Horas de gravação por dia","H.hdia",H.hdia,"h",[1,24],1)}
        ${sld("Dias de retenção","H.dias",H.dias,"dias",[1,120],1)}
        ${sld("Folga de segurança","H.folga",H.folga,"%",[0,50],5)}
        <div class="block warn"><div class="block-t">Isto é estimativa, não garantia</div>
          <p class="porque">O manual do DVR informa consumo de 56 MB/h a 1,76 GB/h por canal — faixa de mais de trinta vezes. Em taxa variável, o gravador gasta mais quando há movimento. Deixe o sistema gravando 48 horas na configuração final, meça o espaço ocupado e só então confirme o prazo com o cliente.</p></div>
        <p class="src">Faixa de consumo conforme Manual MHDX 1104/1108/1116, Intelbras.</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn btn-p" data-fu="f5">Por que a estimativa varia tanto</button>`;
    }
    else if(S.tela==="bateria"){
      leds(0,"p",0,0,"Autonomia");
      const r=bateriaCalc();
      v.innerHTML=`<h1>Autonomia de bateria</h1>
        <p class="sub">Quanto tempo o sistema continua vivo depois que a energia cai — que é quando o cliente mais precisa dele.</p>
        <div class="painel ${r.h<4?"pgrave":r.h<12?"palerta":"pok"}">
          <div class="pval">${r.h>=1?nf(r.h,1)+" h":nf(r.h*60,0)+" min"}</div>
          <div class="plab">de autonomia estimada</div>
          <div class="pdet">${nf(r.util,1)} Ah utilizáveis de ${B.cap} Ah · consumo de ${B.cons} mA</div></div>
        ${sld("Capacidade da bateria","B.cap",B.cap,"Ah",[1,7],0.5)}
        ${sld("Consumo total do sistema","B.cons",B.cons,"mA",[50,1500],10)}
        ${sld("Profundidade de descarga","B.res",B.res,"%",[30,100],5)}
        <div class="block warn"><div class="block-t">O limite de 7 Ah não é sugestão</div>
          <p class="porque">O manual da JFL é explícito: a bateria recomendada é de 12 V e 7 Ah, e o carregador foi projetado para essa capacidade. Bateria maior, como a de veículo, pode causar danos permanentes, superaquecimento e até incêndio. Se o projeto exige mais autonomia, o caminho é um inversor. Na AMT 8000 nem se aplica: ela usa bateria de lítio de 3,7 V que acompanha o produto.</p></div>
        <div class="block"><div class="block-t">Por que não usar 100% da capacidade</div>
          <p class="porque">Bateria de chumbo-ácido perde vida útil se descarregada por completo. Trabalhar com 50% de profundidade é o padrão conservador. Calculando com 100%, o número fica bonito no papel e a bateria morre em poucos meses.</p></div>
        <p class="src">Limites conforme manual da linha Active, JFL, itens 26.5 e 26.5.1.</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn btn-p" data-ft="fonte">Somar o consumo</button>`;
    }
    else if(S.tela==="fonte"){
      leds(0,"p",0,0,"Fonte");
      const r=fonteCalc();
      v.innerHTML=`<h1>Dimensionamento de fonte</h1>
        <p class="sub">Some tudo que vai pendurado na saída auxiliar antes de comprar a fonte.</p>
        <div class="painel pok"><div class="pval">${nf(r.a,2)} A</div>
          <div class="plab">com folga de ${F.folga}%</div>
          <div class="pdet">${nf(r.ma,0)} mA somados · ${nf(r.comFolga,0)} mA com folga</div></div>
        <div class="block ok"><div class="block-t">Fonte comercial mais próxima</div>
          <p class="porque">${(()=>{const f=[0.5,1,1.5,2,3,5,10].find(x=>x>=r.a);
            return f?`Fonte de ${f} A atende. Lembre dos limites da saída auxiliar: 1,2 A na AMT 2010/2110/2018, 500 mA na ANM 24 Net e 300 mA no eletrificador ECR-18.`
              :"Passou de 10 A. Divida em mais de uma fonte e interligue os negativos.";})()}</p></div>
        <h2>Cargas somadas</h2>
        ${F.itens.length?F.itens.map((it,i)=>`<div class="linha">
          <span class="linhat">${esc(CARGAS[it.c].n)}</span>
          <span class="linhaq">${it.q} × ${CARGAS[it.c].ma} mA</span>
          <button class="del" data-del="${i}">remover</button></div>`).join("")
          :'<p class="empty">Nenhuma carga adicionada.</p>'}
        <h2>Adicionar carga</h2>
        <div class="chips">${CARGAS.map((c,i)=>`<button class="chip cbtn" data-add="${i}">+ ${esc(c.n.split("(")[0].trim())}</button>`).join("")}</div>
        ${sld("Folga de segurança","F.folga",F.folga,"%",[0,60],5)}
        <div class="block warn"><div class="block-t">Se estourar o limite da central</div>
          <p class="porque">Use fonte auxiliar e conecte o negativo dela ao negativo da central. Sem esse negativo comum, os equipamentos não se comunicam — é uma das falhas mais difíceis de diagnosticar, porque tudo parece energizado e nada funciona.</p></div>
        <p class="src">Consumos conforme os manuais indicados em cada carga.</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn btn-p" data-ft="queda">Ver a queda no cabo</button>`;
    }
    else if(S.tela==="lote"){
      leds(0,"p",0,0,"Viabilidade em lote");
      let somaI=0;
      const linhas=LOTE.map((r,i)=>{
        const A=BITOLAS[r.b].mm2, I=r.i/1000, rc=2*0.0172*r.d/A, vq=rc*I, vf=Q.v-vq, pct=vq/Q.v*100;
        somaI+=r.i;
        const cor=pct>10?"pgrave":pct>5?"palerta":"pok";
        return `<div class="loterow ${cor}">
          <input class="lotenome" data-lotenomei="${i}" value="${esc(r.nome)}">
          <div class="loteline">
            <span>${r.d} m</span><button class="mini" data-loted="${i}:-5">−</button><button class="mini" data-loted="${i}:5">+</button>
            <span>${r.i} mA</span><button class="mini" data-lotei="${i}:-10">−</button><button class="mini" data-lotei="${i}:10">+</button>
            <button class="mini" data-loteb="${i}" style="width:auto;padding:0 8px">${esc(BITOLAS[r.b].n)}</button>
          </div>
          <div class="lotepct">${nf(vf,1)} V na ponta · queda ${nf(pct,1)}%</div>
          <button class="del" data-lotedel="${i}">remover</button></div>`;
      }).join("");
      v.innerHTML=`<h1>Viabilidade em lote</h1>
        <p class="sub">Vários pontos de uma vez, como num orçamento fechado.</p>
        ${sld("Tensão da fonte","Q.v",Q.v,"V",[5,24],1)}
        ${linhas||'<p class="empty">Nenhum ponto ainda.</p>'}
        <button class="btn" data-loteadd="1" style="width:100%;margin:10px 0">+ Adicionar ponto</button>
        <div class="painel pok"><div class="pval">${nf(somaI/1000,2)} A</div>
          <div class="plab">corrente total somada</div>
          <div class="pdet">dimensione a fonte com folga sobre este valor</div></div>
        <div class="block"><div class="block-t">Como ler</div>
          <p class="porque">Verde é folga confortável, amarelo é sem margem, vermelho passou de 10% de queda — aumente a bitola ou aproxime a fonte daquele ponto.</p></div>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn btn-p" data-ft="fonte">Dimensionar a fonte</button>`;
    }
    else if(S.tela==="instr"){
      const x=S.inst,k=INSTR.indexOf(x);
      leds(0,1,0,0,x.marca+" · instrumento");
      v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(x.marca)}</div>
        <h3>${esc(x.t)}</h3><div class="cap">${esc(x.sub)}</div></div>
        <div class="block"><div class="block-t">O que é</div><p class="porque">${esc(x.resumo)}</p></div>
        ${x.acess?`<div class="block"><div class="block-t">O que vem na caixa</div><p class="porque">${esc(x.acess)}</p></div>`:""}
        <div class="block ok"><div class="block-t">Para que serve</div>
          ${x.serve.map(s=>`<div class="cause">${esc(s)}</div>`).join("")}</div>
        <div class="block warn"><div class="block-t">O que ele não faz</div>
          ${x.naoserve.map(s=>`<div class="cause">${esc(s)}</div>`).join("")}</div>
        <h2>Números publicados</h2>
        <div class="block"><table class="tb">${x.spec.map((r,ri)=>
          `<tr>${r.map(c=>ri===0?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>
        <h2>Como usar bem</h2>
        <div class="pass-l">${x.uso.map((p,n)=>`<div class="pass"><div class="pass-n">${n+1}. ${esc(p.t)}</div>
          <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
        <div class="block warn"><div class="block-t">O que dá errado na prática</div>
          ${x.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
        <div class="block warn"><div class="block-t">Atenção</div><p class="porque">${esc(x.aviso)}</p></div>
        <p class="src">Fonte: ${esc(x.fonte)}</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        <button class="btn" data-ft="comparar">Comparar</button>
        ${k<INSTR.length-1?`<button class="btn btn-p" data-in="${INSTR[k+1].id}">${esc(INSTR[k+1].t)}</button>`:""}`;
    }
    else if(S.tela==="comparar"){
      leds(0,1,0,0,"Instrumentos · comparação");
      v.innerHTML=`<h1>${esc(COMPAR.t)}</h1>
        <div class="block"><div class="block-t">A leitura curta</div><p class="porque">${esc(COMPAR.p)}</p></div>
        <div class="block"><table class="tb tb-c">${COMPAR.tab.map((r,ri)=>
          `<tr>${r.map(c=>ri===0?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>
        <h2>Qual pegar em cada situação</h2>
        <div class="pass-l">${COMPAR.quando.map((p,n)=>`<div class="pass"><div class="pass-n">${esc(p.t)}</div>
          <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
        <p class="src">Fonte: ${esc(COMPAR.fonte)}</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        ${INSTR.map(x=>`<button class="btn" data-in="${x.id}">${esc(x.tag)}</button>`).join("")}`;
    }
    else if(S.tela==="fund"){
      const f=S.f,i=FUND.indexOf(f);
      leds(0,0,0,1,"Fundamento "+f.n);
      v.innerHTML=`<div class="hd"><div class="eyebrow">Fundamento ${f.n} de ${String(FUND.length).padStart(2,"0")}</div>
        <h3>${esc(f.t)}</h3><div class="cap">${esc(f.sub)}</div></div>
        ${f.blocos.map(x=>`<div class="block"><div class="block-t">${esc(x.t)}</div>
          <p class="porque">${esc(x.p)}</p></div>`).join("")}
        <div class="block ok"><div class="block-t">Como verificar na prática</div><p class="porque">${esc(f.pratica)}</p></div>
        <p class="src">Fonte: ${esc(f.fonte)}</p>`;
      b.innerHTML=`<button class="btn" data-ft="home">Início</button>
        ${i>0?`<button class="btn" data-fu="${FUND[i-1].id}">Anterior</button>`:""}
        ${i<FUND.length-1?`<button class="btn btn-p" data-fu="${FUND[i+1].id}">Fundamento ${FUND[i+1].n}</button>`:""}`;
    }
    scrollSeMudou(); return;
  }

  // ─── ALARME ───
  renderAlarme(v,b);
  scrollSeMudou();
}

function renderAlarme(v,b){

  if(S.tela==="home"){
    leds(1,0,0,0,"Alarme · 20 manuais");
    const q=S.busca.toLowerCase().trim();
    let aulas=AULAS.lista, eqs=DB.equipamentos, probs=[], mds=[], hks=[], sns=[], prf=[];
    if(q){
      aulas=aulas.filter(a=>(a.t+" "+a.porque+" "+a.passos.map(p=>p.t+p.d).join(" ")).toLowerCase().includes(q));
      eqs=eqs.filter(e=>(e.nome+" "+e.marca+" "+e.tipo).toLowerCase().includes(q));
      prf=PERIFERICOS.filter(x=>(x.nome+" "+x.marca+" "+x.cat+" "+x.resumo+" "+
        Object.entries(x.specs).flat().join(" ")+" "+x.blocos.map(b=>b.t+b.p).join(" ")).toLowerCase().includes(q));
      sns=SENSORES.filter(x=>(x.nome+" "+x.marca+" "+x.cat+" "+x.lig+" "+x.amb+" "+x.pet+" "+
        Object.entries(x.specs).flat().join(" ")+" "+x.regras.join(" ")).toLowerCase().includes(q));
      probs=DB.problemasJFL.filter(p=>(p.n+" "+p.t+" "+p.c.join(" ")).toLowerCase().includes(q));
      for(const k in FAB) if(FAB[k].etapas) FAB[k].etapas.forEach(a=>{
        if((a.t+" "+a.porque+" "+a.passos.map(p=>p.t+p.d).join(" ")).toLowerCase().includes(q))
          hks.push({f:k,a:a})});
      mds=[];for(const k in FAB)FAB[k].esquemas.forEach(m=>{
        if((m.t+" "+m.obs+" "+(m.cfg||"")).toLowerCase().includes(q))mds.push({f:k,m:m})});
    }
    v.innerHTML=`
      <h1>${q?"Busca":"Alarme"}</h1>
      <p class="sub">${q?"Resultados em fundamentos, esquemas, equipamentos e códigos.":"Instalação e diagnóstico de central de alarme. Comece pelos fundamentos, depois vá para o seu fabricante."}</p>

      ${!q?`<h2>Fundamentos — vale para qualquer marca</h2>
        <p class="prog">${S.vistas.size} de ${AULAS.lista.length} etapas abertas</p>`:`<h2>Fundamentos · ${aulas.length}</h2>`}
      ${aulas.map(cardAula).join("")||(q?"":"")}

      ${!q?`<h2>Escolha o fabricante</h2>
        ${Object.keys(FAB).map(k=>`<button class="card" data-fab="${k}">
          <span class="tag ${FAB[k].cor}">${FAB[k].sigla}</span><span class="card-b">
          <span class="card-t">Instalar ${esc(FAB[k].nome)}</span>
          <span class="card-s">${FAB[k].modelos.length} modelos${FAB[k].esquemas.length?" · "+FAB[k].esquemas.length+" esquemas de ligação":" · sem manual de instalação"}</span>
          </span><span class="chev">›</span></button>`).join("")}`:""}

      ${q&&mds.length?`<h2>Esquemas · ${mds.length}</h2>`+mds.map(x=>`<button class="card" data-fab2="${x.f}" data-esq="${x.m.n}"><span class="modo-n">${x.m.n}</span><span class="card-b"><span class="card-t">${esc(x.m.t.split(", ")[0])}</span><span class="card-s">${esc(FAB[x.f].nome)}</span></span><span class="chev">›</span></button>`).join(""):""}
      ${q&&probs.length?`<h2>Códigos JFL · ${probs.length}</h2>`+probs.map(cardProb).join(""):""}

      ${!q?`<h2>Sensores</h2>
        <button class="aula ${S.vistas.has("sx")?"done":""}" data-sensaula="1"><span class="aula-n">S</span>
          <span class="aula-b"><span class="aula-t">${esc(AULA_SENSOR.t)}</span>
          <span class="aula-s">${esc(AULA_SENSOR.dur)}</span></span><span class="chev">›</span></button>
        <button class="card" data-sens="lista"><span class="num">${SENSORES.length}</span><span class="card-b">
          <span class="card-t">Catálogo de sensores</span>
          <span class="card-s">Com fio, sem fio e barramento · JFL, Intelbras e Hikvision</span></span><span class="chev">›</span></button>`:""}
      ${q&&sns.length?`<h2>Sensores · ${sns.length}</h2>`+sns.map(cardSens).join(""):""}
      ${!q?`<h2>Periféricos e integrações</h2>
        <button class="aula ${S.vistas.has("ix")?"done":""}" data-intaula="1"><span class="aula-n">I</span>
          <span class="aula-b"><span class="aula-t">${esc(AULA_INTEGRACAO.t)}</span>
          <span class="aula-s">${esc(AULA_INTEGRACAO.dur)}</span></span><span class="chev">›</span></button>
        ${PERIFERICOS.map(cardPer).join("")}`:""}
      ${q&&prf.length?`<h2>Periféricos · ${prf.length}</h2>`+prf.map(cardPer).join(""):""}
      ${!q?`<h2>Consulta rápida</h2>
        <button class="card" data-arv="jfl"><span class="tag t-jfl">JFL</span><span class="card-b"><span class="card-t">Diagnóstico linha Active</span><span class="card-s">Já instalado e deu problema</span></span><span class="chev">›</span></button>
        <button class="card" data-arv="intelbras"><span class="tag t-int">INT</span><span class="card-b"><span class="card-t">Diagnóstico AMT e ANM</span><span class="card-s">8000, 2010/2110/2018, ANM 24 Net</span></span><span class="chev">›</span></button>
        <button class="card" data-arv="hik"><span class="tag t-hik">HIK</span><span class="card-b"><span class="card-t">Diagnóstico AX PRO</span><span class="card-s">Apêndice de solução de problemas</span></span><span class="chev">›</span></button>
        <button class="card" data-arv="as321"><span class="tag t-out">AS</span><span class="card-b"><span class="card-t">Diagnóstico AS-321</span><span class="card-s">315 MHz, dip switch</span></span><span class="chev">›</span></button>
        <button class="card" data-cod="1"><span class="num">32</span><span class="card-b"><span class="card-t">Códigos de problema JFL</span><span class="card-s">Lista do item 27 do manual</span></span><span class="chev">›</span></button>`:""}

      ${q?`<h2>Equipamentos · ${eqs.length}</h2>`+(eqs.length?eqs.map(cardEq).join(""):'<p class="empty">Nada encontrado.</p>'):""}

      <h2>Buscar</h2>
      <input class="search" id="sc" placeholder="Ex.: aterramento, 3K3, zona dupla, tamper" value="${esc(S.busca)}" autocomplete="off">
      <p class="src">Todo o conteúdo vem dos manuais dos fabricantes. Cada tela mostra o arquivo de origem no rodapé.</p>`;
    b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
    const sc=$("sc");
    sc.oninput=e=>{S.busca=e.target.value;const p=e.target.selectionStart;render();
      const n=$("sc");n.focus();n.setSelectionRange(p,p)};
  }

  else if(S.tela==="aula"){
    const a=S.aula, i=AULAS.lista.indexOf(a);
    leds(0,"p",0,0,"Etapa "+a.n+" de "+String(AULAS.lista.length).padStart(2,"0"));
    v.innerHTML=`
      <div class="hd"><div class="eyebrow">Etapa ${a.n} de ${String(AULAS.lista.length).padStart(2,"0")}</div>
        <h3>${esc(a.t)}</h3><div class="cap">${esc(a.dur)}</div></div>
      <div class="block"><div class="block-t">Por que isso importa</div>
        <p class="porque">${esc(a.porque)}</p></div>
      <div class="block"><div class="block-t">Como se faz</div>
        ${a.passos.map((p,n)=>`<div class="pass">
          <div class="pass-t"><span class="pass-n">${String(n+1).padStart(2,"0")}</span><span>${esc(p.t)}</span></div>
          <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
      <div class="block warn"><div class="block-t">O que dá errado na prática</div>
        ${a.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
      <div class="block ok"><div class="block-t">Como testar esta etapa</div>
        <p class="porque">${esc(a.teste)}</p></div>
      ${a.esquemas?`<h2>Ver com desenho</h2>
        <button class="card" data-conc="c1"><span class="tag t-int">?</span><span class="card-b"><span class="card-t">O que o resistor faz numa zona</span><span class="card-s">Por que o fabricante insiste nele</span></span><span class="chev">›</span></button>
        <button class="card" data-conc="c2"><span class="tag t-int">?</span><span class="card-b"><span class="card-t">O que é dobrar as zonas</span><span class="card-s">Dois sensores num par de fios</span></span><span class="chev">›</span></button>
        <button class="card" data-modos="1"><span class="num">8</span><span class="card-b"><span class="card-t">Os 8 esquemas de ligação</span><span class="card-s">Figuras originais do manual Intelbras</span></span><span class="chev">›</span></button>`:""}
      <p class="src">Fonte: ${esc(a.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Etapas</button>
      ${i>0?`<button class="btn" data-aula="${AULAS.lista[i-1].id}">Anterior</button>`:""}
      ${i<AULAS.lista.length-1?`<button class="btn btn-p" data-aula="${AULAS.lista[i+1].id}">Etapa ${AULAS.lista[i+1].n}</button>`:`<button class="btn btn-p" data-al="home">Concluir</button>`}`;
  }

  else if(S.tela==="hik"){
    const f=FAB[S.fab], a=S.hik, i=f.etapas.indexOf(a);
    leds(0,"p",0,0,f.nome+" · etapa "+a.n);
    v.innerHTML=`
      <div class="hd"><div class="eyebrow">${esc(f.nome)} · etapa ${a.n} de ${String(f.etapas.length).padStart(2,"0")}</div>
        <h3>${esc(a.t)}</h3><div class="cap">${esc(a.dur)}</div></div>
      <div class="block"><div class="block-t">Por que isso importa</div>
        <p class="porque">${esc(a.porque)}</p></div>
      <div class="block"><div class="block-t">Como se faz</div>
        ${a.passos.map((p,n)=>`<div class="pass">
          <div class="pass-t"><span class="pass-n">${String(n+1).padStart(2,"0")}</span><span>${esc(p.t)}</span></div>
          <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
      <div class="block warn"><div class="block-t">O que dá errado na prática</div>
        ${a.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
      <div class="block ok"><div class="block-t">Como testar esta etapa</div>
        <p class="porque">${esc(a.teste)}</p></div>
      <p class="src">Fonte: ${esc(a.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-fab="${S.fab}">Etapas</button>
      ${i>0?`<button class="btn" data-hik="${f.etapas[i-1].id}">Anterior</button>`:""}
      ${i<f.etapas.length-1?`<button class="btn btn-p" data-hik="${f.etapas[i+1].id}">Etapa ${f.etapas[i+1].n}</button>`:`<button class="btn btn-p" data-fab="${S.fab}">Concluir</button>`}`;
  }

  else if(S.tela==="intaula"){
    const a=AULA_INTEGRACAO;
    leds(0,"p",0,0,"Integrações");
    v.innerHTML=`<div class="hd"><div class="eyebrow">Vale para qualquer marca</div>
      <h3>${esc(a.t)}</h3><div class="cap">${esc(a.dur)}</div></div>
      <div class="block"><div class="block-t">Por que isso importa</div><p class="porque">${esc(a.porque)}</p></div>
      <div class="block"><div class="block-t">Como se faz</div>
        ${a.passos.map((p,n)=>`<div class="pass">
          <div class="pass-t"><span class="pass-n">${String(n+1).padStart(2,"0")}</span><span>${esc(p.t)}</span></div>
          <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
      <div class="block warn"><div class="block-t">O que dá errado na prática</div>
        ${a.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
      <div class="block ok"><div class="block-t">Como testar</div><p class="porque">${esc(a.teste)}</p></div>
      <p class="src">Fonte: ${esc(a.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Início</button>`;
  }

  else if(S.tela==="perif"){
    const x=S.perif, i=PERIFERICOS.indexOf(x);
    leds(1,0,0,0,x.marca+" · "+x.cat);
    v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(x.marca)} · ${esc(x.cat)}</div>
      <h3>${esc(x.nome)}</h3></div>
      <div class="block"><div class="block-t">O que é</div><p class="porque">${esc(x.resumo)}</p></div>
      <div class="block"><div class="block-t">Números que importam</div>
        ${Object.entries(x.specs).map(([k,val])=>
          `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>
      ${x.blocos.map(bl=>`<div class="block"><div class="block-t">${esc(bl.t)}</div>
        <p class="porque">${esc(bl.p)}</p></div>`).join("")}
      <div class="block warn"><div class="block-t">O que dá errado na prática</div>
        ${x.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
      <p class="src">Fonte: ${esc(x.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Início</button>
      ${i<PERIFERICOS.length-1?`<button class="btn btn-p" data-perifid="${PERIFERICOS[i+1].id}">Próximo</button>`:`<button class="btn btn-p" data-intaula="1">Como integrar</button>`}`;
  }

  else if(S.tela==="sensaula"){
    const a=AULA_SENSOR;
    leds(0,"p",0,0,"Sensores · instalação");
    v.innerHTML=`<div class="hd"><div class="eyebrow">Vale para qualquer marca</div>
      <h3>${esc(a.t)}</h3><div class="cap">${esc(a.dur)}</div></div>
      <div class="block"><div class="block-t">Por que isso importa</div><p class="porque">${esc(a.porque)}</p></div>
      <div class="block"><div class="block-t">Como se faz</div>
        ${a.passos.map((p,n)=>`<div class="pass">
          <div class="pass-t"><span class="pass-n">${String(n+1).padStart(2,"0")}</span><span>${esc(p.t)}</span></div>
          <div class="pass-d">${esc(p.d)}</div></div>`).join("")}</div>
      <div class="block warn"><div class="block-t">O que dá errado na prática</div>
        ${a.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
      <div class="block ok"><div class="block-t">Como testar</div><p class="porque">${esc(a.teste)}</p></div>
      <div class="block warn"><div class="block-t">${esc(SENSOR_DIVERGENCIAS.t)}</div>
        <p class="porque">${esc(SENSOR_DIVERGENCIAS.p)}</p></div>
      <p class="src">Fonte: ${esc(a.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Início</button>
      <button class="btn btn-p" data-sens="lista">Ver os sensores</button>`;
  }

  else if(S.tela==="sensores"){
    const q=(S.sq||"").toLowerCase().trim();
    const lista=q?SENSORES.filter(x=>(x.nome+" "+x.marca+" "+x.cat+" "+x.lig+" "+x.amb+" "+x.pet).toLowerCase().includes(q)):SENSORES;
    const marcas=[...new Set(lista.map(x=>x.marca))];
    leds(1,0,0,0,"Catálogo de sensores");
    v.innerHTML=`<h1>Sensores</h1>
      <p class="sub">Dados de instalação tirados do manual de cada modelo. Confira a altura e a imunidade a pet antes de furar a parede.</p>
      <input class="search" id="sq" placeholder="Ex.: pet, externo, sem fio, micro-ondas" value="${esc(S.sq||"")}" autocomplete="off">
      ${marcas.map(m=>`<h2>${esc(m)} · ${lista.filter(x=>x.marca===m).length}</h2>
        ${lista.filter(x=>x.marca===m).map(cardSens).join("")}`).join("")
        ||'<p class="empty">Nenhum sensor com esse termo.</p>'}
      <p class="src">Cada ficha mostra o manual de origem no rodapé.</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Início</button>
      <button class="btn btn-p" data-sensaula="1">Como instalar</button>`;
    const sq=$("sq");
    sq.oninput=e=>{S.sq=e.target.value;const p=e.target.selectionStart;render();
      const n=$("sq");n.focus();n.setSelectionRange(p,p)};
  }

  else if(S.tela==="sensor"){
    const x=S.sens, i=SENSORES.indexOf(x);
    leds(1,0,0,0,x.marca+" · "+x.nome);
    v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(x.marca)} · ${esc(x.cat)}</div>
      <h3>${esc(x.nome)}</h3><div class="cap">${esc(x.lig)} · ${esc(x.amb)}${x.pet!=="—"?" · pet "+esc(x.pet):""}</div></div>
      <div class="block"><div class="block-t">Ficha técnica</div>
        ${Object.entries(x.specs).map(([k,val])=>
          `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>
      <div class="block"><div class="block-t">Como instalar este modelo</div>
        ${x.regras.map((r,n)=>`<div class="step"><span class="step-n">${String(n+1).padStart(2,"0")}</span><span>${esc(r)}</span></div>`).join("")}</div>
      <div class="block warn"><div class="block-t">O que o manual proíbe</div>
        ${x.erros.map(e=>`<div class="cause">${esc(e)}</div>`).join("")}</div>
      <p class="src">Fonte: ${esc(x.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-sens="lista">Todos</button>
      ${i>0?`<button class="btn" data-sensid="${SENSORES[i-1].id}">Ant.</button>`:""}
      ${i<SENSORES.length-1?`<button class="btn btn-p" data-sensid="${SENSORES[i+1].id}">Próx.</button>`:""}`;
  }

  else if(S.tela==="cid"){
    const f=FAB[S.fab], q=(S.cidq||"").toLowerCase().trim();
    const lista=q?f.cid.filter(x=>(x.c+" "+x.s+" "+x.d+" "+x.g).toLowerCase().includes(q)):f.cid;
    const grupos=[...new Set(lista.map(x=>x.g))];
    leds(0,1,0,0,f.nome+" · códigos de evento");
    v.innerHTML=`<h1>${esc(f.cidT||"Códigos SIA e CID")}</h1>
      <p class="sub">${esc(f.cidSub||"O que a central de monitoramento recebe quando o painel reporta.")}</p>
      <div class="block ok"><div class="block-t">Decodificar a mensagem recebida</div>
        <input class="search" id="cidmsg" inputmode="numeric" placeholder="Ex.: 1234 18 1 301 00 000 9 · E301 · 384" value="${esc(S.cidmsg||"")}" autocomplete="off">
        <div id="cidres">${cidResultado(S.cidmsg,f)}</div></div>
      <input class="search" id="cq" placeholder="Ex.: 130, bateria, tamper" value="${esc(S.cidq||"")}" autocomplete="off">
      ${grupos.map(g=>`<h2>${esc(g)}</h2>
        <div class="block"><table class="tb">${lista.filter(x=>x.g===g).map(x=>
          `<tr><td>${esc(x.c)}</td><td>${esc(x.d)}</td><td>${esc(x.s)}</td></tr>`).join("")}</table></div>`).join("")
        ||'<p class="empty">Nenhum código com esse termo.</p>'}
      <p class="src">Fonte: ${esc(f.cidFonte||"AX PRO User Manual, anexo G — SIA and CID Code.")}</p>`;
    b.innerHTML=`<button class="btn" data-fab="${S.fab}">Voltar</button>`;
    const cq=$("cq");
    cq.oninput=e=>{S.cidq=e.target.value;const p=e.target.selectionStart;render();
      const n=$("cq");n.focus();n.setSelectionRange(p,p)};
    $("cidmsg").oninput=e=>{S.cidmsg=e.target.value;$("cidres").innerHTML=cidResultado(S.cidmsg,f);};
  }

  else if(S.tela==="fab"){
    const f=FAB[S.fab];
    leds(0,"p",0,0,f.nome+" · instalação");
    v.innerHTML=`<h1>Instalar ${esc(f.nome)}</h1>
      <p class="sub">${esc(f.resumo)}</p>
      ${f.lacuna?`<div class="block warn"><div class="block-t">Falta manual de instalação</div>
        <p class="porque">${esc(f.lacuna)}</p></div>`:""}
      ${f.etapas?`<h2>Instalação passo a passo — ${esc(f.nome)}</h2>
        ${f.etapas.map(a=>`<button class="aula ${S.vistas.has(a.id)?"done":""}" data-hik="${a.id}">
          <span class="aula-n">${a.n}</span><span class="aula-b">
          <span class="aula-t">${esc(a.t)}</span><span class="aula-s">${esc(a.dur)}</span>
          </span><span class="chev">›</span></button>`).join("")}`:""}
      <h2>Qual modelo?</h2>
      ${f.modelos.map(m=>`<button class="card" data-mod="${m.id}"><span class="tag ${f.cor}">${f.sigla}</span>
        <span class="card-b"><span class="card-t">${esc(m.nome)}</span><span class="card-s">${esc(m.tipo)}</span></span>
        <span class="chev">›</span></button>`).join("")}
      ${f.esquemas.length?`<h2>Esquemas de ligação de zona</h2>
        ${f.esquemas.map(m=>`<button class="card" data-esq="${m.n}"><span class="modo-n">${m.n}</span>
          <span class="card-b"><span class="card-t">${esc(m.t.split(", ")[0])}</span>
          <span class="card-s">${esc((m.cfg||"").split(".")[0])}</span></span><span class="chev">›</span></button>`).join("")}`:""}
      ${f.endereco?`<h2>Onde se configura</h2>
        <div class="block"><div class="block-t">${esc(f.endereco.t)}</div>
          <p class="porque">${esc(f.endereco.p)}</p>
          <table class="tb" style="margin-top:14px">${f.endereco.teclas.map(t=>
            `<tr><td>${esc(t[0])}</td><td>${esc(t[1])}</td><td>${esc(t[2])}</td></tr>`).join("")}</table></div>`:""}
      ${f.resistores?`<h2>Resistores desta marca</h2>
        <div class="block"><div class="block-t">${esc(f.resistores.t)}</div>
          ${f.resistores.fig?`<div class="fig">${f.resistores.fig}</div>`:""}
          <table class="tb">${f.resistores.linhas.map(l=>
            `<tr>${l.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>
        <div class="block warn"><div class="block-t">Não confunda com a outra marca</div>
          <p class="porque">${esc(f.resistores.nota)}</p></div>`:""}
      ${PERIFERICOS.filter(x=>x.marca===f.nome).length?`<h2>Periféricos ${esc(f.nome)}</h2>
        ${PERIFERICOS.filter(x=>x.marca===f.nome).map(cardPer).join("")}`:""}
      ${SENSORES.filter(x=>x.marca===f.nome).length?`<h2>Sensores ${esc(f.nome)}</h2>
        ${SENSORES.filter(x=>x.marca===f.nome).map(cardSens).join("")}`:""}
      ${f.diag||f.cid?`<h2>Quando já está instalado</h2>
        ${f.diag?`<button class="card" data-arv="hik"><span class="tag ${f.cor}">${f.sigla}</span><span class="card-b"><span class="card-t">Diagnóstico ${esc(f.nome)}</span><span class="card-s">Apêndice de solução de problemas do manual</span></span><span class="chev">›</span></button>`:""}
        ${f.cid?`<button class="card" data-cid="1"><span class="num">${f.cid.length}</span><span class="card-b"><span class="card-t">${esc(f.cidT||"Códigos SIA e Contact ID")}</span><span class="card-s">O que a monitoradora recebe de cada evento</span></span><span class="chev">›</span></button>`:""}`:""}
      ${f.extras.length?`<h2>Casos específicos</h2>
        ${f.extras.map((x,i)=>`<button class="card" data-extra="${i}"><span class="tag ${f.cor}">+</span>
          <span class="card-b"><span class="card-t">${esc(x.t)}</span>
          <span class="card-s">${esc(x.fonte||"Manual do fabricante")}</span></span><span class="chev">›</span></button>`).join("")}`:""}
      <p class="src">Fonte: ${esc(f.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Início</button>`;
  }

  else if(S.tela==="modelo"){
    const f=FAB[S.fab], m=S.modelo;
    const eq=DB.equipamentos.find(e=>e.nome===m.nome)||DB.equipamentos.find(e=>m.nome.startsWith(e.nome.split(" /")[0]));
    leds(1,0,0,0,f.nome+" · "+m.nome);
    v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(f.nome)}</div>
      <h3>${esc(m.nome)}</h3><div class="cap">${esc(m.tipo)}</div></div>
      ${eq?`<div class="block"><div class="block-t">Ficha técnica</div>
        ${Object.entries(eq.specs).map(([k,val])=>
          `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>
        <p class="src">Fonte: ${esc(eq.fonte)}</p>`:`<div class="block warn"><div class="block-t">Sem ficha</div>
        <p class="porque">Não há dados de especificação deste modelo nos manuais carregados.</p></div>`}
      ${f.fichaExtra?`<div class="block"><div class="block-t">Dados do manual oficial</div>
        ${Object.entries(f.fichaExtra).map(([k,val])=>
          `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>`:""}
      <h2>Para instalar este modelo</h2>
      ${f.etapas
        ? f.etapas.map(a=>`<button class="aula ${S.vistas.has(a.id)?"done":""}" data-hik="${a.id}">
            <span class="aula-n">${a.n}</span><span class="aula-b">
            <span class="aula-t">${esc(a.t)}</span><span class="aula-s">${esc(a.dur)}</span>
            </span><span class="chev">›</span></button>`).join("")
        : AULAS.lista.map(cardAula).join("")}
      ${f.etapas?`<p class="leg">Estas etapas são específicas do ${esc(f.nome)}. Os fundamentos gerais continuam disponíveis na tela inicial.</p>`:""}
      ${f.esquemas.length?`<h2>Esquemas de zona ${esc(f.nome)}</h2>
        ${f.esquemas.map(x=>`<button class="card" data-esq="${x.n}"><span class="modo-n">${x.n}</span>
          <span class="card-b"><span class="card-t">${esc(x.t.split(", ")[0])}</span>
          <span class="card-s">${esc((x.cfg||"").split(".")[0])}</span></span><span class="chev">›</span></button>`).join("")}`:""}`;
    b.innerHTML=`<button class="btn" data-fab="${S.fab}">${esc(f.nome)}</button>
      <button class="btn" data-al="home">Início</button>`;
  }

  else if(S.tela==="esq"){
    const f=FAB[S.fab], m=S.esq, i=f.esquemas.indexOf(m);
    leds(0,"p",0,0,f.nome+" · esquema "+m.n);
    v.innerHTML=`
      <div class="hd"><div class="eyebrow">${esc(f.nome)} · esquema ${m.n}${m.rec?" · recomendado":""}</div>
        <h3>${esc(m.t)}</h3></div>
      <div class="fig">${m.fig}</div>
      ${m.leg?`<p class="leg">${esc(m.leg)}</p>`:""}
      ${m.cfg&&S.fab==="jfl"?`<div class="block ok"><div class="block-t">Como programar</div>
        <p class="porque">${esc(m.cfg)}</p></div>`:""}
      <div class="block"><div class="block-t">O que o manual diz</div>
        <p class="porque">${esc(m.obs)}</p></div>
      ${m.detecta?`<div class="block"><div class="block-t">Proteção deste esquema</div>
        ${m.detecta.map(d=>`<span class="badge b-ok">detecta ${esc(d)}</span>`).join("")}
        ${m.naodetecta.map(d=>`<span class="badge b-no">não detecta ${esc(d)}</span>`).join("")}
        ${m.rec?`<span class="badge b-rec">recomendado pelo fabricante</span>`:""}</div>`:""}
      ${m.cfg&&S.fab!=="jfl"?`<div class="block"><div class="block-t">Quantas zonas ficam disponíveis</div>
        <p class="porque">${esc(m.cfg)}</p></div>`:""}
      <p class="src">Figura original do fabricante. Fonte: ${esc(f.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-fab="${S.fab}">Todos</button>
      ${i>0?`<button class="btn" data-esq="${f.esquemas[i-1].n}">Ant.</button>`:""}
      ${i<f.esquemas.length-1?`<button class="btn btn-p" data-esq="${f.esquemas[i+1].n}">Esquema ${f.esquemas[i+1].n}</button>`:""}`;
  }

  else if(S.tela==="extra"){
    const f=FAB[S.fab], x=S.extra;
    leds(0,"p",0,0,f.nome+" · caso específico");
    v.innerHTML=`<div class="hd"><div class="eyebrow">${esc(f.nome)}</div><h3>${esc(x.t)}</h3></div>
      ${x.fig?`<div class="fig">${x.fig}</div>`:""}
      <div class="block"><div class="block-t">O que o manual diz</div>${textoEmPassos(x.p)}</div>
      ${x.tab?`<h2>${esc(x.tabT||"Números")}</h2>
        <div class="block"><table class="tb">${x.tab.map((r,ri)=>
          `<tr>${r.map(c=>ri===0?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`:""}
      ${x.passos?`<h2>Passo a passo</h2>
        ${x.passos.map((s,i)=>`<div class="block"><div class="block-t">${i+1}. ${esc(s.t)}</div>
          <p class="porque">${esc(s.d)}</p></div>`).join("")}`:""}
      ${x.porque?`<div class="block"><div class="block-t">Por que isso importa</div><p class="porque">${esc(x.porque)}</p></div>`:""}
      ${x.aviso?`<div class="block warn"><div class="block-t">Atenção</div><p class="porque">${esc(x.aviso)}</p></div>`:""}
      <p class="src">Fonte: ${esc(f.fonte)}${x.fonte?" — "+esc(x.fonte):""}</p>`;
    b.innerHTML=`<button class="btn" data-fab="${S.fab}">Voltar</button>`;
  }

  else if(S.tela==="modos"){
    leds(0,"p",0,0,"Intelbras · 8 modos de ligação");
    v.innerHTML=`<h1>Esquemas de ligação</h1>
      <p class="sub">As oito combinações que a AMT aceita. A escolhida vale para todas as zonas do painel, exceto as do teclado, e é definida em Configuração da ligação de sensores.</p>
      ${MODOS_REF.map(m=>`<button class="card" data-modo="${m.n}">
        <span class="modo-n">${m.n}</span><span class="card-b">
        <span class="card-t">${esc(m.t.split(" — ")[0].split(", ")[0])}</span>
        <span class="card-s">${m.rec?"Recomendado pelo fabricante · ":""}${m.dupla?"Zona dupla":"Zona simples"}${m.detecta.length?" · detecta "+m.detecta.length:" · sem detecção"}</span>
        </span><span class="chev">›</span></button>`).join("")}
      <p class="src">Figuras reproduzidas do Manual_AMT_2010_2110_2018_0122_site.pdf, páginas 12 a 14.</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Início</button>`;
  }

  else if(S.tela==="modo"){
    const m=S.modo, i=MODOS_REF.indexOf(m);
    leds(0,"p",0,0,"Modo "+m.n+" de ligação");
    v.innerHTML=`
      <div class="hd"><div class="eyebrow">Modo ${m.n}${m.rec?" · recomendado":""}</div><h3>${esc(m.t)}</h3></div>
      <div class="fig">${m.fig}</div>
      ${m.leg?`<p class="leg">${esc(m.leg)}</p>`:""}
      <div class="block"><div class="block-t">O que o manual diz</div>
        <p class="porque">${esc(m.desc)}</p></div>
      <div class="block"><div class="block-t">Proteção deste modo</div>
        ${m.detecta.map(d=>`<span class="badge b-ok">detecta ${esc(d)}</span>`).join("")}
        ${m.naodetecta.map(d=>`<span class="badge b-no">não detecta ${esc(d)}</span>`).join("")}
        ${m.rec?`<span class="badge b-rec">recomendado pelo fabricante</span>`:""}</div>
      <div class="block"><div class="block-t">Quantas zonas ficam disponíveis</div>
        <p class="porque">${esc(m.zonas)}</p></div>
      <p class="src">Manual_AMT_2010_2110_2018_0122_site.pdf, item 3.7 — figura original do fabricante.</p>`;
    b.innerHTML=`<button class="btn" data-modos="1">Todos</button>
      ${i>0?`<button class="btn" data-modo="${MODOS_REF[i-1].n}">Modo ${MODOS_REF[i-1].n}</button>`:""}
      ${i<MODOS_REF.length-1?`<button class="btn btn-p" data-modo="${MODOS_REF[i+1].n}">Modo ${MODOS_REF[i+1].n}</button>`:""}`;
  }

  else if(S.tela==="conceito"){
    const c=S.conc;
    leds(0,"p",0,0,"Conceito");
    v.innerHTML=`<div class="hd"><div class="eyebrow">Entender antes de ligar</div>
      <h3>${esc(c.t)}</h3><div class="cap">${esc(c.sub)}</div></div>
      ${c.blocos.map(x=>`<div class="block"><div class="block-t">${esc(x.tt)}</div>
        <p class="porque">${esc(x.p)}</p></div>`).join("")}
      <div class="block"><div class="block-t">${esc(c.tabela.tt)}</div>
        <table class="tb">${c.tabela.linhas.map(l=>`<tr>${l.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table>
        <p class="leg" style="margin-top:12px">${esc(c.tabela.nota)}</p></div>
      <div class="block warn"><div class="block-t">Atenção</div><p class="porque">${esc(c.aviso)}</p></div>
      <p class="src">Fonte: ${esc(c.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Início</button>
      <button class="btn btn-p" data-modos="1">Ver os 8 esquemas</button>`;
  }

  else if(S.tela==="codigos"){
    leds(0,1,0,0,"JFL · lista de problemas");
    v.innerHTML=`<h1>Códigos JFL</h1>
      <p class="sub">Item 27 do manual da linha Active. O número aparece no teclado da central.</p>
      ${DB.problemasJFL.map(cardProb).join("")}`;
    b.innerHTML=`<button class="btn" data-al="home">Voltar</button>`;
  }

  else if(S.tela==="prob"){
    leds(0,1,0,0,"JFL · problema "+S.eq.n);
    v.innerHTML=`<div class="hd"><div class="eyebrow">Código ${esc(S.eq.n)}</div><h3>${esc(S.eq.t)}</h3></div>
      <div class="block"><div class="block-t">Possíveis causas — manual</div>
        ${S.eq.c.map(c=>`<div class="cause">${esc(c)}</div>`).join("")}</div>
      <p class="src">Fonte: manual-actives-rev17.pdf, item 27 — Lista de problemas e possíveis causas.</p>`;
    b.innerHTML=`<button class="btn" data-al="codigos">Voltar</button>
      <button class="btn btn-p" data-arv="jfl">Diagnóstico guiado</button>`;
  }

  else if(S.tela==="ficha"){
    leds(1,0,0,0,S.eq.marca+" · ficha técnica");
    v.innerHTML=`<h1>${esc(S.eq.nome)}</h1>
      <p class="sub">${esc(S.eq.marca)} · ${esc(S.eq.tipo)}</p>
      <div class="block"><div class="block-t">Especificações</div>
        ${Object.entries(S.eq.specs).map(([k,val])=>
          `<div class="spec"><span class="spec-k">${esc(k)}</span><span class="spec-v">${esc(val)}</span></div>`).join("")}</div>
      <p class="src">Fonte: ${esc(S.eq.fonte)}</p>`;
    b.innerHTML=`<button class="btn" data-al="home">Voltar</button>`;
  }

  else if(S.tela==="diag"){
    const a=DB.arvores[S.arv], no=a.nos[S.no];
    if(no.sol){
      const s=no.sol;
      leds(0,0,0,1,"Solução · "+a.titulo);
      v.innerHTML=`<div class="hd"><div class="eyebrow">Solução</div><h3>${esc(s.t)}</h3></div>
        ${s.causa?.length?`<div class="block warn"><div class="block-t">Causa segundo o manual</div>
          ${s.causa.map(c=>`<div class="cause">${esc(c)}</div>`).join("")}</div>`:""}
        <div class="block"><div class="block-t">Na bancada</div>
          ${s.passos.map((p,i)=>`<div class="step"><span class="step-n">${String(i+1).padStart(2,"0")}</span><span>${esc(p)}</span></div>`).join("")}</div>
        ${s.fer?.length?`<div class="block"><div class="block-t">Leve junto</div>
          <div class="chips">${s.fer.map(f=>`<span class="chip">${esc(f)}</span>`).join("")}</div></div>`:""}
        <div class="block ok"><div class="block-t">Resolvido quando</div><p class="porque">${esc(s.ok)}</p></div>
        <p class="src">Fonte: ${esc(s.fonte)}</p>`;
      b.innerHTML=`<button class="btn" data-al="volta">Voltar</button>
        <button class="btn btn-p" data-al="home">Início</button>`;
    }else{
      leds(0,"p",0,0,a.titulo);
      v.innerHTML=`<h2>${esc(a.titulo)}</h2><p class="q">${esc(no.p)}</p>
        ${no.o.map((o,i)=>`<button class="opt" data-op="${i}">${esc(o.t)}<span class="chev">›</span></button>`).join("")}`;
      b.innerHTML=S.pilha.length
        ?`<button class="btn" data-al="volta">Voltar</button><button class="btn" data-al="home">Início</button>`
        :`<button class="btn" data-al="home">Voltar</button>`;
    }
  }
}

function cardAula(a){
  return `<button class="aula ${S.vistas.has(a.id)?"done":""}" data-aula="${a.id}">
    <span class="aula-n">${a.n}</span><span class="aula-b">
    <span class="aula-t">${esc(a.t)}</span><span class="aula-s">${esc(a.dur)}</span>
    </span><span class="chev">›</span></button>`;
}
function cardPer(x){
  return `<button class="card" data-perifid="${x.id}"><span class="tag ${x.marca==="JFL"?"t-jfl":x.marca==="Intelbras"?"t-int":"t-out"}">${x.marca==="Todas"?"◆":x.marca==="Intelbras"?"INT":x.marca.slice(0,3).toUpperCase()}</span>
    <span class="card-b"><span class="card-t">${esc(x.nome)}</span>
    <span class="card-s">${esc(x.cat)}</span></span><span class="chev">›</span></button>`;
}
function cardSens(x){
  const c=x.lig==="Sem fio"?"l-semfio":x.lig==="Barramento"?"l-bus":"l-fio";
  return `<button class="card" data-sensid="${x.id}"><span class="sens-n ${c}">${esc(x.lig.toUpperCase())}</span>
    <span class="card-b"><span class="card-t">${esc(x.nome)}</span>
    <span class="card-s">${esc(x.marca)} · ${esc(x.cat)}${x.pet!=="—"?" · pet "+esc(x.pet.split(",")[0]):""}</span>
    </span><span class="chev">›</span></button>`;
}
function cardEq(e){
  const t=e.marca==="Intelbras"?"INT":e.marca==="Hikvision"?"HIK":e.marca==="JFL"?"JFL":"—";
  return `<button class="card" data-eq="${e.id}"><span class="tag ${cls(e.marca)}">${t}</span>
    <span class="card-b"><span class="card-t">${esc(e.nome)}</span>
    <span class="card-s">${esc(e.tipo)}</span></span><span class="chev">›</span></button>`;
}
function cardProb(p){
  return `<button class="card" data-prob="${p.n}"><span class="num">${p.n}</span>
    <span class="card-b"><span class="card-t">${esc(p.t)}</span>
    <span class="card-s">${esc(p.c[0])}</span></span><span class="chev">›</span></button>`;
}


// ══════ EVENTOS ══════
document.addEventListener("input",e=>{
  const el=e.target.closest("[data-sld]");
  if(!el)return;
  const [obj,k]=el.dataset.sld.split(".");
  ({Q,B,H,F,L,PT,NB})[obj][k]=parseFloat(el.value);
  render();
});

document.addEventListener("click",e=>{
  const el=e.target.closest("[data-nor],[data-nct],[data-ma],[data-al],[data-go],[data-fam],[data-comp],[data-int],[data-limpa],"+
    "[data-ca],[data-ce],[data-ct],[data-cop],"+
    "[data-ft],[data-fu],[data-set],[data-preset],[data-add],[data-del],"+
    "[data-eq],[data-arv],[data-op],[data-prob],[data-cod],[data-aula],[data-modos],[data-modo],"+
    "[data-conc],[data-fab],[data-mod],[data-esq],[data-extra],[data-fab2],[data-hik],[data-fab2h],"+
    "[data-cid],[data-sens],[data-sensid],[data-sensaula],[data-perifid],[data-intaula],"+
    // Botões da Minha bancada, Reforma, Automação, Condomínio, Nobreak, Lote, Orçamento e Relatório:
    // estavam fora desta lista e não respondiam ao toque (corrigido em 28/12/2026).
    "[data-auc],[data-aue],[data-aumarcas],[data-auset],[data-bkexport],[data-bkimport],[data-camod],[data-cdcrit],[data-cde],"+
    "[data-cdeco],[data-digcrit],[data-dige],[data-digm],[data-eqchip],[data-eqdel],[data-eqeditar],[data-eqnovo],[data-eqsave],"+
    "[data-eqver],[data-eu],[data-in],[data-lembrete],[data-loteadd],[data-loteb],[data-loted],[data-lotedel],[data-lotei],"+
    "[data-nbadd],[data-nbdel],[data-nbmais],[data-nbmenos],[data-nbset],[data-orcbaixar],[data-orcdel],[data-orcmais],[data-orcmenos],"+
    "[data-orcuse],[data-pradd],[data-prdel],[data-prhora],[data-projdel],[data-projsalvar],[data-projver],[data-refq],[data-reft],"+
    "[data-refver],[data-relbaixar],[data-relchk],[data-reldel],[data-relgerar],[data-relnovo],[data-relver],[data-sintir]");
  if(!el)return;
  const d=el.dataset;

  if(d.cde){S.mod="condo";S.aula=CONDO.etapas.find(a=>a.id===d.cde);S.vistas.add(d.cde);S.tela="etapa";}
  else if(d.cdeco){S.mod="condo";S.cdEco=+d.cdeco;S.tela="eco";}
  else if(d.cdcrit){S.mod="condo";S.tela="critica";}
  else if(d.nbadd!==undefined){const i=+d.nbadd;const ex=NB.itens.find(x=>x.c===i);
    if(ex)ex.q++; else NB.itens.push({c:i,q:1});}
  else if(d.nbmais!==undefined){NB.itens[+d.nbmais].q++;}
  else if(d.nbmenos!==undefined){const it=NB.itens[+d.nbmenos]; if(it.q>1)it.q--; else NB.itens.splice(+d.nbmenos,1);}
  else if(d.nbdel!==undefined){NB.itens.splice(+d.nbdel,1);}
  else if(d.nbset){const [k,val]=d.nbset.split(":");NB[k]=parseFloat(val);}
  else if(d.auc){S.mod="autom";S.tela="calc";}
  else if(d.aue){S.mod="autom";S.aula=AUTOM.etapas.find(a=>a.id===d.aue);S.vistas.add(d.aue);S.tela="etapa";}
  else if(d.aumarcas){S.mod="autom";S.tela="marcas";}
  else if(d.auset){const [k,val]=d.auset.split(":");PT[k]=val;}
  else if(d.camod){S.mod="camal";
    if(d.camod==="mods")S.tela="modelos";
    else if(d.camod==="crit")S.tela="critica";
    else {S.caMod=d.camod;S.tela="modo";}}
  else if(d.reft){const [k,val]=d.reft.split(":");S.refT[k]=val;}
  else if(d.refq){const i=S.refQ.indexOf(d.refq); if(i>=0)S.refQ.splice(i,1); else S.refQ.push(d.refq);}
  else if(d.refver){S.mod="ref";S.refVer=d.refver;S.tela="ficha";}
  else if(d.digm){S.mod="dig";S.digM=d.digm;S.tela="marca";}
  else if(d.dige){const m=DIGITAL.marcas.find(x=>x.id===S.digM); S.aula=m.etapas.find(a=>a.id===d.dige); S.tela="etapa";}
  else if(d.digcrit){S.mod="dig";S.tela="critica";}
  else if(d.eu){S.mod="eu";S.tela=d.eu;}
  else if(d.eqchip){syncEQF();const [f,val]=d.eqchip.split(":");EQF[f]=val;}
  else if(d.eqnovo){EQF={id:null,cat:"sensor",lig:"Com fio",fam:"",nome:"",marca:"",specsTxt:"",comoTxt:"",avisosTxt:"",fonte:""};S.mod="eu";S.tela="equipForm";}
  else if(d.eqsave){
    syncEQF();
    const specs=(EQF.specsTxt||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{
      const i=l.indexOf(":"); return i>0?{k:l.slice(0,i).trim(),v:l.slice(i+1).trim()}:{k:l,v:""};});
    const como=(EQF.comoTxt||"").split("\n").map(l=>l.trim()).filter(Boolean);
    const avisos=(EQF.avisosTxt||"").split("\n").map(l=>l.trim()).filter(Boolean);
    const item={id:EQF.id||uid(),cat:EQF.cat,lig:EQF.lig,nome:EQF.nome||"(sem nome)",marca:EQF.marca||"",
      specs,como,avisos,fam:EQF.fam||"",fonte:EQF.fonte||""};
    if(EQF.id){const i=EQ.findIndex(e=>e.id===EQF.id);if(i>=0)EQ[i]=item;} else EQ.push(item);
    salvarEQ(); S.mod="eu"; S.tela="equipLista";
  }
  else if(d.eqver){S.mod="eu";S.eqVerId=d.eqver;S.tela="equipView";}
  else if(d.eqeditar){
    const x=EQ.find(e=>e.id===d.eqeditar);
    if(x){EQF={id:x.id,cat:x.cat,lig:x.lig,fam:x.fam||"",nome:x.nome||"",marca:x.marca||"",
      specsTxt:(x.specs||[]).map(s=>s.k+(s.v?": "+s.v:"")).join("\n"),
      comoTxt:(x.como||[]).join("\n"), avisosTxt:(x.avisos||[]).join("\n"), fonte:x.fonte||""};
      S.mod="eu";S.tela="equipForm";}
  }
  else if(d.eqdel){ if(confirm("Excluir este equipamento?")){EQ=EQ.filter(e=>e.id!==d.eqdel);salvarEQ();} S.mod="eu";S.tela="equipLista"; }
  else if(d.projver){const p=PROJ.find(x=>x.id===d.projver); if(p){S.mod="proj";S.pFam=p.famId;S.pComp=[...p.comp];S.projAtualId=p.id;S.tela="resultado";}}
  else if(d.projsalvar){
    const nome=prompt("Nome do cliente ou endereço para salvar este projeto:");
    if(nome){PROJ.push({id:uid(),cliente:nome,data:new Date().toISOString().slice(0,10),famId:S.pFam,comp:[...S.pComp]});
      salvarPROJ(); S.projAtualId=PROJ[PROJ.length-1].id; alert("Projeto salvo em Minha bancada.");}
  }
  else if(d.projdel){ if(confirm("Excluir este projeto salvo?")){PROJ=PROJ.filter(p=>p.id!==d.projdel);salvarPROJ();S.projAtualId=null;} }
  else if(d.orcuse){const it=PRECOS.itens[+d.orcuse];const ex=S.orcItens.find(x=>x.nome===it.nome);
    if(ex)ex.qtd++; else S.orcItens.push({nome:it.nome,preco:it.preco,qtd:1}); lsSet("orc_rascunho",S.orcItens);}
  else if(d.orcmais){S.orcItens[+d.orcmais].qtd++; lsSet("orc_rascunho",S.orcItens);}
  else if(d.orcmenos){const it=S.orcItens[+d.orcmenos]; if(it.qtd>1)it.qtd--; else S.orcItens.splice(+d.orcmenos,1); lsSet("orc_rascunho",S.orcItens);}
  else if(d.orcdel){S.orcItens.splice(+d.orcdel,1); lsSet("orc_rascunho",S.orcItens);}
  else if(d.orcbaixar){
    let txt="ORÇAMENTO — Giba Soluções · (48) 98476-2698 — "+new Date().toLocaleDateString("pt-BR")+"\n\n";
    S.orcItens.forEach(it=>{txt+=it.qtd+" x "+it.nome+" — R$ "+nf(it.preco,2)+" = R$ "+nf(it.qtd*it.preco,2)+"\n";});
    if(ORC.horas)txt+=ORC.horas+"h mão de obra — R$ "+nf(ORC.horas*(PRECOS.horaValor||0),2)+"\n";
    const subtotal=S.orcItens.reduce((s,i)=>s+i.preco*i.qtd,0)+(ORC.horas||0)*(PRECOS.horaValor||0);
    const total=subtotal*(1+(ORC.margem||0)/100);
    txt+="\nSubtotal: R$ "+nf(subtotal,2)+"\nMargem: "+(ORC.margem||0)+"%\nTOTAL: R$ "+nf(total,2)+"\n";
    baixar("orcamento.txt", txt, "text/plain;charset=utf-8");
  }
  else if(d.prhora){PRECOS.horaValor=numBR($("pr_hora").value); salvarPRECOS();}
  else if(d.pradd){const nome=($("pr_nome").value||"").trim(); const preco=numBR($("pr_preco").value);
    if(nome){PRECOS.itens.push({nome,preco}); salvarPRECOS();}}
  else if(d.prdel){PRECOS.itens.splice(+d.prdel,1); salvarPRECOS();}
  else if(d.relnovo){RFOTOS=[];RELF={cliente:"",endereco:"",checklist:CHECKLIST_PADRAO.map(t=>({item:t,ok:false})),extras:"",assinaturaData:null,rede:[],redeGw:""};
    S.mod="eu";S.tela="relForm";}
  else if(d.relchk){syncRELF(); RELF.checklist[+d.relchk].ok=!RELF.checklist[+d.relchk].ok;}
  else if(d.relgerar){
    syncRELF();
    const extras=(RELF.extras||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>({item:l,ok:true}));
    const rel={id:uid(),cliente:RELF.cliente||"(sem nome)",endereco:RELF.endereco||"",data:new Date().toISOString().slice(0,10),
      checklist:[...RELF.checklist,...extras],assinatura:RELF.assinaturaData||null,rede:relRedeLimpa(RELF.rede),redeGw:String(RELF.redeGw||"").slice(0,40),criado:Date.now()};
    RELAT.push(rel); salvarRELAT();
    baixar("relatorio-"+String(rel.cliente||"cliente").replace(/[^a-z0-9]+/gi,"-").toLowerCase()+".html", gerarHTMLRelatorio(rel), "text/html;charset=utf-8");
    S.mod="eu";S.tela="relLista";
  }
  else if(d.relver){S.mod="eu";S.relVerId=d.relver;S.tela="relView";}
  else if(d.relbaixar){const r=RELAT.find(x=>x.id===d.relbaixar);
    if(r) baixar("relatorio-"+String(r.cliente||"cliente").replace(/[^a-z0-9]+/gi,"-").toLowerCase()+".html", gerarHTMLRelatorio(r), "text/html;charset=utf-8");}
  else if(d.reldel){ if(confirm("Excluir este relatório?")){RELAT=RELAT.filter(r=>r.id!==d.reldel);salvarRELAT();} S.mod="eu";S.tela="relLista"; }
  else if(d.lembrete){const [dias,cliente]=d.lembrete.split("|");
    baixar("lembrete.ics", gerarICS("Retorno técnico — "+cliente, +dias, "Gerado pelo Giba Alarmes"), "text/calendar;charset=utf-8");}
  else if(d.bkexport){
    const pacote={versao:1,exportadoEm:new Date().toISOString(),equip:EQ,projetos:PROJ,precos:PRECOS,relatorios:RELAT,ligTestes:lsGet("lig_testes",{}),porteiros:hvpLista(),alarmesAxpro:axpLista(),cameras:cipLista(),orcamento:{itens:S.orcItens,cliente:lsGet("orc_cliente","")||""}};
    baixar("bancada-backup-"+new Date().toISOString().slice(0,10)+".json", JSON.stringify(pacote,null,2), "application/json");
  }
  else if(d.bkimport){
    const f=$("bk_file"); const file=f&&f.files&&f.files[0];
    if(!file){alert("Escolha um arquivo primeiro.");}
    else{
      const reader=new FileReader();
      reader.onload=ev=>{
        try{
          const p=JSON.parse(ev.target.result);
          const lista=v=>v==null||Array.isArray(v);
          if(!p||typeof p!=="object"||Array.isArray(p)||!("equip" in p||"projetos" in p||"precos" in p||"relatorios" in p||"porteiros" in p||"alarmesAxpro" in p||"cameras" in p)){alert("Este arquivo não é um backup da Bancada.");return;}
          if(!lista(p.equip)||!lista(p.projetos)||!lista(p.relatorios)||!lista(p.porteiros)||!lista(p.alarmesAxpro)||!lista(p.cameras)||(p.precos!=null&&(typeof p.precos!=="object"||!Array.isArray(p.precos.itens||[])))){alert("Backup com formato inesperado. Nada foi alterado.");return;}
          const nHik=(p.porteiros||[]).length+(p.alarmesAxpro||[]).length+(p.cameras||[]).length;
          const resumo=(p.equip||[]).length+" equipamentos, "+(p.projetos||[]).length+" projetos, "+(p.relatorios||[]).length+" relatórios"+(nHik?" e "+nHik+" projetos Hikvision":"");
          if(!confirm("Backup de "+(p.exportadoEm?String(p.exportadoEm).slice(0,10):"data desconhecida")+" com "+resumo+". Isto substitui os dados atuais deste aparelho. Continuar?"))return;
          EQ=p.equip||[]; PROJ=p.projetos||[]; PRECOS=p.precos||{itens:[],horaValor:0}; RELAT=p.relatorios||[];
          salvarEQ();salvarPROJ();salvarPRECOS();salvarRELAT();
          if(p.ligTestes&&typeof p.ligTestes==="object"&&!Array.isArray(p.ligTestes)){
            const lt={}; Object.keys(p.ligTestes).forEach(k=>{const x=p.ligTestes[k];
              if(x&&typeof x==="object")lt[String(k)]={data:String(x.data||"").slice(0,10)};});
            lsSet("lig_testes",lt);}
          const ehObj=x=>x&&typeof x==="object"&&!Array.isArray(x);
          const soObj=(v,campo)=>(v||[]).filter(x=>ehObj(x)&&Array.isArray(x[campo])).slice(0,200).map(x=>{
            const y=Object.assign({},x); ["monitores","tags","zonas","areas","cams"].forEach(k=>{if(k in y) y[k]=Array.isArray(y[k])?y[k].filter(ehObj):[];}); return y;});
          if(p.porteiros!=null) lsSet("hvp_lista",soObj(p.porteiros,"monitores"));
          if(p.alarmesAxpro!=null) lsSet("axp_lista",soObj(p.alarmesAxpro,"zonas"));
          if(p.cameras!=null) lsSet("cip_lista",soObj(p.cameras,"cams"));
          if(ehObj(p.orcamento)){
            S.orcItens=(Array.isArray(p.orcamento.itens)?p.orcamento.itens:[]).filter(ehObj).slice(0,300).map(x=>({nome:String(x.nome||"").slice(0,200),
              preco:Math.max(0,+x.preco||0), qtd:Math.max(1,Math.min(100000,Math.round(+x.qtd||1))), ...(["hvp","axp","cip"].includes(x.de)?{de:x.de}:{})})).filter(x=>x.nome);
            lsSet("orc_rascunho",S.orcItens); lsSet("orc_cliente",String(p.orcamento.cliente||"").slice(0,200));}
          alert("Importado.");render();
        }catch(e){alert("Arquivo inválido.");}
      };
      reader.readAsText(file);
    }
  }
  else if(d.loteadd){LOTE.push({nome:"Ponto "+(LOTE.length+1),d:20,i:210,b:4});}
  else if(d.loted){const [i,delta]=d.loted.split(":").map(Number); LOTE[i].d=Math.max(1,LOTE[i].d+delta);}
  else if(d.lotei){const [i,delta]=d.lotei.split(":").map(Number); LOTE[i].i=Math.max(10,LOTE[i].i+delta);}
  else if(d.loteb){const i=+d.loteb; LOTE[i].b=(LOTE[i].b+1)%BITOLAS.length;}
  else if(d.lotedel){LOTE.splice(+d.lotedel,1);}
  else if(d.sintir){const [mod,arv,no]=d.sintir.split("|");
    if(mod==="alarme"){S.mod="alarme"; if(arv==="hik")DB.arvores.hik=HIK_DIAG; S.arv=arv;S.no=no;S.pilha=[];S.tela="diag";}
    else{S.mod=mod;S.no=no;S.tela="diag";}}
  else if(d.nor){S.mod="normas";S.norma=NORMAS.find(n=>n.id===d.nor);S.tela="norma";}
  else if(d.nct){S.mod="normas";S.tela="critica";}
  else if(d.ma){S.mod="mao";S.aula=MAO.etapas.find(a=>a.id===d.ma);S.vistas.add(d.ma);S.tela="etapa";}
  // navegação interna do alarme
  else if(d.al){
    if(d.al==="home"){S.mod="alarme";S.tela="home";S.busca="";S.pilha=[];}
    else if(d.al==="codigos"){S.tela="codigos";}
    else if(d.al==="volta"){if(S.pilha.length){S.no=S.pilha.pop();S.tela="diag";}else S.tela="home";}
  }
  // navegação entre módulos
  else if(d.go){
    const [m,t]=d.go.split(":");
    S.mod=m; S.tela=t; S.busca=""; S.no=null; S.pilha=[];
    if(m==="proj"&&t==="home"){S.pFam=null;S.pComp=[];}
  }
  // projeto
  else if(d.fam){S.pFam=d.fam;S.pComp=[];S.mod="proj";S.tela="montar";}
  else if(d.comp){
    const i=S.pComp.indexOf(d.comp);
    if(i>=0)S.pComp.splice(i,1); else S.pComp.push(d.comp);
  }
  else if(d.int){S.pInt=d.int;S.tela="ficha";}
  else if(d.limpa){S.pComp=[];}
  // categorias
  else if(d.ca){const D=CATS[S.mod].d;S.catAula=D.etapas.find(a=>a.id===d.ca);S.vistas.add(d.ca);S.tela="aula";}
  else if(d.ce){const D=CATS[S.mod].d;S.catEq=D.equipamentos.find(x=>x.id===d.ce);S.tela="ficha";}
  else if(d.cop!==undefined){const D=CATS[S.mod].d;
    S.pilha.push(S.no||D.diag.raiz);S.no=D.diag.nos[S.no||D.diag.raiz].o[+d.cop].v;}
  else if(d.ct){
    if(d.ct==="volta"){if(S.pilha.length){S.no=S.pilha.pop();S.tela="diag";}else{S.tela="home";S.no=null;}}
    else if(d.ct==="diag"){S.tela="diag";S.no=CATS[S.mod].d.diag.raiz;S.pilha=[];}
    else {S.tela=d.ct;S.busca="";}
  }
  // ferramentas
  else if(d.ft){S.mod="ferr";S.tela=d.ft;S.busca="";}
  else if(d.fu){S.mod="ferr";S.f=FUND.find(x=>x.id===d.fu);S.tela="fund";}
  else if(d.in){S.mod="ferr";S.inst=INSTR.find(x=>x.id===d.in);S.tela="instr";}
  else if(d.set){
    const [path,val]=d.set.split(":");
    if(path.includes(".")){const [o,k]=path.split(".");({Q,B,H,F,L,PT,NB})[o][k]=parseFloat(val);}
    else R[path]=parseInt(val);
  }
  else if(d.preset){
    const alvo=parseInt(d.preset);
    outer: for(let a=0;a<10;a++)for(let b2=0;b2<10;b2++)for(let m=0;m<12;m++){
      if(CORES[a].v===null||CORES[b2].v===null)continue;
      if((CORES[a].v*10+CORES[b2].v)*CORES[m].m===alvo){R.f1=a;R.f2=b2;R.f3=m;break outer;}
    }
  }
  else if(d.add!==undefined){
    const c=parseInt(d.add),ex=F.itens.find(x=>x.c===c);
    if(ex)ex.q++; else F.itens.push({c,q:1});
  }
  else if(d.del!==undefined){F.itens.splice(parseInt(d.del),1);}
  // alarme
  else if(d.fab2h){S.mod="alarme";S.fab=d.fab2h;S.hik=FAB[S.fab].etapas.find(x=>x.id===d.hik);S.vistas.add(d.hik);S.tela="hik";}
  else if(d.hik){S.mod="alarme";S.fab=S.fab||"hikvision";S.hik=FAB[S.fab].etapas.find(x=>x.id===d.hik);S.vistas.add(d.hik);S.tela="hik";}
  else if(d.fab2){S.mod="alarme";S.fab=d.fab2;S.esq=FAB[d.fab2].esquemas.find(m=>m.n===d.esq);S.tela="esq";}
  else if(d.fab){S.mod="alarme";S.fab=d.fab;S.tela="fab";}
  else if(d.modelo!==undefined&&d.mod){S.modelo=FAB[S.fab].modelos.find(m=>m.id===d.mod);S.tela="modelo";}
  else if(d.mod){S.modelo=FAB[S.fab].modelos.find(m=>m.id===d.mod);S.tela="modelo";}
  else if(d.esq){S.esq=FAB[S.fab].esquemas.find(m=>m.n===d.esq);S.tela="esq";}
  else if(d.extra){S.extra=FAB[S.fab].extras[+d.extra];S.tela="extra";}
  else if(d.cid){S.tela="cid";S.cidq="";}
  else if(d.intaula){S.mod="alarme";S.tela="intaula";S.vistas.add("ix");}
  else if(d.perifid){S.mod="alarme";S.perif=PERIFERICOS.find(x=>x.id===d.perifid);S.tela="perif";}
  else if(d.sensaula){S.mod="alarme";S.tela="sensaula";S.vistas.add("sx");}
  else if(d.sens){S.mod="alarme";S.tela="sensores";S.sq="";}
  else if(d.sensid){S.mod="alarme";S.sens=SENSORES.find(x=>x.id===d.sensid);S.tela="sensor";}
  else if(d.modos){S.mod="alarme";S.tela="modos";}
  else if(d.modo){S.mod="alarme";S.modo=MODOS_REF.find(m=>m.n===d.modo);S.tela="modo";}
  else if(d.conc){S.mod="alarme";S.conc=CONCEITOS.find(c=>c.id===d.conc);S.tela="conceito";}
  else if(d.aula){S.mod="alarme";S.aula=AULAS.lista.find(a=>a.id===d.aula);S.vistas.add(d.aula);S.tela="aula";}
  else if(d.prob){S.mod="alarme";S.eq=DB.problemasJFL.find(x=>x.n===d.prob);S.tela="prob";}
  else if(d.cod){S.mod="alarme";S.tela="codigos";}
  else if(d.eq){S.mod="alarme";S.eq=DB.equipamentos.find(x=>x.id===d.eq);S.tela="ficha";}
  else if(d.arv){S.mod="alarme";if(d.arv==="hik")DB.arvores.hik=HIK_DIAG;
    S.arv=d.arv;S.no=DB.arvores[d.arv].raiz;S.pilha=[];S.tela="diag";}
  else if(d.op!==undefined){S.pilha.push(S.no);S.no=DB.arvores[S.arv].nos[S.no].o[+d.op].v;}
  render();
});

// ─── atalho vindo do Giba Alarmes ───
// consulta.html#esq=intelbras:6   consulta.html#extra=jfl:barramento
// Casos específicos são achados pelo TÍTULO, não pela posição: mudar a ordem
// da lista não quebra o atalho.
function achaExtra(fab, termo){
  const t = (termo||"").toLowerCase();
  return (FAB[fab].extras||[]).find(x => x.t.toLowerCase().includes(t));
}
function abrirAtalho(){
  const h = decodeURIComponent((location.hash||"").replace(/^#/,""));
  if(!h) return false;
  const i = h.indexOf("=");
  if(i < 0) return false;
  const chave = h.slice(0,i), valor = h.slice(i+1);
  const j = valor.indexOf(":");
  const a = j<0 ? valor : valor.slice(0,j), b2 = j<0 ? "" : valor.slice(j+1);
  try{
    if(chave==="esq" && FAB[a]){
      const e=(FAB[a].esquemas||[]).find(x=>x.n===b2);
      if(e){S.mod="alarme";S.fab=a;S.esq=e;S.tela="esq";return true;}
    }
    if(chave==="extra" && FAB[a]){
      const x=achaExtra(a,b2);
      if(x){S.mod="alarme";S.fab=a;S.extra=x;S.tela="extra";return true;}
      S.mod="alarme";S.fab=a;S.tela="fab";return true;
    }
    if(chave==="cid" && FAB[a] && FAB[a].cid){S.mod="alarme";S.fab=a;S.tela="cid";S.cidq="";return true;}
    if(chave==="fab" && FAB[a]){S.mod="alarme";S.fab=a;S.tela="fab";return true;}
    if(chave==="instr"){
      const x=INSTR.find(i2=>i2.id===a);
      if(x){S.mod="ferr";S.inst=x;S.tela="instr";return true;}
      S.mod="ferr";S.tela="comparar";return true;
    }
    if(chave==="mod"){S.mod=a;S.tela=b2||"home";return true;}
    if(chave==="lig"){
      const L=ligEstado(); L.a=APARELHOS.some(x=>x.id===a)?a:null; L.b=APARELHOS.some(x=>x.id===b2)?b2:null;
      S.mod="lig";S.tela="home";return true;}
  }catch(err){}
  return false;
}
abrirAtalho();
window.addEventListener("hashchange",()=>{if(abrirAtalho())render();});
render();

