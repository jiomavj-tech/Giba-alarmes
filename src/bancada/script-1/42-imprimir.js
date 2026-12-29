// ══════ IMPRIMIR / SALVAR EM PDF ══════
// No iPhone, com o app aberto pela tela inicial (modo app), a tela de imprimir pode não abrir.
// Nesse caso fica um aviso com o caminho pelo Safari. Nos outros aparelhos, nada muda.
function imprimir(){
  window.print();
  if(window.navigator&&window.navigator.standalone===true) setTimeout(avisoImprimir,1500);
}
function avisoImprimir(){
  if(document.getElementById("aviso-imprimir")) return;
  const d=document.createElement("div");
  d.id="aviso-imprimir"; d.setAttribute("role","status");
  d.style.cssText="position:fixed;left:12px;right:12px;bottom:90px;z-index:50;background:var(--card,#1b1f26);border:1px solid var(--line,#333);border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.4";
  d.innerHTML='Se a tela de imprimir não abriu: abra este mesmo endereço no Safari, entre na tela de novo e toque no botão. No Safari, escolha Imprimir e, na prévia, Compartilhar para salvar em PDF. <button class="chip cbtn" data-avimp="1">Ok</button>';
  document.body.appendChild(d);
}
document.addEventListener("click",e=>{
  if(!e.target.closest("[data-avimp]")) return;
  const d=document.getElementById("aviso-imprimir"); if(d) d.remove();
});
