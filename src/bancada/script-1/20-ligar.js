
// ══════ LIGAR DOIS APARELHOS ══════
// Só declarações de função aqui: o render() do arquivo anterior pode chamar
// renderLig() antes de este trecho rodar (atalho #lig=... na abertura).
function ligEstado(){ if(!S.lig) S.lig={a:null,b:null,ficha:null}; return S.lig; }
function ligAp(id){ return APARELHOS.find(x=>x.id===id)||null; }
function ligReceitas(){
  return [
   {t:"Porteiro IP abre o eletroímã pela fonte com temporizador", a:"kv6113", b:"fc1210t"},
   {t:"Fonte com temporizador alimenta o eletroímã", a:"fc1210t", b:"fe20150"},
   {t:"Porteiro IP abre o eletroímã direto pelo relé", a:"kv6113", b:"fe20150"},
   {t:"Central abre a porta do porteiro (botoeira)", a:"amt2018eg", b:"kv6113"},
   {t:"Armar o choque da cerca junto com o alarme", a:"amt2018eg", b:"elc6012"},
   {t:"Cerca avisa a central quando dispara", a:"elc6012", b:"amt2018eg"},
   {t:"Cerca JFL na central Intelbras", a:"ecr18", b:"amt2018eg"},
   {t:"Central JFL arma a cerca JFL", a:"active32", b:"ecr18"},
   {t:"Porteiro IP abre o portão da garagem", a:"kv6113", b:"cp1001"},
   {t:"Central abre o portão pelo app (PGM)", a:"amt2018eg", b:"cp1001"},
   {t:"Central de portão aciona o eletroímã do portão social", a:"cp1001", b:"fe20150"},
   {t:"Central CS arma a cerca Intelbras", a:"superia", b:"elc6012"},
   {t:"Porteiro IV 4010 HS abre o portão", a:"iv4010hs", b:"cp1001"},
   {t:"Módulo Wi-Fi Izzy abre o eletroímã pela fonte", a:"izzy", b:"fc1210t"}
  ];
}
function ligChips(sel,attr){
  return Object.keys(LIG_TIPOS).map(t=>{
    const lista=APARELHOS.filter(x=>x.tipo===t); if(!lista.length) return "";
    return `<div class="block-t" style="margin:12px 0 6px">${esc(LIG_TIPOS[t].t)}</div>
      <div class="chips">${lista.map(x=>`<button class="chip cbtn${sel===x.id?" sel":""}" ${attr}="${x.id}">${esc(x.marca==="CS Comunicação e Segurança"?"CS":x.marca.split(" (")[0])} ${esc(ligCurto(x))}</button>`).join("")}</div>`;
  }).join("");
}
function ligBadge(r){
  if(r.nivel==="direto") return `<span class="badge b-ok">Liga direto</span>`;
  if(r.nivel==="nao") return `<span class="badge b-no">Não ligue assim</span>`;
  const comFonte=r.mat.some(m=>/fonte com temporizador/i.test(m));
  return `<span class="badge b-rec">${comFonte?"Precisa de fonte ou relé no meio":"Precisa de relé no meio"}</span>`;
}
function ligCard(r,testes){
  const t=testes[r.chave];
  return `<div class="block ${r.nivel==="nao"?"warn":(r.nivel==="direto"?"ok":"")}">
    <div style="margin-bottom:8px">${ligBadge(r)}${t?` <span class="badge b-ok">Testado em campo ${esc(t.data||"")}</span>`:""}</div>
    <div class="block-t">${esc(r.s.nome)} → ${esc(r.e.nome)}</div>
    <p class="porque">${esc(r.serve)}</p>
    ${r.passos.map((p,i)=>`<div class="step"><span class="step-n">${String(i+1).padStart(2,"0")}</span><span>${esc(p)}</span></div>`).join("")}
    ${r.mat.length?`<div class="chips" style="margin-top:10px">${r.mat.map(m=>`<span class="chip">${esc(m)}</span>`).join("")}</div>`:""}
    ${r.avisos.length?`<div style="margin-top:12px">${r.avisos.map(a=>`<div class="cause">${esc(a)}</div>`).join("")}</div>`:""}
    <p class="src">${r.conf==="doc"
      ?"Descrito no manual do "+esc(r.docDe)+"."
      :"Dedução a partir dos dois manuais: nenhum deles descreve esta combinação. Teste na bancada antes de deixar no cliente."}</p>
    <details style="margin-top:6px"><summary class="src" style="cursor:pointer">O que cada manual diz</summary>
      <p class="porque"><strong>${esc(ligNome(r.A))}, ${esc(r.s.nome)}:</strong> ${esc(r.s.obs||"")}</p>
      <p class="porque"><strong>${esc(ligNome(r.B))}, ${esc(r.e.nome)}:</strong> ${esc(r.e.obs||"")}</p>
      <p class="src">Fontes: ${esc(r.A.fonte)} · ${esc(r.B.fonte)}</p></details>
    <div style="margin-top:10px"><button class="btn" data-lgt="${esc(r.chave)}">${t?"Desmarcar o teste em campo":"Testei em campo e funcionou"}</button></div>
  </div>`;
}
function ligResultados(A,B){
  const testes=lsGet("lig_testes",{});
  const ida=ligarPar(A,B), volta=ligarPar(B,A);
  const bloco=(X,Y,lista)=>`<h2>${esc(ligCurto(X))} comanda ${esc(ligCurto(Y))}</h2>`+
    (lista.length?lista.map(r=>ligCard(r,testes)).join("")
      :`<p class="empty">Nenhuma saída do ${esc(ligCurto(X))} serve para comandar o ${esc(ligCurto(Y))}.</p>`);
  return bloco(A,B,ida)+bloco(B,A,volta)+
    `<div class="block"><div class="block-t">Antes de ligar</div>
      <div class="cause">Confira a revisão do manual do aparelho que está na sua mão: valores mudam entre versões.</div>
      <div class="cause">Some tudo o que fica pendurado na saída auxiliar da central: relés, sensores e teclados.</div></div>`;
}
function ligFicha(x){
  const lin=(k,v)=>`<tr><td>${esc(k)}</td><td class="v">${esc(v)}</td></tr>`;
  const tipoS={rele:"contato seco (relé)",neg:"chaveada no negativo",tensao:"entrega tensão"};
  const tipoE={zona:"zona de alarme (contato seco)",contato:"espera contato seco",liga:"liga ao fechar no negativo",carga:"consome energia"};
  return `<div class="hd"><div class="eyebrow">${esc(LIG_TIPOS[x.tipo].n)} · ${esc(x.marca)}</div><h3>${esc(x.nome)}</h3></div>
    ${x.aux?`<div class="tbl"><table><tr><th>Saída auxiliar</th><th>Valor</th></tr>${lin("Tensão",ligV(x.aux.v))}${lin("Corrente máxima",ligA(x.aux.i))}</table></div>`:""}
    ${x.saidas.length?`<h2>Saídas</h2>`+x.saidas.map(s=>`<div class="block"><div class="block-t">${esc(s.nome)}</div>
      <div class="tbl"><table>${lin("Tipo",tipoS[s.tipo])}${lin("Tensão máxima",ligV(s.v))}${lin("Corrente máxima",ligA(s.i))}${s.ac?lin("Em corrente alternada",s.ac):""}</table></div>
      <p class="porque">${esc(s.obs||"")}</p></div>`).join(""):""}
    ${x.entradas.length?`<h2>Entradas</h2>`+x.entradas.map(e=>`<div class="block"><div class="block-t">${esc(e.nome)}</div>
      <div class="tbl"><table>${lin("Tipo",tipoE[e.tipo])}${e.tipo==="carga"?lin("Tensão",ligV(e.v))+lin("Consumo",ligA(e.i))+lin("Sem energia",e.failsafe?"destrava":"trava"):""}</table></div>
      <p class="porque">${esc(e.obs||"")}</p></div>`).join(""):""}
    <p class="src">Fonte: ${esc(x.fonte)}</p>`;
}
function renderLig(v,b){
  const L=ligEstado();
  leds(1,0,1,0,"Ligar dois aparelhos");
  if(S.tela==="fichas"){
    v.innerHTML=`<h1>Fichas dos aparelhos</h1>
      <p class="porque">Os bornes de cada aparelho, com os limites do manual oficial.</p>
      ${Object.keys(LIG_TIPOS).map(t=>{const l=APARELHOS.filter(x=>x.tipo===t); return l.length?`<h2>${esc(LIG_TIPOS[t].t)}</h2>`+
        l.map(x=>`<button class="card" data-lgf="${x.id}"><span class="tag ${cls(x.marca)}">${esc(sig(x.marca))}</span><span class="card-b">
          <span class="card-t">${esc(x.nome)}</span><span class="card-s">${esc(x.marca)}</span></span><span class="chev">›</span></button>`).join(""):"";}).join("")}`;
    b.innerHTML=`<button class="btn" data-go="lig:home">Voltar</button>`;
    return;
  }
  if(S.tela==="ficha"){
    const x=ligAp(L.ficha); if(!x){S.tela="fichas";return renderLig(v,b);}
    v.innerHTML=ligFicha(x);
    b.innerHTML=`<button class="btn" data-go="lig:fichas">Voltar</button>`;
    return;
  }
  if(S.tela==="manuais"){
    v.innerHTML=`<h1>Manuais</h1>
      <h2>Já estão no app</h2>
      ${APARELHOS.map(x=>`<div class="block"><div class="block-t">${esc(x.marca)} · ${esc(x.nome)}</div><p class="porque">${esc(x.fonte)}</p></div>`).join("")}
      <h2>Faltam</h2>
      ${LIG_FALTAM.map(f=>`<div class="block warn"><div class="block-t">${esc(f.n)}</div><p class="porque">${esc(f.d)}</p></div>`).join("")}
      <p class="porque">Mandou o PDF oficial, o aparelho entra aqui com os bornes dele.</p>`;
    b.innerHTML=`<button class="btn" data-go="lig:home">Voltar</button>`;
    return;
  }
  // home
  const A=ligAp(L.a), B=ligAp(L.b);
  v.innerHTML=`<h1>Ligar dois aparelhos</h1>
    <p class="porque">Escolha dois aparelhos. O app cruza os bornes dos dois manuais e diz se liga direto, se precisa de relé ou fonte no meio, ou se não pode.</p>
    <h2>Ligações comuns</h2>
    ${ligReceitas().map(r=>`<button class="card" data-lgr="${r.a}:${r.b}"><span class="tag t-out">⇄</span><span class="card-b">
      <span class="card-t">${esc(r.t)}</span><span class="card-s">${esc(ligCurto(ligAp(r.a)))} → ${esc(ligCurto(ligAp(r.b)))}</span></span><span class="chev">›</span></button>`).join("")}
    <h2>1 · Primeiro aparelho</h2>${ligChips(L.a,"data-lga")}
    <h2>2 · Segundo aparelho</h2>${ligChips(L.b,"data-lgb")}
    <div id="ligres">${A&&B?(A.id===B.id?`<p class="empty">Escolha dois aparelhos diferentes.</p>`:ligResultados(A,B)):`<p class="empty">Escolha os dois aparelhos para ver as ligações.</p>`}</div>
    <h2>Consultar</h2>
    <button class="card" data-go="lig:fichas"><span class="tag t-int">☰</span><span class="card-b"><span class="card-t">Fichas dos aparelhos</span><span class="card-s">Bornes, tensão e corrente de cada um</span></span><span class="chev">›</span></button>
    <button class="card" data-go="lig:manuais"><span class="tag t-hik">§</span><span class="card-b"><span class="card-t">Manuais</span><span class="card-s">Os que o app usa e os que faltam</span></span><span class="chev">›</span></button>`;
  b.innerHTML=`<button class="btn" data-go="home:home">Início</button>${A||B?`<button class="btn" data-lgx="1">Limpar</button>`:""}`;
}
function ligClique(e){
  const el=e.target.closest("[data-lga],[data-lgb],[data-lgr],[data-lgf],[data-lgt],[data-lgx]");
  if(!el) return;
  const d=el.dataset, L=ligEstado();
  S.mod="lig";
  if(d.lga){L.a=L.a===d.lga?null:d.lga; S.tela="home";}
  else if(d.lgb){L.b=L.b===d.lgb?null:d.lgb; S.tela="home";}
  else if(d.lgr){const [a,b2]=d.lgr.split(":"); L.a=a; L.b=b2; S.tela="home";
    render(); const r=document.getElementById("ligres"); if(r&&r.scrollIntoView) r.scrollIntoView(); return;}
  else if(d.lgf){L.ficha=d.lgf; S.tela="ficha";}
  else if(d.lgx){L.a=null; L.b=null;}
  else if(d.lgt){
    const t=lsGet("lig_testes",{});
    if(t[d.lgt]) delete t[d.lgt];
    else t[d.lgt]={data:new Date().toLocaleDateString("pt-BR")};
    lsSet("lig_testes",t);
  }
  render();
}
document.addEventListener("click",ligClique);
