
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
 portao:{t:"Centrais de portão",n:"Central de portão"},
 fonte:{t:"Fontes de fechadura",n:"Fonte"},
 fechadura:{t:"Fechaduras",n:"Fechadura"}
};

const APARELHOS=[
{id:"amt2018eg", tipo:"central", marca:"Intelbras", nome:"AMT 2018 E / EG / 2118 EG",
 aux:{v:14.5,i:1.2},
 fonte:"Manual AMT 2018 E, 2018 EG, 2118 EG e 2018 E3G (rev. 03-26), itens 4.2, 4.9 e 4.10; datasheet AMT 2018 E (01-23)",
 saidas:[
  {id:"pgm",nome:"PGM 1 ou PGM 2",tipo:"neg",v:13,i:0.05,doc:["carga"],
   quando:"a PGM aciona (pelo evento programado, pelo teclado ou pelo app)",
   obs:"Modos do item 4.10: liga/desliga, pulso de 1 a 8 s ou tempo de sirene. O equipamento vai com o + no AUX+ e o − na PGM. Acima de 13 V ou 50 mA, o manual manda usar relé (figura B: relé de 12 V / 10 A)."}],
 entradas:[
  {id:"zona",nome:"Zona com fio",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona (dispara ou só registra, conforme o tipo de zona)",
   obs:"Resistor de fim de linha 2K2 (incluso); zona dupla com 2K2 e 3K9. Fiação até 40 Ω por zona (datasheet)."}]},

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
 fonte:"Manual AMT 8000 (rev. 09/20), item 3.9 (TX 8000) e item do atuador PGM 8000",
 saidas:[
  {id:"pgm8000",nome:"Atuador sem fio PGM 8000",tipo:"rele",v:null,i:null,doc:["carga"],
   quando:"o atuador PGM 8000 aciona (evento, teclado ou app)",
   obs:"O manual diz que serve para portão, holofote e fechadura, mas não informa a corrente do contato. Alimentação 12 a 24 Vdc ou 110/220 Vac. Sem energia, o contato volta ao estado em que estava."}],
 entradas:[
  {id:"tx8000",nome:"Transmissor universal TX 8000",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento como se fosse um sensor sem fio",
   obs:"A AMT 8000 não tem borne de zona. O contato seco (NA ou NF) entra no TX 8000, que transmite para a central."}]},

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
  {id:"sir",nome:"Saída de sirene sem o jumper SIRENE (CM, NF, SIR)",tipo:"rele",v:null,i:null,doc:[],
   quando:"a central dispara (é a saída de sirene)",
   obs:"Com o jumper SIRENE a saída dá 12 Vcc. Sem o jumper, o relé vira contato seco: CM comum, NF e SIR como NA. O manual não informa a corrente do contato."}],
 entradas:[
  {id:"zona",nome:"Zona com fio",tipo:"zona",doc:["rele"],
   efeito:"a central recebe o evento na zona",
   obs:"Zona dupla: 1K nas zonas 1 a 5 e 2K2 nas zonas 6 a 10, em série com cada sensor."}]},

{id:"ecr18", tipo:"cerca", marca:"JFL", nome:"ECR-18 Plus / 18i Plus",
 aux:{v:14,i:0.3}, negComum:true,
 fonte:"Manual do usuário JFL ECR-18 Plus e 18i Plus (versão 2.3 ou superior), itens 7.1 a 7.3",
 saidas:[
  {id:"disp",nome:"Saída DISP (disparo)",tipo:"rele",nf:true,v:null,i:null,doc:["zona"],
   quando:"a cerca dispara",
   obs:"Contato seco, normalmente fechado. O manual manda nunca ligar saída com tensão nas zonas da central."},
  {id:"arme",nome:"Saída ARME (status)",tipo:"rele",v:null,i:null,doc:["zona"],
   quando:"a cerca é armada ou desarmada",
   obs:"Contato seco que informa o arme e o desarme. Não junte DISP e ARME na mesma zona."}],
 entradas:[
  {id:"liga",nome:"Entrada LIGA",tipo:"liga",doc:["rele"],
   efeito:"o eletrificador arma junto (e desarma quando o comando abre)",
   obs:"Referenciada ao negativo. Pode ser programada com ou sem retenção (PROGRAMAR + tecla 2 do controle)."}]},

{id:"elc6012", tipo:"cerca", marca:"Intelbras", nome:"ELC 6012 NET",
 aux:{v:14.5,i:0.25},
 fonte:"Manual ELC 6012 NET (rev. 04-26), itens 4.1, 4.2, 4.5 e 4.6",
 saidas:[
  {id:"stdisp",nome:"STATUS DISP. (disparo)",tipo:"rele",nf:true,v:15,i:0.05,doc:["zona"],
   quando:"a cerca dispara",
   obs:"Contato seco que atua como NF. Pelo app pode virar PGM 1 (aí atua como NA). Limite como PGM: 15 Vdc / 50 mA. Cabo até 100 m e 80 Ω."},
  {id:"stcerca",nome:"STATUS CERCA (ligada ou desligada)",tipo:"rele",v:15,i:0.05,doc:["zona"],
   quando:"a cerca é ligada ou desligada",
   obs:"Contato seco que atua como NA com o sistema desativado. Pelo app pode virar PGM 2. Limite como PGM: 15 Vdc / 50 mA."}],
 entradas:[
  {id:"entliga",nome:"ENT. LIGA",tipo:"liga",doc:["rele","neg"],
   efeito:"o choque da cerca liga (só o choque: o alarme do eletrificador não muda)",
   obs:"O manual liga a PGM da central no ENT. LIGA e o negativo da central no negativo do eletrificador. Também aceita botoeira retentiva ou chave liga/desliga."},
  {id:"z1",nome:"Zona Z1",tipo:"zona",doc:[],info:true,
   efeito:"o setor de alarme do eletrificador recebe o contato",
   obs:"Tire o jumper CN3 para habilitar. Cabo até 4 × 26 AWG, 100 m e 40 Ω."}]},

{id:"kv6113", tipo:"porteiro", marca:"Hikvision", nome:"DS-KV6113-WPE1(C) (IP)",
 aux:null,
 fonte:"Datasheet DS-KV6113-WPE1(C) (2025-03-21), suporte Hikvision EUA e manual Villa Door Station",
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

{id:"fe20150", tipo:"fechadura", marca:"Intelbras", nome:"FE 20150 (eletroímã 150 kgf)",
 aux:null,
 fonte:"Guia de instalação FE 20150 (Intelbras, rev. 01.25)",
 saidas:[],
 entradas:[
  {id:"alim",nome:"Alimentação do eletroímã (VM)",tipo:"carga",v:12,i:0.4,failsafe:true,doc:["rele","tensao"],
   efeito:"a fechadura destrava",
   obs:"12 Vdc, 400 mA, 4,8 W. Energizada trava, sem energia destrava. O comando de abrir é um contato NF que corta a energia. O guia pede fonte com bateria e saída dedicada, e o circuito de proteção que acompanha a fechadura é obrigatório."}]}
];

// Aparelhos que o técnico usa e que ainda não têm manual oficial aqui.
const LIG_FALTAM=[
 {n:"Eletroímã da CS Comunicação e Segurança", d:"Tenho a fonte FC 1210T da CS, mas não o manual do eletroímã (consumo em mA e se tem sensor)."},
 {n:"PPA, ECP e Paradox", d:"Não achei manual oficial em PDF. Sem ele, essas marcas ficam fora."},
 {n:"Atuador PGM 8000 (Intelbras)", d:"O manual da AMT 8000 não diz a corrente do contato. O manual próprio do PGM 8000 resolve."},
 {n:"JFL ECR-18 Plus", d:"O manual não traz a corrente das saídas DISP e ARME. Para zona de alarme isso não importa."},
 {n:"Hikvision DS-KV6113 (manual completo)", d:"Tenho o datasheet e o guia. O manual completo confirma o uso do AIN1 e AIN3 e a programação do relé."},
 {n:"Hikvision AX PRO (módulo de saída)", d:"A central é sem fio e as saídas dependem do módulo de relé sem fio. Falta o manual desse módulo."}
];
