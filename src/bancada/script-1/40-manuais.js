
// ══════ MANUAIS OFICIAIS POR MARCA ══════
// Lista de links para os PDFs nos sites dos fabricantes. Abre fora do app.
function renderMan(v,b){
  leds(1,0,0,0,"Manuais oficiais");
  const q=(S.busca||"").toLowerCase().trim();
  const tot=MANUAIS_OFICIAIS.reduce((s,g)=>s+g.itens.length,0);
  const grupos=MANUAIS_OFICIAIS.map(g=>({marca:g.marca,itens:g.itens.filter(x=>!q||(g.marca+" "+x.n+" "+x.d).toLowerCase().includes(q))})).filter(g=>g.itens.length);
  v.innerHTML=`<h1>Manuais oficiais</h1>
    <p class="porque">${tot} manuais e fichas nos sites da Hikvision, da Intelbras e da CS. O link abre o PDF no site do fabricante; com internet fraca, baixe antes de ir para a obra.</p>
    ${busca("Ex.: KV6113, eletroímã, AMT 8000, elevador")}
    ${grupos.map(g=>`<h2>${esc(g.marca)}</h2>
      ${g.itens.map(x=>`<a class="card" href="${esc(x.u)}" target="_blank" rel="noopener"><span class="tag t-hik">PDF</span><span class="card-b">
        <span class="card-t">${esc(x.n)}</span><span class="card-s">${esc(x.d)}</span></span><span class="chev">↗</span></a>`).join("")}`).join("")
      ||'<p class="empty">Nada encontrado.</p>'}
    <div class="block warn"><div class="block-t">Se um link quebrar</div>
      <p class="porque">Os fabricantes trocam os arquivos de lugar quando sai revisão nova. Busque pelo nome do aparelho na área de downloads do site da marca. PDFs guardados no Drive da Giba não entram aqui porque o app é público.</p></div>`;
  b.innerHTML=`<button class="btn" data-go="home:home">Início</button>`;
  ligaBusca();
}
