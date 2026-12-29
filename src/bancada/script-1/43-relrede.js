// ══════ RELATÓRIO DE ENTREGA: ENDEREÇOS NA REDE ══════
// Tabela com o IP do cabo e o IP do Wi-Fi de cada aparelho. Vem pronta do projeto de vídeo porteiro
// e pode ser corrigida na hora com o IP que ficou de verdade. Senha nunca entra: o PDF deixa a linha em branco.
function relRedeLimpa(L){
  const s=v=>String(v==null?"":v).slice(0,60);
  return (Array.isArray(L)?L:[]).filter(x=>x&&typeof x==="object").map(x=>({ap:s(x.ap),cabo:s(x.cabo),wifi:s(x.wifi)}))
    .filter(x=>x.ap||x.cabo||x.wifi).slice(0,40);
}
function relRedeDoProjeto(k,P){
  if(k!=="hvp") return {rede:[],gw:""};
  const I=hvpIPs(P), E=hvpExt(P), M=hvpMon(P), L=[];
  L.push({ap:"Módulo externo "+E.nome+" (entrada)",cabo:I.externo,wifi:I.externoWifi||""});
  I.monitores.forEach(m=>L.push({ap:M.nome+" "+m.papel.toLowerCase()+" ("+m.nome+")",cabo:m.ip,wifi:m.ipWifi||""}));
  I.cams.forEach(c=>L.push({ap:c.nome,cabo:c.ip,wifi:""}));
  if(I.externo2) L.push({ap:"Módulo externo "+E.nome+" ("+(P.ext2nome||"portão")+")",cabo:I.externo2,wifi:I.externo2Wifi||""});
  return {rede:L,gw:I.ok?I.gw:""};
}
function relRedeFormHTML(){
  const R=RELF.rede||[];
  return `<h2>Endereços na rede</h2>
    <p class="leg">Corrija com o IP que ficou de verdade. A senha não fica no app: o PDF traz a linha para escrever à mão.</p>
    ${R.map((x,i)=>`<div class="block">
      <input class="search" id="rl_ra_${i}" value="${esc(x.ap)}" placeholder="Aparelho (ex.: monitor da sala)" autocomplete="off" aria-label="Aparelho ${i+1}">
      <input class="search" id="rl_rc_${i}" value="${esc(x.cabo)}" placeholder="IP do cabo" inputmode="decimal" autocomplete="off" aria-label="IP do cabo do aparelho ${i+1}">
      <input class="search" id="rl_rw_${i}" value="${esc(x.wifi)}" placeholder="IP do Wi-Fi (se usar)" inputmode="decimal" autocomplete="off" aria-label="IP do Wi-Fi do aparelho ${i+1}">
      <button class="chip cbtn" data-relrede="del:${i}">Tirar</button></div>`).join("")}
    <input class="search" id="rl_gw" value="${esc(RELF.redeGw||"")}" placeholder="Gateway (roteador), ex.: 192.168.0.1" inputmode="decimal" autocomplete="off" aria-label="Gateway">
    <button class="chip cbtn" data-relrede="add">+ aparelho na rede</button>`;
}
function relRedeSync(){
  if(!Array.isArray(RELF.rede)) RELF.rede=[];
  RELF.rede.forEach((x,i)=>{ ["ra","rc","rw"].forEach((c,j)=>{ const e=document.getElementById("rl_"+c+"_"+i); if(e) x[["ap","cabo","wifi"][j]]=e.value; }); });
  const g=document.getElementById("rl_gw"); if(g) RELF.redeGw=g.value;
}
function relRedePdf(r,tab,sec){
  const L=relRedeLimpa(r.rede); if(!L.length) return "";
  const temW=L.some(x=>x.wifi);
  const h=v=>esc(v==null?"":String(v));
  return sec("Endereços na rede",tab(temW?["Aparelho","IP do cabo","IP do Wi-Fi"]:["Aparelho","IP"],L.map(x=>temW?[x.ap||"—",x.cabo||"—",x.wifi||"—"]:[x.ap||"—",x.cabo||"—"]))+
    "<p>Gateway: "+h(r.redeGw||"—")+" · máscara 255.255.255.0</p>"+
    "<p>Senha de acesso dos aparelhos (escrita à mão): ______________________________</p>");
}
function relRedeTexto(r){
  const L=relRedeLimpa(r.rede); if(!L.length) return "";
  const h=v=>String(v==null?"":v).replace(/[<>&"]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[m]));
  return "<p><strong>Endereços na rede</strong></p><table>"+L.map(x=>"<tr><td style='padding:6px 10px;border-bottom:1px solid #e5e5e5'>"+h(x.ap)+"</td><td style='padding:6px 10px;border-bottom:1px solid #e5e5e5'>"+h(x.cabo)+(x.wifi?" · Wi-Fi "+h(x.wifi):"")+"</td></tr>").join("")+"</table>"+
    (r.redeGw?"<p>Gateway: "+h(r.redeGw)+"</p>":"");
}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-relrede]"); if(!el) return;
  syncRELF(); if(!Array.isArray(RELF.rede)) RELF.rede=[];
  const v=el.dataset.relrede;
  if(v==="add") RELF.rede.push({ap:"",cabo:"",wifi:""});
  else if(v.startsWith("del:")) RELF.rede.splice(+v.slice(4),1);
  render();
});
