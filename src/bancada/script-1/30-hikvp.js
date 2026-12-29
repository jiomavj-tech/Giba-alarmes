
// ══════ PROJETO DE VÍDEO PORTEIRO IP (HIKVISION) ══════
// Monta, na hora do orçamento, tudo o que vai ser configurado: monitores, IPs,
// tempo da fechadura, TAGs, horário e celular. A folha sai em PDF e serve de
// roteiro quando o programa do computador não abre: dá para fazer tudo pela tela.
// Só declarações de função aqui (o render() do 10-app.js pode chamar antes).
function hvpNovo(){
  return {id:uid(), cliente:"", endereco:"", externo:"kv6113",
    monModelo:"kh6320", monitores:[{nome:"Sala"}], rede:"192.168.1", ip0:200, gw:"",
    quarto:"1", andar:"1", fech:"ima", tempo:5, sensor:false,
    tags:[], cams:0, wifi:false, facial:false, app:true, desvio:15, obs:"", ext2:false, ext2nome:"Portão"};
}
function hvpEstado(){
  if(!S.hvp){ const a=lsGet("hvp_atual",null); S.hvp=(a&&typeof a==="object"&&Array.isArray(a.monitores))?a:hvpNovo(); }
  return S.hvp;
}
function hvpSalvarAtual(){ lsSet("hvp_atual",S.hvp); }
function hvpLista(){ const l=lsGet("hvp_lista",[]); return Array.isArray(l)?l:[]; }
function hvpRedeOk(r){ return /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(r)&&r.split(".").every(n=>+n<=255); }
// Plano de IP: porteiro, monitor principal e extensões em sequência (sugestão da Giba).
// Com Wi-Fi, cada aparelho com Wi-Fi ganha um segundo IP, depois de todos os IPs de cabo (assim os do cabo não mudam).
function hvpIPs(P){
  const nc=hvpCams(P), ok=hvpRedeOk(P.rede), nm=P.monitores.length, ew=!!(P.wifi&&hvpExt(P).wifi);
  const nw=P.wifi?nm+(ew?(P.ext2?2:1):0):0;
  const b=Math.max(2,Math.min(250-nm-nc-(P.ext2?1:0)-nw,parseInt(P.ip0,10)||200));
  const ip=n=>ok?P.rede+"."+(b+n):"—";
  let k=nm+1+nc+(P.ext2?1:0); const prox=()=>ip(k++);
  const R={ok, gw:P.gw||(ok?P.rede+".1":"—"), externo:ip(0),
    monitores:P.monitores.map((m,i)=>({nome:m.nome||("Monitor "+(i+1)), ip:ip(i+1), papel:i===0?"Principal":"Extensão "+i})),
    cams:Array.from({length:nc},(_,i)=>({nome:"Câmera "+(i+1), ip:ip(nm+1+i)})),
    externo2:P.ext2?ip(nm+1+nc):null, externoWifi:null, externo2Wifi:null};
  if(P.wifi){ if(ew) R.externoWifi=prox(); R.monitores.forEach(m=>{m.ipWifi=prox();}); if(ew&&P.ext2) R.externo2Wifi=prox(); }
  return R;
}
function hvpCams(P){ const c=parseInt(P.cams,10); return isNaN(c)?0:Math.max(0,Math.min(8,c)); 
}
function hvpData(d){ const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||""); return m?m[3]+"/"+m[2]+"/"+m[1]:(d||""); }
function hvpValTxt(t){
  const v=t.ini||t.fim?((t.ini?"de "+hvpData(t.ini):"")+(t.fim?(t.ini?" ":"")+"até "+hvpData(t.fim):"")):"sem prazo";
  return v+(t.hor?" · "+t.hor:"");
}
function hvpExt(P){ return HVP_EXTERNOS.find(x=>x.id===P.externo)||HVP_EXTERNOS[0]; }
function hvpMon(P){ return HVP_MONITORES.find(x=>x.id===P.monModelo)||HVP_MONITORES[0]; }
function hvpTempo(P){ const t=parseInt(P.tempo,10); return isNaN(t)?5:Math.max(HVP_LIM.tempoMin,Math.min(HVP_LIM.tempoMax,t)); }
function hvpDesvio(P){ const t=parseInt(P.desvio,10); return isNaN(t)?15:Math.max(0,Math.min(HVP_LIM.desvioMax,t)); }

// Passos da configuração, já com os números do projeto. f = fonte (HVP_FONTES), sug = sugestão da Giba.
function hvpPassos(P){
  const I=hvpIPs(P), E=hvpExt(P), F=HVP_FECH[P.fech]||HVP_FECH.ima, n=P.monitores.length;
  const G=[];
  const sec=(t,itens)=>G.push({t,itens});
  sec("Na visita, antes de fechar o orçamento",[
    {p:"Porta abre para dentro ou para fora, e tem batente em cima? Isso decide se o eletroímã precisa de suporte LZ ou U, que é vendido à parte.",f:"guia CS EL-180-2 / EL-280-2"},
    {p:"Meça o caminho do cabo do switch até o módulo externo e até cada monitor: cada lance de cabo de rede vai até 100 m.",sug:true},
    {p:"Veja onde ficam o roteador e o switch, se sobra porta e se tem tomada para a fonte da fechadura com bateria.",sug:true},
    {p:"Pergunte quem vai atender pelo celular e se a internet do local é estável: sem internet, o celular não toca.",sug:true}
  ]);
  sec("Antes de começar (na bancada, com o computador)",[
    {o:"Bancada",p:"Monte e configure tudo na bancada, antes de prender na parede: switch PoE, módulo externo e monitores ligados ao mesmo switch, e o computador no mesmo switch.",sug:true},
    {o:"Bancada",p:"Ligue um aparelho de cada vez. O módulo externo sai de fábrica com o IP "+HVP_LIM.ipExterno+" e o monitor com "+HVP_LIM.ipMonitor+": dois aparelhos novos ligados juntos brigam pelo mesmo IP.",f:"M 4.1 · G 1.2.1"},
    {o:"Computador",p:"Abra o SADP, o programa da Hikvision que acha os aparelhos na rede. Ele mostra uma lista com o modelo, o IP, o número de série e se o aparelho está ativo ou não.",f:"datasheet do kit DS-KIS605-P",prov:"nomes das colunas"},
    {o:"SADP",p:"Marque o aparelho que aparece como inativo. No painel da direita, digite a senha nova em New Password e de novo em Confirm Password e clique em Activate (Ativar, no SADP em português). O estado muda para ativo. Senha de 8 a 16 caracteres misturando maiúscula, minúscula, número e símbolo (o manual novo pede pelo menos 2 tipos; o antigo, 3).",f:"N 4.1 · M 4.2",prov:"nomes dos campos em português"},
    {o:"Tela do monitor",p:"No monitor, a tela de ativação abre sozinha na primeira vez que ele liga: crie a senha ali mesmo, com as mesmas regras.",f:"G 1.1"},
    {o:"SADP",p:"Com o aparelho já ativo e marcado: deixe Enable DHCP desmarcado, digite o IP do projeto (lista abaixo), a máscara 255.255.255.0 e o gateway "+I.gw+". Digite a senha do aparelho (admin) e clique em Modify (Modificar). O IP muda na lista.",f:"N 4.1"},
    {o:"Navegador ou iVMS-4200",p:"Atualize o firmware do módulo externo e dos monitores antes de configurar (o caminho do navegador está mais abaixo, em Firmware).",f:"BR · N 6.8.1"},
    {o:"Papel",p:"Anote as senhas na etiqueta do quadro do cliente, não neste app nem no celular.",sug:true}
  ]);
  sec("Endereços na rede (IP)",[
    {p:"Roteador (gateway): "+I.gw+". Máscara 255.255.255.0. Confira antes que esses IPs estão livres no roteador do cliente.",sug:true},
    {p:"Com IP fixo, preencha também o DNS em cada aparelho (o IP do roteador, "+I.gw+", ou um DNS público). Sem DNS o aparelho não acha o servidor do Hik-Connect e o celular não recebe a chamada.",sug:true},
    {p:"Módulo externo "+E.nome+": "+I.externo+"."},
    ...I.monitores.map(m=>({p:m.papel+" ("+m.nome+"): "+m.ip+"."})),
    ...I.cams.map(c=>({p:c.nome+" (para ver no monitor): "+c.ip+".",sug:true})),
    ...(I.externo2?[{p:"Segundo módulo externo ("+(P.ext2nome||"Portão")+"): "+I.externo2+". Fica depois dos outros para não mudar os IPs já anotados.",sug:true}]:[]),
    ...(P.wifi?[{p:"Wi-Fi: cada aparelho com Wi-Fi ganha um IP só para o Wi-Fi, diferente do IP do cabo. "+[I.externoWifi?"Módulo externo "+I.externoWifi:"",...I.monitores.map(m=>m.papel+" ("+m.nome+") "+m.ipWifi),I.externo2Wifi?"Segundo módulo "+I.externo2Wifi:""].filter(Boolean).join("; ")+".",sug:true},
      {p:"No vínculo entre os aparelhos (Main Station IP, monitor principal da extensão), use o IP do cabo. O do Wi-Fi fica de reserva e para o app.",sug:true},
      ...(hvpExt(P).wifi?[]:[{p:"O módulo externo "+hvpExt(P).nome+" não está marcado aqui como Wi-Fi: só os monitores ganharam IP de Wi-Fi.",sug:true}])]:[]),
    {p:"Todos precisam estar na mesma faixa de rede.",f:"G 1.2.1"}
  ]);
  sec("Monitor principal ("+I.monitores[0].nome+"), pela própria tela",[
    ...(hvpMon(P).id==="kh6110"?(()=>{const Q="guia rápido UD35564B, item 3", T="Tela do DS-KH6110-WE1";
      return [
      {o:T,p:"Na primeira vez que liga, escolha o idioma e toque em OK.",f:Q},
      {o:T,p:"Crie a senha de ativação, confirme e toque em OK.",f:Q},
      {o:T,p:"Assistente, passo 1: método para recuperar a senha. Digite um e-mail reserva (de preferência do cliente) e toque em Next.",f:Q},
      {o:T,p:"Passo 2, rede: IP "+I.monitores[0].ip+", máscara 255.255.255.0, gateway "+I.gw+" e DNS "+I.gw+". Toque em Next.",f:Q,prov:"nomes dos campos de rede (o guia só diz Network parameters)"},
      {o:T,p:"Passo 3, estação interna: principal, andar "+(P.andar||"1")+", quarto "+(P.quarto||"1")+". Toque em Next.",f:Q,prov:"nomes dos campos (o guia só diz Configure the Indoor Station)"},
      {o:T,p:"Passo 4, Wi-Fi: "+(P.wifi?"ative, escolha a rede do cliente e digite a senha dela (IP do Wi-Fi do projeto: "+I.monitores[0].ipWifi+")":"deixe desligado se o monitor fica no cabo")+". Toque em Next.",f:Q},
      {o:T,p:"Passo 5, hora: fuso GMT-03:00 (Brasília). Toque em Next.",f:Q,sug2:"fuso"},
      {o:T,p:"Passo 6, Hik-Connect: toque para ativar o serviço e depois em Next.",f:Q},
      {o:T,p:"Passo 7, módulo externo: escolha o "+hvpExt(P).nome+" na lista (IP "+I.externo+") ou digite o número de série para procurar. Toque nele para vincular e depois em Next.",f:Q},
      ...(n>1?[{o:T,p:"Passo 8, extensões: toque para ativar Indoor Extension. Escolha cada extensão na lista ou digite o número de série, e toque nela para vincular.",f:Q}]:[]),
      {o:T,p:"Toque em Finish para salvar. Os passos abaixo servem para conferir ou mudar algo depois do assistente.",f:Q}];})():[]),
    {o:"Tela do monitor",p:"Toque em Configurações e depois em Configuração. Aparece o pedido da senha de configuração: a de fábrica é "+HVP_LIM.senhaAdminMonitor+".",f:"G 1.3"},
    {o:"Tela do monitor",p:"Se "+HVP_LIM.senhaAdminMonitor+" não entrar: no firmware mais novo, a senha de configuração é a mesma criada na ativação.",f:"guia do monitor UD30788B 3.3.4"},
    {o:"Tela do monitor",p:"Dentro de Configuração, abra a parte de rede: desligue o DHCP e digite IP "+I.monitores[0].ip+", máscara 255.255.255.0, gateway "+I.gw+" e DNS "+I.gw+". Salve. Sem DNS o celular não recebe a chamada.",f:"G 1.2.1",prov:"nome exato da tela de rede"},
    {o:"Tela do monitor",p:"Ainda em Configuração, na parte do próprio aparelho: tipo Estação interna (o principal), andar "+(P.andar||"1")+", quarto "+(P.quarto||"1")+". Esse número do quarto é o que vai no botão do módulo externo.",f:"G 1.2.4"},
    {o:"Tela do monitor",p:"Abra Gerenciamento de dispositivos → Módulo externo principal. Escolha o porteiro na lista e confira se o IP é "+I.externo+".",f:"G 1.2.3"},
    ...(I.cams.length?[{o:"Tela do monitor",p:"Câmeras no monitor: Gerenciamento de dispositivos → + → nome, IP e senha de cada câmera ("+I.cams.map(c=>c.ip).join(", ")+").",f:"G 1.2.5"}]:[]),
    {o:"Tela do monitor",p:"Horário: Informações locais → Sincronizar hora. Ative o NTP, servidor a.ntp.br, fuso GMT-03:00 (Brasília).",f:"G 1.4",sug2:"servidor e fuso"},
    {o:"Tela do monitor",p:"Troque a senha de configuração de fábrica em Configurações → Senha → Admin.",f:"G 1.3"}
  ]);
  if(n>1) sec("Extensões ("+(n-1)+"), pela tela de cada uma",[
    ...I.monitores.slice(1).flatMap((m,i)=>[
      {o:"Tela da extensão "+(i+1)+" ("+m.nome+")",p:"Configurações → Configuração (mesma senha de configuração do principal). Na parte de rede: DHCP desligado, IP "+m.ip+", máscara 255.255.255.0, gateway "+I.gw+".",f:"G 1.2.1 · G 1.3",prov:"nome exato da tela de rede"},
      {o:"Tela da extensão "+(i+1)+" ("+m.nome+")",p:"Na parte do aparelho: tipo Extensão interna, número "+(i+1)+", nome do cômodo \""+m.nome+"\". No campo do monitor principal, digite "+I.monitores[0].ip+".",f:"G 1.2.4 · G 2.4.3"},
      {o:"Tela da extensão "+(i+1)+" ("+m.nome+")",p:"Se pedir a senha do principal para registrar, digite igualzinha, letra por letra: maiúscula e minúscula contam.",sug:true}]),
    {o:"Tela do monitor principal",p:"Volte ao principal e confira se as extensões aparecem na lista de aparelhos ligados. Chame do módulo externo: o principal e as extensões tocam juntos.",sug:true},
    {o:"Tela da extensão",p:"Extensão não tem tempo de toque, desvio para o celular nem atendimento automático: isso fica só no principal.",f:"G 1.5"}
  ]);
  sec("Módulo externo, pelo navegador (http://"+I.externo+")",[
    {o:"Computador",p:"Com o computador no mesmo switch, abra o navegador (Chrome ou Edge) e digite http://"+I.externo+" na barra de endereço. Aparece a tela de entrada: usuário admin e a senha criada na ativação.",sug:true},
    {o:"Navegador do módulo",p:"Clique em Configuração (menu do topo) → Rede → Rede vinculada. No campo Master Station IP, digite "+I.monitores[0].ip+" (o monitor principal) e clique em Salvar.",f:"M 5.3.3"},
    {o:"Navegador do módulo",p:"Configuração → Intercomunicação → Configuração do ID: tipo módulo externo principal, número 0. Salvar.",f:"M 5.3.7"},
    {o:"Navegador do módulo",p:"Configuração → Intercomunicação → Botão de chamada: no botão, o número do quarto do monitor principal ("+(P.quarto||"1")+"). Salvar.",f:"M 5.3.7",sug2:"número do botão"},
    {o:"Navegador do módulo",p:"Configuração → Controle de acesso: tempo de porta aberta "+hvpTempo(P)+" s (o manual aceita de "+HVP_LIM.tempoMin+" a "+HVP_LIM.tempoMax+" s)."+(P.sensor?" Ative o alarme de porta aberta, já que tem sensor no AIN1.":"")+" Salvar.",f:"M 5.3.7"},
    {o:"Navegador do módulo",p:"Configuração → Sistema → Hora: fuso GMT-03:00 e NTP a.ntp.br (o Brasil não tem horário de verão). Salvar.",f:"M 5.3.2",sug2:"servidor"},
    {o:"Navegador do módulo",p:"Se os menus não forem estes, o firmware é o novo: siga a seção logo abaixo.",sug:true}
  ]);
  sec("Se o navegador do módulo mostrar menus diferentes (firmware novo)",[
    {o:"Navegador do módulo (firmware novo)",p:"Atalho: entre (http://"+I.externo+", usuário admin) e clique no ícone do assistente, no canto de cima à direita → Next. Em Device Type escolha Door Station, Door Station No. 0 (principal). Em Video intercom network: Registration Password, Main Station IP "+I.monitores[0].ip+" e Private Server IP. Clique em Complete.",f:"N 5.5"},
    {o:"Navegador do módulo (firmware novo)",p:"Sem o assistente: Intercom → Video Intercom Network. Preencha Registration Password (a senha de registro, igualzinha à do monitor), Main Station IP = "+I.monitores[0].ip+" e clique em Save. Deixe Enable Protocol 1.0 desligado, a menos que o monitor seja antigo.",f:"N 6.7.15",sug2:"quando ligar o Protocolo 1.0"},
    {o:"Navegador do módulo (firmware novo)",p:"Número do módulo: Video Intercom → Device No. Escolha Villa Door Station, Door Station No. 0 (secundários de 1 a 99), confira Floor No. e clique em Save.",f:"N 6.7.15 · N 5.5"},
    {o:"Navegador do módulo (firmware novo)",p:"Botão de chamada: Video Intercom → Call Parameters → Press Button to Call. No campo Button Setting, o número do quarto do monitor ("+(P.quarto||"1")+"). Em Link Time Schedule escolha a agenda (ou a de sempre) e clique em Save.",f:"N 6.7.15"},
    {o:"Navegador do módulo (firmware novo)",p:"Tempo de porta aberta: Access Control → Door Parameters → Open Duration ("+hvpTempo(P)+" s). O manual novo não dá a faixa de valores.",f:"N 6.7.14"},
    {o:"Navegador do módulo (firmware novo)",p:"Hora: System and Maintenance → System Configuration → System → Time Settings. Fuso GMT-03:00, NTP a.ntp.br, horário de verão desligado.",f:"N 6.7.2 · N 6.7.3",sug2:"servidor"},
    {o:"Navegador do módulo (firmware novo)",p:"Hik-Connect no módulo: Network → Device Access → Hik-Connect → Habilitar. Código de verificação de 6 a 12 letras ou números (diferencia maiúscula).",f:"N 6.7.10"},
    {o:"Navegador do módulo (firmware novo)",p:"Firmware: System and Maintenance → Maintenance → Upgrade. Não desligue durante a atualização.",f:"N 6.8.1"}
  ]);
  const fechItens=[
    {o:"Bornes do módulo externo",p:F.t+": ligue nos bornes "+F.borne+" do relé.",f:"M 2.2.1"},
    {o:"Bornes do módulo externo",p:F.d}
  ];
  if(!E.rele) fechItens.push({p:"Não tenho a ficha oficial com o limite do relé deste módulo externo ("+E.nome+"). Confira no aparelho ou na ficha do modelo quanto ele aguenta antes de ligar a fechadura.",sug:true});
  if(E.rele) fechItens.push({p:"O relé do "+E.nome+" aguenta "+E.rele.v+" Vcc e "+String(E.rele.i).replace(".",",")+" A. Confira o consumo da fechadura antes; em \"Ligar dois aparelhos\" tem a conta pronta.",f:"D"});
  else fechItens.push({p:"Confira na ficha do seu modelo quanto o relé aguenta antes de ligar a fechadura direto nele.",sug:true});
  if(E.id==="kb8113") fechItens.push({p:"A campainha tem uma entrada só (A1, com GND no A2). Para sensor de porta, configure essa entrada como estado da porta.",f:"manual DS-KB8113 (Hikvision EUA) 2.1 · 2.2.2"});
  else fechItens.push({p:"Botoeira de saída na entrada 3 (AIN3) e sensor de porta na entrada 1 (AIN1). No navegador, em Parâmetros de E/S, a entrada 3 vira Botão de saída e a entrada 1 já vem como Estado da porta.",f:"N 6.7.7"});
  sec("Fechadura",fechItens);
  if(E.cartao===false) sec("TAGs (cartões)",[
    {p:"O manual do "+E.nome+" não fala de leitor de cartão. Para TAG, use um leitor ou terminal à parte (como o terminal facial abaixo), ou escolha o DS-KV6113, que lê cartão M1 (Mifare).",f:"manual DS-KB8113 (Hikvision EUA)"}
  ]); else sec("TAGs (cartões)",[
    {o:"Antes",p:"O módulo guarda até "+HVP_LIM.pessoas.toLocaleString("pt-BR")+" pessoas e "+HVP_LIM.cartoes.toLocaleString("pt-BR")+" cartões, até 5 cartões por pessoa. Use TAG M1 (Mifare de 13,56 MHz).",f:"D · N 7.4 · N 6.7.14"},
    {o:"Navegador do módulo",p:"Controle de acesso → Configurações de cartão: deixe o M1 habilitado. O manual diz que ativar a criptografia do M1 aumenta a segurança.",f:"N 6.7.14"},
    {o:"iVMS-4200",p:"Adicione o módulo: Gerenciamento de dispositivos → Dispositivo → + Adicionar. Preencha nome, IP "+I.externo+", porta 8000 (a padrão da Hikvision), usuário admin e a senha. Ele aparece na lista como on-line.",sug:true,prov:"nomes dos campos"},
    {o:"iVMS-4200",p:"Na tela inicial, abra Gerenciamento de pessoas. As abas de cima são Controle de acesso, Intercomunicação por vídeo, Pessoa, Dispositivo e Sistema e manutenção. Fique em Pessoa (em algumas versões aparece como Usuários).",c:true},
    {o:"iVMS-4200",p:"Clique em + Adicionar. Abre a tela Adicionar pessoa: digite o nome. Em Validade, deixe o prazo longo ou ponha a data de início e de fim (diarista, obra, temporada).",c:true,f:"N 6.4"},
    {o:"iVMS-4200",p:"Desça até Configuração de certificados (é como o iVMS traduz Credencial). Em Cartão (0/5) aparece \"O modo de coleta é Leitor de cartão\". Clique em + Adicionar cartão e passe a TAG no leitor do módulo, ou digite o número. Tipo Cartão normal.",c:true,f:"M 6.4.1"},
    {o:"iVMS-4200",p:"PIN: deixe em Geração automática, se o cliente não for usar senha no teclado.",c:true},
    {o:"iVMS-4200",p:"Em Configurações de n.º → Configuração do n.º do quarto → + Adicionar: andar "+(P.andar||"1")+" e quarto "+(P.quarto||"1")+". É isso que liga a pessoa ao monitor.",c:true},
    {o:"iVMS-4200",p:"Clique em Adicionar para salvar e fechar, ou em Salvar e continuar para já cadastrar a próxima pessoa. Cancelar descarta.",c:true},
    {o:"iVMS-4200",p:"Mande as pessoas para o módulo: aba Controle de acesso → grupo de acesso com as pessoas e a porta do módulo → aplicar aos dispositivos. Sem isso a TAG fica só no computador e não abre.",sug:true,prov:"nomes do grupo de acesso e do botão de aplicar no iVMS em português"},
    {o:"Módulo externo",p:"Teste: passe cada TAG no leitor. Tem que abrir pelo tempo de porta aberta ("+hvpTempo(P)+" s).",sug:true},
    {o:"iVMS-4200",p:"Muitas TAGs de uma vez: emissão em lote no iVMS-4200.",f:"M 6.4.6"},
    {o:"Navegador do módulo",p:"Sem o iVMS também dá: clique em Person → + Add. Preencha Employee ID, nome, Floor No. "+(P.andar||"1")+" e Room No. "+(P.quarto||"1")+". Ligue Long-Term Effective User ou ponha Start Time e End Time. Clique em + Add Card, digite o número da TAG e OK (até 5 por pessoa). PIN: Auto Generate. Escolha a agenda da porta e OK. Por fim, Add, ou Save and Continue para a próxima pessoa.",f:"N 6.4"},
    {o:"Navegador do módulo",p:"Pessoa com prazo: no cadastro, desligue Usuário efetivo por longo prazo e coloque a data e hora de início e de fim.",f:"N 6.4",sug2:"exemplos de uso"},
    {o:"Navegador do módulo",p:"Horário de entrada: Controle de acesso → Agenda de horário → Agenda de acesso → + Adicionar e arraste os horários válidos. Depois escolha essa agenda na permissão de porta da pessoa.",f:"N 6.7.14 · N 6.4"},
    {o:"Navegador do módulo",p:"Feriado: Agenda de feriado → + Adicionar. O feriado tem prioridade sobre a agenda normal.",f:"N 6.7.14"},
    ...(P.tags.some(t=>t.ini||t.fim||t.hor)?[{p:"Neste projeto há TAGs com prazo ou horário: veja a tabela no fim da folha."}]:[]),
    {p:P.tags.length?("Lista deste projeto: "+P.tags.length+" TAG"+(P.tags.length>1?"s":"")+" (tabela no fim da folha)."):"Nenhuma TAG listada ainda neste projeto."}
  ]);
  const cel=[];
  if(P.app){
    cel.push({o:"Tela do monitor principal",p:"Configurações → Serviço Hik-Connect: ative e anote o código de verificação.",f:"G 1.8"});
    cel.push({o:"Celular do cliente",p:"Instale o Hik-Connect, crie a conta do cliente e toque em + para adicionar o aparelho: leia o código QR do monitor ou digite o número de série e o código de verificação.",sug:true,prov:"nomes dos botões do app"});
    cel.push({o:"Tela do monitor principal",p:"Desvio para o celular depois de "+hvpDesvio(P)+" s tocando sem atender (o guia aceita de 0 a "+HVP_LIM.desvioMax+" s).",f:"G 1.5"});
    cel.push({p:"O aplicativo atende um celular por vez.",f:"M 6.5.1"});
    cel.push({p:"Família no app: o dono da conta compartilha o aparelho com outras contas Hik-Connect, até 10 por canal, escolhendo o que cada uma pode fazer (atender, abrir a porta, ver histórico).",f:"ficha do Hik-Connect V6.7.0",sug2:"exemplos de permissão"});
    cel.push({p:"Celular do cliente: Android 6.0 ou mais novo, ou iOS 11.0 ou mais novo.",f:"ficha do Hik-Connect V6.7.0"});
    cel.push({p:"Cadastre o porteiro na conta do próprio cliente, não na sua: depois é só ele compartilhar com a família.",sug:true});
    cel.push({o:"Celular do cliente",p:"Teste com o celular no 4G, fora do Wi-Fi da casa: chame do módulo, atenda e abra a porta pelo app.",sug:true});
    sec("Celular do cliente",cel);
  }
  if(E.id!=="kb8113") sec("Integrar com outros sistemas",[
    {p:"O módulo externo fala RTSP e ONVIF, com vídeo em H.264, H.265 ou MJPEG.",f:"D"},
    {p:"Imagem do porteiro no gravador do cliente, mesmo de outra marca: adicione o módulo no gravador como câmera ONVIF (ou pelo endereço RTSP). Confira no gravador se ele aceita o perfil ONVIF do módulo antes de prometer.",sug:true},
    {p:"Endereço RTSP no formato da Hikvision: rtsp://usuário:senha@"+I.externo+":porta/Streaming/channels/101 (101 é o fluxo principal, 102 o secundário). A porta é a RTSP do aparelho; o artigo cita 554.",f:"artigo de suporte da Hikvision EUA sobre RTSP (out/2025)"},
    {p:"O artigo fala de câmeras e gravadores: no módulo externo, teste o endereço na bancada antes de usar.",sug:true},
    {p:"O monitor "+hvpMon(P).nome+" fala SIP e RTSP pelo datasheet. Ligar o porteiro numa central telefônica IP (PABX) depende do modelo da central: confira o guia de integração do fabricante dela.",f:"datasheet "+hvpMon(P).nome,sug2:"PABX"}
  ]);
  if(I.externo2) sec("Segundo módulo externo ("+(P.ext2nome||"Portão")+")",[
    {p:"Ative e ponha o IP "+I.externo2+", como no primeiro.",f:"M 4.1 · N 4.2"},
    {p:"Número do módulo: secundário 1 (os secundários vão de 1 a 99; o principal é o 0). Main Station IP = "+I.monitores[0].ip+", o mesmo do primeiro.",f:"N 5.5 · N 6.7.15"},
    {p:"No monitor principal, na lista de aparelhos ligados, marque o módulo da entrada principal como Main; o outro fica como secundário.",f:"guia do monitor UD30788B 3.1"},
    {p:"Cada módulo tem o seu relé: a fechadura ou o portão de cada entrada liga no módulo dela.",sug:true},
    {p:"Para portão de garagem, o relé do módulo vai na botoeira da central do portão. Veja em \"Ligar dois aparelhos\" (porteiro com a central CP 1001).",sug:true}
  ]);
  if(I.externo2) G[G.length-1].link="kv6113:cp1001";
  if(hvpMon(P).id==="kh6320"){
  sec("O que mais o monitor faz (para oferecer ao cliente)",[
    {p:"O monitor DS-KH6320-WTE1 tem 8 entradas de alarme (AIN1 a AIN8): dá para ligar sensor de porta, janela ou botão de pânico direto nele e receber o aviso no monitor.",f:"guia rápido 6320, item 2",sug2:"exemplos de uso"},
    {p:"Pelo guia do monitor, as zonas podem ser botão de pânico, sensor magnético, fumaça, infravermelho ativo ou passivo, gás e campainha, com arme em casa, fora, dormindo ou personalizado.",f:"guia do monitor UD30788B 3.3.7"},
    {p:"Tem 2 saídas de relé (NO1/COM1 e NO2/COM2), sem NF e sem corrente informada: use só como comando (botão da fonte do portão ou de uma segunda fechadura, ou relé de força). O DS-KH6320-TE1 não tem essas saídas.",f:"guia rápido 6320, item 2",sug2:"exemplos de uso"},
    {p:"Ligação da central Intelbras com o monitor: veja \"Ligar dois aparelhos\" (AMT 2018 E com o monitor).",sug:true}
  ]);
  G[G.length-1].link="amt2018eg:kh6320";
  } else {
  sec("O que mais o monitor faz (para oferecer ao cliente)",[
    {p:"O DS-KH6110-WE1 tem 4 entradas de alarme. De fábrica: AIN1 campainha, AIN2 detector de fumaça, AIN3 detector de gás e AIN4 infravermelho ativo.",f:"guia rápido UD35564B, item 1"},
    {p:"Não tem saída de relé nem saída de alarme: o portão da garagem abre pelo relé do módulo externo (ou de um segundo módulo), não pelo monitor.",f:"datasheet DS-KH6110-WE1"},
    {p:"Tem Wi-Fi de 2,4 GHz: dá para instalar onde não chega cabo, alimentando com fonte de 12 Vdc. Pelo cabo, ele recebe PoE 802.3af.",f:"datasheet DS-KH6110-WE1",sug2:"onde não chega cabo"},
    {p:"Precisa abrir o portão pelo monitor? Escolha o DS-KH6320-WTE1, que tem duas saídas de relé.",sug:true}
  ]);
  }
  if(P.facial) sec("Reconhecimento facial",[
    {p:"O "+E.nome+" não faz reconhecimento facial: o manual só fala em detectar rosto na imagem.",f:"M 5.3.1"},
    {p:"Para abrir pelo rosto, use um terminal facial ligado na mesma fechadura, ou troque por um porteiro facial da Hikvision (linha DS-KD9633). Confira a ficha do modelo antes de orçar.",sug:true},
    {p:"Exemplo de terminal: DS-K1T342MFX. Guarda 1.500 rostos, 3.000 digitais e 3.000 cartões M1 de 13,56 MHz, reconhece de 0,3 a 1,5 m, é IP65 e usa 12 Vdc 1 A. O datasheet não diz quanto a saída de fechadura aguenta.",f:"datasheet DS-K1T342MFX (Hikvision, 06/05/2026)"},
    {p:"Terminal facial e porteiro na mesma porta: ligue os dois contatos no botão de uma fonte com temporizador (ex.: CS FC 1210T), que alimenta o eletroímã.",sug:true},
    {o:"Tela do terminal facial",p:"Para entrar no menu, segure o dedo na tela inicial por 3 segundos e entre com a senha de administrador.",f:"manual do DS-K1T670 (Hikvision), Login",prov:"nomes de tela no DS-K1T342, cujo manual não abriu"},
    {o:"Tela do terminal facial",p:"Toque em User e depois no +. Em ID, digite um número de cadastro (até 32 caracteres, sem começar com 0 e sem repetir). Em Name, digite o nome.",f:"manuais do DS-K1T606 e DS-K1T670 (Hikvision), Add Face Picture",prov:"nomes de tela no DS-K1T342, cujo manual não abriu"},
    {o:"Tela do terminal facial",p:"Toque em Face Picture e peça para a pessoa olhar para a câmera com o rosto dentro do contorno. São 15 segundos para capturar. A foto aparece no canto de cima: toque em Save, ou em Try Again para repetir.",f:"manual do DS-K1T606 (Hikvision), Add Face Picture",prov:"nomes de tela no DS-K1T342, cujo manual não abriu"},
    {o:"Tela do terminal facial",p:"Deixe Administrator Permission desligado para morador comum (ele só abre a porta); ligado só para quem pode mexer no menu. Toque no ícone de salvar.",f:"manual do DS-K1T606 (Hikvision), Add Face Picture",prov:"nomes de tela no DS-K1T342, cujo manual não abriu"}
  ]);
  if(P.facial) G[G.length-1].link="k1t342mfx:fc1210t";
  sec("Se o programa do computador não abrir",[
    {o:"Tela do monitor",p:"Monitor e extensões se configuram inteiros pela própria tela (passos acima). Só as TAGs precisam do iVMS-4200.",f:"G"},
    {o:"Batch Config (computador)",p:"Caminho da Hikvision do Brasil: no Batch Config, adicione o monitor com a senha dele e abra Group Network Settings. Main Door Station = "+I.externo+", tipo Villa Door Station.",f:"BR"},
    {o:"Navegador do módulo",p:"Intercom → Session Settings. Main Station IP = "+I.monitores[0].ip+" e Private Server IP = 0.0.0.0.",f:"BR"},
    {o:"Navegador do módulo",p:"Se a chamada falhar, mude o botão para Call Management Center.",f:"BR · M 5.3.7"}
  ]);
  sec("Teste de entrega",[
    {p:"Chame do módulo externo e confira que "+(n>1?"os "+n+" monitores tocam":"o monitor toca")+"."},
    ...(I.externo2?[{p:"Chame também do segundo módulo ("+(P.ext2nome||"Portão")+") e abra a fechadura ou o portão dele pelo monitor."}]:[]),
    {p:"Abra a porta pelo monitor, pelo celular e por uma TAG de cada pessoa."},
    {p:"Conte o tempo de porta aberta: tem que dar "+hvpTempo(P)+" s."},
    ...(P.fech==="ima"?[{p:"Tire a energia da tomada e veja se a bateria segura o eletroímã travado."}]:[]),
    {p:"Confira a hora no monitor e no módulo externo."}
  ].map(x=>({...x,sug:true})));
  sec("Se der problema",[
    {p:"Monitor não toca: no módulo externo, confira o Master Station IP ("+I.monitores[0].ip+") em Rede vinculada e o número do botão (quarto "+(P.quarto||"1")+").",f:"M 5.3.3 · M 5.3.7"},
    {p:"Mudou o protocolo SIP (privado ou padrão) no monitor? Reinicie e refaça os IPs de todos os aparelhos ligados. Com SIP privado, todos precisam estar na mesma faixa.",f:"G 1.2.2 · G 1.2.3"},
    {p:"Chamada não completa: mude o botão para Call Management Center.",f:"BR · M 5.3.7"},
    ...(n>1?[{p:"Extensão não toca: ela só precisa do IP do monitor principal, e são no máximo "+hvpMon(P).ext+" por principal.",f:hvpMon(P).id==="kh6320"?"G 2.4.3 · G 1.2.4":"G 2.4.3 · datasheet "+hvpMon(P).nome},
    {p:"Extensão não registra no principal: confira letra por letra a senha que o principal pede para a extensão. Ela diferencia maiúscula de minúscula; um K maiúsculo no lugar do minúsculo já impede o registro.",sug:true},
    {p:"Extensão com o IP de fábrica: dê a ela um IP fixo da faixa do projeto antes de registrar, para não colidir com outra extensão nova.",sug:true}]:[]),
    {p:"Celular não toca: o desvio e o Hik-Connect ficam no monitor principal, não na extensão. O app atende um celular por vez.",f:"G 1.5 · G 1.8 · M 6.5.1"},
    {p:"Hik-Connect aparece desconectado: confira gateway e DNS no monitor e no módulo (ao pôr IP fixo, o campo DNS costuma ficar em branco).",sug:true},
    ...(E.cartao===false?[]:[{p:"TAG não abre: confira se foi cadastrada como Cartão normal e vinculada à pessoa no iVMS-4200.",f:"M 6.4.1"},
    {p:"TAG de 125 kHz (chaveiro de proximidade comum) não serve: o manual só fala de cartão M1, que é Mifare de 13,56 MHz.",f:"N 6.7.14",sug2:"125 kHz e 13,56 MHz"}]),
    {p:"Fechadura invertida (abre sozinha e trava no comando): trocou NC por NO. Eletroímã vai no NC/COM; fecho elétrico no NO/COM.",f:"M 2.2.1"},
    {p:"Hora errada nas chamadas: fuso GMT-03:00 e NTP no módulo e no monitor.",f:"M 5.3.2 · G 1.4"},
    {p:"Cancelou no monitor e o módulo segue tocando: é o tempo de toque do módulo (15 a 60 s), não defeito. Veja Casos de campo, no índice Hikvision.",f:"N 7.5.1"},
    {p:"Kit montado na bancada em outra faixa de rede: troque a faixa aqui no projeto e refaça os IPs e os vínculos no cliente. Passo a passo em Casos de campo.",sug:true},
    {p:"Último recurso no monitor: Configuração → Restaurar padrão (só configurações) ou Restaurar tudo.",f:"G 1.6"}
  ]);
  return G;
}

function hvpFonteTxt(it){
  const pv=it.prov?" · "+it.prov+": provável, confira na tela":"";
  if(it.c) return "tela do iVMS-4200 em português, conferida na bancada"+(it.f?" · fonte "+it.f:"")+pv;
  if(it.sug) return "sugestão da Giba"+pv;
  if(it.prov&&!it.f) return pv.slice(3);
  if(!it.f) return "";
  return "fonte "+it.f+(it.sug2?" · "+it.sug2+": sugestão da Giba":"")+pv;
}
function hvpMateriais(P){
  const n=P.monitores.length, l=[], M=hvpMon(P);
  l.push((P.ext2?"2 módulos externos ":"1 módulo externo ")+hvpExt(P).nome+(P.ext2?" (entrada e "+(P.ext2nome||"portão").toLowerCase()+")":""));
  l.push(n+" monitor"+(n>1?"es":"")+" "+M.nome+" (1 principal"+(n>1?" + "+(n-1)+" extens"+(n>2?"ões":"ão"):"")+")");
  l.push("Switch PoE com pelo menos "+(n+2+hvpCams(P)+(P.ext2?1:0))+" portas ("+(P.ext2?"2 externos":"1 externo")+", "+n+" monitor"+(n>1?"es":"")+(hvpCams(P)?", "+hvpCams(P)+" câmera"+(hvpCams(P)>1?"s":""):"")+" e 1 para o roteador), ou fonte 12 Vdc em cada um");
  const w=HVP_LIM.wExterno*(P.ext2?2:1)+n*M.w;
  l.push("Potência PoE: pelo menos "+w+" W para "+(P.ext2?"os 2 módulos":"o porteiro")+" e "+(n>1?"os monitores":"o monitor")+" (módulo até "+HVP_LIM.wExterno+" W, monitor "+M.nome+" até "+M.w+" W cada)"+(hvpCams(P)?", mais o consumo de cada câmera pela ficha dela":"")+". Switch PoE 802.3af ou melhor");
  l.push(M.id==="kh6320"?"Caixa de embutir de 75 × 75 × 50 mm para cada monitor (guia rápido 6320, item 3)":"Caixa de embutir para cada monitor: não acompanha o "+M.nome+" e o guia rápido não dá a medida; confira com a placa de fixação antes de comprar");
  l.push("Cabo de rede Cat5e ou melhor, no máximo 100 m por ponto até o switch (limite da rede Ethernet)");
  l.push((HVP_FECH[P.fech]||HVP_FECH.ima).t+(P.fech==="ima"?" + fonte com bateria":""));
  const nc=hvpCams(P); if(nc) l.push(nc+" câmera"+(nc>1?"s":"")+" IP para ver no monitor");
    if(P.sensor) l.push("Sensor magnético da porta (AIN1)");
  if(P.tags.length) l.push(P.tags.length+" TAG"+(P.tags.length>1?"s":"")+" M1 (Mifare 13,56 MHz)");
  return l;
}

function renderHvp(v,b){
  const P=hvpEstado();
  leds(1,0,0,0,"Vídeo porteiro IP");
  if(S.tela==="lista"){
    const L=hvpLista();
    v.innerHTML=`<h1>Projetos salvos</h1>
      ${L.length?L.map(p=>`<div class="block"><div class="block-t">${esc(p.cliente||"Sem nome")}</div>
        <p class="porque">${esc(p.endereco||"")} ${esc(String(p.monitores.length))} monitor(es) · ${esc(p.salvoEm||"")}</p>
        <button class="chip cbtn" data-hvo="${esc(p.id)}">Abrir</button>
        <button class="chip cbtn" data-hvd="${esc(p.id)}">${S.hvpApagar===p.id?"Toque de novo para apagar":"Apagar"}</button></div>`).join("")
        :`<p class="empty">Nenhum projeto salvo ainda.</p>`}`;
    b.innerHTML=`<button class="btn" data-go="hvp:home">Voltar</button>`;
    return;
  }
  const I=hvpIPs(P), E=hvpExt(P), n=P.monitores.length;
  const campo=(id,rot,val,ph,tipo)=>`<label class="porque" for="hv_${id}" style="display:block;margin:6px 0 2px">${esc(rot)}</label>
    <input class="search" id="hv_${id}" data-hvi="${id}" value="${esc(val==null?"":val)}" placeholder="${esc(ph||"")}"${tipo?` inputmode="${tipo}"`:""} autocomplete="off">`;
  const tog=(k,t)=>`<button class="chip cbtn${P[k]?" sel":""}" data-hvt="${k}">${P[k]?"✓ ":""}${esc(t)}</button>`;
  const passos=hvpPassos(P);
  v.innerHTML=`<h1>Vídeo porteiro IP Hikvision</h1>
    <p class="porque">Monte o projeto na hora do orçamento. O app já entrega os IPs, o número de cada monitor, o tempo da fechadura, as TAGs e o roteiro de configuração. Tudo dá para fazer pela tela do monitor quando o programa do computador não abre.</p>
    <h2>Cliente</h2>
    ${campo("cliente","Nome do cliente",P.cliente,"Ex.: Condomínio Jardim")}
    ${campo("endereco","Endereço",P.endereco,"Rua, número, bairro")}
    <h2>Módulo externo</h2>
    ${HVP_EXTERNOS.map(x=>`<button class="chip cbtn${P.externo===x.id?" sel":""}" data-hve="${x.id}">${esc(x.nome)}</button>`).join(" ")}
    <p class="porque">${esc(E.d)}</p>
    ${tog("ext2","Tem um segundo módulo externo (ex.: portão)")}
    ${P.ext2?campo("ext2nome","Onde fica o segundo módulo",P.ext2nome,"Ex.: Portão"):""}
    <h2>Monitores: ${n}</h2>
    ${HVP_MONITORES.map(x=>`<button class="chip cbtn${hvpMon(P).id===x.id?" sel":""}" data-hvmon="${x.id}">${esc(x.nome)}</button>`).join(" ")}
    <p class="porque">${esc(hvpMon(P).d)}</p>
    <p class="porque">1 principal e até ${hvpMon(P).ext} extensões.</p>
    ${P.monitores.map((m,i)=>`<label class="porque" for="hv_m${i}" style="display:block;margin:6px 0 2px">${i===0?"Principal":"Extensão "+i} · IP ${esc(I.monitores[i].ip)}${I.monitores[i].ipWifi?" · Wi-Fi "+esc(I.monitores[i].ipWifi):""}</label>
      <input class="search" id="hv_m${i}" data-hvm="${i}" value="${esc(m.nome||"")}" placeholder="Cômodo (ex.: Cozinha)" autocomplete="off">`).join("")}
    <button class="chip cbtn" data-hvn="-1"${n<=1?" disabled":""}>− monitor</button>
    <button class="chip cbtn" data-hvn="1"${n>hvpMon(P).ext?" disabled":""}>+ monitor</button>
    <h2>Rede do cliente</h2>
    ${campo("rede","Faixa da rede (3 primeiros números)",P.rede,"192.168.1","decimal")}
    ${hvpRedeOk(P.rede)?"":`<p class="porque" style="color:var(--red)">Escreva três números separados por ponto, como 192.168.1.</p>`}
    ${campo("ip0","Primeiro IP livre (último número)",P.ip0,"200","numeric")}
    ${campo("gw","Gateway (roteador), se não for .1",P.gw,I.ok?P.rede+".1":"","decimal")}
    ${tog("wifi","Usar também o Wi-Fi (cada aparelho ganha um IP de Wi-Fi)")}
    ${campo("quarto","Número do quarto do monitor principal",P.quarto,"1","numeric")}
    ${campo("andar","Andar",P.andar,"1","numeric")}
    ${campo("cams","Câmeras para ver no monitor (o guia não diz o máximo: confira na ficha do monitor)",P.cams,"0","numeric")}
    <h2>Fechadura</h2>
    ${Object.keys(HVP_FECH).map(k=>`<button class="chip cbtn${P.fech===k?" sel":""}" data-hvf="${k}">${esc(HVP_FECH[k].t)}</button>`).join(" ")}
    ${campo("tempo","Tempo de porta aberta (segundos, de "+HVP_LIM.tempoMin+" a "+HVP_LIM.tempoMax+")",P.tempo,"5","numeric")}
    ${tog("sensor","Tem sensor de porta (AIN1)")}
    <button class="card" data-lgr="kv6113:${P.fech==="ima"?"fc1210t":"fe20150"}"><span class="tag t-out">⇄</span><span class="card-b">
      <span class="card-t">Conferir a ligação da fechadura</span><span class="card-s">Relé do porteiro, fonte e fechadura, borne a borne</span></span><span class="chev">›</span></button>
    <h2>TAGs: ${P.tags.length}</h2>
    ${P.tags.map((t,i)=>`<div class="block"><div class="block-t">TAG ${i+1}</div>
      <input class="search" data-hvtag="${i}:nome" value="${esc(t.nome||"")}" placeholder="Nome da pessoa" autocomplete="off" aria-label="Nome da pessoa da TAG ${i+1}">
      <input class="search" data-hvtag="${i}:num" value="${esc(t.num||"")}" placeholder="Número da TAG (se souber)" autocomplete="off" aria-label="Número da TAG ${i+1}">
      <label style="display:block;font-size:.9em;margin:.3em 0">Vale de <input class="search" type="date" data-hvtag="${i}:ini" value="${esc(t.ini||"")}" aria-label="Início da validade da TAG ${i+1}"></label>
      <label style="display:block;font-size:.9em;margin:.3em 0">até <input class="search" type="date" data-hvtag="${i}:fim" value="${esc(t.fim||"")}" aria-label="Fim da validade da TAG ${i+1}"></label>
      <input class="search" data-hvtag="${i}:hor" value="${esc(t.hor||"")}" placeholder="Horário (ex.: seg a sex, 8h às 18h). Vazio = sempre" autocomplete="off" aria-label="Horário da TAG ${i+1}">
      <button class="chip cbtn" data-hvtx="${i}">Tirar</button></div>`).join("")}
    <button class="chip cbtn" data-hvta="1">+ TAG</button>
    <h2>Extras</h2>
    ${tog("app","Atender pelo celular (Hik-Connect)")}
    ${P.app?campo("desvio","Segundos tocando antes de passar para o celular (0 a "+HVP_LIM.desvioMax+")",P.desvio,"15","numeric"):""}
    ${tog("facial","Cliente quer abrir pelo rosto")}
    ${campo("obs","Observações",P.obs,"Ex.: cabo passa pela garagem")}
    <h2>Material</h2>
    <div class="block"><p class="porque">${hvpMateriais(P).map(esc).join("<br>")}</p>
    <button class="chip cbtn" data-orcmat="hvp">R$ Levar o material para o orçamento</button>
    <button class="chip cbtn" data-relproj="hvp">✓ Relatório de entrega</button></div>
    <h2>Roteiro de configuração</h2>
    ${passos.map(s=>`<div class="block"><div class="block-t">${esc(s.t)}</div>
      ${s.itens.map((it,k)=>`<p class="porque"><b>${k+1}.</b> ${it.o?`<b>${esc(it.o)}:</b> `:""}${esc(it.p)}${hvpFonteTxt(it)?` <span style="color:var(--muted,#8992A0);font-size:13px">(${esc(hvpFonteTxt(it))})</span>`:""}</p>`).join("")}
      ${s.link?`<button class="chip cbtn" data-lgr="${esc(s.link)}">⇄ Ver a ligação borne a borne</button>`:""}</div>`).join("")}
    <div class="block warn"><div class="block-t">De onde vem</div>
      <p class="porque">${Object.keys(HVP_FONTES).map(k=>esc(k+" = "+HVP_FONTES[k])).join("<br>")}</p>
      <p class="porque">Os menus podem mudar de nome com a versão do firmware. O que está marcado como sugestão da Giba não está no manual: teste na bancada.</p></div>`;
  b.innerHTML=`<button class="btn" data-go="home:home">Início</button>
    <button class="btn" data-hvs="1">Salvar</button>
    <button class="btn" data-hvp="1">PDF</button>
    <button class="btn" data-go="hvp:lista">Salvos</button>
    <button class="btn" data-hvx="1">Novo</button>`;
}

function hvpFolha(P){
  const I=hvpIPs(P), passos=hvpPassos(P);
  return `<h1>Projeto de vídeo porteiro IP${P.cliente?" · "+esc(P.cliente):""}</h1>
    <div class="lp-sub">Giba Soluções · (48) 98476-2698 · ${esc(new Date().toLocaleDateString("pt-BR"))}${P.endereco?" · "+esc(P.endereco):""}</div>
    <h2>Material</h2><ol>${hvpMateriais(P).map(m=>`<li>${esc(m)}</li>`).join("")}</ol>
    <h2>Endereços</h2>
    <table style="border-collapse:collapse;width:100%;font-size:11pt">
      <tr><th style="text-align:left;border-bottom:1px solid #999">Aparelho</th><th style="text-align:left;border-bottom:1px solid #999">Cômodo</th><th style="text-align:left;border-bottom:1px solid #999">IP${P.wifi?" do cabo":""}</th>${P.wifi?`<th style="text-align:left;border-bottom:1px solid #999">IP do Wi-Fi</th>`:""}</tr>
      <tr><td>Módulo externo</td><td>Entrada</td><td>${esc(I.externo)}</td>${P.wifi?`<td>${esc(I.externoWifi||"—")}</td>`:""}</tr>
      ${I.monitores.map(m=>`<tr><td>${esc(m.papel)}</td><td>${esc(m.nome)}</td><td>${esc(m.ip)}</td>${P.wifi?`<td>${esc(m.ipWifi||"—")}</td>`:""}</tr>`).join("")}
      ${I.cams.map(c=>`<tr><td>${esc(c.nome)}</td><td></td><td>${esc(c.ip)}</td>${P.wifi?"<td>—</td>":""}</tr>`).join("")}
      ${I.externo2?`<tr><td>Módulo externo 2</td><td>${esc(P.ext2nome||"Portão")}</td><td>${esc(I.externo2)}</td>${P.wifi?`<td>${esc(I.externo2Wifi||"—")}</td>`:""}</tr>`:""}
      <tr><td>Roteador</td><td></td><td>${esc(I.gw)}</td></tr>
    </table>
    ${passos.map(s=>`<h2>${esc(s.t)}</h2><ol>${s.itens.map(it=>`<li>${it.o?"<b>"+esc(it.o)+":</b> ":""}${esc(it.p)}${hvpFonteTxt(it)?` <span style="color:#555;font-size:9pt">(${esc(hvpFonteTxt(it))})</span>`:""}</li>`).join("")}</ol>`).join("")}
    ${P.tags.length?`<h2>TAGs</h2><table style="border-collapse:collapse;width:100%;font-size:11pt">
      <tr><th style="text-align:left;border-bottom:1px solid #999">#</th><th style="text-align:left;border-bottom:1px solid #999">Pessoa</th><th style="text-align:left;border-bottom:1px solid #999">Número da TAG</th><th style="text-align:left;border-bottom:1px solid #999">Validade e horário</th></tr>
      ${P.tags.map((t,i)=>`<tr><td>${i+1}</td><td>${esc(t.nome||"")}</td><td>${esc(t.num||"")}</td><td>${esc(hvpValTxt(t))}</td></tr>`).join("")}</table>`:""}
    ${P.obs?`<h2>Observações</h2><p>${esc(P.obs)}</p>`:""}
    <h2>Senhas (escreva à mão)</h2>
    <p>Módulo externo: ______________ &nbsp; Monitores: ______________ &nbsp; Configuração do monitor: ______________</p>
    <div class="lp-foot">${Object.keys(HVP_FONTES).map(k=>esc(k+" = "+HVP_FONTES[k])).join(" · ")}. Os menus podem mudar de nome com o firmware. Gerado pelo Giba Alarmes.</div>`;
}

function hvpClique(e){
  const el=e.target.closest("[data-hvmon],[data-hve],[data-hvn],[data-hvf],[data-hvt],[data-hvta],[data-hvtx],[data-hvs],[data-hvp],[data-hvx],[data-hvo],[data-hvd]");
  if(!el) return;
  const d=el.dataset, P=hvpEstado();
  S.mod="hvp";
  if(d.hvmon){P.monModelo=d.hvmon; const M=hvpMon(P); if(P.monitores.length>M.ext+1) P.monitores=P.monitores.slice(0,M.ext+1);}
  else if(d.hve){P.externo=d.hve;}
  else if(d.hvn){const k=+d.hvn;
    if(k>0&&P.monitores.length<=hvpMon(P).ext) P.monitores.push({nome:""});
    if(k<0&&P.monitores.length>1) P.monitores.pop();}
  else if(d.hvf){P.fech=d.hvf;}
  else if(d.hvt){P[d.hvt]=!P[d.hvt];}
  else if(d.hvta){if(P.tags.length<HVP_LIM.cartoes) P.tags.push({nome:"",num:""});}
  else if(d.hvtx){P.tags.splice(+d.hvtx,1);}
  else if(d.hvs){const L=hvpLista().filter(x=>x.id!==P.id);
    P.salvoEm=new Date().toLocaleDateString("pt-BR"); L.unshift(JSON.parse(JSON.stringify(P))); lsSet("hvp_lista",L.slice(0,200));
    el.textContent="Salvo ✓"; hvpSalvarAtual(); return;}
  else if(d.hvp){const area=document.getElementById("lig-print");
    if(area){area.innerHTML=hvpFolha(P); const t0=document.title;
      document.title="Projeto video porteiro"+(P.cliente?" - "+P.cliente:""); imprimir(); document.title=t0;}
    return;}
  else if(d.hvx){S.hvp=hvpNovo(); S.tela="home";}
  else if(d.hvo){const p=hvpLista().find(x=>x.id===d.hvo); if(p){S.hvp=JSON.parse(JSON.stringify(p)); S.tela="home";}}
  else if(d.hvd){
    if(S.hvpApagar===d.hvd){lsSet("hvp_lista",hvpLista().filter(x=>x.id!==d.hvd)); S.hvpApagar=null;}
    else S.hvpApagar=d.hvd;
    S.tela="lista";}
  hvpSalvarAtual();
  render();
}
document.addEventListener("click",hvpClique);
document.addEventListener("change",e=>{
  const t=e.target; if(!t||!t.dataset) return;
  const d=t.dataset; if(d.hvi===undefined&&d.hvm===undefined&&d.hvtag===undefined) return;
  const P=hvpEstado();
  if(d.hvi!==undefined) P[d.hvi]=t.value.trim();
  else if(d.hvm!==undefined){const m=P.monitores[+d.hvm]; if(m) m.nome=t.value.trim();}
  else {const [i,k]=d.hvtag.split(":"); const tg=P.tags[+i]; if(tg&&["nome","num","ini","fim","hor"].includes(k)) tg[k]=t.value.trim();}
  hvpSalvarAtual(); S.mod="hvp"; render();
});
