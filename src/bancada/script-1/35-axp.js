// ══════ PROJETO DE ALARME HIKVISION AX PRO ══════
// Monta na hora do orçamento a lista de zonas, áreas, periféricos e comunicação,
// confere os limites da central e sai em PDF. Só declarações de função aqui.
function axpNovo(){
  return {id:uid(), cliente:"", endereco:"", areas:[{nome:"Casa"}],
    zonas:[{nome:"Porta da frente",tipo:"delay",disp:"Contato magnético",area:0},{nome:"Sala",tipo:"follow",disp:"Infravermelho",area:0}],
    teclados:1, tags:0, controles:2, sirenes:1, repetidores:0, reles:0,
    lan:true, wifi:false, chip:false, entrada:30, saida:30, usuarios:2, obs:""};
}
function axpEstado(){
  if(!S.axp){ const a=lsGet("axp_atual",null); S.axp=(a&&typeof a==="object"&&Array.isArray(a.zonas))?a:axpNovo(); }
  return S.axp;
}
function axpSalvarAtual(){ lsSet("axp_atual",S.axp); }
function axpLista(){ const l=lsGet("axp_lista",[]); return Array.isArray(l)?l:[]; }
function axpNum(v,max){ const n=parseInt(v,10); return isNaN(n)?0:Math.max(0,Math.min(max,n)); }
function axpTipo(id){ return AXP_TIPOS.find(x=>x.id===id)||AXP_TIPOS[2]; }
// Confere o projeto contra o datasheet e o manual. Cada aviso diz a fonte.
function axpAvisos(P){
  const A=[], z=P.zonas.length, pc=P.zonas.filter(x=>/PIRCAM/.test(x.disp||"")).length, r=axpNum(P.reles,999);
  if(z+r>AXP_LIM.zonas) A.push({p:"Zonas e relés somam "+(z+r)+": a central aceita "+AXP_LIM.zonas+" zonas ou saídas sem fio no total.",f:"D",grave:true});
  if(pc>AXP_LIM.pircam) A.push({p:pc+" infravermelhos com câmera: o limite é "+AXP_LIM.pircam+".",f:"D",grave:true});
  [["teclados","teclados"],["tags","tags"],["controles","controles"],["sirenes","sirenes"],["repetidores","repetidores"],["usuarios","usuários do app"]].forEach(([k,t])=>{
    const v=axpNum(P[k],9999); if(v>AXP_LIM[k]) A.push({p:v+" "+t+": a central aceita até "+AXP_LIM[k]+".",f:"D",grave:true}); });
  if(P.areas.length>AXP_LIM.areas) A.push({p:P.areas.length+" áreas: o limite é "+AXP_LIM.areas+".",f:"D",grave:true});
  ["entrada","saida"].forEach(k=>{ const t=axpNum(P[k],999); if(t>AXP_LIM.tempoMax) A.push({p:"Tempo de "+(k==="entrada"?"entrada":"saída")+" de "+t+" s: o manual manda não passar de "+AXP_LIM.tempoMax+" s (EN 50131-1).",f:"U",grave:true}); });
  if(!P.zonas.some(x=>x.tipo==="delay")) A.push({p:"Nenhuma zona temporizada: o cliente vai disparar o alarme ao entrar. A porta onde fica o teclado costuma ser temporizada.",f:"U"});
  if(P.zonas.some(x=>x.tipo==="instant"&&/porta|entrada|frente|social/i.test(x.nome||""))) A.push({p:"Tem porta de entrada como instantânea: confira se não é a porta por onde o cliente entra para desarmar.",sug:true});
  if(!P.lan&&!P.wifi&&!P.chip) A.push({p:"Sem rede, Wi-Fi nem chip a central não avisa o celular nem a central de monitoramento.",sug:true,grave:true});
  if(axpNum(P.teclados,99)===0&&axpNum(P.controles,99)===0) A.push({p:"Sem teclado nem controle, o cliente só arma e desarma pelo aplicativo.",sug:true});
  return A;
}
function axpMateriais(P){
  const l=[], n=k=>axpNum(P[k],999);
  l.push("1 central AX PRO DS-PWA96-M-WB (433 MHz, bateria interna de até "+AXP_LIM.bateriaH+" h)");
  const cont={}; P.zonas.forEach(x=>{const d=x.disp||"Outro"; cont[d]=(cont[d]||0)+1;});
  Object.keys(cont).forEach(d=>l.push(cont[d]+" × "+axpDispNome(d)+" (433 MHz)"));
  if(n("teclados")) l.push(n("teclados")+" teclado(s)");
  if(n("tags")) l.push(n("tags")+" tag(s)");
  if(n("controles")) l.push(n("controles")+" controle(s) remoto(s)");
  if(n("sirenes")) l.push(n("sirenes")+" sirene(s) sem fio");
  if(n("repetidores")) l.push(n("repetidores")+" repetidor(es)");
  if(n("reles")) l.push(n("reles")+" relé(s) sem fio DS-PM1-O1L-WB (até 36 Vcc e 5 A cada, alimentação de 7 a 24 Vcc)");
  if(P.chip) l.push("Chip de celular com dados (a central tem 3G/4G e dois slots)");
  return l;
}
function axpPassos(P){
  const G=[], sec=(t,itens)=>G.push({t,itens});
  const lim=(k,t)=>{const v=axpNum(P[k],999), m=AXP_LIM[k]; return {p:t+": "+v+" (limite "+m+")"+(v>m?" — passou do limite.":"."),f:"D"};};
  sec("Na visita, antes de fechar o orçamento",[
    {p:"Por qual porta o cliente entra e onde fica o teclado: essa porta e o caminho até o teclado definem as zonas temporizada e seguidora.",f:"U"},
    {p:"Tem cachorro ou gato solto dentro de casa? Isso muda o infravermelho escolhido e onde ele fica.",sug:true},
    {p:"Onde a central vai ficar: tomada, roteador por perto e, se usar chip, sinal de celular no ponto.",sug:true},
    {p:"Quem vai usar o app e quem recebe o aviso; se vai ter central de monitoramento.",sug:true},
    {p:"Quer acender luz ou abrir portão pelo alarme? Isso pede relé sem fio.",sug:true},
    {p:"Tem cerca elétrica ou sensor com fio para aproveitar? Cada um vira zona pelo transmissor sem fio DS-PM1-I1-WB.",sug:true}
  ]);
  sec("Conferência dos limites da central",[
    {p:"Zonas: "+P.zonas.length+(axpNum(P.reles,999)?" + "+axpNum(P.reles,999)+" relé(s)":"")+" de "+AXP_LIM.zonas+" zonas ou saídas sem fio.",f:"D"},
    {p:"Áreas: "+P.areas.length+" de "+AXP_LIM.areas+".",f:"D"},
    lim("teclados","Teclados"), lim("tags","Tags"), lim("controles","Controles"), lim("sirenes","Sirenes"), lim("repetidores","Repetidores"),
    {p:"Usuários do app: "+axpNum(P.usuarios,999)+" (fora o instalador e o administrador; limite "+AXP_LIM.usuarios+").",f:"D"}
  ]);
  const av=axpAvisos(P);
  if(av.length) sec("Atenção",av);
  sec("Antes de fixar",[
    {p:"Escolha o lugar da central e meça o sinal de cada aparelho no ponto antes de furar (Instalar Hikvision, etapas 01 e 02).",f:"U"},
    {p:"Adicione a central primeiro na conta de instalador e só depois passe para o cliente (Instalar Hikvision, etapa 03).",f:"U"}
  ]);
  sec("Tempos",[
    {p:"Entrada "+axpNum(P.entrada,999)+" s e saída "+axpNum(P.saida,999)+" s. O manual pede no máximo "+AXP_LIM.tempoMax+" s.",f:"U"},
    {p:"Cronometre o caminho real do cliente, da porta até o teclado, antes de fechar o tempo.",sug:true}
  ]);
  sec("Comunicação",[
    {p:"A central tem rede com fio, Wi-Fi e 3G/4G com dois chips. Este projeto usa: "+[P.lan&&"rede com fio",P.wifi&&"Wi-Fi",P.chip&&"chip 3G/4G"].filter(Boolean).join(", ")+(P.lan||P.wifi||P.chip?".":"nenhuma."),f:"D"},
    {p:"Para central de monitoramento: protocolo SIA DC-09 com Contact ID. O datasheet cita também o receptor Hik-IP Receiver.",f:"D"}
  ]);
  const usados=[...new Set(P.zonas.map(x=>x.disp))].filter(d=>AXP_FICHA[d]);
  if(usados.length){ const it=usados.map(d=>({p:axpDispNome(d)+": "+AXP_FICHA[d].m+". "+AXP_FICHA[d].t,f:AXP_FICHA[d].f}));
    if(usados.some(d=>/^Infravermelho/.test(d))) it.push({p:"Infravermelho e PIRCAM: fixe entre 1,8 e 2,4 m de altura, como pede a ficha.",f:usados.includes("Infravermelho")?"PIR":"PC"});
    if(usados.includes("Contato magnético")) it.push({p:"A entrada com fio do contato magnético aceita NF ou NA: dá para aproveitar um sensor com fio ou a saída da cerca sem comprar o transmissor. Teste na bancada antes.",sug:true});
    sec("Aparelhos de referência (Hikvision, 433 MHz)",it); }
  const nt=P.zonas.filter(x=>x.disp===AXP_TRANSM).length;
  if(nt){ sec("Transmissor sem fio (cerca ou sensor com fio)",[
    {p:nt+" zona(s) com o transmissor DS-PM1-I1-WB: 1 entrada de alarme e 1 de tamper, 433 MHz, até 1300 m em campo aberto, 3 pilhas CR123 (até 5 anos em repouso).",f:"T"},
    {p:"Ele tem saída de 3,3 V e até 10 mA para alimentar detector. Detector de 12 V precisa de fonte própria.",f:"T"},
    {p:"O manual não diz se a entrada é NA ou NF nem se pede resistor: ligue só contato seco e teste na bancada antes de instalar.",sug:true},
    {p:"Na cerca elétrica, use a saída de disparo do eletrificador e programe a zona como 24 horas. A ligação está em Ligar dois aparelhos.",sug:true}
  ]); G[G.length-1].link="elc6012:pm1i1wb"; }
  if(axpNum(P.reles,999)){ sec("Relés (automação)",[
    {p:"Cada relé DS-PM1-O1L-WB tem 1 contato NO/NC de até 36 Vcc e 5 A, e é alimentado com 7 a 24 Vcc. A ficha não dá valor em corrente alternada.",f:"R"},
    {p:"Para lâmpada ou motor em 127/220 V, comande uma contactora pelo relé.",sug:true},
    {p:"Para abrir portão, use o modo pulso. A ligação com a central do portão está em Ligar dois aparelhos.",sug:true}
  ]); G[G.length-1].link="pm1o1lwb:cp1001"; }
  sec("Entrega",[
    {p:"Acione cada zona com o sistema armado e desarmado: o comportamento tem que bater com o tipo escolhido.",f:"U"},
    {p:"O cliente arma e desarma sozinho, na sua frente, sem você tocar no app nem no teclado.",sug:true},
    {p:"Anote as senhas à mão na folha, não neste app.",sug:true}
  ]);
  return G;
}
function axpFonteTxt(it){ return it.f?"fonte "+it.f:(it.sug?"sugestão da Giba":""); }
function axpFolha(P){
  const passos=axpPassos(P);
  return `<h1>Projeto de alarme Hikvision AX PRO${P.cliente?" · "+esc(P.cliente):""}</h1>
    <div class="lp-sub">Giba Soluções · (48) 98476-2698 · ${esc(new Date().toLocaleDateString("pt-BR"))}${P.endereco?" · "+esc(P.endereco):""}</div>
    <h2>Material</h2><ol>${axpMateriais(P).map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
    <h2>Zonas</h2>
    <table style="border-collapse:collapse;width:100%;font-size:10.5pt">
      <tr><th style="text-align:left;border-bottom:1px solid #999">#</th><th style="text-align:left;border-bottom:1px solid #999">Zona</th><th style="text-align:left;border-bottom:1px solid #999">Aparelho</th><th style="text-align:left;border-bottom:1px solid #999">Tipo</th><th style="text-align:left;border-bottom:1px solid #999">Área</th></tr>
      ${P.zonas.map((z,i)=>`<tr><td>${i+1}</td><td>${esc(z.nome||"")}</td><td>${esc(axpDispNome(z.disp||""))}</td><td>${esc(axpTipo(z.tipo).t)}</td><td>${esc((P.areas[z.area]||P.areas[0]||{}).nome||"")}</td></tr>`).join("")}
    </table>
    ${passos.map(s=>`<h2>${esc(s.t)}</h2><ol>${s.itens.map(it=>`<li>${it.o?"<b>"+esc(it.o)+":</b> ":""}${esc(it.p)}${axpFonteTxt(it)?` <span style="color:#555;font-size:9pt">(${esc(axpFonteTxt(it))})</span>`:""}</li>`).join("")}</ol>`).join("")}
    ${P.obs?`<h2>Observações</h2><p>${esc(P.obs)}</p>`:""}
    <h2>Senhas (escreva à mão)</h2>
    <p>Instalador: ______________ &nbsp; Administrador: ______________ &nbsp; Teclado: ______________</p>
    <div class="lp-foot">${Object.keys(AXP_FONTES).map(k=>esc(k+" = "+AXP_FONTES[k])).join(" · ")}. Gerado pelo Giba Alarmes.</div>`;
}
function renderAxp(v,b){
  const P=axpEstado();
  leds(1,0,0,0,"Alarme AX PRO");
  if(S.tela==="lista"){
    const L=axpLista();
    v.innerHTML=`<h1>Projetos de alarme salvos</h1>
      ${L.length?L.map(p=>`<div class="block"><div class="block-t">${esc(p.cliente||"Sem nome")}</div>
        <p class="porque">${esc(p.endereco||"")} ${esc(String(p.zonas.length))} zona(s) · ${esc(p.salvoEm||"")}</p>
        <button class="chip cbtn" data-axo="${esc(p.id)}">Abrir</button>
        <button class="chip cbtn" data-axd="${esc(p.id)}">${S.axpApagar===p.id?"Toque de novo para apagar":"Apagar"}</button></div>`).join("")
        :`<p class="empty">Nenhum projeto salvo ainda.</p>`}`;
    b.innerHTML=`<button class="btn" data-go="axp:home">Voltar</button>`;
    return;
  }
  const campo=(id,rot,val,ph,tipo)=>`<label class="porque" for="ax_${id}" style="display:block;margin:6px 0 2px">${esc(rot)}</label>
    <input class="search" id="ax_${id}" data-axi="${id}" value="${esc(val==null?"":val)}" placeholder="${esc(ph||"")}"${tipo?` inputmode="${tipo}"`:""} autocomplete="off">`;
  const tog=(k,t)=>`<button class="chip cbtn${P[k]?" sel":""}" data-axt="${k}">${P[k]?"✓ ":""}${esc(t)}</button>`;
  const av=axpAvisos(P);
  v.innerHTML=`<h1>Projeto de alarme Hikvision AX PRO</h1>
    <p class="porque">Monte na visita: zonas, áreas, periféricos e comunicação. O app confere os limites da central DS-PWA96-M-WB pelo datasheet e os tempos pelo manual, e sai em PDF.</p>
    <h2>Cliente</h2>
    ${campo("cliente","Nome do cliente",P.cliente,"Ex.: Condomínio Jardim")}
    ${campo("endereco","Endereço",P.endereco,"Rua, número, bairro")}
    <h2>Áreas: ${P.areas.length}</h2>
    ${P.areas.map((a,i)=>`<input class="search" data-axa="${i}" value="${esc(a.nome||"")}" placeholder="Nome da área" aria-label="Área ${i+1}" autocomplete="off">`).join("")}
    <button class="chip cbtn" data-axan="-1"${P.areas.length<=1?" disabled":""}>− área</button>
    <button class="chip cbtn" data-axan="1"${P.areas.length>=AXP_LIM.areas?" disabled":""}>+ área</button>
    <h2>Zonas: ${P.zonas.length} de ${AXP_LIM.zonas}</h2>
    ${P.zonas.map((z,i)=>`<div class="block"><div class="block-t">Zona ${i+1}</div>
      <input class="search" data-axz="${i}:nome" value="${esc(z.nome||"")}" placeholder="Onde fica (ex.: Cozinha)" aria-label="Nome da zona ${i+1}" autocomplete="off">
      <select class="search" data-axz="${i}:disp" aria-label="Aparelho da zona ${i+1}">${AXP_DISP.map(d=>`<option value="${esc(d)}"${z.disp===d?" selected":""}>${esc(axpDispNome(d))}</option>`).join("")}</select>
      ${AXP_FICHA[z.disp]?`<p class="leg">${esc("Ex.: "+AXP_FICHA[z.disp].m+". "+AXP_FICHA[z.disp].t+" (fonte "+AXP_FICHA[z.disp].f+")")}</p>`:""}
      <select class="search" data-axz="${i}:tipo" aria-label="Tipo da zona ${i+1}">${AXP_TIPOS.map(t=>`<option value="${t.id}"${z.tipo===t.id?" selected":""}>${esc(t.t)}</option>`).join("")}</select>
      <p class="porque">${esc(axpTipo(z.tipo).d)}</p>
      ${P.areas.length>1?`<select class="search" data-axz="${i}:area" aria-label="Área da zona ${i+1}">${P.areas.map((a,k)=>`<option value="${k}"${(z.area||0)===k?" selected":""}>${esc(a.nome||"Área "+(k+1))}</option>`).join("")}</select>`:""}
      <button class="chip cbtn" data-axzx="${i}">Tirar</button></div>`).join("")}
    <button class="chip cbtn" data-axzn="1"${P.zonas.length>=AXP_LIM.zonas?" disabled":""}>+ zona</button>
    <h2>Periféricos</h2>
    ${campo("teclados","Teclados (limite "+AXP_LIM.teclados+")",P.teclados,"1","numeric")}
    ${campo("tags","Tags (limite "+AXP_LIM.tags+")",P.tags,"0","numeric")}
    ${campo("controles","Controles (limite "+AXP_LIM.controles+")",P.controles,"2","numeric")}
    ${campo("sirenes","Sirenes sem fio (limite "+AXP_LIM.sirenes+")",P.sirenes,"1","numeric")}
    ${campo("repetidores","Repetidores (limite "+AXP_LIM.repetidores+")",P.repetidores,"0","numeric")}
    ${campo("reles","Relés sem fio para automação (contam nas "+AXP_LIM.zonas+")",P.reles,"0","numeric")}
    ${campo("usuarios","Pessoas que vão usar o app (limite "+AXP_LIM.usuarios+")",P.usuarios,"2","numeric")}
    <h2>Tempos</h2>
    ${campo("entrada","Tempo de entrada (s, até "+AXP_LIM.tempoMax+")",P.entrada,"30","numeric")}
    ${campo("saida","Tempo de saída (s, até "+AXP_LIM.tempoMax+")",P.saida,"30","numeric")}
    <h2>Comunicação</h2>
    ${tog("lan","Rede com fio")} ${tog("wifi","Wi-Fi")} ${tog("chip","Chip 3G/4G")}
    ${campo("obs","Observações",P.obs,"Ex.: cachorro grande no quintal")}
    ${av.length?`<h2>Atenção</h2>${av.map(a=>`<div class="block"><p class="porque">${a.grave?"⚠ ":""}${esc(a.p)} <span style="opacity:.7">(${esc(axpFonteTxt(a))})</span></p></div>`).join("")}`:""}
    <h2>Material</h2>
    <div class="block"><p class="porque">${axpMateriais(P).map(esc).join("<br>")}</p>
    <button class="chip cbtn" data-orcmat="axp">R$ Levar o material para o orçamento</button>
    <button class="chip cbtn" data-relproj="axp">✓ Relatório de entrega</button></div>
    <h2>Roteiro</h2>
    ${axpPassos(P).filter(s=>s.t!=="Atenção").map(s=>`<div class="block"><div class="block-t">${esc(s.t)}</div>
      ${s.itens.map((it,k)=>`<p class="porque"><b>${k+1}.</b> ${it.o?`<b>${esc(it.o)}:</b> `:""}${esc(it.p)}${axpFonteTxt(it)?` <span style="color:var(--muted,#8992A0);font-size:13px">(${esc(axpFonteTxt(it))})</span>`:""}</p>`).join("")}
      ${s.link?`<button class="chip cbtn" data-lgr="${esc(s.link)}">⇄ Ver a ligação borne a borne</button>`:""}</div>`).join("")}
    <div class="block"><div class="block-t">Se der problema</div>
      <p class="porque">Diagnóstico do AX PRO pelo apêndice de solução de problemas do manual.</p>
      <button class="chip cbtn" data-arv="hik">Abrir o diagnóstico do AX PRO</button></div>
    <div class="block warn"><div class="block-t">De onde vem</div>
      <p class="porque">${Object.keys(AXP_FONTES).map(k=>esc(k+" = "+AXP_FONTES[k])).join("<br>")}</p>
      <p class="porque">O que está marcado como sugestão da Giba não está no manual: teste na bancada.</p></div>`;
  b.innerHTML=`<button class="btn" data-go="home:home">Início</button>
    <button class="btn" data-axs="1">Salvar</button>
    <button class="btn" data-axp="1">PDF</button>
    <button class="btn" data-go="axp:lista">Salvos</button>
    <button class="btn" data-axx="1">Novo</button>`;
}
function axpClique(e){
  const el=e.target.closest("[data-axan],[data-axzn],[data-axzx],[data-axt],[data-axs],[data-axp],[data-axx],[data-axo],[data-axd]");
  if(!el) return;
  const d=el.dataset, P=axpEstado();
  S.mod="axp";
  if(d.axan){const k=+d.axan;
    if(k>0&&P.areas.length<AXP_LIM.areas) P.areas.push({nome:""});
    if(k<0&&P.areas.length>1){P.areas.pop(); P.zonas.forEach(z=>{if((z.area||0)>=P.areas.length) z.area=0;});}}
  else if(d.axzn){if(P.zonas.length<AXP_LIM.zonas) P.zonas.push({nome:"",tipo:"instant",disp:"Infravermelho",area:0});}
  else if(d.axzx){P.zonas.splice(+d.axzx,1);}
  else if(d.axt){P[d.axt]=!P[d.axt];}
  else if(d.axs){const L=axpLista().filter(x=>x.id!==P.id);
    P.salvoEm=new Date().toLocaleDateString("pt-BR"); L.unshift(JSON.parse(JSON.stringify(P))); lsSet("axp_lista",L.slice(0,200));
    el.textContent="Salvo ✓"; axpSalvarAtual(); return;}
  else if(d.axp){const area=document.getElementById("lig-print");
    if(area){area.innerHTML=axpFolha(P); const t0=document.title;
      document.title="Projeto alarme AX PRO"+(P.cliente?" - "+P.cliente:""); imprimir(); document.title=t0;}
    return;}
  else if(d.axx){S.axp=axpNovo(); S.tela="home";}
  else if(d.axo){const p=axpLista().find(x=>x.id===d.axo); if(p){S.axp=JSON.parse(JSON.stringify(p)); S.tela="home";}}
  else if(d.axd){
    if(S.axpApagar===d.axd){lsSet("axp_lista",axpLista().filter(x=>x.id!==d.axd)); S.axpApagar=null;}
    else S.axpApagar=d.axd;
    S.tela="lista";}
  axpSalvarAtual();
  render();
}
document.addEventListener("click",axpClique);
document.addEventListener("change",e=>{
  const t=e.target; if(!t||!t.dataset) return;
  const d=t.dataset; if(d.axi===undefined&&d.axa===undefined&&d.axz===undefined) return;
  const P=axpEstado();
  if(d.axi!==undefined) P[d.axi]=t.value.trim();
  else if(d.axa!==undefined){const a=P.areas[+d.axa]; if(a) a.nome=t.value.trim();}
  else {const [i,k]=d.axz.split(":"); const z=P.zonas[+i];
    if(z&&["nome","disp","tipo"].includes(k)) z[k]=t.value.trim();
    if(z&&k==="area") z.area=axpNum(t.value,AXP_LIM.areas-1);}
  axpSalvarAtual(); S.mod="axp"; render();
});
