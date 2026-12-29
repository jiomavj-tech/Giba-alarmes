
// ═══ LIGAR DOIS APARELHOS ═══
// Cada aparelho tem bornes de SAÍDA (o que ele comanda) e de ENTRADA (o que ele recebe).
// Só entram aqui valores tirados do manual ou datasheet oficial citado em "fonte".
// Quando o manual não informa um valor, o campo fica null e o app avisa.
//
// Tipos de SAÍDA
//   rele   = contato seco de relé (COM, NA, NF). v/i = limite do contato (null = o manual não informa)
//   neg    = saída chaveada no negativo (PGM de transistor). v/i = limite. Não é contato seco.
//   tensao = saída que entrega energia. v/i = o que ela fornece.
// Tipos de ENTRADA
//   zona     = zona de alarme: recebe contato seco NA ou NF, com o resistor que a central pede
//   contato  = entrada que espera um contato seco fechar (botoeira, sensor de porta, botão)
//   liga     = entrada de comando que liga quando é fechada no negativo do próprio aparelho
//   carga    = consome energia (fechadura). v/i = o que ela consome. failsafe = trava com energia
// info: true = borne só para sensor, aparece na ficha mas não entra nas combinações
// doc: tipos do outro lado que o PRÓPRIO manual descreve para aquele borne.
const LIG_TIPOS={
 central:{t:"Centrais de alarme",n:"Central"},
 cerca:{t:"Eletrificadores de cerca",n:"Eletrificador"},
 porteiro:{t:"Vídeo porteiros",n:"Vídeo porteiro"},
 acesso:{t:"Controles de acesso",n:"Controle de acesso"},
 portao:{t:"Centrais de portão",n:"Central de portão"},
 fonte:{t:"Fontes de fechadura",n:"Fonte"},
 fechadura:{t:"Fechaduras",n:"Fechadura"},
 camera:{t:"Câmeras com alarme",n:"Câmera"},
 modulo:{t:"Módulos de relé",n:"Módulo"}
};

const APARELHOS=[
{id:"amt2018eg", tipo:"central", marca:"Intelbras", nome:"AMT 2018 E / EG / 2118 EG",
 aux:{v:14.5,i:1.2},
 fonte:"Manual AMT 2018 E, 2018 EG, 2118 EG e 2018 E3G (rev. 03-26), itens 4.2, 4.9 e 4.10; datasheet AMT 2018 E (01-23)",
 saidas:[
  {id:"pgm",nome:"PGM 1 ou PGM 2",tipo:"neg",v:13,i:0.05,doc:["carga"],releDoc:true,
   quando:"a PGM aciona (pelo evento programado, pelo teclado ou pelo app)",
   obs:"Modos do item 4.10: liga/desliga, pulso de 1 a 8 s ou tempo de sirene. O equipamento vai com o + no AUX+ e o − na PGM. Acima de 13 V ou 50 mA, o manual manda usar relé (figura B: relé de 12 V / 10 A)."}],
 entradas:[
  {id:"zona",nome:"Zona com fio",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona (dispara ou só registra, conforme o tipo de zona)",
   obs:"Resistor de fim de linha 2K2 (incluso); zona dupla com 2K2 e 3K9. Fiação até 40 Ω por zona (datasheet)."}]},

{id:"anm24", tipo:"central", marca:"Intelbras", nome:"ANM 24 Net (não monitorada)",
 aux:{v:14.5,i:0.5},
 fonte:"Manual ANM 24 Net (Intelbras, 01-22), itens 1, 5.5 e 5.6, do Drive da Giba",
 saidas:[
  {id:"pgm",nome:"PGM",tipo:"neg",v:13,i:0.05,doc:["carga"],releDoc:true,
   quando:"a PGM aciona (liga/desliga, pulso, temporizada ou espelho de sirene)",
   obs:"13 Vdc / 50 mA. O − do aparelho vai na PGM e o + no AUX+. Acima disso, o manual manda usar relé."}],
 entradas:[
  {id:"zona",nome:"Zona com fio (01 a 04)",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona",
   obs:"4 zonas com fio (01 a 04); as zonas 05 a 24 são sem fio. Central não monitorada: não reporta para empresa de monitoramento."}]},

{id:"amt4010", tipo:"central", marca:"Intelbras", nome:"AMT 4010 Smart / Smart Net",
 aux:{v:14.5,i:1.2},
 fonte:"Guia unificado AMT 4010 SmartNet (01/26) e datasheet AMT 4010 SMART NET (02/19)",
 saidas:[
  {id:"pgm",nome:"PGM da placa (1, 2 ou 3)",tipo:"neg",v:null,i:0.05,doc:[],
   quando:"a PGM aciona (pelo evento programado, pelo teclado ou pelo app)",
   obs:"3 saídas de 50 mA chaveadas no negativo. Para mais PGMs, use o expansor de PGM XEP no barramento."}],
 entradas:[
  {id:"zona",nome:"Zona com fio",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona",
   obs:"Resistores: alta 3K9, baixa 2K2, fim de linha 2K2. Cabeamento até 100 Ω por zona."}]},

{id:"amt8000", tipo:"central", marca:"Intelbras", nome:"AMT 8000 (sem fio)",
 aux:null,
 fonte:"Manual AMT 8000 (rev. 09/20), itens 3.9 (TX 8000) e 6.2 (cadastro), e manual do atuador PGM 8000 (Intelbras, 02-25), itens 2, 4, 6 e 7",
 saidas:[
  {id:"pgm8000",nome:"Atuador sem fio PGM 8000",tipo:"rele",v:null,i:null,doc:["carga"],
   quando:"o atuador PGM 8000 aciona (evento, teclado ou app)",
   obs:"Pelo manual do PGM 8000 (02-25): relé de 10 A em 125 ou 250 Vac, alimentação de 100 a 240 Vac ou 12 a 24 Vdc (fonte não acompanha), até 1.000 m da central em campo aberto, até 16 atuadores. Cadastro pelo teclado da AMT 8000: Enter + 623 + número do atuador (01 a 16) + Enter e acione o atuador (manual da central, item 6.2). O manual não dá a corrente do contato em corrente contínua: para fechadura ou carga de 12 V, aqui ele entra só como comando. Na falta de energia a saída desliga; a bateria CR2032 só mantém a comunicação. Eventos: senha, arme, desarme, pânico, incêndio, abertura da zona 1, controle remoto, horário e outros."}],
 entradas:[
  {id:"tx8000",nome:"Transmissor universal TX 8000",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento como se fosse um sensor sem fio",
   resistor:"O manual da AMT 8000 (item 3.9) fala só de contato seco NA ou NF no TX 8000, sem resistor de fim de linha: ligue o contato direto e teste na bancada antes de fixar.",
   obs:"A AMT 8000 não tem borne de zona. O contato seco (NA ou NF) entra no TX 8000, que transmite para a central: bateria CR2450, 915 a 928 MHz, até 600 m em campo aberto, com tamper. Cadastro pelo teclado: Enter + 61 + número da zona (01 a 64) + Enter e acione o TX 8000 (item 6.2). LED verde: comunicação normal; laranja: parcial; vermelho: sem comunicação."}]},

{id:"active20", tipo:"central", marca:"JFL", nome:"Active 20 Ultra / 20 GPRS",
 aux:{v:null,i:0.85},
 fonte:"Manual resumido JFL Active 20 Ultra e Active 20 GPRS (v2.2, rev. 07); manual Active 20 Ultra (rev. 01, 12/01/2026)",
 saidas:[
  {id:"pgm",nome:"PGM da placa (relé)",tipo:"rele",v:30,i:1,ac:"0,5 A em 127 Vca",doc:[],
   quando:"a PGM aciona (pelo evento programado, pelo teclado ou pelo app)",
   obs:"Contato de relé: 1 A / 30 Vdc ou 0,5 A / 127 Vca. Expansível até 4 PGMs."}],
 entradas:[
  {id:"zona",nome:"Zona com fio",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona",
   obs:"Resistor 2K2 nas zonas 1 a 9 e 3K3 nas zonas 11 a 19. Uso do resistor conforme o endereço 804."}]},

{id:"active32", tipo:"central", marca:"JFL", nome:"Active 32 Duo (família Active)",
 aux:{v:null,i:0.8},
 fonte:"Manual JFL família Active (Active 8, 20, 20 Ethernet e 32 Duo), itens 2.15, 16 e 19",
 saidas:[
  {id:"pgm",nome:"PGM da placa (relé)",tipo:"rele",v:12,i:3,ac:"2 A em 127 a 220 Vca",doc:[],
   quando:"a PGM aciona (pelo evento programado, pelo teclado ou pelo app)",
   obs:"Contato de relé: 3 A / 12 Vcc ou 2 A / 127 a 220 Vca."}],
 entradas:[
  {id:"zona",nome:"Zona com fio",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona",
   obs:"Resistor 2K2 nas zonas 1 a 9 e 3K3 nas zonas 11 a 19 (endereço 804)."}]},

{id:"gennocloud", tipo:"central", marca:"Genno (Nice)", nome:"Cloud Alarm 6 / 10",
 aux:{v:12,i:1},
 fonte:"Manual de instalação Genno Cloud Alarm (Nice, 30005761)",
 saidas:[
  {id:"sir",nome:"Saída de sirene sem o jumper SIRENE (CM, NF, SIR)",tipo:"rele",v:null,i:null,doc:[],papel:"status",
   quando:"a central dispara (é a saída de sirene)",
   obs:"Com o jumper SIRENE a saída dá 12 Vcc. Sem o jumper, o relé vira contato seco: CM comum, NF e SIR como NA. O manual não informa a corrente do contato."}],
 entradas:[
  {id:"zona",nome:"Zona com fio",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona",
   obs:"Zona dupla: 1K nas zonas 1 a 5 e 2K2 nas zonas 6 a 10, em série com cada sensor."}]},

{id:"superia", tipo:"central", marca:"CS Comunicação e Segurança", nome:"Supéria 4000 (D2 a D8)",
 aux:{v:13.8,i:0.6},
 fonte:"Manual de referência e instalação Supéria 4000 modelos D2, D3, D4, D6 e D8 (CS, doc. 02.009.008.004.08), do Drive da Giba",
 saidas:[
  {id:"pgm",nome:"PGM",tipo:"neg",v:13.8,i:0.05,doc:[],releDoc:true,
   quando:"a PGM aciona (segue o controle, o arme, o pânico, a sirene ou o chime, conforme o Prog 5 0)",
   obs:"Saída de 50 mA. No desenho do manual a bobina do relé vai entre a PGM e o + da saída auxiliar. Modo pulso ou retenção (Prog 5 1), pulso de 1 a 255 s ou min (Prog 5 2 e 5 3)."}],
 entradas:[
  {id:"zona",nome:"Zona com fio (Z1 a Z4)",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona",
   obs:"Resistor de fim de linha de 2K2 (incluso) em série com o fio da zona, dentro ou perto do sensor. Zona sem uso: 2K2 entre a zona e o negativo."},
  {id:"lig",nome:"LIG (borne ARME)",tipo:"liga",doc:["rele"],
   modo:"Escolha o modo do borne no Prog 6 5: pulso (cada fechamento arma ou desarma) ou retenção (fica armada enquanto o contato estiver fechado). Programe a saída que comanda do mesmo jeito.",
   efeito:"a central arma e desarma (ou dispara pânico, se o borne for programado assim)",
   obs:"No desenho do manual, uma chave entre LIG e o negativo. Função do borne no Prog 6 4 (arma-desarma total ou pânico) e modo no Prog 6 5 (pulso ou retenção). Capacidade da auxiliar: 450 mA no D2 e 600 mA nos demais."}]},

{id:"ecr18", tipo:"cerca", marca:"JFL", nome:"ECR-18 Plus / 18i Plus",
 aux:{v:14,i:0.3}, negComum:true,
 fonte:"Manual do usuário JFL ECR-18 Plus e 18i Plus (versão do Drive da Giba), itens da placa, 5.4.7, 7.2 e 7.3",
 saidas:[
  {id:"disp",nome:"Saída DISP (disparo)",tipo:"rele",nf:true,v:null,i:null,doc:["zona"],
   quando:"a cerca dispara",
   obs:"Contato seco, normalmente fechado. Na central monitorável, use os resistores de fim de linha que acompanham a central (item 7.2). O manual manda nunca ligar saída com tensão nas zonas da central."},
  {id:"arme",nome:"Saída ARME (status)",tipo:"rele",v:null,i:null,doc:["zona"],estado:"arme",
   quando:"a cerca é armada ou desarmada",
   obs:"Contato seco que informa o arme e o desarme. Não junte DISP e ARME na mesma zona."}],
 entradas:[
  {id:"liga",nome:"Entrada LIGA",tipo:"liga",doc:["rele"],
   modo:"A entrada LIGA pode ser com ou sem retenção (PROGRAMAR + tecla 2 do controle). Com retenção, deixe a saída que comanda ligada enquanto o alarme estiver armado; sem retenção, use pulso.",
   efeito:"o eletrificador arma junto (e desarma quando o comando abre)",
   obs:"Arma e desarma com pulso negativo: chave ou relé de contato seco entre LIGA e −. Fábrica: sem retenção. Com retenção, o controle remoto perde a função de arme (item 5.4.7)."}]},

{id:"elc6012", tipo:"cerca", marca:"Intelbras", nome:"ELC 6012 NET",
 aux:{v:14.5,i:0.25},
 fonte:"Manual ELC 6012 NET (rev. 04-26), itens 4.1, 4.2, 4.5 e 4.6",
 saidas:[
  {id:"stdisp",nome:"STATUS DISP. (disparo)",tipo:"rele",nf:true,v:15,i:0.05,doc:["zona"],
   quando:"a cerca dispara",
   obs:"Contato seco que atua como NF. Pelo app pode virar PGM 1 (aí atua como NA). Limite como PGM: 15 Vdc / 50 mA. Cabo até 100 m e 80 Ω."},
  {id:"stcerca",nome:"STATUS CERCA (ligada ou desligada)",tipo:"rele",v:15,i:0.05,doc:["zona"],estado:"arme",
   quando:"a cerca é ligada ou desligada",
   obs:"Contato seco que atua como NA com o sistema desativado. Pelo app pode virar PGM 2. Limite como PGM: 15 Vdc / 50 mA."}],
 entradas:[
  {id:"entliga",nome:"ENT. LIGA",tipo:"liga",doc:["rele","neg"],
   modo:"O manual liga o ENT. LIGA numa PGM, botoeira retentiva ou chave liga/desliga: deixe a saída que comanda ligada enquanto quiser o choque ligado (retenção, não pulso).",
   efeito:"o choque da cerca liga (só o choque: o alarme do eletrificador não muda)",
   obs:"O manual liga a PGM da central no ENT. LIGA e o negativo da central no negativo do eletrificador. Também aceita botoeira retentiva ou chave liga/desliga."},
  {id:"z1",nome:"Zona Z1",tipo:"zona",doc:[],info:true,
   efeito:"o setor de alarme do eletrificador recebe o contato",
   obs:"Tire o jumper CN3 para habilitar. Cabo até 4 × 26 AWG, 100 m e 40 Ω."}]},

{id:"xel5001", tipo:"cerca", marca:"Intelbras", nome:"XEL 5001 (módulo de choque)",
 aux:null, consomeAux:0.35,
 fonte:"Manual do usuário XEL 5001 (Intelbras, 01-24), itens 2, 4.1 e 5.3 a 5.5, do Drive da Giba",
 saidas:[
  {id:"s1",nome:"Saída 1 (violação)",tipo:"rele",nf:true,v:null,i:null,doc:["zona"],
   quando:"a cerca é violada (rompimento ou curto)",
   obs:"Contato seco NF em relação ao Comum, armado ou não. Abre na violação e fecha 4 s depois que ela acaba."},
  {id:"s2",nome:"Saída 2 (armado)",tipo:"rele",v:null,i:null,doc:["zona"],estado:"arme",
   quando:"o módulo é armado ou desarmado",
   obs:"Contato seco: fechado com o módulo armado, aberto desarmado. Comum compartilhado com a Saída 1."}],
 entradas:[
  {id:"arme",nome:"ARME",tipo:"liga",doc:["rele","neg"],
   modo:"A entrada é retentiva: o choque fica ligado enquanto a PGM ou a chave estiver fechada no negativo. Programe a PGM em liga/desliga, não em pulso.",
   efeito:"o choque da cerca liga",
   obs:"Acionada pela PGM da central de alarme ou por uma chave entre ARME e negativo. O módulo é alimentado pela saída auxiliar da central (12 a 16 Vdc, 350 mA). O manual lista como compatíveis ANM 2004/2008 MF, ANM 24 Net, AMT 2008 RF, AMT 2010/2110/2018, AMT 2018 E/EG, AMT 2118 EG, AMT 1016 Net e AMT 4010 Smart/Smart Net."}]},

{id:"kv6113", tipo:"porteiro", marca:"Hikvision", nome:"DS-KV6113-WPE1(C) (IP)",
 aux:null,
 fonte:"Datasheet DS-KV6113-WPE1(C) (2025-03-21), suporte Hikvision EUA e manual Villa Door Station V2.2.65 (13/03/2025), item 6.7.7 para AIN1 e AIN3",
 saidas:[
  {id:"rele",nome:"Relé da fechadura (NO, NC, COM)",tipo:"rele",v:30,i:2,dc:true,doc:["carga"],
   quando:"alguém abre a porta pelo porteiro (app, cartão ou monitor interno)",
   obs:"1 relé, no máximo 30 Vcc e 2 A. Alimentação do porteiro: 12 Vdc ou PoE, menos de 10 W."}],
 entradas:[
  {id:"ain3",nome:"AIN3 (botoeira de saída)",tipo:"contato",doc:["rele"],
   efeito:"o porteiro abre a fechadura como se apertassem a botoeira de saída",
   obs:"AIN2 e AIN4 são reservados."},
  {id:"ain1",nome:"AIN1 (sensor de porta)",tipo:"contato",doc:["rele"],info:true,
   efeito:"o porteiro lê como porta aberta ou fechada",
   obs:"Use para sensor magnético da porta."}]},

{id:"kh6320", tipo:"porteiro", marca:"Hikvision", nome:"Monitor DS-KH6320-WTE1 (interno IP)",
 aux:null,
 fonte:"Guia rápido do monitor interno 6320 (Hikvision UD20183B-F, V2.1.10), item 2",
 saidas:[
  {id:"no1",nome:"Saída de relé 1 (NO1 e COM1)",tipo:"rele",v:null,i:null,doc:[],soNA:true,
   quando:"o monitor aciona a saída, conforme a configuração da saída de alarme no próprio monitor",
   obs:"O monitor tem 2 saídas (NO1/COM1 e NO2/COM2). O guia não dá a corrente do contato nem tem NF. O modelo DS-KH6320-TE1 não tem essas saídas. Alimentação 12 Vdc."}],
 entradas:[
  {id:"ain",nome:"Entrada de alarme (AIN1 a AIN8)",tipo:"contato",doc:[],
   efeito:"o monitor recebe o alarme da zona e avisa na tela e no app, conforme a zona estiver armada",
   obs:"8 entradas de alarme e 1 GND. O guia não diz se pede resistor: comece com contato seco direto."}]},

{id:"kh6110", tipo:"porteiro", marca:"Hikvision", nome:"Monitor DS-KH6110-WE1 (interno IP)",
 aux:null,
 fonte:"Datasheet DS-KH6110-WE1 (Hikvision, 11/04/2025) e guia rápido UD35564B V1.0 (2023), item 1",
 saidas:[],
 entradas:[
  {id:"ain",nome:"Entrada de alarme (AIN1 a AIN4)",tipo:"contato",doc:[],
   efeito:"o monitor recebe o alarme da zona e avisa na tela e no app, conforme a zona estiver armada",
   obs:"4 entradas de alarme. De fábrica: AIN1 campainha, AIN2 fumaça, AIN3 gás, AIN4 infravermelho ativo; mude o tipo da zona no monitor se usar para outra coisa. Não tem saída de relé nem de alarme. O guia não diz se pede resistor: comece com contato seco direto. Alimentação PoE 802.3af ou 12 Vdc, até 4 W."}]},

{id:"kb2411", tipo:"porteiro", marca:"Hikvision", nome:"DS-KB2411-IM (4 fios)",
 aux:null,
 fonte:"Manual do usuário Vídeo Porteiro DS-KB2411-IM e DS-KH2200 (UD01857B-A), tabela 3-2",
 saidas:[
  {id:"rele",nome:"Relé da fechadura (F1 NF, F2 COM, F3 NA)",tipo:"rele",v:null,i:null,doc:["carga"],
   quando:"alguém abre a porta pelo monitor interno",
   obs:"O manual não informa a corrente do relé. Alimentação 12 Vcc pelo monitor DS-KH2200."}],
 entradas:[]},

{id:"iv7010hs", tipo:"porteiro", marca:"Intelbras", nome:"IV 7010 HS (analógico)",
 aux:null,
 fonte:"Manual IV 7010 HS (Intelbras), itens 7.11, 7.12 e 7.15",
 saidas:[
  {id:"fa",nome:"Saída FA (fechadura elétrica)",tipo:"tensao",v:12,i:1.25,pulso:true,doc:["carga"],
   quando:"alguém abre a fechadura 1 pelo monitor",
   obs:"Dá 12 V até 15 W só no pulso de abrir (1 ou 3 s, chave S2 pino 5). Cabo 1,5 mm² até 50 m."},
  {id:"fb",nome:"Saída FB (relé NA/NF)",tipo:"rele",v:24,i:1,doc:["carga"],
   quando:"alguém abre a fechadura 2 pelo monitor",
   obs:"Contato seco 24 V / 1 A. Tempo 0,5 s ou 5 s (chave S2 pino 6). JP1 escolhe NA ou NF."}],
 entradas:[
  {id:"botoeira",nome:"Botoeira",tipo:"contato",doc:["rele"],
   efeito:"o porteiro abre a fechadura como se apertassem a botoeira",
   obs:"Cabo mínimo 1,0 mm² até 100 m. Chave S2 pino 7 em On."}]},

{id:"iv4010hs", tipo:"porteiro", marca:"Intelbras", nome:"IV 4010 HS (analógico)",
 aux:null,
 fonte:"Manual de instalação IV 4010 HS (Intelbras, 03-18), itens 1, 7.4, 7.5 e 7.6",
 saidas:[
  {id:"fa",nome:"Saída Fechadura (fechadura elétrica)",tipo:"tensao",v:12,i:1,pulso:true,doc:["carga"],
   quando:"alguém abre a fechadura 1 pelo monitor",
   obs:"Fechadura elétrica de 12 V / 1 A, só no pulso de abrir."},
  {id:"rele",nome:"Relé NA/NF (portão de garagem)",tipo:"rele",v:24,i:1,doc:["carga","contato"],
   quando:"alguém abre a fechadura 2 ou o portão pelo monitor",
   obs:"Contato seco 24 V / 1 A. JP1 em 1-2 = NA (padrão) e 2-3 = NF. Para eletroímã, o manual (7.6) manda usar fonte carregadora com bateria, JP1 em NF e o pino 6 da S2 em On."}],
 entradas:[
  {id:"bot",nome:"Botoeira",tipo:"contato",doc:["rele"],
   efeito:"o porteiro abre a fechadura como se apertassem a botoeira",
   obs:"Botoeira NA no módulo externo (item 7.4.1)."}]},

{id:"xpe1001", tipo:"porteiro", marca:"Intelbras", nome:"XPE 1001 Plus / 1013 Plus (porteiro de ramal)",
 aux:null,
 fonte:"Manual do usuário XPE 1001 PLUS e XPE 1013 PLUS (Intelbras, 01-22), itens 1 e 2",
 saidas:[
  {id:"fa",nome:"FA (fechadura eletromecânica)",tipo:"tensao",v:12,i:1,pulso:true,doc:["carga"],
   quando:"alguém abre a fechadura pelo ramal ou pela senha",
   obs:"Fechadura eletromecânica de 12 V / 1 A, só no pulso de abrir."},
  {id:"aux",nome:"AUX (contato seco)",tipo:"rele",v:24,i:1,doc:["contato"],
   quando:"alguém aciona a segunda saída pelo ramal ou pela senha",
   obs:"Contato seco de no máximo 24 V / 1 A. O tipo de saída é programado no item 5.15."}],
 entradas:[
  {id:"bot",nome:"BOT1 ou BOT2 (botoeira)",tipo:"contato",doc:["rele"],
   efeito:"o porteiro aciona a saída ligada àquela botoeira",
   obs:"Comum no GND. As botoeiras são configuradas no item 5.17."},
  {id:"sensor",nome:"SENSOR1 ou SENSOR2 (porta aberta)",tipo:"contato",info:true,doc:["rele"],
   efeito:"o porteiro avisa quando o portão fica aberto",
   obs:"Sensor de contato seco para o alerta de porta aberta (itens 5.9 e 5.10)."}]},

{id:"ipr1010", tipo:"porteiro", marca:"Intelbras", nome:"IPR 1010 (porteiro residencial)",
 aux:null,
 fonte:"Manual do usuário IPR 1010 (Intelbras, 01-23), itens 1 e 6.2",
 saidas:[
  {id:"fech",nome:"Saída Fechadura (módulo externo)",tipo:"tensao",v:12,i:1,pulso:true,doc:["carga"],
   quando:"alguém aperta a tecla de abrir no fone",
   obs:"Fechadura elétrica de 12 V / 1 A. A mesma tecla aciona esta saída e a saída NA ao mesmo tempo: instale só uma das duas."},
  {id:"na",nome:"Saída NA - C (módulo interno)",tipo:"rele",v:null,i:null,semNF:true,doc:["contato"],
   quando:"alguém aperta a tecla de abrir no fone",
   obs:"Contato normalmente aberto para portão de garagem ou para a fonte ininterrupta do eletroímã. O manual não informa a corrente. Aciona junto com a saída Fechadura."}],
 entradas:[
  {id:"bot",nome:"Botoeira",tipo:"contato",doc:["rele"],
   efeito:"o porteiro abre a fechadura como se apertassem a tecla",
   obs:"Botoeira padrão NA."}]},

{id:"idtouch", tipo:"acesso", marca:"Control iD", nome:"iDTouch (controle de acesso)",
 aux:null,
 fonte:"Manual do usuário iDTouch (Control iD, revisão 6), itens 2, 6.2 e 6.3",
 saidas:[
  {id:"rele",nome:"Relé (NO, CO, NC)",tipo:"rele",v:24,i:5,dc:true,doc:["carga"],
   quando:"alguém se identifica com cartão ou senha",
   obs:"Relé de 5 A / 24 Vcc (também 5 A em 125 e 240 Vca). O manual traz o esquema com fechadura por eletroímã e com fechadura eletromecânica. Alimentação 12 V, 150 mA."}],
 entradas:[
  {id:"bt",nome:"BT (botão)",tipo:"contato",doc:["rele"],
   efeito:"o controle aciona o relé como se fosse um acesso liberado",
   obs:"Entrada para botão (fio azul no conector X2)."}]},

{id:"k1t342mfx", tipo:"acesso", marca:"Hikvision", nome:"DS-K1T342MFX (terminal facial)",
 aux:null,
 fonte:"Datasheet DS-K1T342MFX (Hikvision, 06/05/2026)",
 saidas:[
  {id:"rele",nome:"Saída de fechadura (1)",tipo:"rele",v:null,i:null,doc:[],secoNaoConfirmado:true,
   quando:"alguém é reconhecido pelo rosto, digital ou cartão",
   obs:"O datasheet só diz que tem 1 saída de fechadura: não informa se é contato seco NA/NF nem a corrente. Alimentação 12 Vdc 1 A (fonte inclusa). 1.500 rostos, 3.000 digitais e 3.000 cartões M1 de 13,56 MHz. Reconhece de 0,3 a 1,5 m. IP65."}],
 entradas:[
  {id:"bot",nome:"Botão de saída (1)",tipo:"contato",doc:[],
   efeito:"o terminal libera a porta como se apertassem o botão de saída",
   obs:"Tem também 1 entrada de sensor de porta, RS-485 e Wiegand (Hik 26 e 34 bits)."},
  {id:"sens",nome:"Sensor de porta (1)",tipo:"contato",doc:[],info:true,
   efeito:"o terminal lê porta aberta ou fechada", obs:"Sensor magnético da porta."}]},

{id:"ss3530", tipo:"acesso", marca:"Intelbras", nome:"SS 3530 MF FACE (controle de acesso facial)",
 aux:null,
 fonte:"Datasheet SS 3530 MF FACE (Intelbras, V3, 07/2024)",
 saidas:[
  {id:"rele",nome:"Saída de fechadura (1)",tipo:"rele",v:30,i:2,doc:[],secoNaoConfirmado:true,
   quando:"alguém é reconhecido pelo rosto, cartão, QR code ou senha",
   obs:"Chaveia até 30 Vdc e 2 A pelo datasheet, que não mostra os bornes NA, NF e COM. Alimentação 12 Vdc, até 12 W. 1.500 usuários, cartões de 13,56 MHz. IPx4: em área externa, proteja da chuva."}],
 entradas:[
  {id:"bot",nome:"Botão de saída (1)",tipo:"contato",doc:[],
   efeito:"o facial libera a porta como se apertassem o botão de saída",
   obs:"Tem também 1 entrada de sensor de porta, 1 de alarme, RS-485 e OSDP."},
  {id:"sens",nome:"Sensor de porta (1)",tipo:"contato",doc:[],info:true,
   efeito:"o facial lê porta aberta ou fechada", obs:"Sensor magnético da porta."}]},

{id:"ca2000s", tipo:"acesso", marca:"AGL", nome:"CA 2000s Wi-Fi (controle de acesso)",
 aux:null,
 fonte:"Manual de instruções CA 2000s Wi-Fi (AGL, rev. 2), especificações e diagramas 5.1 a 5.3",
 saidas:[
  {id:"rele",nome:"Saída relé (NA, NF, COMUM)",tipo:"rele",v:30,i:1,doc:["carga","contato"],
   quando:"alguém se identifica com cartão ou pelo app",
   obs:"Contato seco de no máximo 30 V / 1 A. O manual traz diagrama para fechadura 12 V, eletroímã e sistema de interfonia. Alimentação 9 a 14 Vdc, 80 mA."}],
 entradas:[
  {id:"bot",nome:"Botoeira",tipo:"contato",doc:["rele"],
   efeito:"o controle aciona o relé como se fosse um acesso liberado",
   obs:"Tem também entrada para sensor de porta aberta."}]},

{id:"cp1001", tipo:"portao", marca:"Intelbras", nome:"CP 1001 / CP 1000 (portão)",
 aux:{v:12,i:0.3},
 fonte:"Manual das centrais CP 1000 e CP 1001 (Intelbras, 02-22), itens 1, 2, 3.3 e 3.4",
 saidas:[
  {id:"aux",nome:"AUX1 ou AUX2 (relé NA, NF, C)",tipo:"rele",v:null,i:null,doc:["carga"],
   quando:"a saída auxiliar aciona (no modo Auxiliar, o botão do controle aciona a saída por 2 s; também há o modo sinaleira)",
   obs:"Contato seco. O manual mostra uma fechadura eletromagnética de 12 V e uma sinaleira de 127/220 Vca nessas saídas, sempre com alimentação externa, mas não informa a corrente do contato. Na CP 1000, as saídas vêm pela placa de relés CA-1000 ligada nas PGM1 e PGM2."}],
 entradas:[
  {id:"bota",nome:"BotA (botoeira de abertura)",tipo:"contato",doc:["rele"],
   efeito:"o portão abre",
   obs:"Entrada NA, comum no GND. O manual aceita interfone, controladora de acesso ou qualquer dispositivo com saída de contato seco."},
  {id:"botf",nome:"BotF (botoeira de fechamento)",tipo:"contato",doc:["rele"],info:true,
   efeito:"o portão fecha",
   obs:"Entrada NA, comum no GND."},
  {id:"foto",nome:"Foto (fotocélula)",tipo:"contato",info:true,doc:[],
   efeito:"o portão para ou reverte",
   obs:"Entrada NA do sensor de barreira. Confira se a fotocélula cabe nos 12 Vcc / 300 mA da fonte auxiliar."}]},

{id:"rqc08st", tipo:"portao", marca:"Compatec", nome:"RQC08ST (quadro de comando)",
 aux:null,
 fonte:"Manual de instalação e operação RQC08ST (Compatec), itens 2 e 4",
 saidas:[],
 entradas:[
  {id:"bot",nome:"Botoeira (borne 12, comum no borne 11)",tipo:"contato",doc:[],
   efeito:"o portão abre ou fecha (botoeira comum)",
   obs:"Entrada de botoeira comum: abre e fecha no mesmo comando, conforme o modo de trabalho (reversão direta ou abre-para-fecha)."}]},

{id:"mixxg6", tipo:"portao", marca:"MKN", nome:"Mixx G6 / Hall G6 (portão)",
 aux:{v:12,i:0.5},
 fonte:"Manual da central monofásica Mixx / Hall G6 (MKN, rev. 05), conexões",
 saidas:[],
 entradas:[
  {id:"bota",nome:"BOT.A (só abre)",tipo:"contato",doc:[],
   efeito:"o portão só abre",
   obs:"Botoeira externa exclusiva para só abrir. Comum no GND. Em alguns modelos não há o borne BOT e o jumper UNIFICA BOTOEIRAS transforma BOT.A ou BOT.F em abre-para-fecha."},
  {id:"bot",nome:"BOT (abre, para e fecha)",tipo:"contato",doc:[],
   efeito:"o portão abre, para ou fecha a cada toque",
   obs:"Saída 12 V auxiliar: 500 mA no máximo, somando os módulos opcionais. Trava, luz e sinaleira dependem do módulo relé ou do opcional 8/9F da MKN."}]},

{id:"izzy", tipo:"portao", marca:"AGL", nome:"Izzy Open 1 canal (módulo Wi-Fi)",
 aux:null,
 fonte:"Manual de instruções Izzy Open módulo Wi-Fi 01 canal (AGL, rev. 1), especificações e diagramas",
 saidas:[
  {id:"rele",nome:"Saída relé (NA e COMUM)",tipo:"rele",v:null,i:2,semNF:true,doc:["contato","carga"],
   quando:"alguém abre pelo app AGL Home, assistente de voz ou botoeira",
   obs:"Contato NA, 2 A no máximo, pulso de 1 a 5 s (fábrica 1 s). O manual tem diagrama para fechadura 12 V e para automatizador. Alimentação 12 Vdc, fonte de 1,5 A."}],
 entradas:[
  {id:"bt1",nome:"BT1 (botoeira de saída)",tipo:"contato",doc:["rele"],
   efeito:"o módulo aciona o relé como se fosse pelo app",
   obs:"Entrada para botoeira de saída. O SN1 é para o sensor magnético NF que vem junto."}]},

{id:"fc1210t", tipo:"fonte", marca:"CS Comunicação e Segurança", nome:"FC 1210T (fonte com temporizador)",
 aux:null,
 fonte:"Guia rápido de instalação FC 1210T (CS, doc. 02.009.016.030.04), do Drive da Giba",
 saidas:[
  {id:"fech",nome:"Fechadura (− +)",tipo:"tensao",v:13.8,i:1,eletroima:true,doc:["carga"],
   quando:"a fonte libera a fechadura (botão ou comando)",
   obs:"13,8 Vcc para fechadura eletromagnética de 12 V, 1 A no máximo com proteção contra curto. Corta a energia pelo tempo do JP1 (2, 5, 11 ou 60 s). Bateria 12 V / 7 Ah obrigatória: abaixo de 8 V a fonte mantém a fechadura travada."}],
 entradas:[
  {id:"botao",nome:"Botão (NA)",tipo:"contato",doc:["rele"],
   efeito:"a fonte destrava a fechadura pelo tempo do jumper JP1 (2, 5, 11 ou 60 s)",
   obs:"Botão normalmente aberto. Qualquer contato seco NA em paralelo faz o mesmo papel."}]},

{id:"fa1220s", tipo:"fonte", marca:"Intelbras", nome:"FA 1220S (fonte ininterrupta)",
 aux:null,
 fonte:"Datasheet FA 1220S (Intelbras, página do produto)",
 saidas:[
  {id:"fech",nome:"Saída para fechadura eletromagnética",tipo:"tensao",v:14.4,i:2,eletroima:true,doc:["carga"],
   quando:"a fonte é acionada (contato ou comando do interfone)",
   obs:"14,4 Vdc, 2 A no máximo (28,8 W). Saída temporizada de 1, 5, 15, 30 ou 60 s. Bateria de 7 Ah (XB 1270). Tem também saída auxiliar para controle de acesso."}],
 entradas:[
  {id:"contato",nome:"Acionamento por contato (configuração contato seco)",tipo:"contato",doc:["rele"],
   efeito:"a fonte destrava a fechadura pelo tempo programado",
   obs:"Contato NA, pulso negativo. Use quando quem comanda tem relé ou botoeira."},
  {id:"interfone",nome:"Acionamento por tensão (configuração interfone)",tipo:"pulso",vmin:12,vmax:24,doc:["tensao"],
   efeito:"a fonte destrava a fechadura pelo tempo programado",
   obs:"Comando de 12 a 24 V, contínua ou alternada (pulso positivo). Serve para a saída de fechadura de porteiro e interfone."}]},

{id:"cam2346g3", tipo:"camera", marca:"Hikvision", nome:"DS-2CD2346G3-IZS2UY/SL (câmera com luz e som)",
 aux:null,
 fonte:"Datasheet DS-2CD2346G3-IZS2UY/SL (Hikvision, 15/08/2025)",
 saidas:[
  {id:"alout",nome:"Saída de alarme (1)",tipo:"rele",v:24,i:1,doc:[],secoNaoConfirmado:true,papel:"status",
   quando:"a regra de detecção da câmera dispara (linha, invasão, pessoa ou veículo)",
   obs:"1 saída de alarme de no máximo 24 Vcc ou 24 Vca e 1 A. O datasheet não diz se é contato seco. Alimentação 12 Vdc (1,34 A, até 16 W) ou PoE 802.3at."}],
 entradas:[
  {id:"alin",nome:"Entrada de alarme (1)",tipo:"contato",doc:[],
   efeito:"a câmera gera um evento (grava, avisa no app, aciona luz e som, conforme a configuração)",
   obs:"1 entrada de alarme. O datasheet não dá o tipo nem os limites da entrada: use contato seco."}]},

{id:"anpr7a26", tipo:"camera", marca:"Hikvision", nome:"iDS-2CD7A26G0/P-IZHSY(C) (câmera que lê placa)",
 aux:null,
 fonte:"Datasheet iDS-2CD7A26G0/P-IZHSY(C) UK V5.7.80 (Hikvision)",
 saidas:[
  {id:"alout",nome:"Saída de alarme (2)",tipo:"rele",v:24,i:1,doc:[],secoNaoConfirmado:true,papel:"comando",
   quando:"a câmera lê uma placa da lista de liberados (ou de bloqueados), conforme o alarme configurado para cada lista",
   obs:"2 saídas de alarme de até 24 Vcc e 1 A. Listas de liberados e bloqueados com até 10.000 placas. A ficha não diz se lê placa do Brasil (Mercosul): confirme com a Hikvision antes de vender. Alimentação 12 Vdc (1,19 A) ou PoE 802.3at. Tem Wiegand."}],
 entradas:[
  {id:"alin",nome:"Entrada de alarme (2)",tipo:"contato",doc:[],
   efeito:"a câmera gera um evento (por exemplo, laço ou sensor de presença do veículo)",
   obs:"2 entradas. A ficha não dá o tipo nem os limites: use contato seco."}]},

{id:"pdmceg2", tipo:"modulo", marca:"Hikvision", nome:"DS-PDMC-EG2-WB(B) (contato magnético do AX PRO com entrada com fio)", aux:null,
 fonte:"Datasheet DS-PDMC-EG2-WB(B) (Hikvision, 11/11/2025)", saidas:[],
 entradas:[{id:"in",nome:"Entrada com fio (Alarm Input)",tipo:"zona",doc:[],
   resistor:"A ficha do DS-PDMC-EG2-WB(B) não fala de resistor de fim de linha: comece com o contato direto e teste na bancada antes de instalar.",
   efeito:"o contato manda o disparo sem fio para a central AX PRO",
   obs:"Pela ficha, a entrada com fio aceita NF, NA ou contagem de pulsos. 433 MHz, 1,2 km em campo aberto, 1 pilha CR123A (até 5 anos em repouso). A central tem que ser de 433 MHz."}]},
{id:"pm1i1wb", tipo:"modulo", marca:"Hikvision", nome:"DS-PM1-I1-WB (transmissor sem fio do AX PRO, 433 MHz)",
 aux:null,
 fonte:"Datasheet DS-PM1-I1-WB V1.0 (Hikvision, 03/2023) e manual UD23557B-A",
 saidas:[],
 entradas:[
  {id:"zona",nome:"Entrada de zona (Zone input)",tipo:"zona",doc:[],
   resistor:"O manual do DS-PM1-I1-WB não fala de resistor de fim de linha: comece com o contato direto e teste na bancada antes de instalar.",
   efeito:"o transmissor manda o disparo sem fio para a central AX PRO, que trata como uma zona",
   obs:"1 entrada de alarme e 1 de tamper, 433 MHz, até 1300 m em campo aberto, 3 pilhas CR123 (até 5 anos em repouso). Tem saída de 3,3 V e até 10 mA para alimentar detector. O manual não diz se a entrada é NA ou NF nem se pede resistor: ligue só contato seco e teste na bancada. A central tem que ser de 433 MHz."}]},

{id:"pm1o1lwb", tipo:"modulo", marca:"Hikvision", nome:"DS-PM1-O1L-WB (relé sem fio do AX PRO, 433 MHz)",
 aux:null,
 fonte:"Datasheet DS-PM1-O1L-WB (Hikvision, 12/11/2025)",
 saidas:[
  {id:"rele",nome:"Relé (NO e NC)",tipo:"rele",v:36,i:5,doc:[],secoNaoConfirmado:true,
   quando:"a central AX PRO aciona o relé: pelo app, teclado, controle, alarme, falha ou horário",
   obs:"1 relé NO/NC de 0 a 36 Vcc e até 5 A (a ficha não dá valor em corrente alternada). Alimentação de 7 a 24 Vcc. Rádio de 433 MHz com alcance de 800 m. A central e o módulo têm que ser da mesma frequência."}],
 entradas:[]},

{id:"fe20150", tipo:"fechadura", marca:"Intelbras", nome:"FE 20150 (eletroímã 150 kgf)",
 aux:null,
 fonte:"Guia de instalação FE 20150 (Intelbras, rev. 01.25)",
 saidas:[],
 entradas:[
  {id:"alim",nome:"Alimentação do eletroímã (VM)",tipo:"carga",v:12,i:0.4,failsafe:true,doc:["rele","tensao"],
   efeito:"a fechadura destrava",
   obs:"12 Vdc, 400 mA, 4,8 W. Energizada trava, sem energia destrava. O comando de abrir é um contato NF que corta a energia. O guia pede fonte com bateria e saída dedicada, e o circuito de proteção que acompanha a fechadura é obrigatório."}]},

{id:"el1802", tipo:"fechadura", marca:"CS", nome:"EL-180-2 (eletroímã 150 kg)",
 aux:null,
 fonte:"Guia rápido de instalação EL-180-2 / EL-280-2 (CS, 02.009.008.028) e página do EL-180 (cs.ind.br)",
 saidas:[],
 entradas:[
  {id:"alim",nome:"Alimentação do eletroímã",tipo:"carga",v:12,i:0.38,failsafe:true,doc:["rele","tensao"],
   efeito:"a fechadura destrava",
   obs:"12 Vcc, 380 mA, 150 kg. Energizada trava, sem energia destrava (o guia chama de à prova de falhas). O guia não fala de sensor de porta, LED nem diodo de proteção. Suporte LZ ou U vendido à parte, conforme a abertura da porta."}]},

{id:"el2802", tipo:"fechadura", marca:"CS", nome:"EL-280-2 (eletroímã 250 kg)",
 aux:null,
 fonte:"Guia rápido de instalação EL-180-2 / EL-280-2 (CS, 02.009.008.028)",
 saidas:[],
 entradas:[
  {id:"alim",nome:"Alimentação do eletroímã",tipo:"carga",v:12,i:0.4,failsafe:true,doc:["rele","tensao"],
   efeito:"a fechadura destrava",
   obs:"12 Vcc, 400 mA, 250 kg. Energizada trava, sem energia destrava. O guia não fala de sensor de porta, LED nem diodo de proteção. Suporte LZ ou U vendido à parte."}]}
];

// Aparelhos que o técnico usa e que ainda não têm manual oficial aqui.
const LIG_FALTAM=[
 {n:"Eletroímã CS EL180P-5 e outros modelos da CS fora do EL-180-2 e EL-280-2", d:"O EL-180-2 e o EL-280-2 já estão aqui pelo guia oficial (380 e 400 mA). Dos outros, falta o manual ou a etiqueta."},
 {n:"PPA, ECP e Paradox", d:"Não achei manual oficial em PDF. Sem ele, essas marcas ficam fora."},
 {n:"JFL ECR-18 Plus", d:"O manual não traz a corrente das saídas DISP e ARME. Para zona de alarme isso não importa."},
 {n:"Intelbras FA 1220S (guia de instalação)", d:"Entrou pelo datasheet. O guia de instalação dá o nome dos bornes de acionamento, que aqui estão descritos pela função."},
 {n:"Intelbras IPR 1010", d:"O manual não informa a corrente da saída NA. Para portão (botoeira) não importa."},
 {n:"Hikvision AX PRO: módulos de relé de 868 MHz (final WE)", d:"O de 433 MHz (DS-PM1-O1L-WB) já está aqui pelo datasheet. Dos de 868 MHz, falta a ficha com a corrente do contato."}
];
