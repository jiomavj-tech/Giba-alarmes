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
  axpAppPassos(P,sec);
  sec("Entrega",[
    {p:"Acione cada zona com o sistema armado e desarmado: o comportamento tem que bater com o tipo escolhido.",f:"U"},
    {p:"O cliente arma e desarma sozinho, na sua frente, sem você tocar no app nem no teclado.",sug:true},
    {p:"Anote as senhas à mão na folha, não neste app.",sug:true}
  ]);
  return G;
}
function axpFonteTxt(it){
  const pv=it.prov?(it.f||it.sug?" · ":"")+it.prov+": provável, confira na tela":"";
  return (it.f?"fonte "+it.f:(it.sug?"sugestão da Giba":""))+pv;
}
// Configuração no celular, clique a clique, pelo manual da central (U) e do Hik-Partner Pro (H).
function axpAppPassos(P,sec){
  const HPP="Hik-Partner Pro", CEN="Tela da central", CFG="Tela da central, ícone de configuração";
  const nomeSite=(P.cliente||"").trim()||"o nome do cliente";
  const ent=axpNum(P.entrada,999), sai=axpNum(P.saida,999);
  sec("No celular: criar o local e adicionar a central",[
    {o:"Celular",p:"Instale o Hik-Partner Pro e entre com a sua conta de instalador. Conta nova pede código de convite, que o suporte da Hikvision fornece.",f:"U 5.1.1"},
    {o:"Central",p:"Ligue a central"+(P.lan?" com o cabo de rede no roteador":"")+(P.chip?" com o chip já colocado":"")+". A luz de energia fica verde; a luz de rede fica verde quando a central entra na internet.",f:"U 3.2.1"},
    {o:HPP+", aba Site (embaixo)",p:"Toque no + (Add New Site). Preencha o nome ("+nomeSite+"), o fuso horário, o endereço, a cidade e o estado. O fuso não muda depois: escolha o de Brasília. Marque Sync Time & Time Zone to Device e toque em OK.",f:"H 5.5",prov:"nomes em português, se o app estiver em português"},
    {o:"Dentro do site",p:"Toque em Add Device e depois em Scan QR Code. Aponte para a etiqueta atrás da central. Se não ler, toque em Manual Adding e digite o número de série e o código de verificação da etiqueta.",f:"U 5.1.1 · H 7.2.3"},
    {o:"Janela que abre",p:"Se aparecer Activate, crie a senha de administrador da central e toque em Activate (o DHCP liga sozinho). Se pedir Enable do Hik-Connect, crie o código de verificação e toque em Enable. Escreva as duas à mão na folha, não neste app.",f:"H 7.2.3"},
    {o:HPP,p:"Toque em Next. Dá para editar os dados agora ou pular. A central fica no site da sua conta de instalador: é assim que o manual manda, e só depois você passa para o cliente.",f:"U 3.2.1"}
  ]);
  if(P.wifi&&!P.lan) sec("Central só no Wi-Fi (sem cabo)",[
    {o:"Celular",p:"Conecte o celular no Wi-Fi do cliente, que precisa ter internet e sinal firme no ponto da central.",f:"U 3.2.2"},
    {o:HPP,p:"Toque no +, depois Scan QR Code, leia a etiqueta e toque em Next. Escolha Wireless Connection, marque The device is started e toque em Next.",f:"U 3.2.2"},
    {o:HPP,p:"O app já traz o nome do Wi-Fi do celular. Confira a senha e toque em Next, depois em Connect to a Network e em Join. O celular entra numa rede chamada HAP_ e o número de série da central, troca informações e volta sozinho para o Wi-Fi da casa.",f:"U 3.2.2"},
    {o:"Central",p:"A central fala Exit hotspot mode e entra no Wi-Fi. Espere a contagem terminar com Adding Completed.",f:"U 3.2.2"},
    {o:"Se não conectar",p:"Com senha e sinal bons, toque em Refresh Network e espere outra contagem. Para trocar de Wi-Fi: troque o Wi-Fi do celular, aperte o botão RESET atrás da central, espere a voz Enter hotspot mode e toque em Reload.",f:"U 3.2.2"}
  ]);
  const zon=P.zonas.map((z,i)=>{ const t=axpTipo(z.tipo), mult=P.areas.length>1, a=mult?" Área: "+((P.areas[z.area||0]||{}).nome||"Área "+((z.area||0)+1))+".":"";
    return {o:"Zona "+(i+1),p:(z.nome||"Sem nome")+" ("+axpDispNome(z.disp||"Outro")+"): em Zone Type escolha "+(AXP_ZONA_APP[t.id]||t.t)+"."+a,f:"U 5.1.1",prov:mult?"tela onde se liga a zona à área (o manual não mostra)":""}; });
  sec("No celular: áreas e sensores",[
    {o:CEN,p:"No site, toque na central (se pedir, entre com a senha). Na aba Area, toque no + para criar área. Este projeto tem "+P.areas.length+" área(s): "+P.areas.map((a,k)=>a.nome||"Área "+(k+1)).join(", ")+".",f:"U 5.1.1 · H 7.9.1"},
    {o:CEN+", aba Area",p:"Para armar e desarmar sozinho num horário (comércio, por exemplo): toque na área, depois em Settings, ligue Auto Arm e Auto Disarm e coloque os horários. Os dois horários não podem ser iguais.",f:"U 5.1.1"},
    {o:CEN+", aba Device",p:"Toque no + e leia o QR code de cada sensor, teclado, sirene e controle, um por vez. Sem QR code, toque para digitar o número de série e escolha o tipo do aparelho.",f:"U 5.1.1"},
    {o:"Cada sensor",p:"Toque no sensor e depois no ícone do canto de cima, à direita: abre a configuração da zona. Escolha o tipo em Zone Type, como na lista abaixo, e toque em OK no fim.",f:"U 5.1.1",prov:"desenho do ícone"},
    ...zon,
    ...(P.zonas.some(z=>z.tipo==="delay")?[{o:"Zona temporizada",p:"Ajuste Entry Delay Time em "+ent+" s e Exit Delay Time em "+sai+" s. O limite do manual é 45 s (EN 50131-1).",f:"U 5.1.1"}]:[]),
    {o:"Configuração da zona",p:"Antes do OK, toque em Signal Strength Test. Se o sinal vier fraco, mude o sensor de lugar.",f:"U 5.1.1"},
    {o:"Configuração da zona",p:"Stay Arm Deactivation deixa a zona de fora quando o cliente arma em casa (Stay). Chime Zone Enabled liga o aviso de porta aberta (campainha), bom para contato magnético.",f:"U 5.1.1"},
    {o:"Configuração da zona",p:"Ligue Stay Arm Deactivation nos infravermelhos de dentro de casa e deixe as portas e janelas armando, para o cliente dormir com o alarme ligado.",sug:true}
  ]);
  sec("No celular: comunicação e falhas",[
    ...(P.wifi?[{o:CFG,p:"Network Settings → Wi-Fi: toque na rede do cliente para conectar.",f:"U 5.1.1"}]:[]),
    ...(P.chip?[{o:CFG,p:"Network Settings → Cellular: escolha o SIM, ligue Cellular e preencha APN, usuário, senha e PIN da operadora, se ela pedir.",f:"U 5.1.1"},
      {o:"Push Notifications",p:"Nunca coloque como destino de SMS ou ligação o número do chip que está dentro da central: dá cobrança fora do normal para o cliente.",f:"U 5.1.1"}]:[]),
    {o:CFG,p:"System Settings: marque em Panel Fault Check o que a central deve vigiar (energia, bateria, rede, Wi-Fi, celular). Entregar tudo desmarcado é entregar uma central que não avisa quando para.",f:"U 5.1.1"},
    {o:CFG,p:"ARC Settings → escolha a central de monitoramento e ligue → Push Notifications: marque os avisos (alarme de zona, tampa aberta, pânico, falta de energia e bateria) que vão para o celular.",f:"U 5.1.1",prov:"ordem das telas (o manual põe Push Notifications dentro de ARC Settings)"}
  ]);
  sec("No celular: usuários, senha do teclado, tags e controles",[
    {o:CFG,p:"Entre em User Management e toque em Add. Escolha Lifetime (fixo), One-Time User (vence depois de usar ou em 24 h) ou Valid Time Period (com prazo).",f:"U 5.1.1",prov:"desenho do ícone"},
    {o:"User Management",p:"Em Keypad, crie a senha do teclado, de 4 a 6 números, e a senha de coação (Duress), que arma e desarma mas manda alarme de coação. Em Permission, marque as áreas que o usuário arma e desarma. Toque em Next e escolha quais avisos vão por mensagem ou ligação.",f:"U 5.1.1"},
    {o:"User Management",p:"Toque no usuário, depois em tag/keyfob e em Add. Controle: leia o QR code. Tag: quando a central falar Swipe Tag, encoste a tag na área de leitura da central; o bip confirma.",f:"U 5.1.1"},
    {o:"User Management",p:"Senha do teclado, de coação e dados de usuário: anote à mão na folha do cliente, nunca neste app.",sug:true}
  ]);
  sec("No celular: testar antes de entregar",[
    {o:CFG,p:"Entre em Maintenance, depois Walk Test, e ligue em Enable. Passe por cada zona. Só entra em teste se nenhum detector estiver com falha.",f:"U 5.1.1"},
    {o:HPP,p:"Pelo app também dá: Maintenance, Device Maintenance, Test, Start Walk Test. Ande pelas zonas e toque em End Walk Test: aparece cada detector como normal ou com problema.",f:"H 7.9.2"},
    {o:CEN+", aba Area",p:"Teste os três botões com o cliente olhando: arme fora de casa (Away), arme em casa (Stay) e desarme. Na aba Device, o botão Bypass tira uma zona do armar; na aba Status aparecem a energia, a rede e o Wi-Fi.",f:"H 7.9.1 · U 5.1.1"},
    {o:CFG,p:"Em System, Configuration, Device Language, escolha o idioma da central. A troca leva alguns minutos: não feche o app nem desligue a central.",f:"H 7.9.2"},
    {o:CFG,p:"Em System, Configuration, DST, deixe o horário de verão desligado: o Brasil não usa desde 2019.",sug:true,prov:"caminho do menu"}
  ]);
  sec("No celular: passar a central para o cliente",[
    {o:HPP+", dentro do site",p:"Toque em Hand Over Site e depois em Hand Over by Transferring. Marque as permissões que você quer manter para manutenção (Configuration, Live View, Playback) e o prazo, e toque em Next.",f:"H 5.8",prov:"no manual da central o caminho aparece como Hand Over by Sharing e depois Transfer; muda com a versão"},
    {o:HPP,p:"Escolha Hand Over via QR Code e mostre o QR code ao cliente, ou Hand Over via Phone/Email, digite o telefone ou e-mail dele e toque em Submit Application. São até 5 pedidos por dia, e cada novo cancela o anterior.",f:"H 5.8"},
    {o:"Celular do cliente, Hik-Connect",p:"O cliente cria a conta no Hik-Connect (versão 5.2.3 ou mais nova), lê o QR code ou abre o pedido, e aceita. Ele vira dono do site. As permissões que você marcou passam para você sozinhas quando ele aceita.",f:"H 5.8"},
    {o:"Celular do cliente, Hik-Connect",p:"Para a família usar: toque nos três pontinhos, Share, Share with User, e digite a conta da pessoa. Ela entra como operador (usa o app, não entra no web client).",f:"U 4.1.3"}
  ]);
}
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
