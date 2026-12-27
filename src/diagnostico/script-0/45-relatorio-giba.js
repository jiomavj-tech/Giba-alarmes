// ---------- relatório com a marca Giba (modelo do Relatório 01) ----------
// Capa com foto, seções numeradas, tabelas de identificação, fotos em grade e termo de
// entrega no final. O técnico gera o PDF pelo "Salvar como PDF" da impressão do celular.
const GIBA={nome:"Giba Soluções",fone:"(48) 98476-2698",ramo:"Segurança eletrônica · elétrica · automação"};

// Manual de referência do modelo aberto (vai no rodapé do relatório).
function manualDoModelo(){
  const id=curModelId();
  if(isFlat())return FLAT[id].src;
  if(id=="axpro")return "Manual do usuário Hikvision AX PRO (UD25814B, v1.2.7)";
  if(id=="amt4010")return "Guia unificado Intelbras AMT 4010 SMART / SMART NET (01/26)";
  if(id=="amt2018eg")return "Manual Intelbras AMT 2018 E / 2018 EG (doc. 11779-02)";
  if(id=="amt3010")return "Manual Intelbras AMT 3010 (rev. 01/17)";
  return "Manual Intelbras AMT 2010/2110/2018 (rev. 01/22)";
}

// Fotos do atendimento: ficam só na memória até fechar o app (não pesam no celular).
let FOTOS=[];
function reduzirFoto(arquivo){
  return new Promise(ok=>{
    const ler=new FileReader();
    ler.onload=()=>{
      const bruto=ler.result;
      let feito=false;const fim=v=>{if(!feito){feito=true;ok(v);}};
      setTimeout(()=>fim(bruto),4000);
      const img=new Image();
      img.onload=()=>{
        try{
          const max=1400,fator=Math.min(1,max/Math.max(img.width,img.height));
          const c=document.createElement("canvas");c.width=Math.round(img.width*fator);c.height=Math.round(img.height*fator);
          const g=c.getContext("2d");if(!g)return fim(bruto);
          g.drawImage(img,0,0,c.width,c.height);fim(c.toDataURL("image/jpeg",0.82));
        }catch(e){fim(bruto);}
      };
      img.onerror=()=>fim(bruto);
      img.src=bruto;
    };
    ler.onerror=()=>ok(null);
    ler.readAsDataURL(arquivo);
  });
}
function renderFotos(){
  const box=$("fotos");if(!box)return;
  box.innerHTML=FOTOS.map((f,i)=>"<div class='foto'><img alt='' src='"+f.src+"'><input data-leg='"+i+"' placeholder='Legenda (ex.: central depois da troca)' value='"+esc(f.leg)+"'>"+
    "<div class='foto-acoes'><label><input type='radio' name='capa' data-capa='"+i+"'"+(f.capa?" checked":"")+"> Capa</label><button type='button' class='btn' data-tirar='"+i+"'>Tirar</button></div></div>").join("");
  $("fotos-n").textContent=FOTOS.length?FOTOS.length+(FOTOS.length>1?" fotos":" foto"):"Nenhuma foto";
}
if($("r-fotos")){
  $("r-fotos").addEventListener("change",async e=>{
    const arqs=[...(e.target.files||[])];
    for(const a of arqs){const src=await reduzirFoto(a);if(src)FOTOS.push({src:src,leg:"",capa:!FOTOS.length});}
    e.target.value="";renderFotos();
  });
  $("fotos").addEventListener("input",e=>{const i=e.target.dataset.leg;if(i!=null)FOTOS[+i].leg=e.target.value;});
  $("fotos").addEventListener("change",e=>{const i=e.target.dataset.capa;if(i!=null)FOTOS.forEach((f,k)=>f.capa=k==+i);});
  $("fotos").addEventListener("click",e=>{const b=e.target.closest("[data-tirar]");if(!b)return;const i=+b.dataset.tirar,eraCapa=FOTOS[i].capa;FOTOS.splice(i,1);if(eraCapa&&FOTOS.length)FOTOS[0].capa=true;renderFotos();});
  renderFotos();
}

function relatorioHTML(){
  const r=st.rep,h=v=>esc(v==null?"":String(v)).replace(/>/g,"&gt;");
  const par=v=>v&&v.trim()?h(v.trim()).replace(/\n/g,"<br>"):"<span class='rg-vazio'>—</span>";
  const capa=FOTOS.find(f=>f.capa)||FOTOS[0];
  const logo=(document.querySelector(".brandmark")||{}).src||"";
  const SEV={crit:"Crítico",warn:"Atenção",info:"Informação"};
  const falhas=[];
  [...st.cats].sort((a,b)=>a-b).forEach(c=>{
    const ds=st.det[c];
    if(!ds||!ds.size)falhas.push([C()[c].name,"",""]);
    else [...ds].sort((a,b)=>a-b).forEach(k=>{const d=detail(c,k)||{};falhas.push([d.t||"",SEV[d.sev]||"",d.r||""]);});
  });
  const testes=[];
  measList().forEach(m=>{const d=st.meas[m.id];if(d&&(d.v||d.s))testes.push([m.label,d.v?d.v.trim()+(m.unit?" "+m.unit:""):"—",d.s?ST[d.s]:""]);});
  st.tests.forEach(t=>{if(t.n||t.v)testes.push([t.n||"Teste",t.v||"—",t.s?ST[t.s]:""]);});
  const tab=(cab,linhas)=>"<table class='rg-t'><tr>"+cab.map(c=>"<th>"+c+"</th>").join("")+"</tr>"+linhas.map(l=>"<tr>"+l.map(c=>"<td>"+h(c)+"</td>").join("")+"</tr>").join("")+"</table>";
  let n=0;const sec=(t,corpo)=>"<section class='rg-s'><h2><span>"+(++n)+"</span>"+t+"</h2>"+corpo+"</section>";
  const corpo=[
    sec("Identificação",tab(["Item","Dados"],[["Cliente",r.cliente||"—"],["Endereço",r.endereco||"—"],["Data do atendimento",fmtDate(r.data)||"—"],["Técnico responsável",r.tecnico||"—"],["Empresa",GIBA.nome+" · "+GIBA.fone]])),
    sec("Equipamento",tab(["Item","Dados"],[["Fabricante / modelo",modelLabel()],["Equipamentos do sistema",r.equip||"—"]])),
    sec("Relato do cliente","<p>"+par(r.relato)+"</p>"),
    sec("Falhas indicadas pela central",falhas.length?tab(["Falha","Gravidade","Referência no manual"],falhas):"<p>Nenhuma falha indicada pela central.</p>"),
    sec("Testes e medições",testes.length?tab(["Teste","Valor","Resultado"],testes):"<p>—</p>"),
    sec("Diagnóstico","<p>"+par(r.diag)+"</p>"),
    sec("Serviços realizados","<p>"+par(r.serv)+"</p>"),
    sec("Recomendações","<p>"+par(r.recom)+"</p>"),
    sec("Registro fotográfico",FOTOS.length?"<div class='rg-grade'>"+FOTOS.map((f,i)=>"<figure><img alt='' src='"+f.src+"'><figcaption>Foto "+(i+1)+(f.leg?" · "+h(f.leg):"")+"</figcaption></figure>").join("")+"</div>":"<p>Sem fotos neste atendimento.</p>"),
    sec("Termo de entrega","<p>Declaro que recebi o sistema descrito neste relatório funcionando, depois dos testes feitos na minha presença, e que fui orientado sobre o uso e os cuidados com o equipamento.</p>"+
      "<div class='rg-ass'><div><span></span>"+h(r.cliente||"Cliente")+"<br><small>Cliente</small></div><div><span></span>"+h(r.tecnico||"Técnico")+"<br><small>"+GIBA.nome+"</small></div></div>"+
      "<p class='rg-local'>Data: "+(fmtDate(r.data)||"____/____/______")+"</p>")
  ].join("");
  return "<div class='rg-capa'>"+(logo?"<img class='rg-logo' alt='' src='"+logo+"'>":"")+
    "<div class='rg-empresa'>"+GIBA.nome.toUpperCase()+"<small>"+GIBA.ramo+"</small></div>"+
    "<h1>Relatório técnico de atendimento</h1><p class='rg-sub'>Sistema de alarme · "+h(modelLabel())+"</p>"+
    (capa?"<img class='rg-foto-capa' alt='' src='"+capa.src+"'>":"")+
    "<table class='rg-t rg-t-capa'><tr><th>Cliente</th><td>"+h(r.cliente||"—")+"</td></tr><tr><th>Endereço</th><td>"+h(r.endereco||"—")+"</td></tr><tr><th>Data</th><td>"+h(fmtDate(r.data)||"—")+"</td></tr><tr><th>Técnico</th><td>"+h(r.tecnico||"—")+"</td></tr></table>"+
    "<p class='rg-contato'>"+GIBA.nome+" · "+GIBA.fone+"</p></div>"+
    "<div class='rg-corpo'>"+corpo+"<p class='rg-ref'>Referências: "+h(manualDoModelo())+"; ABNT NBR 5410; NR-10.<br>"+GIBA.nome+" · "+GIBA.fone+"</p></div>";
}
if($("pdf")){
  $("pdf").onclick=()=>{
    buildReport();
    $("print-area").innerHTML=relatorioHTML();
    const titulo=document.title,r=st.rep;
    document.title="Relatório "+((r.cliente||"atendimento").replace(/[\\/:*?"<>|]+/g," ").trim())+" "+(r.data||"");
    const volta=()=>{document.title=titulo;};
    window.addEventListener("afterprint",volta,{once:true});
    setTimeout(()=>{window.print();setTimeout(volta,1500);},50);
  };
}
