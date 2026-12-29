// ══════ PROJETO DE CÂMERAS IP HIKVISION ══════
// Escolhe o gravador, lista as câmeras com consumo e taxa de vídeo,
// e confere canais, portas PoE, potência, banda de entrada e dias de gravação.
function cipNovo(){
  return {id:uid(), cliente:"", endereco:"", nvr:"k2_8p", hd:2, hdTb:4, obs:"",
    cams:[{nome:"Frente",w:"",mbps:"",m:""},{nome:"Garagem",w:"",mbps:"",m:""}]};
}
function cipEstado(){
  if(!S.cip){ const a=lsGet("cip_atual",null); S.cip=(a&&typeof a==="object"&&Array.isArray(a.cams))?a:cipNovo(); }
  return S.cip;
}
function cipSalvarAtual(){ lsSet("cip_atual",S.cip); }
function cipLista(){ const l=lsGet("cip_lista",[]); return Array.isArray(l)?l:[]; }
function cipNvr(P){ return CIP_NVRS.find(n=>n.id===P.nvr)||CIP_NVRS[1]; }
function cipN(v){ const n=parseFloat(String(v==null?"":v).replace(",",".")); return isNaN(n)||n<0?null:n; }
function cipFmt(n,c){ return (Math.round(n*Math.pow(10,c||0))/Math.pow(10,c||0)).toLocaleString("pt-BR"); }
// Contas do projeto. Câmera sem consumo ou sem taxa usa a sugestão da Giba e fica marcada.
function cipContas(P){
  const N=cipNvr(P);
  let w=0, mb=0, wSug=0, mbSug=0, cabo=0; const precisaAt=[], passaAt=[];
  P.cams.forEach((c,i)=>{
    const cw=cipN(c.w), cm=cipN(c.mbps), cl=cipN(c.m), nm=(c.nome||"").trim()||("câmera "+(i+1));
    if(cw!=null&&cw>CIP_NORMA.at) passaAt.push(nm); else if(cw!=null&&cw>CIP_NORMA.af) precisaAt.push(nm);
    if(cw==null){w+=CIP_SUG.wCamera; wSug++;} else w+=cw;
    if(cm==null){mb+=CIP_SUG.mbpsCamera; mbSug++;} else mb+=cm;
    if(cl!=null&&cl>CIP_SUG.caboMax) cabo++;
  });
  const hd=Math.max(0,Math.min(N.hds,parseInt(P.hd,10)||0)), tb=Math.max(0,Math.min(CIP_LIM.tbPorHd,cipN(P.hdTb)||0));
  const bytesDia=mb*1e6/8*86400, total=hd*tb*1e12*0.93;
  const dias=bytesDia>0&&total>0?total/bytesDia:0;
  return {N,w,mb,wSug,mbSug,cabo,hd,tb,dias,precisaAt,passaAt,foraPoe:Math.max(0,P.cams.length-N.poe)};
}
function cipAvisos(P){
  const C=cipContas(P), N=C.N, A=[];
  if(P.cams.length>N.canais) A.push({p:P.cams.length+" câmeras: o "+N.nome+" grava até "+N.canais+" canais.",f:"N",grave:true});
  else if(C.foraPoe) A.push({p:C.foraPoe+" câmera(s) a mais que as "+N.poe+" portas PoE: precisa de um switch PoE.",f:"N"});
  if(C.w>N.poeW) A.push({p:"As câmeras somam "+cipFmt(C.w,1)+" W: o PoE do gravador entrega até "+N.poeW+" W no total.",f:"N",grave:true});
  else if(C.w>N.poeW*CIP_SUG.folgaPoe) A.push({p:"As câmeras somam "+cipFmt(C.w,1)+" W, mais de 80% dos "+N.poeW+" W do PoE: com IR ligado à noite pode faltar.",sug:true});
  if(C.mb>N.mbps) A.push({p:"As câmeras somam "+cipFmt(C.mb,1)+" Mbps: a banda de entrada do gravador é "+N.mbps+" Mbps. Baixe a taxa ou use H.265.",f:"N",grave:true});
  if(parseInt(P.hd,10)>N.hds) A.push({p:"O "+N.nome+" tem "+N.hds+" baia(s) de HD.",f:"N",grave:true});
  if((cipN(P.hdTb)||0)>CIP_LIM.tbPorHd) A.push({p:"Cada HD vai até "+CIP_LIM.tbPorHd+" TB neste gravador.",f:"N",grave:true});
  if(C.hd===0||C.tb===0) A.push({p:"Sem HD o gravador não grava.",sug:true,grave:true});
  if(C.passaAt.length) A.push({p:"Passa de 25,5 W, o máximo do PoE+ (IEEE 802.3at) na ponta: "+C.passaAt.join(", ")+". Essa câmera não liga só pela porta do gravador: use a fonte dela ou um switch PoE de norma 802.3bt.",grave:true});
  if(C.precisaAt.length) A.push({p:"Passa de 12,95 W e precisa de porta PoE+ (IEEE 802.3at): "+C.precisaAt.join(", ")+". As portas deste gravador são 802.3af/at. Se for por switch, ele tem que ser PoE+, não só PoE.",f:"N"});
  if(C.cabo) A.push({p:C.cabo+" câmera(s) com cabo acima de 100 m: o lance de cabo de rede vai até 100 m. Use switch no meio ou extensor PoE.",sug:true,grave:true});
  if(C.wSug||C.mbSug) A.push({p:"Faltou o consumo ou a taxa de "+Math.max(C.wSug,C.mbSug)+" câmera(s): a conta usou "+cipFmt(CIP_SUG.wCamera,2)+" W e "+CIP_SUG.mbpsCamera+" Mbps por câmera. Pegue os valores no datasheet de cada câmera.",sug:true});
  return A;
}
function cipPorModelo(P){
  const g={}; P.cams.forEach(c=>{const m=cipCam(c.mod), k=m?m.id:""; (g[k]=g[k]||{m,q:0}).q++;});
  return Object.keys(g).sort((a,b)=>(a?0:1)-(b?0:1)).map(k=>g[k]);
}
function cipMateriais(P){
  const C=cipContas(P), l=[];
  l.push("1 gravador "+C.N.nome+" ("+C.N.canais+" canais, "+C.N.poe+" portas PoE, até "+C.N.poeW+" W)");
  if(C.hd&&C.tb) l.push(C.hd+" HD de "+cipFmt(C.tb)+" TB (próprio para gravação contínua)");
  cipPorModelo(P).forEach(g=>l.push(g.q+" câmera(s) IP"+(g.m?" "+g.m.nome.split(" (")[0]:"")));
  if(C.foraPoe) l.push("1 switch PoE com pelo menos "+C.foraPoe+" porta(s) PoE");
  const m=P.cams.reduce((s,c)=>s+(cipN(c.m)||0),0);
  if(m) l.push("Cabo de rede: "+cipFmt(m)+" m somados, mais folga");
  l.push(P.cams.length+" caixa(s) de passagem e conectores RJ-45");
  return l;
}
function cipPassos(P){
  const C=cipContas(P), N=C.N, G=[], sec=(t,itens)=>G.push({t,itens});
  sec("Na visita, antes de fechar o orçamento",[
    {p:"O que cada câmera precisa mostrar: ver movimento, reconhecer rosto ou ler placa. Isso decide lente e altura.",sug:true},
    {p:"Meça o caminho do cabo do gravador até cada câmera: cada lance vai até 100 m.",sug:true},
    {p:"Onde o gravador vai ficar: tomada, roteador por perto, ventilação e longe de quem pode levar.",sug:true},
    {p:"Quantos dias o cliente quer guardar de gravação: isso decide o tamanho do HD.",sug:true}
  ]);
  sec("Conta do gravador",[
    {p:"Canais: "+P.cams.length+" de "+N.canais+". Portas PoE: "+Math.min(P.cams.length,N.poe)+" de "+N.poe+".",f:"N"},
    {p:"Potência PoE: "+cipFmt(C.w,1)+" W de "+N.poeW+" W"+(C.wSug?" (com "+C.wSug+" câmera(s) na conta de "+cipFmt(CIP_SUG.wCamera,2)+" W)":"")+".",f:"N"},
    {p:"Banda de entrada: "+cipFmt(C.mb,1)+" Mbps de "+N.mbps+" Mbps"+(C.mbSug?" (com "+C.mbSug+" câmera(s) na conta de "+CIP_SUG.mbpsCamera+" Mbps)":"")+".",f:"N"},
    {p:C.dias?"Gravação contínua 24 h: cerca de "+cipFmt(C.dias)+" dia(s) com "+C.hd+" HD de "+cipFmt(C.tb)+" TB. Gravando só por movimento, dura mais.":"Sem HD, sem gravação.",sug:true}
  ]);
  const av=cipAvisos(P); if(av.length) sec("Atenção",av);
  sec("O que o gravador faz além de gravar",[
    ...(N.semIA?[{p:"Este gravador não faz análise de imagem: a ficha não fala de perímetro nem de rosto. Para cerca virtual e alarme de pessoa ou veículo, use câmera AcuSense, que faz a análise na própria câmera.",f:"N"}]:[
    {p:"Proteção de perímetro (cerca virtual e invasão de área) feita pelo gravador em "+CIP_LIM.perimetro4mp+" canais de até 4 MP, ou "+CIP_LIM.perimetro8mp+" de 5 a 8 MP. Câmera AcuSense faz em todos os canais.",f:"N"},
    {p:"Comparação de rosto em 8 canais e busca rápida AcuSeek com câmera AcuSense.",f:"N"}]),
    {p:"O gravador tem "+CIP_LIM.alarmeIn+" entradas e "+CIP_LIM.alarmeOut+" saída de alarme. A ficha não dá a corrente da saída: confira na bancada antes de ligar em outra central.",f:"N"},
    {p:"Ver a imagem em outro sistema por RTSP: rtsp://usuário:senha@IP:porta/Streaming/channels/101. O primeiro número é o canal e o fim é o fluxo (01 principal, 02 secundário): no gravador, o canal 3 vira 301 ou 302. O artigo cita a porta 554.",f:"artigo de suporte da Hikvision EUA sobre RTSP (out/2025)"},
    {p:"Câmera Hikvision com saída de alarme pode virar zona da central de alarme. A ligação está em Ligar dois aparelhos.",sug:true}
  ]);
  G[G.length-1].link="cam2346g3:amt2018eg";
  const GM="manual do gravador Hikvision 061220NA";
  sec("Gravador, pela tela (monitor HDMI e mouse)",[
    {o:"Bancada",p:"Ligue o HD dentro do gravador, um monitor na saída HDMI ou VGA e um mouse na USB. Ainda sem câmeras.",sug:true},
    {o:"Tela do gravador",p:"Na primeira vez abre a ativação: digite a senha em Create New Password e de novo em Confirm New Password e clique em OK. Mínimo de 8 caracteres, misturando 3 tipos.",f:GM+" 2.1.2"},
    {o:"Tela do gravador",p:"Se pedir, exporte o arquivo GUID para um pendrive: ele serve para zerar a senha depois. Guarde com o cliente.",f:GM+" 2.1.5"},
    {o:"Tela do gravador",p:"O desenho de desbloqueio é opcional: ligue pelo menos 4 dos 9 pontos e repita para confirmar.",f:GM+" 2.1.3"},
    {o:"Assistente do gravador",p:"O assistente abre sozinho, nesta ordem: data e hora (fuso GMT-03:00), rede (IP fixo da faixa do cliente, gateway e DNS do roteador), Hik-Connect, rede avançada, HDD Management, Adding IP Camera e gravação. Clique em OK no fim.",f:GM+" 2.2",sug2:"fuso e IP"},
    {o:"Assistente do gravador",p:"Em HDD Management, marque o HD e clique em Init. Isso apaga tudo o que tiver no HD.",f:GM+" 2.2 · 5.1"},
    {o:"Bancada",p:"Ligue cada câmera numa porta PoE do gravador. Em Menu → Camera → IP Camera ela aparece sozinha como Plug-and-Play (só nos gravadores /P, com PoE).",f:GM+" 2.3.4"},
    {o:"Tela do gravador",p:"Câmera fora das portas PoE (num switch): ative a câmera antes (SADP) e, em Menu → Camera → Camera, use One-touch Adding ou Custom Adding com o IP, o protocolo e a porta.",f:GM+" 2.3.1 · 2.3.2"},
    {o:"Tela do gravador",p:"Gravação: de fábrica já vem contínua o dia todo. Para mudar: Menu → Record → Schedule → Record Schedule, escolha a câmera, marque Enable Schedule, clique em Edit, ajuste os horários (até 8 por dia) e o tipo Continuous ou por evento. OK e Apply.",f:GM+" 5.2"},
    {o:"Tela do gravador",p:"Firmware mais novo pode trocar os nomes dos menus (ex.: Configuração → Gravação). A ordem dos passos é a mesma.",sug:true},
    {o:"Obra",p:"Cada lance de cabo de rede vai até 100 m, do gravador ou switch até a câmera.",sug:true},
    {o:"Obra",p:"Use HD próprio para gravação contínua (linha de vigilância). Anote as senhas à mão na folha, não neste app.",sug:true},
    {o:"Celular do cliente",p:"Na entrega, abra cada câmera no Hik-Connect do cliente, no 4G, e reproduza um trecho gravado.",sug:true}
  ]);
  const HP="manual do Hik-Partner Pro (Hikvision, 2023)";
  sec("Gravador, pelo celular (Hik-Partner Pro)",[
    {o:"Obra",p:"Ligue o gravador e as câmeras na rede do cliente e ponha o celular no Wi-Fi dessa mesma rede. Assim que você entra no Hik-Partner Pro, ele procura sozinho os aparelhos da rede (SADP).",f:HP+" 6.1"},
    {o:"Hik-Partner Pro",p:"Abre uma janela com os aparelhos não ativados. No gravador, toque em Activate. Crie a senha e o código de verificação (Set as Default Password and Verification Code usa os mesmos para os próximos) e toque em Next.",f:HP+" 6.2"},
    {o:"Device Initialization",p:"O app faz sozinho: ativa o gravador, ativa e adiciona as câmeras (no gravador com PoE as portas PoE já entram sozinhas), liga o DHCP e testa a rede, procura firmware novo, acerta a hora pelo celular e formata HD novo. HD com gravação não é apagado.",f:HP+" 6.2"},
    {o:"Add Channel",p:"Câmera fora das portas PoE: toque em Auto Add para adicionar todas as não ativadas, ou em Manually Select, marque as câmeras e toque em Confirm. O app fixa o IP de cada câmera e liga a detecção de movimento.",f:HP+" 6.5"},
    {o:"Sort Channels",p:"Se aparecer, arraste os canais para a ordem que o cliente vai ver (por exemplo, Frente no canal 1). Só alguns gravadores têm essa tela.",f:HP+" 6.6"},
    {o:"Hik-Partner Pro, aba Site",p:"Toque em Complete, depois em Add to Hik-Connect, marque o gravador e toque em OK. Ele entra no site do cliente.",f:HP+" 6.10",prov:"ordem das telas depois do Complete"},
    {o:"Hik-Partner Pro, dentro do site",p:"Entrega: Hand Over Site → Hand Over by Transferring → marque as permissões que você mantém (Live View, Playback, Configuration) → Next → QR code ou telefone/e-mail. O cliente aceita no Hik-Connect 5.2.3 ou mais novo.",f:HP+" 5.8"},
    {o:"Obra",p:"Ping alto (acima de 200 ms no SADP do app) faz falhar o ao vivo e a reprodução: confira cabo e switch antes de culpar o gravador.",f:HP+" 6.1"}
  ]);
  return G;
}
function cipFonteTxt(it){
  const b=it.f?"fonte "+it.f+(it.sug2?" · "+it.sug2+": sugestão da Giba":""):(it.sug?"sugestão da Giba":"");
  return b+(it.prov?(b?" · ":"")+it.prov+": provável, confira na tela":"");
}
function cipFolha(P){
  const C=cipContas(P), passos=cipPassos(P);
  return `<h1>Projeto de câmeras IP Hikvision${P.cliente?" · "+esc(P.cliente):""}</h1>
    <div class="lp-sub">Giba Soluções · (48) 98476-2698 · ${esc(new Date().toLocaleDateString("pt-BR"))}${P.endereco?" · "+esc(P.endereco):""}</div>
    <h2>Material</h2><ol>${cipMateriais(P).map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
    <h2>Câmeras</h2>
    <table style="border-collapse:collapse;width:100%;font-size:10.5pt">
      <tr><th style="text-align:left;border-bottom:1px solid #999">#</th><th style="text-align:left;border-bottom:1px solid #999">Câmera</th><th style="text-align:left;border-bottom:1px solid #999">Consumo (W)</th><th style="text-align:left;border-bottom:1px solid #999">Taxa (Mbps)</th><th style="text-align:left;border-bottom:1px solid #999">Cabo (m)</th></tr>
      ${P.cams.map((c,i)=>`<tr><td>${i+1}</td><td>${esc((c.nome||"")+(cipCam(c.mod)?" ("+cipCam(c.mod).nome.split(" (")[0]+")":""))}</td><td>${esc(c.w||"—")}</td><td>${esc(c.mbps||"—")}</td><td>${esc(c.m||"—")}</td></tr>`).join("")}
    </table>
    ${passos.map(s=>`<h2>${esc(s.t)}</h2><ol>${s.itens.map(it=>`<li>${it.o?"<b>"+esc(it.o)+":</b> ":""}${esc(it.p)}${cipFonteTxt(it)?` <span style="color:#555;font-size:9pt">(${esc(cipFonteTxt(it))})</span>`:""}</li>`).join("")}</ol>`).join("")}
    ${P.obs?`<h2>Observações</h2><p>${esc(P.obs)}</p>`:""}
    <h2>Senhas (escreva à mão)</h2>
    <p>Gravador: ______________ &nbsp; Câmeras: ______________ &nbsp; Conta do app: ______________</p>
    <div class="lp-foot">N = ${esc(C.N.f)}. O que está marcado como sugestão da Giba não está no datasheet. Gerado pelo Giba Alarmes.</div>`;
}
function renderCip(v,b){
  const P=cipEstado(), C=cipContas(P);
  leds(1,0,0,0,"Câmeras IP");
  if(S.tela==="lista"){
    const L=cipLista();
    v.innerHTML=`<h1>Projetos de câmeras salvos</h1>
      ${L.length?L.map(p=>`<div class="block"><div class="block-t">${esc(p.cliente||"Sem nome")}</div>
        <p class="porque">${esc(p.endereco||"")} ${esc(String(p.cams.length))} câmera(s) · ${esc(p.salvoEm||"")}</p>
        <button class="chip cbtn" data-cio="${esc(p.id)}">Abrir</button>
        <button class="chip cbtn" data-cid="${esc(p.id)}">${S.cipApagar===p.id?"Toque de novo para apagar":"Apagar"}</button></div>`).join("")
        :`<p class="empty">Nenhum projeto salvo ainda.</p>`}`;
    b.innerHTML=`<button class="btn" data-go="cip:home">Voltar</button>`;
    return;
  }
  const campo=(id,rot,val,ph,tipo)=>`<label class="porque" for="ci_${id}" style="display:block;margin:6px 0 2px">${esc(rot)}</label>
    <input class="search" id="ci_${id}" data-cii="${id}" value="${esc(val==null?"":val)}" placeholder="${esc(ph||"")}"${tipo?` inputmode="${tipo}"`:""} autocomplete="off">`;
  const av=cipAvisos(P);
  v.innerHTML=`<h1>Projeto de câmeras IP Hikvision</h1>
    <p class="porque">Escolha o gravador, liste as câmeras e o app confere canais, portas e potência PoE, banda de entrada e quantos dias o HD grava, pelos datasheets oficiais. Sai em PDF.</p>
    <h2>Cliente</h2>
    ${campo("cliente","Nome do cliente",P.cliente,"Ex.: Pousada da Praia")}
    ${campo("endereco","Endereço",P.endereco,"Rua, número, bairro")}
    <h2>Gravador</h2>
    ${CIP_NVRS.map(n=>`<button class="chip cbtn${P.nvr===n.id?" sel":""}" data-cin="${n.id}">${P.nvr===n.id?"✓ ":""}${esc(n.nome)}</button>`).join(" ")}
    <p class="porque">${esc(C.N.canais+" canais · "+C.N.poe+" portas PoE · até "+C.N.poeW+" W · entrada de "+C.N.mbps+" Mbps · "+C.N.hds+" HD de até "+CIP_LIM.tbPorHd+" TB")}</p>
    ${campo("hd","Quantos HD",P.hd,"1","numeric")}
    ${campo("hdTb","Tamanho de cada HD (TB)",P.hdTb,"4","decimal")}
    <h2>Câmeras: ${P.cams.length} de ${C.N.canais}</h2>
    ${P.cams.map((c,i)=>`<div class="block"><div class="block-t">Câmera ${i+1}</div>
      <input class="search" data-cic="${i}:nome" value="${esc(c.nome||"")}" placeholder="Onde fica" aria-label="Nome da câmera ${i+1}" autocomplete="off">
      <select class="search" data-cicmod="${i}" aria-label="Modelo da câmera ${i+1}"><option value="">Modelo: outro ou não sei (digite o consumo)</option>${CIP_CAMS.map(m=>`<option value="${m.id}"${c.mod===m.id?" selected":""}>${esc(m.nome)} · ${cipFmt(m.w,1)} W</option>`).join("")}</select>
      ${cipCam(c.mod)?`<p class="leg">${esc("PoE "+cipCam(c.mod).poe+", máx. "+cipFmt(cipCam(c.mod).w,1)+" W ("+cipCam(c.mod).f+")")}</p>`:""}
      <input class="search" data-cic="${i}:w" value="${esc(c.w||"")}" placeholder="Consumo máximo em W (datasheet)" inputmode="decimal" aria-label="Consumo da câmera ${i+1}" autocomplete="off">
      <input class="search" data-cic="${i}:mbps" value="${esc(c.mbps||"")}" placeholder="Taxa de vídeo em Mbps" inputmode="decimal" aria-label="Taxa da câmera ${i+1}" autocomplete="off">
      <input class="search" data-cic="${i}:m" value="${esc(c.m||"")}" placeholder="Metros de cabo" inputmode="decimal" aria-label="Cabo da câmera ${i+1}" autocomplete="off">
      <button class="chip cbtn" data-cicx="${i}">Tirar</button></div>`).join("")}
    <button class="chip cbtn" data-cicn="1"${P.cams.length>=C.N.canais?" disabled":""}>+ câmera</button>
    ${campo("obs","Observações",P.obs,"Ex.: poste de 6 m na frente")}
    ${av.length?`<h2>Atenção</h2>${av.map(a=>`<div class="block"><p class="porque">${a.grave?"⚠ ":""}${esc(a.p)} <span style="opacity:.7">(${esc(cipFonteTxt(a))})</span></p></div>`).join("")}`:""}
    <h2>Material</h2>
    <div class="block"><p class="porque">${cipMateriais(P).map(esc).join("<br>")}</p>
    <button class="chip cbtn" data-orcmat="cip">R$ Levar o material para o orçamento</button>
    <button class="chip cbtn" data-relproj="cip">✓ Relatório de entrega</button></div>
    <h2>Roteiro</h2>
    ${cipPassos(P).filter(s=>s.t!=="Atenção").map(s=>`<div class="block"><div class="block-t">${esc(s.t)}</div>
      ${s.itens.map((it,k)=>`<p class="porque"><b>${k+1}.</b> ${it.o?`<b>${esc(it.o)}:</b> `:""}${esc(it.p)}${cipFonteTxt(it)?` <span style="color:var(--muted,#8992A0);font-size:13px">(${esc(cipFonteTxt(it))})</span>`:""}</p>`).join("")}
      ${s.link?`<button class="chip cbtn" data-lgr="${esc(s.link)}">⇄ Ver a ligação borne a borne</button>`:""}</div>`).join("")}
    <div class="block"><div class="block-t">Se der problema</div>
      <p class="porque">Diagnóstico passo a passo de câmera e de gravador.</p>
      <button class="chip cbtn" data-cipdiag="cam">Câmera sem imagem ou com defeito</button>
      <button class="chip cbtn" data-cipdiag="dvr">Gravador com defeito</button></div>
    <div class="block warn"><div class="block-t">De onde vem</div>
      <p class="porque">N = ${esc(C.N.f)}</p>
      ${[...new Set(P.cams.map(c=>cipCam(c.mod)).filter(Boolean))].map(m=>`<p class="porque">${esc(m.nome.split(" (")[0]+": "+m.f)}</p>`).join("")}
      <p class="porque">Os dias de gravação são uma conta aproximada (sugestão da Giba): dependem da taxa real de cada câmera, da cena e da noite.</p></div>`;
  b.innerHTML=`<button class="btn" data-go="home:home">Início</button>
    <button class="btn" data-cis="1">Salvar</button>
    <button class="btn" data-cip="1">PDF</button>
    <button class="btn" data-go="cip:lista">Salvos</button>
    <button class="btn" data-cix="1">Novo</button>`;
}
function cipClique(e){
  const el=e.target.closest("[data-cin],[data-cicn],[data-cicx],[data-cis],[data-cip],[data-cix],[data-cio],[data-cid]");
  if(!el) return;
  const d=el.dataset, P=cipEstado();
  S.mod="cip";
  if(d.cin){P.nvr=d.cin; const N=cipNvr(P); if((parseInt(P.hd,10)||0)>N.hds) P.hd=N.hds;}
  else if(d.cicn){if(P.cams.length<cipNvr(P).canais) P.cams.push({nome:"",w:"",mbps:"",m:""});}
  else if(d.cicx){P.cams.splice(+d.cicx,1);}
  else if(d.cis){const L=cipLista().filter(x=>x.id!==P.id);
    P.salvoEm=new Date().toLocaleDateString("pt-BR"); L.unshift(JSON.parse(JSON.stringify(P))); lsSet("cip_lista",L.slice(0,200));
    el.textContent="Salvo ✓"; cipSalvarAtual(); return;}
  else if(d.cip){const area=document.getElementById("lig-print");
    if(area){area.innerHTML=cipFolha(P); const t0=document.title;
      document.title="Projeto câmeras IP"+(P.cliente?" - "+P.cliente:""); imprimir(); document.title=t0;}
    return;}
  else if(d.cix){S.cip=cipNovo(); S.tela="home";}
  else if(d.cio){const p=cipLista().find(x=>x.id===d.cio); if(p){S.cip=JSON.parse(JSON.stringify(p)); S.tela="home";}}
  else if(d.cid){
    if(S.cipApagar===d.cid){lsSet("cip_lista",cipLista().filter(x=>x.id!==d.cid)); S.cipApagar=null;}
    else S.cipApagar=d.cid;
    S.tela="lista";}
  cipSalvarAtual();
  render();
}
document.addEventListener("click",cipClique);
document.addEventListener("change",e=>{
  const t=e.target; if(!t||!t.dataset) return;
  const d=t.dataset; if(d.cii===undefined&&d.cic===undefined&&d.cicmod===undefined) return;
  const P=cipEstado();
  if(d.cicmod!==undefined){const c=P.cams[+d.cicmod], m=cipCam(t.value); if(c){c.mod=m?m.id:""; if(m) c.w=cipFmt(m.w,1);}}
  else if(d.cii!==undefined) P[d.cii]=t.value.trim();
  else {const [i,k]=d.cic.split(":"); const c=P.cams[+i]; if(c&&["nome","w","mbps","m"].includes(k)) c[k]=t.value.trim();}
  cipSalvarAtual(); S.mod="cip"; render();
});
document.addEventListener("click",e=>{
  const el=e.target.closest("[data-cipdiag]"); if(!el) return;
  const k=el.dataset.cipdiag; if(!CATS[k]) return;
  S.mod=k; S.tela="diag"; S.no=CATS[k].d.diag.raiz; S.pilha=[]; render();
});
