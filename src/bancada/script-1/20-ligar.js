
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
   {t:"Central Intelbras arma o módulo de choque XEL 5001", a:"amt2018eg", b:"xel5001"},
   {t:"Porteiro IP abre o portão da garagem", a:"kv6113", b:"cp1001"},
   {t:"Central abre o portão pelo app (PGM)", a:"amt2018eg", b:"cp1001"},
   {t:"Central de portão aciona o eletroímã do portão social", a:"cp1001", b:"fe20150"},
   {t:"Central CS arma a cerca Intelbras", a:"superia", b:"elc6012"},
   {t:"Porteiro analógico comanda a fonte FA 1220S (modo interfone)", a:"iv7010hs", b:"fa1220s"},
   {t:"Controle de acesso abre o eletroímã", a:"idtouch", b:"fe20150"},
   {t:"Terminal facial Hikvision abre o eletroímã pela fonte", a:"k1t342mfx", b:"fc1210t"},
   {t:"Controle de acesso abre o portão", a:"ca2000s", b:"cp1001"},
   {t:"Porteiro IV 4010 HS abre o portão", a:"iv4010hs", b:"cp1001"},
   {t:"Módulo Wi-Fi Izzy abre o eletroímã pela fonte", a:"izzy", b:"fc1210t"},
   {t:"Câmera Hikvision com IA vira zona da central Intelbras", a:"cam2346g3", b:"amt2018eg"},
   {t:"Facial Intelbras abre o eletroímã pela fonte", a:"ss3530", b:"fc1210t"},
   {t:"Central Intelbras avisa o monitor Hikvision", a:"amt2018eg", b:"kh6320"},
   {t:"Câmera Hikvision que lê placa abre o portão", a:"anpr7a26", b:"cp1001"},
   {t:"Porteiro Hikvision abre o eletroímã CS", a:"kv6113", b:"el1802"},
   {t:"Alarme Hikvision abre o portão pelo app (relé sem fio)", a:"pm1o1lwb", b:"cp1001"},
   {t:"Cerca Intelbras dispara o alarme Hikvision AX PRO (transmissor sem fio)", a:"elc6012", b:"pm1i1wb"},
   {t:"Monitor Hikvision abre o portão da garagem (relé do monitor)", a:"kh6320", b:"cp1001"},
   {t:"Central Intelbras avisa o monitor Hikvision DS-KH6110-WE1", a:"amt2018eg", b:"kh6110"},
   {t:"Alarme Hikvision abre o eletroímã pela fonte (relé sem fio)", a:"pm1o1lwb", b:"fc1210t"},
   {t:"Cerca Intelbras no contato magnético do AX PRO (entrada com fio)", a:"elc6012", b:"pdmceg2"},
   {t:"Cerca Intelbras na central sem fio AMT 8000 (TX 8000)", a:"elc6012", b:"amt8000"},
   {t:"Central sem fio AMT 8000 abre o portão (atuador PGM 8000)", a:"amt8000", b:"cp1001"}
  ];
}
function ligSelect(sel,id,rotulo){
  return `<select class="search" id="${id}" aria-label="${esc(rotulo)}" style="margin-bottom:8px">
    <option value="">${esc(rotulo)}…</option>
    ${Object.keys(LIG_TIPOS).map(t=>{const l=APARELHOS.filter(x=>x.tipo===t); return l.length?`<optgroup label="${esc(LIG_TIPOS[t].t)}">${
      l.map(x=>`<option value="${x.id}"${sel===x.id?" selected":""}>${esc(x.marca==="CS Comunicação e Segurança"?"CS":x.marca.split(" (")[0])} ${esc(x.nome)}</option>`).join("")}</optgroup>`:"";}).join("")}
  </select>`;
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
    ${r.nivel==="nao"?"":ligEsquema(r)}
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
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-lgt="${esc(r.chave)}">${t?"Desmarcar o teste em campo":"Testei em campo e funcionou"}</button>
      ${r.nivel==="nao"?"":`<button class="btn" data-lgp="${esc(r.chave)}">Salvar em PDF</button>`}</div>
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
  const tipoE={zona:"zona de alarme (contato seco)",contato:"espera contato seco",liga:"liga ao fechar no negativo",carga:"consome energia",pulso:"comando por tensão"};
  return `<div class="hd"><div class="eyebrow">${esc(LIG_TIPOS[x.tipo].n)} · ${esc(x.marca)}</div><h3>${esc(x.nome)}</h3></div>
    ${x.aux?`<div class="tbl"><table><tr><th>Saída auxiliar</th><th>Valor</th></tr>${lin("Tensão",ligV(x.aux.v))}${lin("Corrente máxima",ligA(x.aux.i))}</table></div>`:""}
    ${x.saidas.length?`<h2>Saídas</h2>`+x.saidas.map(s=>`<div class="block"><div class="block-t">${esc(s.nome)}</div>
      <div class="tbl"><table>${lin("Tipo",tipoS[s.tipo])}${lin("Tensão máxima",ligV(s.v))}${lin("Corrente máxima",ligA(s.i))}${s.ac?lin("Em corrente alternada",s.ac):""}</table></div>
      <p class="porque">${esc(s.obs||"")}</p></div>`).join(""):""}
    ${x.entradas.length?`<h2>Entradas</h2>`+x.entradas.map(e=>`<div class="block"><div class="block-t">${esc(e.nome)}</div>
      <div class="tbl"><table>${lin("Tipo",tipoE[e.tipo])}${e.tipo==="carga"?lin("Tensão",ligV(e.v))+lin("Consumo",ligA(e.i))+lin("Sem energia",e.failsafe?"destrava":"trava"):""}${e.tipo==="pulso"?lin("Tensão do comando",ligNum(e.vmin)+" a "+ligNum(e.vmax)+" V"):""}</table></div>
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
    <h2>Escolher os dois aparelhos</h2>
    ${ligSelect(L.a,"lga","Primeiro aparelho")}
    ${ligSelect(L.b,"lgb","Segundo aparelho")}
    ${A&&B?`<button class="chip cbtn" data-lgw="1">⇄ Trocar a ordem</button>`:""}
    <div id="ligres">${A&&B?(A.id===B.id?`<p class="empty">Escolha dois aparelhos diferentes.</p>`:ligResultados(A,B)):`<p class="empty">Escolha os dois aparelhos para ver as ligações.</p>`}</div>
    <h2>Consultar</h2>
    <button class="card" data-go="lig:fichas"><span class="tag t-int">☰</span><span class="card-b"><span class="card-t">Fichas dos aparelhos</span><span class="card-s">Bornes, tensão e corrente de cada um</span></span><span class="chev">›</span></button>
    <button class="card" data-go="lig:manuais"><span class="tag t-hik">§</span><span class="card-b"><span class="card-t">Manuais</span><span class="card-s">Os que o app usa e os que faltam</span></span><span class="chev">›</span></button>`;
  b.innerHTML=`<button class="btn" data-go="home:home">Início</button>${A||B?`<button class="btn" data-lgx="1">Limpar</button>`:""}`;
}
// Folha de ligação para salvar em PDF ou imprimir (cabeçalho da Giba).
function ligFolha(r){
  const esqClaro=ligEsquema(r).replace(/#1E222A/g,"#ffffff").replace(/#2A2F38/g,"#999999").replace(/#EDEFF2/g,"#111111").replace(/#8992A0/g,"#444444").replace(/#F5C518/g,"#B58900");
  return `<h1>Ligação: ${esc(ligNome(r.A))} → ${esc(ligNome(r.B))}</h1>
    <div class="lp-sub">Giba Soluções · (48) 98476-2698 · ${esc(new Date().toLocaleDateString("pt-BR"))}</div>
    <p><strong>${esc(r.s.nome)}</strong> → <strong>${esc(r.e.nome)}</strong>. ${esc(r.serve)}</p>
    <div class="lp-esq">${esqClaro}</div>
    <h2>Passo a passo</h2><ol>${r.passos.map(p=>`<li>${esc(p)}</li>`).join("")}</ol>
    ${r.mat.length?`<h2>Material</h2><p>${r.mat.map(esc).join(" · ")}</p>`:""}
    ${r.avisos.length?`<h2>Atenção</h2><ol>${r.avisos.map(a=>`<li>${esc(a)}</li>`).join("")}</ol>`:""}
    <h2>O que cada manual diz</h2>
    <p><strong>${esc(ligNome(r.A))}:</strong> ${esc(r.s.obs||"")}</p>
    <p><strong>${esc(ligNome(r.B))}:</strong> ${esc(r.e.obs||"")}</p>
    <div class="lp-foot">${r.conf==="doc"?"Descrito no manual do "+esc(r.docDe)+".":"Dedução a partir dos dois manuais: teste na bancada antes."}
      Fontes: ${esc(r.A.fonte)} · ${esc(r.B.fonte)}. Gerado pelo Giba Alarmes.</div>`;
}
function ligAchaChave(k){
  for(const A of APARELHOS) for(const B of APARELHOS){ if(A===B) continue;
    const r=ligarPar(A,B).find(x=>x.chave===k); if(r) return r; }
  return null;
}
function ligClique(e){
  const el=e.target.closest("[data-lga],[data-lgb],[data-lgr],[data-lgf],[data-lgt],[data-lgx],[data-lgw],[data-lgp]");
  if(!el) return;
  const d=el.dataset, L=ligEstado();
  S.mod="lig";
  if(d.lga){L.a=L.a===d.lga?null:d.lga; S.tela="home";}
  else if(d.lgb){L.b=L.b===d.lgb?null:d.lgb; S.tela="home";}
  else if(d.lgr){const [a,b2]=d.lgr.split(":"); L.a=a; L.b=b2; S.tela="home";
    render(); const r=document.getElementById("ligres"); if(r&&r.scrollIntoView) r.scrollIntoView(); return;}
  else if(d.lgf){L.ficha=d.lgf; S.tela="ficha";}
  else if(d.lgx){L.a=null; L.b=null;}
  else if(d.lgw){const t=L.a; L.a=L.b; L.b=t;}
  else if(d.lgp){
    const r=ligAchaChave(d.lgp), area=document.getElementById("lig-print");
    if(r&&area){ area.innerHTML=ligFolha(r);
      const t0=document.title; document.title="Ligacao "+ligCurto(r.A)+" - "+ligCurto(r.B);
      window.print(); document.title=t0; }
    return;
  }
  else if(d.lgt){
    const t=lsGet("lig_testes",{});
    if(t[d.lgt]) delete t[d.lgt];
    else t[d.lgt]={data:new Date().toLocaleDateString("pt-BR")};
    lsSet("lig_testes",t);
  }
  render();
}
document.addEventListener("click",ligClique);
document.addEventListener("change",e=>{
  const id=e.target&&e.target.id; if(id!=="lga"&&id!=="lgb") return;
  const L=ligEstado(); L[id==="lga"?"a":"b"]=e.target.value||null; S.mod="lig"; S.tela="home"; render();
  const r=document.getElementById("ligres"); if(L.a&&L.b&&r&&r.scrollIntoView) r.scrollIntoView();
});

// ── Esquema desenhado de cada ligação (SVG simples, fio por fio) ──
// Caixas em colunas; cada borne fica do lado que encara o fio.
function ligEsqDados(r){
  const nA=ligCurto(r.A), nB=ligCurto(r.B), ent=r.e.nome.split(" (")[0], sai=r.s.nome.split(" (")[0];
  const cx=(id,t,c,terms,y0)=>({id,t,c,terms,y0:y0||0});
  const T=(n,lado)=>({n,lado});
  const nfOuNa=r.s.nf?"NF":"NA";
  switch(r.esq){
    case "seco_zona": return {cols:2,caixas:[cx("a",nA,0,[T("COM","R"),T(r.s.nf?"NF":"NA/NF","R")]),cx("b",nB,1,[T("COM","L"),T(ent,"L")])],
      fios:[["a","COM","b","COM","sig"],["a",r.s.nf?"NF":"NA/NF","b",ent,"sig"]],nota:"Resistor de fim de linha junto do "+nA+"."};
    case "seco_contato": return {cols:2,caixas:[cx("a",nA,0,[T("COM","R"),T("NA","R")]),cx("b",nB,1,[T("comum","L"),T(ent,"L")])],
      fios:[["a","COM","b","comum","neg"],["a","NA","b",ent,"sig"]]};
    case "seco_liga": return {cols:2,caixas:[cx("a",nA,0,[T("COM","R"),T("NA","R")]),cx("b",nB,1,[T("−","L"),T(ent,"L")])],
      fios:[["a","COM","b","−","neg"],["a","NA","b",ent,"sig"]]};
    case "neg_liga": return {cols:2,caixas:[cx("a",nA,0,[T(sai,"R"),T("−","R")]),cx("b",nB,1,[T(ent,"L"),T("−","L")])],
      fios:[["a",sai,"b",ent,"sig"],["a","−","b","−","neg"]]};
    case "rele_sinal": {
      const cont=r.e.tipo==="zona"?"NA/NF":"NA";
      return {cols:3,caixas:[cx("a",nA,0,[T("AUX+","R"),T(sai,"R")]),
        cx("k","Relé 12 V",1,[T("bobina","L"),T("bobina ","L"),T("COM","R"),T(cont,"R")]),
        cx("b",nB,2,[T("comum","L"),T(ent,"L")])],
        fios:[["a","AUX+","k","bobina","pos"],["a",sai,"k","bobina ","neg"],["k","COM","b","comum","neg"],["k",cont,"b",ent,"sig"]]};}
    case "tensao_carga": return {cols:2,caixas:[cx("a",nA,0,[T("+","R"),T("−","R")]),cx("b",nB,1,[T("+","L"),T("−","L")])],
      fios:[["a","+","b","+","pos"],["a","−","b","−","neg"]]};
    case "seco_carga": return {cols:3,caixas:[cx("a",nA,0,[T("COM","R"),T(r.e.failsafe?"NF":"NA","R")]),
        cx("f","Fonte "+ligV(r.e.v),1,[T("+","L"),T("−","R")],70),
        cx("b",nB,2,[T("+","L"),T("−","L")])],
        fios:[["f","+","a","COM","pos"],["a",r.e.failsafe?"NF":"NA","b","+","pos"],["f","−","b","−","neg"]],nota:"Fonte com bateria, só para a fechadura."};
    case "neg_carga": return {cols:4,caixas:[cx("a",nA,0,[T("AUX+","R"),T(sai,"R")]),
        cx("k","Relé 12 V",1,[T("bobina","L"),T("bobina ","L"),T("COM","R"),T(r.e.failsafe?"NF":"NA","R")]),
        cx("f","Fonte",2,[T("+","L"),T("−","R")],90),
        cx("b",nB,3,[T("+","L"),T("−","L")])],
        fios:[["a","AUX+","k","bobina","pos"],["a",sai,"k","bobina ","neg"],["f","+","k","COM","pos"],["k",r.e.failsafe?"NF":"NA","b","+","pos"],["f","−","b","−","neg"]],nota:"Fonte com bateria, só para a fechadura."};
    case "fonte_temp": return {cols:3,caixas:[cx("a",nA,0,[T("COM","R"),T("NA","R")]),
        cx("f","Fonte c/ tempo",1,[T("Botão","L"),T("Botão ","L"),T("Fech. +","R"),T("Fech. −","R")]),
        cx("b",nB,2,[T("+","L"),T("−","L")])],
        fios:[["a","COM","f","Botão","sig"],["a","NA","f","Botão ","sig"],["f","Fech. +","b","+","pos"],["f","Fech. −","b","−","neg"]],nota:"Fonte com temporizador para eletroímã (ex.: CS FC 1210T)."};
    default: return null;
  }
}
function ligEsquema(r){
  const d=ligEsqDados(r); if(!d) return "";
  const W=340, gap=26, bw=Math.floor((W-gap*(d.cols-1)-4)/d.cols), lh=20, top=34;
  const pos={}; let H=0;
  const box=d.caixas.map(c=>{
    const x=2+c.c*(bw+gap), y=6+c.y0, h=top+lh*c.terms.length;
    H=Math.max(H,y+h+8);
    c.terms.forEach((t,i)=>{pos[c.id+"|"+t.n]={x:t.lado==="R"?x+bw:x, y:y+top+lh*i-6, lado:t.lado};});
    const mx=Math.floor(bw/6.4), titulo=c.t.length>mx?c.t.slice(0,mx-1)+"…":c.t;
    return `<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="6" fill="#1E222A" stroke="#2A2F38"/>
      <text x="${x+bw/2}" y="${y+16}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#EDEFF2">${esc(titulo)}</text>`+
      c.terms.map((t,i)=>{const p=pos[c.id+"|"+t.n]; const tx=t.lado==="R"?p.x-6:p.x+6;
        const mt=Math.floor(bw/6.2)-1, nome=t.n.trim().length>mt?t.n.trim().slice(0,mt-1)+"…":t.n.trim();
        return `<circle cx="${p.x}" cy="${p.y}" r="3" fill="#F5C518"/><text x="${tx}" y="${p.y+3.5}" text-anchor="${t.lado==="R"?"end":"start"}" font-size="9.5" fill="#8992A0">${esc(nome)}</text>`;}).join("");
  }).join("");
  const cor={pos:"#E5484D",neg:"#8992A0",sig:"#F5C518"};
  const fios=d.fios.map((f,i)=>{
    const p1=pos[f[0]+"|"+f[1]], p2=pos[f[2]+"|"+f[3]]; if(!p1||!p2) return "";
    const n=d.fios.length, xm=p1.x+(p2.x-p1.x)*(0.25+0.5*(n>1?i/(n-1):0.5));
    return `<path d="M${p1.x} ${p1.y} H${xm} V${p2.y} H${p2.x}" fill="none" stroke="${cor[f[4]]}" stroke-width="1.8"/>`;
  }).join("");
  return `<div class="esq-lig" style="margin:10px 0"><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Esquema da ligação">${box}${fios}</svg>
    <p class="src" style="padding-top:4px">Vermelho: positivo · cinza: negativo ou comum · amarelo: sinal.${d.nota?" "+esc(d.nota):""} Desenho do caminho dos fios, sem escala.</p></div>`;
}
