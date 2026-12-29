
// ═══ MODELOS QUE ATENDEM CADA COMPONENTE DO PROJETO ═══
// conf: true  = requisito confirmado em manual ou datasheet do fabricante
// conf: false = precisa ser confirmado na ficha do modelo antes de comprar
const MODELOS = {

cerca:{
 req:"O eletrificador precisa ter saída de CONTATO SECO. O manual do ECR-18 é explícito: nunca ligar saída com nível de tensão nas zonas da central.",
 opcoes:[
  {m:"JFL", mod:"ECR-18 Plus", nota:"Saídas DISP e ARME em contato seco. Resistência máxima de perímetro de 5.000 Ω. Saída auxiliar de 300 mA.", conf:true,
   fonte:"Manual ECR-18 Plus e 18i Plus, JFL"},
  {m:"JFL", mod:"ECR-18i Plus", nota:"Mesma família, com resistência máxima de perímetro maior: 13.000 Ω. Escolha este em perímetro longo.", conf:true,
   fonte:"Manual ECR-18 Plus e 18i Plus, JFL"},
  {m:"Intelbras", mod:"ELC 6012 NET", nota:"STATUS DISP. é contato seco (atua NF) e STATUS CERCA também (NA com o sistema desativado). Ligue nas entradas ZONA e COM da central, cabo até 100 m e 80 Ω. A entrada ENT. LIGA aceita a PGM da central com negativo comum.", conf:true,
   fonte:"Manual ELC 6012 NET (rev. 04-26), itens 4.1 e 4.2"},
  {m:"Intelbras", mod:"Outros modelos ELC", nota:"Confirme na ficha do modelo específico se a saída de disparo é contato seco antes de ligar em zona.", conf:false,
   fonte:"Confirmar no datasheet do modelo"},
  {m:"—", mod:"Outros fabricantes", nota:"Qualquer eletrificador serve, desde que a saída de disparo seja contato seco e o produto tenha certificado do Inmetro conforme a NBR IEC 60335-2-76.", conf:false,
   fonte:"Confirmar no manual do equipamento"}
 ]},

dvr:{
 req:"Para o DVR acionar uma zona da central, ele precisa de SAÍDA DE ALARME. Boa parte da linha básica não tem — resolve-se com o acessório Multi-box.",
 opcoes:[
  {m:"Intelbras", mod:"Multi-box (acessório)", nota:"É o caminho para toda a linha Multi HD. Tem 16 entradas de alarme NO/NC e 6 saídas de relé, conectado pela RS485. Compatível com todos os DVRs Multi HD com firmware atualizado. Um DVR aceita até 4 unidades. Fonte de 12 V / 1 A não acompanha.", conf:true,
   fonte:"Datasheet Multi-box, Intelbras"},
  {m:"Intelbras", mod:"MHDX 1104 / 1108 / 1116", nota:"Não tem entrada nem saída de alarme embutida. Funciona, mas só com Multi-box — some esse custo ao orçamento.", conf:true,
   fonte:"Manual MHDX série 1100, Intelbras"},
  {m:"Intelbras", mod:"MHDX 3104 / 3108 / 3116", nota:"Mesma situação da série 1100: o alarme vem pelo Multi-box, via RS485.", conf:true,
   fonte:"Manual MHDX série 3100, Intelbras"},
  {m:"Intelbras", mod:"MHDX 5016", nota:"Linha superior, com saída de relé própria de 30 Vdc/2 A ou 125 Vac/1 A. Não precisa de Multi-box para acionar uma carga.", conf:true,
   fonte:"Manual MHDX 5016, Intelbras"},
  {m:"Hikvision", mod:"DS-7200 Turbo HD", nota:"Costuma trazer conectores de entrada e saída de alarme no próprio painel traseiro. Confirme na ficha do sufixo exato do modelo, porque a linha tem muitas variantes.", conf:false,
   fonte:"Turbo HD DVR User Manual, Hikvision"}
 ]},

vp:{
 req:"O vídeo porteiro precisa ter a saída DVR/Alarme, acionada pelo sensor de violação da tampa. Nem todo vídeo porteiro tem.",
 opcoes:[
  {m:"Intelbras", mod:"IV 7010 HS", nota:"Modelo com monofone. Saída DVR/Alarme confirmada, com chaves S2 para escolher a função. Entradas de vídeo 1 e 2 balanceadas, 3 e 4 não.", conf:true,
   fonte:"Manual IV 7010 HS, Intelbras"},
  {m:"Intelbras", mod:"IV 7010 HF", nota:"Mesma saída, versão viva-voz sem monofone.", conf:true,
   fonte:"Manual IV 7010 HS / Guia IV 7010 HF, Intelbras"},
  {m:"Intelbras", mod:"IV 7010 HF HD", nota:"Versão HD do viva-voz. Atenção: aqui as quatro entradas de vídeo são balanceadas e o balun exigido é o HD, diferente dos outros dois.", conf:true,
   fonte:"Guia de instalação IV 7010 HF HD, Intelbras"},
  {m:"JFL", mod:"Linha de vídeo porteiros JFL", nota:"A JFL tem vídeo porteiro próprio, mas a saída DVR/Alarme não está confirmada nos manuais consultados aqui. Confirme antes de projetar essa integração.", conf:false,
   fonte:"Confirmar no manual do modelo"},
  {m:"Hikvision", mod:"DS-KV6113-WPE1(C)", nota:"Módulo externo IP com PoE. Não tem a saída DVR/Alarme do modelo analógico — tem terminais próprios (NC/NO/COM para fechadura, AIN1 para contato de porta, AIN3 para botoeira). A integração com alarme é outra lógica.", conf:true,
   fonte:"Video Intercom Villa Door Station User Manual, Hikvision"}
 ]},

fumaca:{
 req:"Detector com contato de saída para ligar em zona. O de 4 fios (alimentado à parte, com contato seco) é mais simples de integrar e de diagnosticar que o de 2 fios.",
 opcoes:[
  {m:"—", mod:"Detector de 4 fios com contato seco", nota:"Alimentação separada e contato de saída independente. É o mais previsível para integrar em zona de incêndio de qualquer central com fio.", conf:false,
   fonte:"Confirmar no manual do modelo"},
  {m:"—", mod:"Detector de 2 fios", nota:"Usa a própria zona para alimentar e sinalizar. Mais econômico em cabo, porém mais difícil de diagnosticar quando dá problema.", conf:false,
   fonte:"Confirmar no manual do modelo"},
  {m:"Hikvision", mod:"Detector sem fio da linha AX PRO", nota:"Para o painel AX PRO, use detector da própria linha e da mesma frequência (433 MHz na -WB vendida no Brasil, 868 MHz na -WE): o painel usa o protocolo Tri-X e não aceita dispositivo de outra marca. Tipo de zona Fire, ativo 24 horas.", conf:true,
   fonte:"AX PRO User Manual, Hikvision"}
 ]},

pgm:{
 req:"A PGM é saída de COMANDO, de baixa corrente. Qualquer carga real exige relé entre ela e o equipamento. Confirme a corrente da saída antes de escolher o relé.",
 opcoes:[
  {m:"JFL", mod:"Módulos de PGM Bus ou Duo", nota:"Expandem as saídas nas centrais Active com barramento, e são supervisionados — a central acusa o problema 33 se um módulo perder comunicação.", conf:true,
   fonte:"Manual da linha Active, JFL"},
  {m:"Intelbras", mod:"AMT 2010 / 2110 / 2018", nota:"Saída auxiliar de 1,2 A. PGM programada pelo comando ENTER + 50, com 9 modos e 12 eventos disponíveis.", conf:true,
   fonte:"Manual AMT 2010/2110/2018, Intelbras"},
  {m:"Intelbras", mod:"ANM 24 Net", nota:"Atenção ao limite: PGM de 13 Vdc e apenas 50 mA. Escolha um relé cuja bobina consuma menos que isso — muitos relés comuns de 12 V passam de 30 mA, sobrando pouca margem.", conf:true,
   fonte:"Manual ANM 24 Net, Intelbras"},
  {m:"—", mod:"Relé de 12 V com bobina de baixo consumo", nota:"Item que quase sempre falta no orçamento. Um por carga. Para carga alta, contactora em vez de relé.", conf:false,
   fonte:"Dimensionar conforme a carga"}
 ]},

audio:{
 req:"A central de alarme não faz áudio bidirecional. Quem faz é o gravador com entrada e saída de áudio, ou o vídeo porteiro, ou câmera IP com alto-falante.",
 opcoes:[
  {m:"Intelbras", mod:"MHDX 1104 / 1108 / 1116", nota:"1 entrada e 1 saída de áudio RCA. Nos modelos 1108 e 1116 há mais canais de áudio via IP: 10 e 18 respectivamente.", conf:true,
   fonte:"Manual MHDX série 1100, Intelbras"},
  {m:"—", mod:"Microfone de CFTV alimentado", nota:"Precisa de alimentação própria — some o consumo à saída auxiliar no dimensionamento da fonte.", conf:false,
   fonte:"Confirmar no datasheet"},
  {m:"Hikvision", mod:"Câmera IP com áudio bidirecional", nota:"Nem todo modelo tem alto-falante. Confirme na ficha do modelo exato antes de prometer áudio de volta.", conf:false,
   fonte:"Datasheets Hikvision"},
  {m:"Intelbras", mod:"IV 7010 HF / HF HD", nota:"O vídeo porteiro viva-voz já cobre o áudio bidirecional no ponto do portão.", conf:true,
   fonte:"Guia IV 7010 HF HD, Intelbras"}
 ]},

sirene:{
 req:"Use sirene do próprio fabricante da central quando possível. O manual da JFL avisa que a bateria da central pode não suportar a corrente de sirenes de outras marcas.",
 opcoes:[
  {m:"JFL", mod:"Sirenes JFL", nota:"O manual recomenda somente sirenes JFL. Nos modelos com barramento, a sirene é supervisionada e a central acusa o problema 27 se perder comunicação.", conf:true,
   fonte:"Manual da linha Active, JFL"},
  {m:"Intelbras", mod:"Sirenes compatíveis com AMT", nota:"200 mA sem bateria e 1 A com bateria. Para mais de uma sirene, o sistema precisa ter bateria instalada. Resistor de 2K2 Ω acompanha a central.", conf:true,
   fonte:"Manual AMT 2010/2110/2018, Intelbras"},
  {m:"Intelbras", mod:"Sirene para ANM 24 Net", nota:"Limite de 500 mA na saída. Sirenes potentes passam disso com facilidade — confira o consumo antes de comprar.", conf:true,
   fonte:"Manual ANM 24 Net, Intelbras"},
  {m:"Hikvision", mod:"Sirene sem fio da linha AX PRO", nota:"Cadastrada como dispositivo supervisionado. Falha de sirene bloqueia o arme do sistema — resolva antes de entregar.", conf:true,
   fonte:"AX PRO User Manual, Hikvision"}
 ]},

monit:{
 req:"A central precisa ser monitorável e ter caminho de comunicação. Central não monitorada não reporta para empresa de monitoramento, por mais que notifique o aplicativo.",
 opcoes:[
  {m:"JFL", mod:"Módulo MGP-04 4G", nota:"Comunicação celular para a linha Active. A central acusa problemas específicos: 17 para PIN do SIM, 18 para sinal de operadora.", conf:true,
   fonte:"Manual da linha Active, JFL"},
  {m:"JFL", mod:"Módulo ME-05 WB", nota:"Ethernet e Wi-Fi. Os modelos mais novos da linha já trazem Ethernet, Wi-Fi e Bluetooth integrados — confira se o seu precisa do módulo.", conf:true,
   fonte:"Manual da linha Active, JFL"},
  {m:"Intelbras", mod:"AMT 2018 E / EG / 2118 EG", nota:"Centrais monitoradas com Ethernet ou GPRS. Reportam para dois destinos IP.", conf:true,
   fonte:"Manual AMT 2018 E/EG/2118 EG, Intelbras"},
  {m:"Intelbras", mod:"AMT 2018 E3G", nota:"Atenção: é compatível somente com módulo 3G. Comprar o módulo errado é erro comum nessa linha.", conf:true,
   fonte:"Manual AMT 2018 E3G, Intelbras"},
  {m:"Intelbras", mod:"ANM 24 Net e ANM 2004/2008 MF", nota:"NÃO SERVE para monitoramento profissional. São centrais não monitoradas — notificam o app do cliente, mas não reportam em protocolo para monitoradora.", conf:true,
   fonte:"Manual ANM 24 Net, Intelbras"},
  {m:"Hikvision", mod:"AX PRO série 64 e 96", nota:"Protocolos SIA DC-09, Contact ID e ISUP 5.0. Caminho primário LAN ou Wi-Fi, reserva por dados móveis. Confirme que a monitoradora do cliente aceita um desses protocolos.", conf:true,
   fonte:"AX PRO User Manual, Hikvision"}
 ]}
};
