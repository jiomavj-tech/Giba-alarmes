// ══════ HIKVISION: O QUE DÁ PARA FAZER ══════
// Página-índice: junta o que o app já tem da Hikvision (projetos, ligações com outras
// marcas, automação do alarme, elevador, câmera como alarme e manuais). Não traz dado novo:
// cada item leva à tela que tem a fonte.
function hikpLigacoes(){
  return ligReceitas().filter(r=>[r.a,r.b].some(id=>{const x=ligAp(id); return x&&x.marca==="Hikvision";}));
}
function renderHikp(v,b){
  leds(1,0,0,0,"Hikvision");
  const card=(attr,tag,t,s)=>`<button class="card" ${attr}><span class="tag t-hik">${tag}</span><span class="card-b">
    <span class="card-t">${esc(t)}</span><span class="card-s">${esc(s)}</span></span><span class="chev">›</span></button>`;
  const L=hikpLigacoes();
  v.innerHTML=`<h1>Hikvision: o que dá para fazer</h1>
    <p class="porque">Tudo o que o app já tem da Hikvision num lugar só. Cada item abre a tela com a ligação, o roteiro e a fonte.</p>
    <h2>Projetos prontos para a visita</h2>
    ${card('data-go="hvp:home"',"▣","Vídeo porteiro IP","KV6113 ou KB8113, monitor KH6320 ou KH6110, TAGs com prazo e horário, tempo da fechadura, PDF")}
    ${card('data-go="axp:home"',"◉","Alarme AX PRO","Zonas, áreas, teclados, sirenes e relés conferidos pelos limites da central, PDF")}
    ${card('data-go="cip:home"',"◎","Câmeras IP","Gravador K ou I2, 5 câmeras com consumo da ficha, potência PoE, banda e dias de gravação, PDF")}
    <p class="porque">Os três levam o material para o Orçamento, que sai em PDF para o cliente.</p>
    ${card('data-go="casos:home"',"!","Casos de campo do vídeo porteiro","Rede do cliente em outra faixa, fechadura com relé auxiliar e diodo, toque que segue depois de recusar")}
    ${(hvpLista().length+axpLista().length+cipLista().length)?`<p class="porque">Salvos neste aparelho:
      <button class="chip cbtn" data-go="hvp:lista">Porteiro (${hvpLista().length})</button>
      <button class="chip cbtn" data-go="axp:lista">Alarme (${axpLista().length})</button>
      <button class="chip cbtn" data-go="cip:lista">Câmeras (${cipLista().length})</button></p>`:""}
    <h2>Ligar com outras marcas: ${L.length}</h2>
    ${L.map(r=>card(`data-lgr="${esc(r.a+":"+r.b)}"`,"⇄",r.t,(ligAp(r.a)||{}).nome+" → "+(ligAp(r.b)||{}).nome)).join("")}
    <h2>Instalação e outras possibilidades</h2>
    ${card('data-fab="hikvision"',"HIK","Instalar o alarme AX PRO","Lugar da central, sinal, conta do instalador, tipos de zona, tempos e automação com relé")}
    ${card('data-hikp="elev"',"↕","Câmera no elevador","Ponte sem fio no poço e controlador de andar DS-K2210")}
    ${card('data-go="camal:home"',"◉","Câmera como alarme","Luz, som, saída de alarme e botoeira na câmera")}
    ${card('data-go="man:home"',"PDF","Manuais oficiais","Datasheets e manuais nos sites da Hikvision, Intelbras e CS")}`;
  b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-hikp]"); if(!el) return;
  if(el.dataset.hikp==="elev"){
    const D=CATS.cam.d; const x=D.equipamentos.find(q=>q.id==="c_hikelev");
    if(x){S.mod="cam"; S.catEq=x; S.tela="ficha"; render();}
  }
});
