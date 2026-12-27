
// Base extraída dos manuais em /mnt/project — cada campo tem 'fonte'
const DB = {
equipamentos: [
{
  id:"jfl_active20ultra", marca:"JFL", nome:"Active 20 Ultra", tipo:"Central monitorável",
  fonte:"manual-actives-rev17.pdf (v7.4+)",
  specs:{"Zonas":"22 (9 duplas + 1 por teclado)","Partições":"2 reais + 1 eletrificador","Teclados":"4","PGM":"4","Usuários":"99","Alimentação":"Transformador","Comunicação":"Linha telefônica integrada, 4G (MGP-04 4G), Ethernet/Wi-Fi (ME-05 WB)","Sem fio":"433 MHz via MRF-01 ou TEC-500"}
},
{
  id:"jfl_active8w", marca:"JFL", nome:"Active 8W", tipo:"Central monitorável Duo",
  fonte:"manual-actives-rev17.pdf (v7.4+)",
  specs:{"Zonas":"32 (até 32 sensores Duo, 4 duplas, 1 por teclado)","Partições":"2 reais + 1 eletrificador","Teclados":"8 (4 com fio + 4 sem fio)","PGM":"4","Usuários":"99","Alimentação":"Fonte chaveada","Comunicação":"4G (MGP-04 4G), Wi-Fi integrado, Ethernet opcional","Sem fio":"Tecnologia Duo + Bluetooth integrado"}
},
{
  id:"jfl_active20bus", marca:"JFL", nome:"Active 20 Bus", tipo:"Central monitorável barramento",
  fonte:"manual-actives-rev17.pdf (v7.4+)",
  specs:{"Zonas":"32 (9 duplas na placa + barramento)","Partições":"2 reais","Teclados":"4","PGM":"4","Usuários":"99","Alimentação":"Fonte chaveada","Sem fio":"Receptor 433 MHz, até 32 sensores"}
},
{
  id:"jfl_activefull32", marca:"JFL", nome:"Active Full 32", tipo:"Central monitorável",
  fonte:"manual-actives-rev17.pdf (v7.4+)",
  specs:{"Zonas":"32","Partições":"4","Teclados":"4","PGM":"16","Usuários":"99","Alimentação":"Fonte chaveada","Bateria":"Inclusa","Comunicação":"Ethernet, Wi-Fi e Bluetooth integrados","Sem fio":"Até 16 sensores 433 MHz"}
},
{
  id:"jfl_active100bus", marca:"JFL", nome:"Active 100 Bus", tipo:"Central monitorável barramento",
  fonte:"manual-actives-rev17.pdf (v7.4+)",
  specs:{"Zonas":"99","Partições":"16","Teclados":"16","PGM":"16","Usuários":"99","Alimentação":"Transformador","Zonas na placa":"6 duplas","Zonas de teclado":"16","Sem fio":"Até 99 sensores 433 MHz"}
},
{
  id:"jfl_active32duo", marca:"JFL", nome:"Active 32 Duo", tipo:"Central monitorável",
  fonte:"active32duomanual.pdf (v4.0+, Rev06)",
  specs:{"Família":"Active 8 Ultra / 20 Ultra / 20 GPRS / 20 Ethernet / 32 Duo","Observação":"Manual conjunto da linha Active v4.0"}
},
{
  id:"jfl_smartcloud18", marca:"JFL", nome:"SmartCloud 18", tipo:"Central convencional em nuvem",
  fonte:"jfldownloadconvencionaismanualsmartcloud18.pdf",
  specs:{"Sensores":"Sem fio e de barramento","Programação":"Bluetooth / nuvem / local","Acesso":"Aplicativo JFL"}
},
{
  id:"jfl_asd2101", marca:"JFL", nome:"ASD-2101", tipo:"Central convencional",
  fonte:"jfldownloadconvencionaismanualasd2101.pdf", specs:{"Tipo":"Central convencional JFL"}
},
{
  id:"jfl_ecr18", marca:"JFL", nome:"ECR 18 Plus / ECR 18i Plus", tipo:"Eletrificador de cerca",
  fonte:"MANUALECR1818IPLUS1.pdf (v2.3+)",
  specs:{"Programação":"Bluetooth, nuvem, computador (Programador Linha Cloud) ou local","Controle":"Controle remoto e aplicativo","Instalação":"Aterramento obrigatório — ver item 3.5 do manual"}
},
{
  id:"int_amt8000", marca:"Intelbras", nome:"AMT 8000", tipo:"Central monitorada sem fio",
  fonte:"Manual_AMT_8000_portugues_09-20.pdf",
  specs:{"Alimentação AC":"90 a 265 V (cabo ≥1 mm)","Alimentação DC":"5,7 V da fonte XFT 8000","Bateria":"3,7 Vdc lítio recarregável (acompanha)","Frequência sem fio":"915 a 928 MHz, potência 18 dBm","Modulação":"DSSS BPSK 40 Kbps","Temperatura":"-10 °C a 50 °C @ 90% umidade","Peso":"568 g","Dimensões":"84 × 290 × 273 mm","Potência":"5,2 W (só central) até 8,2 W (com FXO + XAG)"}
},
{
  id:"int_amt2018e", marca:"Intelbras", nome:"AMT 2018 E / EG / 2118 EG / E3G", tipo:"Central monitorada",
  fonte:"Manual_AMT_2018E_2018EG_2118EG_3G_02-25_site.pdf",
  specs:{"Alimentação AC":"90 a 265 Vac full range","Proteção bateria":"Corta saídas se tensão < 10 V","Zonas":"Zona dupla por resistor (ex.: 3K9 Ω = zona 11)","Reporte":"2 destinos IP","Observação":"AMT 2018 E3G só é compatível com módulo 3G"}
},
{
  id:"int_amt2010", marca:"Intelbras", nome:"AMT 2010 / 2110 / 2018", tipo:"Central monitorada",
  fonte:"Manual_AMT_2010_2110_2018_0122_site.pdf",
  specs:{"Partições":"2","Sirene":"Resistor 2K2 Ω em paralelo (fornecido) para detectar corte/curto","Fiação de zona":"Cabo 4×26 AWG ou superior, máx. 100 m, resistência total até 40 Ω","Bateria":"Proteção contra inversão; corta se < 10 V","Receptores":"XAR 2000 e/ou XAR 4000 SMART (opcionais)"}
},
{
  id:"int_anm24net", marca:"Intelbras", nome:"ANM 24 Net", tipo:"Central não monitorada",
  fonte:"Manual_ANM_24_Net_portugues_0122_site.pdf",
  specs:{"Alimentação AC":"90 a 265 Vac automática, cabo ≤18 AWG (1 mm)","Saída auxiliar":"14,5 Vdc / 500 mA","Saída sirene":"500 mA","Saída PGM":"13 Vdc / 50 mA","Bateria":"12 V / 7 Ah (não fornecida)","Zonas com fio":"4 (01 a 04)","Zonas sem fio":"20 (05 a 24)","Controles remotos":"30 usuários (00 a 29)","Alcance sem fio":"até 100 m em campo aberto","Buffer":"128 eventos","Temperatura":"-10 a 50 °C","Standby":"5 W primário / 0,5 W secundário","Carga total":"30 W primário / 13 W secundário"}
},
{
  id:"int_anm2004", marca:"Intelbras", nome:"ANM 2004 MF / ANM 2008 MF", tipo:"Central não monitorada",
  fonte:"Manual_ANM_2004_2008_MF_portugues_0220.pdf",
  specs:{"Tipo":"Central local com discadora","Zonas":"Mistas (com fio + sem fio)"}
},
{
  id:"hik_axpro", marca:"Hikvision", nome:"AX PRO", tipo:"Central de alarme sem fio",
  fonte:"axpro.pdf + CatálogoHikvisionAlarmeAXPRO.pdf + 2b17e5f1...optim.pdf",
  specs:{"App":"Hik-Connect (usuário) / Hik-Partner Pro (instalador)","Comunicação":"Wi-Fi, LAN, 4G","Documentação":"Catálogo BR + manual M2 Wireless (PT)"}
},
{
  id:"hilook", marca:"HiLook", nome:"Linha de alarme HiLook", tipo:"Catálogo de produtos",
  fonte:"HilookAlarmBrochure.pdf",
  specs:{"Conteúdo":"Brochura de produtos — 8 páginas"}
},
{
  id:"as321", marca:"Outros", nome:"AS-321", tipo:"Central de alarme sem fio",
  fonte:"AS321.pdf",
  specs:{"Setores":"1 setor misto (com e/ou sem fio)","Bateria":"Selada 7 Ah (alojamento na caixa)","Carregador":"Incorporado","Disparo de sirene":"5 minutos com rearme automático","Receptor":"315 MHz com filtro de entrada","Codificação":"Sensores e controles por dip switch","Bip":"Desconectar jumper BIP para desativar"}
}
],

// Lista oficial de problemas — manual-actives-rev17.pdf, item 27
problemasJFL:[
{n:"01",t:"AC",c:["Não há energia elétrica no local.","O fusível de proteção da placa de rede está queimado."]},
{n:"02",t:"Bateria",c:["A bateria está desconectada, invertida ou com carga baixa.","A bateria não armazena carga corretamente e pode estar com defeito."]},
{n:"03",t:"Sirene",c:["A sirene está desconectada ou ligada sem o resistor de fim de linha."]},
{n:"04",t:"Teclado",c:["Algum teclado foi retirado.","Teclado sem fio fora do alcance da central de alarme."]},
{n:"05",t:"Curto de zona",c:["Sensor com fio está com a fiação em curto.","Sensor com fio está sem ou com o resistor de fim de linha errado."]},
{n:"06",t:"Linha telefônica",c:["A linha telefônica está desconectada do alarme."]},
{n:"07",t:"Comunicação com monitoramento por GPRS",c:["O SIM CARD está sem créditos ou com limite de dados excedido."]},
{n:"08",t:"Comunicação com monitoramento por Ethernet",c:["Falha de comunicação com o destino de monitoramento pela rede."]},
{n:"09",t:"SMS",c:["Falha no envio de SMS pelo módulo de celular."]},
{n:"10",t:"Módulo de celular",c:["Falha de comunicação com o módulo de celular."]},
{n:"11",t:"Cabo de rede",c:["O cabo da rede Ethernet está desconectado."]},
{n:"12",t:"DHCP",c:["A central não conseguiu obter o endereço IP automaticamente."]},
{n:"13",t:"Tamper",c:["Violação da caixa da central ou de dispositivo com tamper."]},
{n:"14",t:"Saída auxiliar",c:["Está com problema na saída de alimentação da central de alarme (+ e -)."]},
{n:"15",t:"Supervisão sensor barramento",c:["Algum sensor de barramento está sem comunicação com a central de alarme."]},
{n:"16",t:"Bateria fraca de dispositivo sem fio",c:["Algum sensor sem fio, teclado ou controle remoto está com a bateria fraca."]},
{n:"17",t:"Chip de celular",c:["Sem SIM CARD ou PIN errado se o SIM CARD solicitar o código PIN."]},
{n:"18",t:"Nível de sinal ou operadora",c:["Sem nível de sinal de celular ou operadora não encontrada."]},
{n:"19",t:"Módulo Ethernet ou rede sem fio",c:["A central está sem comunicação com o módulo de Ethernet ou de rede sem fio."]},
{n:"20",t:"Notificação",c:["Falhou o envio da notificação."]},
{n:"22",t:"Curto na saída de barramento",c:["Curto-circuito na saída do barramento."]},
{n:"23",t:"Conflito de IP",c:["Outro equipamento está usando o mesmo IP da central de alarme."]},
{n:"24",t:"SSID não encontrado",c:["Não foi encontrado o ponto de acesso para conexão sem fio ou o nome dele foi programado errado."]},
{n:"25",t:"Autenticação sem fio não suportada",c:["A central não suporta a autenticação do ponto de acesso."]},
{n:"26",t:"Senha da rede sem fio inválida",c:["O ponto de acesso recusou a senha da central de alarme."]},
{n:"27",t:"Supervisão de sirene do barramento",c:["Indica que alguma sirene de barramento está sem comunicação."]},
{n:"28",t:"Nuvem",c:["A central não consegue conectar à nuvem."]},
{n:"29",t:"Problema no servidor DNS",c:["Algum endereço IP não consegue ser resolvido."]},
{n:"30",t:"Problema no endereço de destino 1",c:["Falha ao comunicar com o destino de monitoramento 1."]},
{n:"31",t:"Problema no endereço de destino 2",c:["Falha ao comunicar com o destino de monitoramento 2."]},
{n:"32",t:"Bateria em curto ou invertida",c:["A bateria da central está em curto ou invertida."]},
{n:"33",t:"Supervisão de PGM",c:["Algum módulo de PGM (Bus ou Duo) está sem comunicação com a central de alarme."]}
],

// Árvores de diagnóstico. As causas vêm dos manuais; os passos de verificação
// são procedimento de campo montado em cima delas.
arvores:{
 jfl:{titulo:"Central JFL linha Active", raiz:"j0", nos:{
  j0:{p:"O que a central está indicando?",o:[
    {t:"Problema 01 ou 02 — AC ou bateria",v:"j_ac"},
    {t:"Problema 03 — sirene",v:"j_sir"},
    {t:"Problema 05 — curto de zona",v:"j_zona"},
    {t:"Problema 07 a 12, 17 a 19 — comunicação",v:"j_com"},
    {t:"Problema 04, 15, 16, 27, 33 — dispositivo sem comunicação",v:"j_sup"},
    {t:"Não consigo armar",v:"j_arme"}]},

  j_ac:{p:"A central está funcionando só na bateria?",o:[
    {t:"Sim, o LED de AC está apagado",v:"s_ac"},
    {t:"Não, é a bateria que acusa problema",v:"s_bat"}]},
  s_ac:{sol:{
    t:"Problema 01 — falta de AC",
    causa:["Não há energia elétrica no local.","O fusível de proteção da placa de rede está queimado."],
    passos:["Confirme se há energia na tomada testando outro aparelho.","Verifique o disjuntor do circuito da central.","Se há energia na tomada mas a central não acusa AC, verifique o fusível de proteção da placa de rede.","Substitua o fusível apenas por outro de mesmo valor.","Se o fusível novo queimar de novo, não insista — há falta na fonte ou curto na saída auxiliar (ver problema 14)."],
    fer:["Multímetro","Fusível de reposição de mesmo valor"],
    ok:"LED de AC volta a indicar rede presente e o problema 01 sai da lista.",
    fonte:"manual-actives-rev17.pdf item 27"}},
  s_bat:{sol:{
    t:"Problema 02 ou 32 — bateria",
    causa:["A bateria está desconectada, invertida ou com carga baixa.","A bateria não armazena carga corretamente e pode estar com defeito.","Problema 32: a bateria da central está em curto ou invertida."],
    passos:["Confira a polaridade: vermelho no positivo, preto no negativo.","Meça a tensão da bateria em repouso com multímetro.","Se estiver baixa, deixe carregando com AC presente e reavalie.","Se após a carga a tensão cair rápido, a bateria não retém carga e deve ser trocada.","Problema 32 indica curto ou inversão — desligue e refaça a ligação antes de energizar."],
    fer:["Multímetro","Bateria de reposição"],
    ok:"Problema 02 sai da lista e a central mantém funcionamento na falta de AC.",
    fonte:"manual-actives-rev17.pdf item 27"}},

  j_sir:{sol:{
    t:"Problema 03 — sirene",
    causa:["A sirene está desconectada ou ligada sem o resistor de fim de linha."],
    passos:["Confirme se a sirene está conectada na saída correta.","Verifique se o resistor de fim de linha está instalado em paralelo com o fio da sirene.","Sem o resistor a central entende corte de fiação e acusa problema 03 mesmo com a sirene ligada.","Nas centrais Intelbras equivalentes o resistor é de 2K2 Ω e acompanha o produto — confirme o valor exigido pelo seu modelo no manual.","Refaça as emendas e teste o disparo."],
    fer:["Resistor de fim de linha","Multímetro"],
    ok:"Sirene dispara e o problema 03 sai da lista.",
    fonte:"manual-actives-rev17.pdf item 27"}},

  j_zona:{sol:{
    t:"Problema 05 — curto de zona",
    causa:["Sensor com fio está com a fiação em curto.","Sensor com fio está sem ou com o resistor de fim de linha errado."],
    passos:["Identifique a zona acusada no teclado.","Desconecte o par da zona na borneira e veja se o problema some — se sumir, o defeito está na fiação ou no sensor.","Procure ponto de curto: emenda malfeita, fio prensado, umidade em caixa de passagem.","Confirme o valor do resistor de fim de linha exigido pelo modelo.","Na Intelbras AMT 2010/2110/2018 a fiação de zona é 4×26 AWG ou superior, até 100 m, com resistência total até 40 Ω — use isso como referência de bitola e comprimento."],
    fer:["Multímetro","Resistor de fim de linha correto"],
    ok:"Zona volta a indicar fechada e o problema 05 sai da lista.",
    fonte:"manual-actives-rev17.pdf item 27 + Manual_AMT_2010_2110_2018"}},

  j_com:{p:"Por qual via a central deveria comunicar?",o:[
    {t:"Celular / 4G",v:"s_cel"},{t:"Ethernet ou Wi-Fi",v:"s_eth"},{t:"Linha telefônica",v:"s_tel"}]},
  s_cel:{sol:{
    t:"Problemas 07, 09, 10, 17, 18 — via celular",
    causa:["07: o SIM CARD está sem créditos ou com limite de dados excedido.","17: sem SIM CARD ou PIN errado se o SIM CARD solicitar o código PIN.","18: sem nível de sinal de celular ou operadora não encontrada.","10: falha de comunicação com o módulo de celular.","09: falhou o envio de SMS."],
    passos:["Comece pelo número do problema — ele já aponta a causa.","Problema 17: confirme se o SIM está presente e se pede PIN. Se pedir, remova a exigência de PIN em um celular antes de instalar.","Problema 07: confirme plano ativo e franquia de dados não estourada.","Problema 18: teste o sinal da operadora no local com um celular no mesmo ponto. Se o sinal for fraco, reposicione a antena.","Problema 10: verifique o encaixe do módulo na placa e reenergize a central."],
    fer:["Celular para testar o SIM","Chave de fenda"],
    ok:"Central passa a reportar e o problema sai da lista.",
    fonte:"manual-actives-rev17.pdf item 27"}},
  s_eth:{sol:{
    t:"Problemas 08, 11, 12, 19, 23, 24, 25, 26, 28, 29 — via rede",
    causa:["11: o cabo da rede Ethernet está desconectado.","12: a central não conseguiu obter o endereço IP automaticamente.","23: outro equipamento está usando o mesmo IP da central.","24: não foi encontrado o ponto de acesso, ou o nome foi programado errado.","25: a central não suporta a autenticação do ponto de acesso.","26: o ponto de acesso recusou a senha.","28: a central não consegue conectar à nuvem.","29: algum endereço IP não consegue ser resolvido (DNS).","19: a central está sem comunicação com o módulo de Ethernet ou de rede sem fio."],
    passos:["Leia o número do problema antes de mexer em qualquer configuração — cada número aponta uma causa diferente.","11: cheque o cabo e o LED da porta.","12 ou 23: troque para IP fixo fora da faixa do DHCP, ou corrija o conflito.","24: confirme o SSID exatamente como está no roteador, atenção a maiúsculas.","25: o ponto de acesso está usando autenticação que a central não suporta — mude o modo de segurança do roteador.","26: reprograme a senha da rede.","29: corrija o DNS.","28 sozinho, com rede OK, geralmente é serviço de nuvem fora do ar — confirme antes de refazer a instalação."],
    fer:["Notebook ou celular para testar a rede","Acesso ao roteador"],
    ok:"Central conecta e reporta ao destino de monitoramento.",
    fonte:"manual-actives-rev17.pdf item 27"}},
  s_tel:{sol:{
    t:"Problema 06 — linha telefônica",
    causa:["A linha telefônica está desconectada do alarme."],
    passos:["Teste a linha com um telefone comum no mesmo par.","Confirme que o par entra no borne de linha da central e não em uma saída de ramal.","Verifique emendas e o cabo entre o ponto de telefonia e a central.","Se a linha for de operadora via modem, confirme que a porta de voz está ativa."],
    fer:["Telefone para teste"],
    ok:"Problema 06 sai da lista e a central consegue discar.",
    fonte:"manual-actives-rev17.pdf item 27"}},

  j_sup:{sol:{
    t:"Problemas 04, 15, 16, 27, 33 — dispositivo sem comunicação",
    causa:["04: algum teclado foi retirado, ou teclado sem fio fora do alcance da central.","15: algum sensor de barramento está sem comunicação com a central.","16: algum sensor sem fio, teclado ou controle remoto está com a bateria fraca.","27: alguma sirene de barramento está sem comunicação.","33: algum módulo de PGM (Bus ou Duo) está sem comunicação."],
    passos:["Identifique no teclado qual dispositivo está sendo supervisionado.","Problema 16 é o mais comum e o mais simples: troque a bateria do dispositivo apontado.","Nos dispositivos de barramento (15, 27, 33), confira a ligação dos quatro fios e procure curto na saída de barramento — se houver, a central acusa o problema 22.","Em dispositivo sem fio fora de alcance, aproxime ou use repetidor.","Depois de corrigir, aguarde o ciclo de supervisão antes de concluir que não resolveu."],
    fer:["Baterias de reposição","Multímetro"],
    ok:"Dispositivo volta a ser supervisionado e o problema sai da lista.",
    fonte:"manual-actives-rev17.pdf item 27"}},

  j_arme:{sol:{
    t:"Central não arma",
    causa:["Zona aberta no momento do arme.","Problema ativo bloqueando o arme.","Senha sem permissão para a partição."],
    passos:["Veja qual zona está aberta no teclado e feche o ponto.","Se a central estiver com problema ativo, resolva primeiro — vários problemas bloqueiam o arme.","Confirme se a senha usada tem permissão na partição que você está tentando armar.","A central pode estar programada para reportar tentativa de arme com zona aberta — isso ajuda a rastrear pelo histórico.","Se precisar armar com a zona aberta em caráter emergencial, use anulação (bypass) e registre no relatório."],
    fer:[],
    ok:"Central arma e sinaliza normalmente.",
    fonte:"manual-actives-rev17.pdf itens 14.9.9 e 27"}}
 }},

 intelbras:{titulo:"Central Intelbras", raiz:"i0", nos:{
  i0:{p:"Qual linha você está atendendo?",o:[
    {t:"AMT 8000 (sem fio, 915–928 MHz)",v:"i_8000"},
    {t:"AMT 2010 / 2110 / 2018 (com fio)",v:"i_2018"},
    {t:"ANM 24 Net / ANM 2004 / 2008 (não monitorada)",v:"i_anm"}]},

  i_8000:{p:"Qual o sintoma na AMT 8000?",o:[
    {t:"Dispositivo sem fio não comunica",v:"s_8000rf"},
    {t:"Dúvida de alimentação / bateria",v:"s_8000al"}]},
  s_8000rf:{sol:{
    t:"AMT 8000 — dispositivo sem fio sem comunicação",
    causa:["A AMT 8000 trabalha em 915 a 928 MHz com antena interna e potência de 18 dBm, modulação DSSS BPSK 40 Kbps.","Só aceita os dispositivos sem fio exclusivos da linha 8000."],
    passos:["Confirme que o dispositivo é da linha 8000: XAC 8000, XAS 8000, IVP 8000 Pet, IVP 8000 Pet Cam, XAT 8000, XSS 8000, TX 8000, PGM 8000.","Sensor de 433 MHz de outra linha não funciona nesta central — a faixa é 915–928 MHz.","Verifique a bateria do dispositivo. O teclado XAT 8000 usa 4 baterias CR2450 de 3 V.","Se o alcance for o problema, use o amplificador REP 8000.","Referência de alcance do teclado XAT 8000: até 600 m com visada direta em campo aberto — em ambiente com paredes o valor cai muito."],
    fer:["Baterias CR2450","REP 8000 se precisar de alcance"],
    ok:"Dispositivo volta a ser supervisionado pela central.",
    fonte:"Manual_AMT_8000_portugues_09-20.pdf itens 1 e 3"}},
  s_8000al:{sol:{
    t:"AMT 8000 — alimentação e bateria",
    causa:["Esta central não usa bateria de 12 V como as centrais com fio."],
    passos:["Alimentação AC: 90 a 265 V, com cabo de bitola ≥1 mm.","Alimentação DC: 5,7 V vinda da fonte XFT 8000.","A bateria é de 3,7 Vdc de lítio recarregável e acompanha a central — não substitua por bateria selada de 12 V.","Consumo de referência: 5,2 W só a central; 8,2 W com FXO 8000 e XAG 8000 instalados.","Faixa de operação: -10 °C a 50 °C com até 90% de umidade."],
    fer:["Multímetro"],
    ok:"Central alimentada dentro da especificação de fábrica.",
    fonte:"Manual_AMT_8000_portugues_09-20.pdf item 1"}},

  i_2018:{p:"Qual o sintoma?",o:[
    {t:"Zona não fecha ou acusa problema",v:"s_2018z"},
    {t:"Sirene acusa corte ou curto",v:"s_2018s"},
    {t:"Central desliga as saídas sozinha",v:"s_2018b"}]},
  s_2018z:{sol:{
    t:"AMT 2010/2110/2018 — zona com fio",
    causa:["Fiação fora da especificação, emenda ruim ou resistor de fim de linha incorreto."],
    passos:["A fiação de zona deve ser cabo 4×26 AWG ou superior, com comprimento máximo de 100 m e resistência total de até 40 Ω.","Meça a resistência do laço — acima de 40 Ω a leitura fica instável.","Os bornes são divididos em grupos de três terminais: o do meio é comum e os das laterais são entradas de zona.","Em zona simples, o número da zona é o do lado da palavra COM.","Na AMT 2018 E, a zona duplicada é definida pelo resistor: com 3K9 Ω o sensor passa a ser a zona 11 quando o par é a zona 1.","Confira o valor do resistor antes de concluir que o sensor está com defeito."],
    fer:["Multímetro","Resistores de fim de linha"],
    ok:"Zona lê aberta e fechada de forma estável.",
    fonte:"Manual_AMT_2010_2110_2018_0122_site.pdf + Manual_AMT_2018E"}},
  s_2018s:{sol:{
    t:"AMT 2010/2110/2018 — sirene",
    causa:["Circuito de detecção de corte ou curto do fio da sirene sem o resistor correto."],
    passos:["Ligue o resistor de 2K2 Ω, que acompanha a central, em paralelo com o fio da sirene.","Sem esse resistor a central entende corte de fiação.","A função de detecção de corte ou curto precisa estar ativada no modo de programação para a central reconhecer a falha.","Para ligar mais de uma sirene, o sistema precisa estar equipado com bateria.","Um ruído leve na sirene pode vir do próprio circuito de detecção e não indica defeito."],
    fer:["Resistor 2K2 Ω","Multímetro"],
    ok:"Sirene dispara e a central para de acusar falha na saída.",
    fonte:"Manual_AMT_2010_2110_2018_0122_site.pdf"}},
  s_2018b:{sol:{
    t:"AMT 2018 / 2010 — proteção de bateria cortando as saídas",
    causa:["Caso a tensão na bateria esteja abaixo de 10 V, a central corta as saídas para proteger a bateria."],
    passos:["Meça a tensão da bateria. Abaixo de 10 V a proteção atua e as saídas são cortadas.","Isso é comportamento de projeto, não defeito.","Restabeleça o AC e deixe a bateria carregar; se ela não subir de tensão, troque.","A central também protege contra inversão de polaridade e curto — confira vermelho no positivo e preto no negativo.","É possível bloquear essa proteção pelas configurações gerais do manual, mas nesse caso a bateria será usada até se danificar. Só faça isso com o cliente ciente."],
    fer:["Multímetro","Bateria de reposição"],
    ok:"Saídas voltam a operar com a bateria em tensão normal.",
    fonte:"Manual_AMT_2018E_2018EG_2118EG_3G_02-25_site.pdf"}},

  i_anm:{sol:{
    t:"ANM 24 Net — dados de instalação",
    causa:["Central não monitorada, com receptor sem fio integrado."],
    passos:["Alimentação AC: 90 a 265 Vac automática, com cabo de bitola ≤18 AWG (1 mm).","Bateria: 12 V / 7 Ah, não fornecida.","Saída auxiliar: 14,5 Vdc / 500 mA. Saída de sirene: 500 mA. PGM: 13 Vdc / 50 mA. Dimensione a carga dentro disso.","Zonas: 4 com fio (01 a 04) e 20 sem fio (05 a 24).","Controles remotos: até 30 usuários (00 a 29).","Alcance sem fio: até 100 m com vista direta em campo aberto.","Aceita modulação OOK (não supervisionado) e FSK (supervisionado) — para supervisão de sensor, use dispositivo FSK.","Buffer interno de 128 eventos.","O carregador é inteligente, com proteção contra curto e inversão de polaridade."],
    fer:["Multímetro"],
    ok:"Instalação dentro da especificação de fábrica.",
    fonte:"Manual_ANM_24_Net_portugues_0122_site.pdf itens 1 e 2"}}
 }},

 as321:{titulo:"Central AS-321", raiz:"a0", nos:{
  a0:{p:"O que você precisa saber da AS-321?",o:[
    {t:"Sensor ou controle não é reconhecido",v:"s_a_dip"},
    {t:"Bip incomodando o cliente",v:"s_a_bip"},
    {t:"Sirene toca demais ou de menos",v:"s_a_sir"}]},
  s_a_dip:{sol:{
    t:"AS-321 — codificação por dip switch",
    causa:["A codificação dos sensores e controles remotos é feita por dip switch, não por aprendizado."],
    passos:["Esta central usa receptor de 315 MHz — sensor de 433 MHz não funciona.","A codificação é por dip switch: a combinação no sensor precisa ser idêntica à da central.","Confira chave por chave, com o equipamento desenergizado.","Sensor de outra marca só funciona se aceitar o mesmo padrão de codificação e a mesma frequência."],
    fer:["Chave pequena para dip switch"],
    ok:"Sensor dispara a central normalmente.",
    fonte:"AS321.pdf"}},
  s_a_bip:{sol:{
    t:"AS-321 — desativar o bip",
    causa:["A central emite bip na sirene indicando alarme ligado (bip longo) ou desligado (bip curto), e também bip de alimentação por bateria."],
    passos:["O bip de ligado/desligado é emitido na própria sirene.","Bip de duração maior indica alarme ligado; bip de duração menor indica alarme desligado.","Para desativar, desconecte o jumper identificado como BIP na placa.","Explique ao cliente que sem o bip ele perde a confirmação sonora de arme e desarme."],
    fer:["Nenhuma"],
    ok:"Bip desativado e cliente ciente da mudança.",
    fonte:"AS321.pdf"}},
  s_a_sir:{sol:{
    t:"AS-321 — tempo de sirene",
    causa:["O tempo de disparo de sirene é de 5 minutos com rearme automático, definido de fábrica."],
    passos:["Tempo de disparo: 5 minutos, com rearme automático.","Esse tempo é característica do produto — se o cliente precisa de outro tempo, o equipamento não atende e vale propor troca de modelo.","A caixa plástica tem alojamento para bateria selada de 7 Ah e o carregador é incorporado.","Há indicador sonoro de alimentação por bateria: se estiver apitando, verifique o AC."],
    fer:["Multímetro"],
    ok:"Comportamento da sirene entendido e alinhado com o cliente.",
    fonte:"AS321.pdf"}}
 }}
}
};
