// ══════ NOVIDADES NA TELA INICIAL ══════
// Lista curta do que entrou por último. Some quando o técnico toca em "Já vi" e volta
// sozinha quando a lista ganha uma data nova.
// Em função (e não const) porque a tela inicial é desenhada antes deste trecho rodar.
function novidades(){ return {data:"29/12/2026, 7h", itens:[
 {t:"Vídeo porteiro passo a passo, clique a clique: SADP, monitor, iVMS e TAGs", go:"hvp:home"},
 {t:"AX PRO no celular, clique a clique: local, central, zonas, usuários e entrega", go:"axp:home"},
 {t:"Gravador pela tela e pelo celular (Hik-Partner Pro), passo a passo", go:"cip:home"},
 {t:"Casos de campo: faixa de IP, fechadura com relé e diodo, toque que não para", go:"hikp:home"},
 {t:"Relatório de entrega com os IPs de cabo e de Wi-Fi", go:"eu:relLista"},
 {t:"Orçamento em PDF para o cliente, com a margem dentro do preço", go:"eu:orcamento"},
 {t:"AMT 8000 sem fio: primeira programação tecla a tecla", ex:"intelbras:amt 8000 sem fio"},
 {t:"JFL Active pelo teclado e cerca ECR 18 Plus pelos botões", ex:"jfl:active 8, 20 e 32"}
]}; }
function novidadesHTML(){
  const NOVIDADES=novidades();
  if(lsGet("nov_visto","")===NOVIDADES.data) return "";
  return `<div class="block"><div class="block-t">Novidades de ${esc(NOVIDADES.data)}</div>
    ${NOVIDADES.itens.map(n=>n.ex?`<a class="chip cbtn" href="#extra=${esc(encodeURIComponent(n.ex))}">${esc(n.t)}</a>`:`<button class="chip cbtn" data-go="${esc(n.go)}">${esc(n.t)}</button>`).join("")}
    <button class="chip cbtn" data-novok="1">Já vi</button></div>`;
}
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-novok]"); if(!el) return;
  lsSet("nov_visto",novidades().data); render();
});
