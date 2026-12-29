// ══════ RELATÓRIO DE ENTREGA EM PDF (MODELO RELATÓRIO 01) ══════
// Capa com foto, seções numeradas, tabelas, fotos em grade e termo de entrega com a assinatura.
// As fotos ficam só na memória até fechar o app (não pesam no celular nem no backup).
let RFOTOS=[];
function relReduzFoto(arquivo){
  return new Promise(ok=>{
    const ler=new FileReader();
    ler.onload=()=>{
      const bruto=ler.result; let feito=false; const fim=v=>{if(!feito){feito=true;ok(v);}};
      setTimeout(()=>fim(bruto),4000);
      const img=new Image();
      img.onload=()=>{ try{
        const max=1400, f=Math.min(1,max/Math.max(img.width,img.height));
        const c=document.createElement("canvas"); c.width=Math.round(img.width*f); c.height=Math.round(img.height*f);
        const g=c.getContext("2d"); if(!g) return fim(bruto);
        g.drawImage(img,0,0,c.width,c.height); fim(c.toDataURL("image/jpeg",0.82));
      }catch(e){ fim(bruto); } };
      img.onerror=()=>fim(bruto); img.src=bruto;
    };
    ler.onerror=()=>ok(null); ler.readAsDataURL(arquivo);
  });
}
function relFotosHTML(){
  return `<h2>Fotos para o PDF</h2>
    <p class="leg">Ficam só até fechar o app. A marcada como capa vai na primeira página.</p>
    <input type="file" id="rl_fotos" accept="image/*" multiple class="search">
    ${RFOTOS.map((f,i)=>`<div class="block"><img alt="" src="${f.src}" style="width:100%;max-height:180px;object-fit:cover;border-radius:8px">
      <input class="search" data-rfleg="${i}" value="${esc(f.leg)}" placeholder="Legenda (ex.: central depois da troca)" autocomplete="off">
      <button class="chip cbtn${f.capa?" sel":""}" data-rfcapa="${i}">${f.capa?"✓ Capa":"Usar na capa"}</button>
      <button class="chip cbtn" data-rftira="${i}">Tirar</button></div>`).join("")}`;
}
// Monta a folha a partir de um relatório (o salvo ou o que está sendo preenchido).
function relPdfHTML(r,fotos){
  const h=v=>esc(v==null?"":String(v));
  const itens=Array.isArray(r.checklist)?r.checklist:[];
  const inst=[], test=[];
  itens.forEach(c=>{ const m=/^Instalado:\s*(\d+)\s*×\s*(.+)$/.exec(c.item||"");
    if(m) inst.push([m[1],m[2],c.ok?"Conferido":"—"]); else test.push([c.item,c.ok?"Conferido":"Não conferido"]); });
  const tab=(cab,L)=>"<table class='rg-t'><tr>"+cab.map(x=>"<th>"+x+"</th>").join("")+"</tr>"+L.map(l=>"<tr>"+l.map(x=>"<td>"+h(x)+"</td>").join("")+"</tr>").join("")+"</table>";
  let n=0; const sec=(t,c)=>"<section class='rg-s'><h2><span>"+(++n)+"</span>"+t+"</h2>"+c+"</section>";
  const dt=r.data?String(r.data).split("-").reverse().join("/"):new Date().toLocaleDateString("pt-BR");
  const capa=(fotos||[]).find(f=>f.capa)||(fotos||[])[0];
  const ass=typeof r.assinatura==="string"&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(r.assinatura)?r.assinatura:null;
  const corpo=[
    sec("Identificação",tab(["Item","Dados"],[["Cliente",r.cliente||"—"],["Endereço",r.endereco||"—"],["Data da entrega",dt],["Empresa","Giba Soluções · (48) 98476-2698"]])),
    inst.length?sec("Sistema instalado",tab(["Qtd.","Item","Situação"],inst)):"",
    relRedePdf(r,tab,sec),
    sec("Testes e conferências na entrega",test.length?tab(["Item","Situação"],test):"<p>—</p>"),
    sec("Registro fotográfico",(fotos||[]).length?"<div class='rg-grade'>"+fotos.map((f,i)=>"<figure><img alt='' src='"+f.src+"'><figcaption>Foto "+(i+1)+(f.leg?" · "+h(f.leg):"")+"</figcaption></figure>").join("")+"</div>":"<p>Sem fotos neste relatório.</p>"),
    sec("Termo de entrega","<p>Declaro que recebi o sistema descrito neste relatório funcionando, depois dos testes feitos na minha presença, e que fui orientado sobre o uso e os cuidados com o equipamento.</p>"+
      "<div class='rg-ass'><div>"+(ass?"<img alt='' src='"+ass+"' style='max-height:28mm;max-width:100%'>":"")+"<span></span>"+h(r.cliente||"Cliente")+"<br><small>Cliente</small></div><div><span></span>Giba Soluções<br><small>Técnico responsável</small></div></div>"+
      "<p class='rg-local'>Data: "+dt+"</p>")
  ].join("");
  return "<div class='rg-capa'><img class='rg-logo' alt='' src='icons/icon-192-g2.png'>"+
    "<div class='rg-empresa'>GIBA SOLUÇÕES<small>Segurança eletrônica · elétrica · automação</small></div>"+
    "<h1>Relatório de entrega</h1><p class='rg-sub'>"+h(r.cliente||"")+"</p>"+
    (capa?"<img class='rg-foto-capa' alt='' src='"+capa.src+"'>":"")+
    "<table class='rg-t rg-t-capa'><tr><th>Cliente</th><td>"+h(r.cliente||"—")+"</td></tr><tr><th>Endereço</th><td>"+h(r.endereco||"—")+"</td></tr><tr><th>Data</th><td>"+dt+"</td></tr></table>"+
    "<p class='rg-contato'>Giba Soluções · (48) 98476-2698</p></div><div class='rg-corpo'>"+corpo+"</div>";
}
function relImprimir(r,fotos){
  const area=document.getElementById("lig-print"); if(!area) return;
  area.innerHTML=relPdfHTML(r,fotos); const t0=document.title;
  document.title="Relatório de entrega "+String(r.cliente||"").replace(/[\\/:*?"<>|]+/g," ").trim();
  imprimir(); document.title=t0;
}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-relpdf],[data-relpdfsalvo],[data-rfcapa],[data-rftira]"); if(!el) return;
  const d=el.dataset;
  if(d.relpdf){ syncRELF(); const ex=(RELF.extras||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>({item:l,ok:true}));
    relImprimir({cliente:RELF.cliente,endereco:RELF.endereco,data:new Date().toISOString().slice(0,10),checklist:[...RELF.checklist,...ex],assinatura:RELF.assinaturaData,rede:RELF.rede,redeGw:RELF.redeGw},RFOTOS); return; }
  if(d.relpdfsalvo){ const r=RELAT.find(x=>x.id===d.relpdfsalvo); if(r) relImprimir(r,[]); return; }
  syncRELF();
  if(d.rfcapa!==undefined) RFOTOS.forEach((f,k)=>f.capa=k===+d.rfcapa);
  else if(d.rftira!==undefined){ const i=+d.rftira, era=RFOTOS[i]&&RFOTOS[i].capa; RFOTOS.splice(i,1); if(era&&RFOTOS.length) RFOTOS[0].capa=true; }
  render();
});
document.addEventListener("change",async e=>{
  const t=e.target; if(!t) return;
  if(t.id==="rl_fotos"){ syncRELF(); const arqs=[...(t.files||[])];
    for(const a of arqs){ const src=await relReduzFoto(a); if(src) RFOTOS.push({src,leg:"",capa:!RFOTOS.length}); }
    t.value=""; render(); }
  else if(t.dataset&&t.dataset.rfleg!==undefined){ const f=RFOTOS[+t.dataset.rfleg]; if(f) f.leg=t.value; }
});
