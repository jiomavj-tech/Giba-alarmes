let nav={brand:null,model:null};
function curBrand(){return BRANDS.find(b=>b.id==nav.brand);}
function curModel(){const b=curBrand();return b&&b.models.find(m=>m.id==nav.model);}
function modelLabel(){const b=curBrand(),m=curModel();return b&&m?b.name+" "+m.name:"";}
function renderBrands(){
  $("brands").innerHTML=BRANDS.map(b=>{
    const n=b.models.filter(m=>m.ready).length,on=n>0;
    return "<button class='brand' data-b='"+b.id+"' aria-disabled='"+!on+"'><span class='bn'>"+b.name+"</span><span class='bm'>"+(on?n+(n>1?" modelos":" modelo"):"Aguardando manuais")+"</span><span class='tag'>"+(on?"Disponível":"Em breve")+"</span></button>";
  }).join("");
}
function renderModels(){
  const b=curBrand();
  $("models").innerHTML=b.models.map(m=>"<button class='model' data-m='"+m.id+"' aria-disabled='"+!m.ready+"'><span class='mn'>"+m.name+"</span><span class='md'>"+m.desc+"</span><span class='ar'>"+(m.ready?"Abrir →":"Em breve")+"</span></button>").join("");
}
function go(brand,model,push){
  nav={brand:brand||null,model:model||null};
  const b=curBrand(),m=curModel();
  $("view-brands").hidden=!!b;
  $("view-models").hidden=!(b&&!m);
  $("view-model").hidden=!m;
  const c=["<button data-nav='home'>Fabricantes</button>"];
  if(b)c.push("<span class='sep'>›</span>"+(m?"<button data-nav='brand'>"+b.name+"</button>":"<span>"+b.name+"</span>"));
  if(m)c.push("<span class='sep'>›</span><span>"+m.name+"</span>");
  $("crumbs").innerHTML=b?c.join(""):"";
  $("h1").textContent=m?"Diagnóstico "+m.name.split(" ")[0]:b?b.name:"Diagnóstico de centrais";
  $("brandrow").hidden=!!b;
  $("sub").textContent=m?"Toque nas teclas que acenderam, registre os testes e gere o relatório do atendimento.":b?"Escolha o modelo da central.":"Escolha o fabricante da central.";
  if(b&&!m)renderModels();
  if(m)switchModel(m.id);
  try{localStorage.setItem("app-nav",JSON.stringify(nav));}catch(e){}
  if(push!==false){try{history.pushState(nav,"");}catch(e){}}
  window.scrollTo(0,0);
}
$("brands").addEventListener("click",e=>{const b=e.target.closest(".brand");if(!b||b.getAttribute("aria-disabled")=="true")return;go(b.dataset.b,null);});
$("models").addEventListener("click",e=>{const m=e.target.closest(".model");if(!m||m.getAttribute("aria-disabled")=="true")return;go(nav.brand,m.dataset.m);buildReport();});
$("crumbs").addEventListener("click",e=>{const b=e.target.closest("[data-nav]");if(!b)return;b.dataset.nav=="home"?go(null,null):go(nav.brand,null);});
window.addEventListener("popstate",e=>{const n=e.state||{};go(n.brand,n.model,false);});

st=load()||blank();
keepTec=st.rep.tecnico||"";
renderAll();
renderBrands();
(function(){let n={};try{n=JSON.parse(localStorage.getItem("app-nav")||"{}");}catch(e){}
  const b=BRANDS.find(x=>x.id==n.brand&&x.models.some(m=>m.ready));
  const m=b&&b.models.find(x=>x.id==n.model&&x.ready);
  go(b?b.id:null,m?m.id:null,false);try{history.replaceState(nav,"");}catch(e){}})();
})();
