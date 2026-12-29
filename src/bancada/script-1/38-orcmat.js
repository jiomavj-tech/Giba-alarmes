// ══════ MATERIAL DOS PROJETOS HIKVISION → ORÇAMENTO ══════
// Cada projeto lista as peças com quantidade. O preço vem de "Meus preços" quando o nome
// do item cadastrado aparece no nome da peça; se não achar, entra sem preço para ajustar.
function orcNorm(t){ return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim(); }
function orcItensHvp(P){
  const n=P.monitores.length, nc=hvpCams(P), L=[];
  L.push({q:P.ext2?2:1, n:"Módulo externo "+hvpExt(P).nome});
  L.push({q:n, n:"Monitor "+hvpMon(P).nome});
  L.push({q:1, n:"Switch PoE ("+(n+2+nc+(P.ext2?1:0))+" portas ou mais)"});
  if(hvpMon(P).id==="kh6320") L.push({q:n, n:"Caixa de embutir 75 × 75 × 50 mm"});
  L.push({q:1, n:(HVP_FECH[P.fech]||HVP_FECH.ima).t});
  if(P.fech==="ima") L.push({q:1, n:"Fonte com bateria para o eletroímã"});
  if(nc) L.push({q:nc, n:"Câmera IP"});
  if(P.sensor) L.push({q:1, n:"Sensor magnético da porta"});
  if(P.tags.length) L.push({q:P.tags.length, n:"TAG M1 (Mifare 13,56 MHz)"});
  return L;
}
function orcItensAxp(P){
  const n=k=>axpNum(P[k],999), L=[{q:1, n:"Central AX PRO DS-PWA96-M-WB"}], cont={};
  P.zonas.forEach(x=>{const d=x.disp||"Outro"; cont[d]=(cont[d]||0)+1;});
  Object.keys(cont).forEach(d=>L.push({q:cont[d], n:axpDispNome(d)+" (433 MHz)"}));
  [["teclados","Teclado AX PRO"],["tags","Tag AX PRO"],["controles","Controle remoto AX PRO"],["sirenes","Sirene sem fio AX PRO"],
   ["repetidores","Repetidor AX PRO"],["reles","Relé sem fio DS-PM1-O1L-WB"]].forEach(([k,t])=>{ if(n(k)) L.push({q:n(k), n:t}); });
  if(P.chip) L.push({q:1, n:"Chip de celular com dados"});
  return L;
}
function orcItensCip(P){
  const C=cipContas(P), nc=P.cams.length, L=[{q:1, n:"Gravador "+C.N.nome}];
  if(C.hd&&C.tb) L.push({q:C.hd, n:"HD "+cipFmt(C.tb)+" TB para gravação contínua"});
  cipPorModelo(P).forEach(g=>L.push({q:g.q, n:"Câmera IP"+(g.m?" "+g.m.nome.split(" (")[0]:"")}));
  if(C.foraPoe) L.push({q:1, n:"Switch PoE ("+C.foraPoe+" portas ou mais)"});
  const m=P.cams.reduce((s,c)=>s+(cipN(c.m)||0),0);
  if(m) L.push({q:Math.ceil(Math.round(m*110)/100), n:"Cabo de rede (metro, com 10% de folga)"});
  if(nc){ L.push({q:nc, n:"Caixa de passagem"}); L.push({q:nc*2, n:"Conector RJ-45"}); }
  return L;
}
function orcPrecoDe(nome){
  const a=orcNorm(nome); let melhor=null;
  (PRECOS.itens||[]).forEach(it=>{ const b=orcNorm(it.nome);
    if(b.length>=3&&a.includes(b)&&(!melhor||b.length>orcNorm(melhor.nome).length)) melhor=it; });
  return melhor;
}
// Levar o mesmo projeto de novo troca o que ele tinha posto (não dobra a quantidade);
// o preço digitado antes na linha é mantido.
function orcLevar(itens,origem,k){
  let sem=0, n=0; const antes={};
  S.orcItens.filter(o=>o.de===k).forEach(o=>{ if(o.preco) antes[o.nome]=o.preco; });
  S.orcItens=S.orcItens.filter(o=>o.de!==k);
  itens.filter(x=>x.q>0).forEach(x=>{
    const ex=S.orcItens.find(o=>o.nome===x.n);
    if(ex){ ex.qtd+=x.q; if(!ex.preco) sem++; n++; return; }
    const p=antes[x.n]?{preco:antes[x.n]}:orcPrecoDe(x.n); if(!p) sem++;
    S.orcItens.push({nome:x.n, preco:p?p.preco:0, qtd:x.q, de:k}); n++;
  });
  lsSet("orc_rascunho",S.orcItens);
  S.orcAviso={origem, n, sem};
  S.mod="eu"; S.tela="orcamento"; render();
}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-orcmat]"); if(!el) return;
  const k=el.dataset.orcmat;
  if(k==="hvp") orcLevar(orcItensHvp(hvpEstado()),"vídeo porteiro IP",k);
  else if(k==="axp") orcLevar(orcItensAxp(axpEstado()),"alarme AX PRO",k);
  else if(k==="cip") orcLevar(orcItensCip(cipEstado()),"câmeras IP",k);
  else if(k==="proj"){ const f=FAMILIAS.find(x=>x.id===S.pFam); if(!f) return;
    const mats=[...new Set(S.pComp.map(c=>INTEG[f.id+"__"+c]).filter(Boolean).flatMap(i=>i.mat))];
    orcLevar([{q:1,n:f.nome},...mats.map(m=>({q:1,n:m}))],"projeto "+f.nome,k); }
});
// Preço digitado direto na linha do orçamento.
document.addEventListener("change",e=>{
  const t=e.target; if(!t||!t.dataset||t.dataset.orcpr===undefined) return;
  const it=S.orcItens[+t.dataset.orcpr]; if(!it) return;
  it.preco=numBR(t.value); lsSet("orc_rascunho",S.orcItens); S.orcAviso=null; render();
});

// ══════ ORÇAMENTO EM PDF PARA O CLIENTE ══════
// A margem entra dentro do preço de cada linha (o cliente não vê "margem"). O total é a soma
// das linhas já arredondadas, para a conta fechar no papel.
function orcR2(n){ return Math.round(n*100)/100; }
function orcLinhasCliente(){
  const f=1+(ORC.margem||0)/100, L=S.orcItens.map(it=>{
    const u=orcR2((it.preco||0)*f); return {nome:it.nome, qtd:it.qtd, unit:it.preco?u:null, tot:it.preco?orcR2(u*it.qtd):0};});
  if(ORC.horas&&PRECOS.horaValor){ const t=orcR2(ORC.horas*PRECOS.horaValor*f); L.push({nome:"Mão de obra ("+nf(ORC.horas,0)+" h)", qtd:1, unit:t, tot:t}); }
  return {L, total:orcR2(L.reduce((s,x)=>s+x.tot,0)), sem:L.filter(x=>x.unit==null).length};
}
function orcFolha(){
  const O=orcLinhasCliente(), cli=lsGet("orc_cliente","")||"";
  const th='style="text-align:left;border-bottom:1px solid #999;padding:3pt 4pt"', td='style="padding:3pt 4pt;border-bottom:1px solid #ddd"', tdr='style="padding:3pt 4pt;border-bottom:1px solid #ddd;text-align:right;white-space:nowrap"';
  return `<h1>Orçamento${cli?" · "+esc(cli):""}</h1>
    <div class="lp-sub">Giba Soluções · (48) 98476-2698 · ${esc(new Date().toLocaleDateString("pt-BR"))}</div>
    <table style="border-collapse:collapse;width:100%;font-size:11pt">
      <tr><th ${th}>Item</th><th ${th}>Qtd.</th><th ${th}>Unitário</th><th ${th}>Total</th></tr>
      ${O.L.map(x=>`<tr><td ${td}>${esc(x.nome)}</td><td ${tdr}>${esc(nf(x.qtd,0))}</td><td ${tdr}>${x.unit==null?"a combinar":"R$ "+nf(x.unit,2)}</td><td ${tdr}>${x.unit==null?"—":"R$ "+nf(x.tot,2)}</td></tr>`).join("")}
      <tr><td colspan="3" style="padding:6pt 4pt;font-weight:bold;text-align:right">Total</td><td style="padding:6pt 4pt;font-weight:bold;text-align:right;white-space:nowrap">R$ ${nf(O.total,2)}</td></tr>
    </table>
    ${O.sem?`<p style="font-size:10pt">${O.sem} item(ns) com valor a combinar, fora do total.</p>`:""}
    <p style="margin-top:16pt">Validade deste orçamento: ${PRECOS.validade?esc(String(PRECOS.validade))+" dias":"______ dias"}.</p>
    <p>Forma de pagamento: ${PRECOS.pagamento?esc(PRECOS.pagamento):"________________________________"}</p>
    <div class="lp-foot">Giba Soluções · segurança eletrônica, automação e elétrica · (48) 98476-2698</div>`;
}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-orcpdf]"); if(!el) return;
  if(!S.orcItens.length&&!(ORC.horas&&PRECOS.horaValor)){ el.textContent="Sem itens"; return; }
  const area=document.getElementById("lig-print"); if(!area) return;
  area.innerHTML=orcFolha(); const t0=document.title, cli=lsGet("orc_cliente","")||"";
  document.title="Orçamento Giba Soluções"+(cli?" - "+cli:""); imprimir(); document.title=t0;
});
document.addEventListener("change",e=>{
  const t=e.target; if(!t||t.id!=="orc_cliente") return;
  lsSet("orc_cliente",t.value.trim());
});

// ══════ RELATÓRIO DE ENTREGA A PARTIR DO PROJETO ══════
// Abre o "Novo relatório" já com cliente, endereço, o material instalado e os testes de entrega
// do projeto, tudo desmarcado: o técnico marca o que conferiu na obra.
function relItensProjeto(k){
  const tira=t=>String(t).replace(/\s+/g," ").trim();
  let P, mat, testes=[];
  if(k==="hvp"){ P=hvpEstado(); mat=orcItensHvp(P);
    const s=hvpPassos(P).find(x=>x.t==="Teste de entrega"); if(s) testes=s.itens.map(i=>i.p); }
  else if(k==="axp"){ P=axpEstado(); mat=orcItensAxp(P);
    const s=axpPassos(P).find(x=>x.t==="Entrega"); if(s) testes=s.itens.map(i=>i.p).filter(t=>!/senhas/i.test(t)); }
  else { P=cipEstado(); mat=orcItensCip(P);
    testes=["Cada câmera aberta no celular do cliente","Trecho gravado de cada câmera reproduzido","HD reconhecido pelo gravador e gravando","Data e hora do gravador conferidas"]; }
  const itens=[...mat.filter(x=>x.q>0).map(x=>"Instalado: "+x.q+" × "+x.n), ...testes, ...CHECKLIST_PADRAO].map(tira);
  return {P, itens:[...new Set(itens)]};
}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-relproj]"); if(!el) return;
  const R=relItensProjeto(el.dataset.relproj);
  if(typeof RFOTOS!=="undefined") RFOTOS=[];
  const RD=relRedeDoProjeto(el.dataset.relproj,R.P);
  RELF={cliente:R.P.cliente||"",endereco:R.P.endereco||"",checklist:R.itens.map(t=>({item:t,ok:false})),extras:"",assinaturaData:null,rede:RD.rede,redeGw:RD.gw};
  S.mod="eu"; S.tela="relForm"; render();
});

// Condições padrão (validade e pagamento) guardadas em Meus preços.
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-prcond]"); if(!el) return;
  const v=document.getElementById("pr_validade"), pg=document.getElementById("pr_pagamento");
  const dias=parseInt(String(v&&v.value||"").replace(/\D/g,""),10);
  PRECOS.validade=dias>0&&dias<1000?dias:0; PRECOS.pagamento=String(pg&&pg.value||"").trim().slice(0,200);
  salvarPRECOS(); el.textContent="Salvo ✓";
});

// Preço digitado numa linha do orçamento pode ir para Meus preços, para a próxima vez.
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-orcguarda]"); if(!el) return;
  const it=S.orcItens[+el.dataset.orcguarda]; if(!it||!it.preco) return;
  if(!PRECOS.itens.some(x=>orcNorm(x.nome)===orcNorm(it.nome))){ PRECOS.itens.push({nome:it.nome,preco:it.preco}); salvarPRECOS(); }
  render();
});
