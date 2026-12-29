
// avaliador
function refAvaliar(objId, T){
  const semCentral = T.central==="nenhuma";
  const centralSemFio = T.central==="axpro";
  // AMT 8000: sem borne de zona e sem PGM na placa; contato seco entra pelo TX 8000 e a saída é o atuador PGM 8000.
  const amt8000 = T.central==="amt8000";
  const TX8 = "Ligue o contato seco no transmissor universal TX 8000, que vira uma zona sem fio da AMT 8000 (manual da central, item 3.9). Cadastre no teclado: Enter + 61 + número da zona + Enter e acione o TX 8000.";
  const centralNaoMonit = T.central==="anm";
  const dvrSemAlarme = ["mhdx1100","mhdx3100"].includes(T.dvr);
  const dvrComAlarme = ["mhdx5000","turbohd"].includes(T.dvr);
  const semDvr = T.dvr==="nenhum";
  const semNet = T.net==="nenhuma";
  const netRuim = T.net==="instavel";

  const R = (v,t,passos,mat,avisos,alt)=>({v,t,passos:passos||[],mat:mat||[],avisos:avisos||[],alt:alt||null});

  switch(objId){

  case "o_app":
    if(semCentral) return R("troca","Precisa de uma central primeiro",
      ["Sem central de alarme não há o que ver no celular. Este objetivo depende de instalar uma central antes."],
      ["Central de alarme compatível com aplicativo"],
      ["Se o cliente quer só ver câmera no celular, isso é outro objetivo e não depende de central."]);
    if(semNet) return R("troca","Não dá sem internet no local",
      ["O aplicativo depende de a central alcançar a internet. Sem rede no local, o único caminho é comunicação por celular, com chip de dados na própria central."],
      ["Módulo de comunicação celular, se a central aceitar","Chip com plano de dados ativo"],
      ["Confirme se a central do cliente aceita módulo celular antes de prometer."]);
    if(amt8000&&T.com==="nenhuma") return R("config","A AMT 8000 já tem rede na placa",
      ["Ethernet e Wi-Fi já vêm na central: ligue no roteador ou no Wi-Fi do cliente.",
       "Para comunicação por celular, o módulo XAG 8000 (GPRS) ou XAG 8000 3G, com até 2 chips.",
       "Cadastre a central no Intelbras Guardian, dentro de uma Conta Intelbras."],
      [],["Com o Wi-Fi ligado, a bateria interna dura 8 h; com o Wi-Fi desligado, 16 h (manual rev. 09/20)."]);
    if(T.com==="nenhuma") return R("acess","Falta o módulo de comunicação",
      ["A central está funcionando só localmente. Para chegar ao aplicativo, ela precisa de um caminho de comunicação.",
       "Na JFL, os caminhos são o módulo celular MGP-04 4G ou o módulo Ethernet e Wi-Fi ME-05 WB — confira qual o modelo da central aceita.",
       "Na Intelbras AMT, a central precisa ser uma versão com Ethernet ou GPRS. Se for uma AMT sem essas letras no modelo, o caminho é troca.",
       "Depois de conectado, configure o aplicativo do cliente conforme o módulo de Configuração digital deste app."],
      ["Módulo de comunicação compatível com a central existente"],
      ["Confirme a compatibilidade do módulo com o modelo exato: a AMT 2018 E3G, por exemplo, só aceita módulo 3G."]);
    if(T.com==="gprs") return R("config","Dá, com atenção ao plano de dados",
      ["A central já tem caminho de comunicação. O que falta é configurar o acesso pelo aplicativo.",
       "Na JFL, cadastre o endereço DDNS no Active Mobile V4 do cliente. As notificações chegam nos dois primeiros celulares cadastrados.",
       "Na Intelbras, cadastre a central no Intelbras Guardian, dentro de uma Conta Intelbras.",
       "Teste armando e desarmando pelo celular antes de sair."],
      [],
      ["Comunicação por celular tem franquia. Chip sem crédito derruba o acesso remoto em silêncio — combine com o cliente quem paga e quem monitora isso.",
       "Se o cliente também quer ver câmera no mesmo lugar, isso depende do gravador, não da central."]);
    if(netRuim) return R("parcial","Dá, mas vai falhar às vezes",
      ["A central alcança a internet, então o aplicativo funciona.",
       "Com internet instável, o acesso remoto cai junto. Se a central aceitar dois caminhos, configure rede como principal e celular como reserva."],
      ["Módulo de comunicação celular como caminho reserva, se a central aceitar"],
      ["Explique ao cliente que a queda do app não significa que o alarme parou de proteger — ele continua local."]);
    return R("config","Já dá com o que tem",
      ["A central tem comunicação e há internet no local. Falta só configurar o aplicativo do cliente.",
       "Veja o módulo de Configuração digital para o passo a passo do app do fabricante."],
      [],[]);

  case "o_intrusao":
    if(semCentral) return R("troca","Precisa de central para acionar a sirene",
      ["Sem central, a detecção da câmera não tem o que acionar. O gravador sozinho manda notificação, não toca sirene."],
      ["Central de alarme com zona com fio livre"],
      ["Se o cliente aceitar só notificação no celular, veja a alternativa abaixo."]);
    if(semDvr) return R("troca","Precisa de gravador com saída de alarme",
      ["Não há gravador instalado. Ao comprar, escolha um que já tenha saída de alarme, ou preveja o acessório.",
       "Na Intelbras, a linha MHDX 1100 e 3100 não tem saída de alarme e exige o Multi-box, ligado por RS-485. O MHDX 5016 tem relé próprio.",
       "Na Hikvision, a linha DS-7200 costuma ter alarme no painel — confirme o sufixo exato do modelo."],
      ["Gravador com saída de alarme, ou gravador + Multi-box","Câmeras","Resistor de fim de linha da central"],
      ["Some o Multi-box ao orçamento antes de fechar preço, se for pela linha básica."]);
    if(centralSemFio) return R("acess","Dá pelo vínculo nativo ou por transmissor sem fio",
      ["A central é totalmente sem fio e não tem régua de bornes para receber o contato seco do gravador.",
       "Se as câmeras forem Hikvision, existe caminho melhor: vincular a câmera à zona dentro do próprio painel, o que é nativo e não usa contato nenhum.",
       ...(dvrSemAlarme?["O gravador instalado (MHDX 1100 ou 3100) não tem saída de alarme: para usar o transmissor, ele precisa antes do Multi-box, ligado pela RS-485."]:[]),
       "Se as câmeras forem de outra marca, ligue a saída de alarme do gravador (contato seco) no transmissor sem fio DS-PM1-I1-WB, que vira uma zona do AX PRO. A ficha da Hikvision dá 433 MHz, 1 entrada de alarme, até 1300 m em campo aberto e 3 pilhas CR123.",
       "O manual do transmissor não diz se a entrada é NA ou NF nem se pede resistor: ligue só contato seco e teste na bancada."],
      ["Câmera IP Hikvision, para o vínculo nativo","Transmissor DS-PM1-I1-WB, se as câmeras forem de outra marca"],
      ["Aqui a solução nativa é melhor que a improvisada. Vale considerar câmera da mesma marca do painel."]);
    if(amt8000) return R("acess","Dá pelo transmissor TX 8000",
      ["A AMT 8000 é sem fio e não tem borne de zona para receber o contato do gravador.",
       ...(dvrSemAlarme?["O gravador instalado (MHDX 1100 ou 3100) não tem saída de alarme: antes, ele precisa do Multi-box, ligado pela RS-485."]:[]),
       "Configure a detecção no gravador e vincule o evento à saída de alarme.",
       TX8,
       "Programe a zona conforme o uso: disparo só armado, ou 24 horas."],
      ["Transmissor universal TX 8000",...(dvrSemAlarme?["Multi-box","Fonte 12 V / 1 A para o Multi-box"]:[])],
      ["Só contato seco no TX 8000: nunca saída com tensão."]);
    if(dvrSemAlarme) return R("acess","Precisa do Multi-box",
      ["O gravador instalado não tem entrada nem saída de alarme embutida.",
       "O acessório Multi-box resolve: 16 entradas e 6 saídas de relé, conectado pela RS-485 do próprio gravador. Um gravador aceita até 4 unidades.",
       "O gravador precisa estar com firmware atualizado para reconhecer o acessório.",
       "Configure a detecção por região no gravador e vincule o evento à saída de alarme.",
       "Leve a saída a uma zona com fio da central, com o resistor de fim de linha exigido pelo modo de zona configurado.",
       "Atenção à polaridade: a zona espera contato fechado em repouso e a saída do gravador costuma ser aberta. No Multi-box a entrada é configurável entre NA e NF, o que resolve sem relé extra."],
      ["Multi-box","Fonte 12 V / 1 A para o Multi-box (não acompanha)","Resistor de fim de linha","Cabo para RS-485"],
      ["Nunca jumpeie a zona para calar erro de polaridade — isso anula a proteção daquela zona.",
       "Detecção por vídeo em área externa com vegetação gera muito alarme falso. Ajuste região e sensibilidade com calma."]);
    if(dvrComAlarme) return R("config","Dá com o que tem, só configurar",
      ["O gravador já tem saída de alarme própria.",
       "Configure a região de detecção e vincule o evento à saída de alarme.",
       "Leve a saída a uma zona com fio da central, com o resistor correto para o modo de zona.",
       "Confira a polaridade: se o gravador só oferece saída normalmente aberta e a zona espera fechada, use um relé para inverter.",
       "Programe a zona conforme o uso: instantânea para disparo imediato, ou 24 horas se deve disparar mesmo desarmado."],
      ["Resistor de fim de linha","Relé de 12 V, se a polaridade não bater"],
      ["Teste provocando movimento na região configurada e confirmando que a sirene toca."]);
    return R("acess","Confirme se o gravador tem saída de alarme",
      ["O modelo do gravador não foi identificado. O caminho depende disso.",
       "Procure no painel traseiro por bornes marcados ALARM IN e ALARM OUT, ou por conectores NO/NC/COM.",
       "Se existirem, é só configurar. Se não existirem, é preciso um expansor de alarme compatível com aquele gravador."],
      ["Expansor de alarme, se o gravador não tiver saída"],
      ["Anote o modelo exato do gravador e confirme na ficha antes de orçar."]);

  case "o_monit":
    if(semCentral) return R("troca","Precisa de central monitorável",
      ["Monitoramento profissional exige central que reporte em protocolo para a empresa de monitoramento."],
      ["Central monitorada com caminho de comunicação"],[]);
    if(centralNaoMonit) return R("troca","Esta central não serve para monitoramento",
      ["A linha ANM é de centrais não monitoradas. Ela aciona a sirene e notifica o aplicativo do cliente, mas não reporta em protocolo para uma central de monitoramento 24 horas.",
       "Não há acessório que resolva isso: é característica da linha.",
       "Para monitoramento, o caminho é trocar por uma central monitorada — AMT na Intelbras, linha Active na JFL, ou AX PRO na Hikvision."],
      ["Central monitorada em substituição"],
      ["Esta é a incompatibilidade mais séria de todas. Não venda contrato de monitoramento com central ANM."]);
    if(semNet && T.com!=="gprs") return R("acess","Falta caminho de comunicação",
      ["Sem internet e sem comunicação celular, a central não tem como reportar.",
       "O caminho é módulo de comunicação celular com chip de dados."],
      ["Módulo celular compatível com a central","Chip com plano de dados"],
      ["Teste o sinal da operadora no ponto exato onde a central está instalada, antes de fechar."]);
    if(amt8000&&T.com==="nenhuma") return R("config","A AMT 8000 já tem rede: falta configurar",
      ["A central reporta em Contact-ID pela Ethernet ou pelo Wi-Fi da placa.",
       "Para caminho reserva, módulo XAG 8000 (GPRS) ou XAG 8000 3G com até 2 chips, ou linha telefônica com o FXO 8000."],
      ["Módulo XAG 8000 ou XAG 8000 3G, para o caminho reserva"],
      ["Confirme qual protocolo e qual caminho a monitoradora do cliente aceita."]);
    if(T.com==="nenhuma") return R("acess","Falta o módulo de comunicação",
      ["A central é monitorável, mas está sem caminho para reportar.",
       "Na JFL, módulo celular MGP-04 4G ou módulo Ethernet e Wi-Fi ME-05 WB.",
       "Confirme a compatibilidade com o modelo exato da central."],
      ["Módulo de comunicação compatível"],
      ["Confirme também qual protocolo a monitoradora do cliente aceita."]);
    return R("config","Dá com o que tem",
      ["A central é monitorável e tem caminho de comunicação. Falta contratar e configurar os destinos.",
       "Configure dois destinos quando a central permitir — é o que dá redundância real.",
       "Ative o teste periódico de comunicação, para a monitoradora saber se a central caiu.",
       "Force um evento de teste e confirme com a monitoradora que chegou. O LED da central não prova que o outro lado recebeu."],
      [],
      ["Chip sem crédito ou franquia estourada derruba o monitoramento sem ninguém perceber. Combine quem acompanha isso."]);

  case "o_camsensor":
    if(semDvr) return R("troca","Precisa de gravador ou câmera compatível",
      ["Não há gravador instalado para receber o comando de gravação."],
      ["Gravador e câmeras"],[]);
    if(T.central==="axpro") return R("config","Nativo, é só vincular",
      ["No AX PRO, cada zona pode ter uma câmera de rede associada dentro do próprio painel.",
       "Faça o vínculo pelo Hik-Partner Pro. O disparo passa a chegar já com imagem, e o e-mail de alarme sai com vídeo anexado.",
       "Em Panel Fault Check, marque a opção de desconexão de câmera IP, para o sistema avisar se a câmera cair."],
      [],
      ["Vale só para câmeras compatíveis da própria marca."]);
    if(T.central==="amt"||T.central==="anm"||amt8000) return R("config","Dá pelo Intelbras Guardian",
      ["O Guardian tem Regras de Associação: o sensor é associado a uma câmera do mesmo ambiente.",
       "Antes de criar a regra, configure o Main Stream do menu Encoder do gravador ou da câmera para gravação em modo Regular. Sem isso a gravação pode não sair como esperado.",
       "Crie a regra dentro do app e teste abrindo o sensor de propósito.",
       "Confirme que a notificação chegou com a imagem da câmera certa."],
      [],
      ["O próprio manual do Guardian avisa que a integração pode ter limitação por hardware ou software. Teste antes de prometer.",
       "O Guardian não aceita login simultâneo: ao entrar na conta do cliente, ele é desconectado. Avise antes."]);
    if(T.central==="jfl") return R("parcial","Na JFL isso não é função de app",
      ["A JFL não tem, dentro do Active Mobile, uma regra de associação entre sensor e câmera como a Intelbras tem.",
       "O caminho equivalente é físico: programe uma PGM da central para o evento de disparo e leve esse comando à entrada de alarme do gravador.",
       "Assim o disparo do alarme inicia a gravação, aciona preset de PTZ ou dispara envio de e-mail com foto, conforme o gravador permitir.",
       "Se o gravador não tiver entrada de alarme, isso exige o Multi-box."],
      ["Multi-box, se o gravador não tiver entrada de alarme","Relé, se a PGM não acionar diretamente"],
      ["A PGM é saída de comando de baixa corrente. Confirme a corrente exigida pela entrada do gravador."]);
    return R("acess","Depende do caminho escolhido",
      ["Com central de outra marca, o caminho é a PGM da central acionando a entrada de alarme do gravador.",
       "Confirme se a central tem PGM programável por evento de disparo e se o gravador tem entrada de alarme."],
      ["Relé","Expansor de alarme, se necessário"],[]);

  case "o_cerca":
    if(T.cerca==="nao") return R("troca","Precisa instalar a cerca primeiro",
      ["Não há eletrificador instalado."],["Eletrificador com saída de contato seco"],[]);
    if(semCentral) return R("troca","Precisa de central",
      ["O eletrificador precisa de uma zona para acionar."],["Central com zona com fio"],[]);
    if(centralSemFio) return R("acess","Dá com o transmissor sem fio DS-PM1-I1-WB",
      ["A central é sem fio e não tem borne de zona para o contato do eletrificador.",
       "Ligue a saída de disparo do eletrificador (contato seco) na entrada de zona do transmissor DS-PM1-I1-WB. Ele manda o disparo sem fio para o AX PRO, que trata como zona. A ligação está em Ligar dois aparelhos.",
       "O transmissor é de 433 MHz: confira se a central é da mesma frequência. A ficha dá até 1300 m em campo aberto e 3 pilhas CR123.",
       "Outra saída: o contato magnético DS-PDMC-EG2-WB(B) tem entrada com fio NF ou NA (ficha de 11/11/2025). Dá para ligar ali a saída da cerca e usar o próprio contato numa porta.",
       "Em muitos casos sai mais barato e confiável usar uma central com fio para o perímetro e deixar o AX PRO na área interna."],
      ["Transmissor sem fio DS-PM1-I1-WB"],
      ["O manual do transmissor não diz se a entrada é NA ou NF nem se pede resistor: ligue só contato seco e teste na bancada antes de vender."]);
    if(amt8000) return R("acess","Dá com o transmissor TX 8000",
      ["A AMT 8000 é sem fio e não tem borne de zona para o contato do eletrificador.",
       TX8,
       "Programe a zona como 24 horas, para a cerca avisar mesmo com o alarme desarmado.",
       "Teste a comunicação do TX 8000 no ponto do eletrificador antes de fixar. A ligação está em Ligar dois aparelhos."],
      ["Transmissor universal TX 8000"],
      ["Confirme que a saída do eletrificador é contato seco: nunca ligue saída com tensão no TX 8000."]);
    if(T.cerca==="nao_sei") return R("acess","Confirme se a saída é contato seco",
      ["Antes de ligar, confirme no manual do eletrificador que a saída de disparo é contato seco.",
       "O manual do ECR-18 é explícito: nunca ligar saída com nível de tensão nas zonas da central — isso danifica a zona.",
       "Se for contato seco, ligue numa zona com o resistor de fim de linha correto e interligue os negativos.",
       "Considere programar a zona como 24 horas, para disparar mesmo com o sistema desarmado."],
      ["Resistor de fim de linha"],
      ["Se a saída não for contato seco, o eletrificador precisa ser trocado ou é preciso um relé isolando os dois."]);
    return R("config","Dá com o que tem",
      ["O eletrificador tem contato seco e a central tem zona com fio.",
       "Ligue a saída de disparo numa zona, com o resistor correto junto do eletrificador — não na régua da central.",
       "Interligue o negativo do eletrificador ao negativo da central.",
       "Na JFL, use a partição dedicada de eletrificador, que permite armar a cerca de forma independente pelo teclado.",
       "Para armar a cerca junto com o alarme, ligue uma PGM da central na entrada de arme do eletrificador."],
      ["Resistor de fim de linha","Relé, se a PGM não acionar diretamente"],
      ["A fiação de sinal não pode passar junto com os cabos de alta tensão da cerca."]);

  case "o_vpalarme":
    if(T.vp==="nenhum") return R("troca","Não há vídeo porteiro instalado",
      ["Este objetivo depende de um vídeo porteiro com saída de violação."],
      ["Vídeo porteiro com saída DVR/Alarme, como o Intelbras IV 7010"],[]);
    if(T.vp==="iphik") return R("parcial","No IP a lógica é outra",
      ["O módulo externo IP não tem a saída DVR/Alarme dos modelos analógicos. Ele tem terminais próprios de fechadura, contato de porta e botoeira.",
       "Se o painel também for Hikvision, os dois convivem no mesmo Hik-Connect, mas isso é convivência de aplicativo, não vínculo elétrico de zona.",
       "Para gerar zona a partir da violação, falta uma saída de contato no porteiro: o manual do DS-KV6113 só traz o relé da fechadura, sem saída de alarme separada. Com painel AX PRO, a entrada existiria (transmissor DS-PM1-I1-WB), mas não há o que ligar nela."],
      [],["Não prometa que a violação do porteiro IP dispara o alarme. O que dá para entregar com certeza é a chamada no app do porteiro."]);
    if(centralSemFio) return R("acess","Precisa do transmissor sem fio DS-PM1-I1-WB",
      ["O painel não tem borne de zona. Se o vídeo porteiro tiver a saída de violação, ligue essa saída na entrada de zona do transmissor DS-PM1-I1-WB, que manda o aviso sem fio para o AX PRO.",
       "Confirme antes que a saída do vídeo porteiro é contato seco."],
      ["Transmissor sem fio DS-PM1-I1-WB"],
      ["O manual do transmissor não diz se a entrada é NA ou NF nem se pede resistor: teste na bancada."]);
    if(amt8000) return R("acess","Dá com o transmissor TX 8000",
      ["A AMT 8000 não tem borne de zona.",
       T.vp==="iv7010"?"No IV 7010 HS / HF / HF HD, coloque as chaves 3 e 4 da S2 em On para a função alarme (manual do IV 7010 HS, item 7.15).":"Confirme antes se este vídeo porteiro tem saída DVR/Alarme em contato seco; não é recurso de todos.",
       "Leve a saída do porteiro ao TX 8000. "+TX8,
       "Programe a zona como 24 horas, para a violação disparar com o alarme desarmado."],
      ["Transmissor universal TX 8000"],
      ["A mesma saída do porteiro serve só para uma função: DVR ou alarme."]);
    if(T.vp==="analog") return R("acess","Confirme se este modelo tem a saída",
      ["A saída DVR/Alarme é confirmada no Intelbras IV 7010 HS, HF e HF HD. Não é recurso de todo vídeo porteiro.",
       "Procure no módulo externo por uma saída identificada como DVR/Alarme e por um conjunto de chaves de configuração.",
       "Se existir, coloque as chaves 3 e 4 em On para a função alarme e leve o contato a uma zona.",
       "Se não existir, o vídeo porteiro precisa ser trocado para se ter essa integração."],
      ["Resistor de fim de linha"],
      ["Não assuma que outro modelo tem o mesmo recurso."]);
    return R("config","Dá com o que tem",
      ["O IV 7010 tem a saída DVR/Alarme, acionada pelo sensor de violação da tampa.",
       "Coloque as chaves 3 e 4 da S2 em On, e mantenha as chaves 1 e 2 em Off.",
       "Leve o contato a uma zona com fio, com o resistor correto.",
       "Programe a zona como 24 horas, para disparar mesmo com o sistema desarmado.",
       "O alarme de violação só é acionado 5 minutos após fechar a tampa — durante a instalação ele não dispara, e isso não é defeito."],
      ["Resistor de fim de linha"],
      ["Escolher a função alarme significa abrir mão de usar aquela mesma saída para acionar o gravador. As duas se excluem.",
       "Avise o cliente que a zona vai disparar se ele abrir a tampa para manutenção."]);

  case "o_audio":
    if(semDvr && T.vp==="nenhum") return R("troca","Falta equipamento que faça áudio",
      ["A central de alarme não faz áudio bidirecional. Quem faz é o gravador com entrada e saída de áudio, o vídeo porteiro, ou câmera IP com alto-falante."],
      ["Gravador com áudio, ou câmera IP com áudio bidirecional, ou vídeo porteiro viva-voz"],[]);
    if(semNet) return R("nao","Sem internet não há áudio remoto",
      ["Falar no local pelo celular depende de conexão. Sem internet, resta o áudio local do vídeo porteiro."],
      ["Link de internet no local"],[]);
    if(T.vp==="iv7010"||T.vp==="analog") return R("parcial","O vídeo porteiro cobre o portão",
      ["O vídeo porteiro viva-voz já resolve a comunicação no ponto do portão.",
       "Para falar dentro do imóvel pelo celular, é preciso gravador com áudio ou câmera IP com alto-falante.",
       "Na linha MHDX 1100 há 1 entrada e 1 saída de áudio RCA. Nos modelos 1108 e 1116 há mais canais de áudio via IP."],
      ["Microfone de CFTV alimentado","Câmera IP com áudio bidirecional"],
      ["Áudio ambiente tem implicação legal. Sinalize a captação no local e alinhe com o cliente."]);
    return R("acess","Dá pelo gravador ou por câmera com áudio",
      ["Na linha MHDX 1100, use a entrada e a saída de áudio RCA, com microfone alimentado à parte.",
       "Alternativa mais simples: câmera IP com áudio bidirecional, que leva tudo pela rede sem ocupar as entradas RCA.",
       "Confirme que o modelo de câmera escolhido tem alto-falante — nem todos têm."],
      ["Microfone de CFTV alimentado, ou câmera IP com áudio bidirecional"],
      ["Some o consumo do microfone ao dimensionamento da fonte.",
       "Sinalize a captação de áudio no local."]);

  case "o_camalarme":
    if(semNet) return R("parcial","Funciona local, mas não avisa",
      ["A câmera com dissuasão ativa acende a luz de alerta e toca o aviso sonoro sem depender de internet — isso continua funcionando.",
       "O que não funciona sem internet é a notificação no celular e o áudio bidirecional. O cliente só descobre o evento ao rever a gravação.",
       "Se a proteção precisa avisar alguém, é preciso resolver a internet ou usar central com comunicação celular."],
      ["Câmera com luz de alerta e aviso sonoro","Link de internet, para as notificações"],
      ["Deixe claro ao cliente o que ele perde sem internet: ele perde o aviso, não a dissuasão."]);
    if(semCentral) return R("config","É exatamente o caso desta câmera",
      ["Sem central instalada, a câmera com dissuasão ativa resolve boa parte do problema sozinha.",
       "Configure a proteção de perímetro: cruzamento de linha ou detecção de intrusão, conforme o formato da área.",
       "Ative a classificação de pessoa e veículo — é o que evita alarme falso com animal, folha e chuva.",
       "Vincule o evento à luz de alerta, ao aviso sonoro e à notificação com imagem.",
       "Teste andando na área protegida e confirme que a luz acende, o som toca e a notificação chega."],
      ["Câmera com luz de alerta e aviso sonoro, como a DS-2CD2346G2-ISU/SL","Switch PoE ou fonte 12 Vdc"],
      ["Isto não substitui central de alarme: não tem bateria própria, não arma por teclado e não reporta para monitoradora.",
       "Na queda de energia, a câmera para. Preveja no-break se a continuidade importa."]);
    if(centralSemFio||amt8000) return R("config","Dá, e ainda soma com a central sem fio",
      ["A câmera faz a dissuasão sozinha e, se quiser, ainda aciona a central pela saída de alarme.",
       "Configure a detecção de perímetro com classificação de pessoa e veículo e vincule à luz de alerta e ao aviso sonoro.",
       centralSemFio?"Com AX PRO e câmera Hikvision, prefira vincular a câmera à zona dentro do painel. Para câmera de outra marca, a saída de alarme vai no transmissor sem fio DS-PM1-I1-WB.":TX8,
       "Confirme antes se a saída da câmera é contato seco."],
      [centralSemFio?"Transmissor DS-PM1-I1-WB, se a câmera for de outra marca":"Transmissor universal TX 8000","Câmera com luz de alerta e aviso sonoro"],
      ["A central sem fio não tem zona com fio: o resistor de fim de linha não se aplica aqui."]);
    return R("config","Dá, e ainda soma com a central",
      ["A câmera faz a dissuasão sozinha e, se quiser, ainda aciona a central pela saída de alarme.",
       "Configure a detecção de perímetro com classificação de pessoa e veículo.",
       "Vincule o evento à luz de alerta e ao aviso sonoro.",
       "Se quiser que a sirene da central também toque, leve a saída de alarme da câmera a uma zona com fio, com resistor.",
       "Confirme antes se a saída da câmera é contato seco. Em alguns modelos Intelbras o manual avisa que não é, e exige relé."],
      ["Câmera com luz de alerta e aviso sonoro","Resistor de fim de linha","Relé, se a saída não for contato seco"],
      ["As duas coisas acontecem juntas: a câmera espanta e a central dispara."]);

  case "o_campainha":
    if(T.vp!=="nenhum") return R("parcial","Já existe vídeo porteiro no local",
      ["O cliente já tem vídeo porteiro instalado, que faz esse papel de forma mais completa: campainha que toca dentro de casa e botão físico de abrir.",
       "Montar a campainha por câmera aqui só faz sentido para um segundo portão, ou se o vídeo porteiro atual não atende pelo celular."],
      [],
      ["Antes de somar equipamento, confirme se o vídeo porteiro existente já resolve o que o cliente quer."]);
    if(semNet) return R("nao","Sem internet não há como atender pelo celular",
      ["Toda a lógica depende de a notificação chegar ao celular. Sem internet no local, não funciona.",
       "Neste caso, o caminho é vídeo porteiro convencional, com monitor interno, que funciona sem rede."],
      ["Vídeo porteiro com monitor interno"],[]);
    return R("acess","Dá, com câmera que tenha entrada de alarme",
      ["Use uma câmera com entrada de alarme e áudio bidirecional, instalada no portão.",
       "Ligue uma botoeira comum na entrada de alarme da câmera. Na Intelbras VIP E6400, por exemplo, são os pinos ALARM_IN1 e ALARM_GND, configuráveis como normalmente aberto.",
       "No menu de eventos, vincule o acionamento da entrada à notificação por aplicativo com captura de imagem.",
       "O cliente recebe o aviso com a foto e abre o áudio pelo app para conversar.",
       "Para liberar a fechadura, use a saída de alarme acionando um relé, com fonte própria para a fechadura — a saída não alimenta fechadura diretamente."],
      ["Câmera com entrada de alarme e áudio bidirecional","Botoeira","Relé e fonte, se for abrir fechadura"],
      ["Isto não é vídeo porteiro. Não há campainha tocando dentro de casa: é notificação de celular. Se o celular estiver no silencioso ou sem internet, ninguém atende.",
       "O visitante pode desistir enquanto o cliente abre o aplicativo. Alinhe a expectativa antes de vender."]);

  case "o_portao":
    if(semCentral) return R("troca","Precisa de central com PGM, ou de módulo próprio",
      ["Sem central, o caminho é um módulo de automação do próprio automatizador do portão."],
      ["Módulo Wi-Fi do automatizador, ou central com PGM"],[]);
    if(centralNaoMonit) return R("acess","Dá, mas a PGM é muito fraca",
      ["A PGM da ANM 24 Net entrega 13 Vdc e apenas 50 mA. Ela não aciona nada diretamente.",
       "É obrigatório um relé, e a bobina precisa consumir menos que 50 mA — muitos relés comuns de 12 V passam de 30 mA, então sobra pouca margem.",
       "Ligue o contato do relé em paralelo com a botoeira do automatizador."],
      ["Relé de 12 V com bobina de baixo consumo"],
      ["Confirme o consumo da bobina antes de comprar o relé."]);
    if(centralSemFio) return R("acess","Precisa do relé sem fio DS-PM1-O1L-WB",
      ["O AX PRO não tem régua de PGM. A automação é feita pelo relé sem fio DS-PM1-O1L-WB, com regra criada no aplicativo.",
       "Pela ficha da Hikvision: 1 contato NO/NC de até 36 Vcc e 5 A, alimentado com 7 a 24 Vcc, 433 MHz. Use modo pulso e ligue o contato em paralelo com a botoeira do automatizador.",
       "A ligação com a central do portão está em Ligar dois aparelhos."],
      ["Relé sem fio DS-PM1-O1L-WB","Fonte de 7 a 24 Vcc para o relé"],
      ["O relé e a central têm que ser da mesma frequência (433 MHz)."]);
    if(amt8000) return R("acess","Precisa do atuador sem fio PGM 8000",
      ["A AMT 8000 não tem PGM na placa. A automação é feita pelo atuador sem fio PGM 8000.",
       "Pelo manual do PGM 8000 (02-25): relé de 10 A em 125 ou 250 Vac, alimentação de 100 a 240 Vac ou 12 a 24 Vdc (a fonte não acompanha), até 1.000 m da central em campo aberto.",
       "Use o contato em paralelo com a botoeira da central do portão. A ligação está em Ligar dois aparelhos."],
      ["Atuador sem fio PGM 8000","Alimentação para o atuador no local"],
      ["O manual não dá a corrente do contato em corrente contínua: para carga de 12 V, use o atuador só como comando."]);
    return R("acess","Dá pela PGM, com relé",
      ["Programe uma PGM da central para acionamento remoto.",
       "Na Intelbras AMT, o comando é ENTER + 50 + número da PGM + modo + evento + ENTER. Use modo de pulso para portão.",
       "A PGM é saída de comando, de baixa corrente. Ligue-a à bobina de um relé, e leve o contato do relé em paralelo com a botoeira do automatizador.",
       "Nunca ligue o motor direto na PGM.",
       "Alternativa que dispensa a central: vários automatizadores têm módulo Wi-Fi próprio que conecta na placa e cria um app separado só do portão."],
      ["Relé de 12 V","Cabo até o automatizador"],
      ["Se o cliente quer só abrir o portão, o módulo Wi-Fi do próprio automatizador costuma ser mais simples e mais barato que passar cabo até a central."]);
  }
  return R("acess","Objetivo não avaliado",[ "Não há regra cadastrada para este objetivo." ],[],[]);
}
