
// ═══ CÂMERA COMO ALARME — dissuasão ativa, saída de alarme e áudio ═══
const CAMALARME = {
 intro:{
  t:"A câmera que faz o trabalho da central",
  p:"Existe uma classe de câmera que muda o desenho do projeto: ela detecta a invasão, classifica se é pessoa ou veículo, acende luz de alerta, toca aviso sonoro, fecha um contato de alarme e ainda deixa você falar com quem está lá — tudo dentro do próprio equipamento. Em obra pequena, isso substitui parte do que a central de alarme faria, com menos cabo e menos equipamento. Não substitui tudo, e é importante saber onde está o limite."
 },

 // ── as três arquiteturas possíveis ──
 modos:[
 {id:"a1", n:"01", t:"Câmera sozinha, sem central de alarme",
  quando:"Obra pequena, cliente que não quer central, ou ponto isolado longe da central existente.",
  como:[
   {t:"A câmera detecta e reage sozinha",
    d:"As funções de proteção de perímetro fazem a detecção: cruzamento de linha, detecção de intrusão, entrada em região e saída de região. Quando a regra dispara, a própria câmera aciona a luz de alerta e o aviso sonoro, sem depender de nada externo."},
   {t:"A classificação evita o alarme falso",
    d:"A tecnologia de aprendizado profundo classifica o alvo entre pessoa e veículo, descartando animal, folha e chuva. É o que faz esse tipo de câmera ser usável em área externa — detecção de movimento comum, sem classificação, dispara o dia inteiro."},
   {t:"A notificação vai direto ao celular",
    d:"O evento chega ao aplicativo do fabricante no celular do cliente, com imagem. Dali ele abre o áudio e fala com a pessoa."},
   {t:"O que isso NÃO faz",
    d:"Não toca sirene de 120 dB na fachada, não reporta para central de monitoramento em protocolo de alarme, não tem bateria própria para funcionar na falta de energia, e não arma nem desarma por teclado. Se o cliente espera essas coisas, ele espera uma central de alarme."}],
  limites:["Sem internet, a notificação não sai. A luz e o som locais continuam funcionando, mas ninguém é avisado.",
   "Sem alimentação de reserva, tudo para na queda de energia. Preveja no-break se o projeto exige continuidade.",
   "O aviso sonoro da câmera é de dissuasão, não de alarme sonoro de perímetro. Na linha da Hikvision confirmada, o alto-falante embutido tem 1,2 W."],
  ideal:"Ponto isolado, comércio pequeno, obra ou depósito onde o objetivo é espantar e avisar, não acionar uma monitoradora."},

 {id:"a2", n:"02", t:"Câmera acionando a zona da central existente",
  quando:"Cliente já tem central de alarme e você quer que a câmera vire mais uma zona — que é o caso de linha de intrusão por vídeo.",
  como:[
   {t:"É a saída de alarme da câmera que faz isso",
    d:"Câmeras com saída de alarme fecham um contato quando a regra de detecção dispara. Esse contato vai para uma zona com fio da central, exatamente como um sensor comum."},
   {t:"Confirme o tipo da saída — aqui as marcas divergem",
    d:"Na Hikvision DS-2CD2346G2-ISU/SL o datasheet especifica 1 entrada e 1 saída de alarme, com máximo de 24 Vdc ou 24 Vac e 500 mA. Já o manual da Intelbras VIP 7250 D IA avisa que a saída de alarme é normalmente aberta e NÃO é contato seco, podendo ser necessário um relé conforme a fonte e o circuito ligado. Não assuma que é contato seco só porque se chama saída de alarme."},
   {t:"Resistor de fim de linha, como em qualquer zona",
    d:"O contato entra na zona com o resistor exigido pelo modo de zona da central, instalado junto do ponto de contato e não na régua do painel."},
   {t:"Atenção à polaridade lógica",
    d:"A zona costuma esperar contato fechado em repouso e a saída da câmera costuma ser normalmente aberta. Se não bater, use um relé para inverter. Nunca jumpeie a zona para calar o erro."},
   {t:"A vantagem sobre o caminho pelo gravador",
    d:"Ligando direto da câmera para a central, você não depende de o gravador ter saída de alarme nem do acessório expansor. Em projeto com um ou dois pontos críticos, sai mais barato que comprar o expansor."},
   {t:"E a câmera ainda faz a parte dela",
    d:"Mesmo acionando a central, a câmera continua acendendo a luz de alerta e tocando o aviso — as duas coisas acontecem juntas."}],
  limites:["Cada câmera dessas costuma ter uma única saída de alarme. Para vários pontos, ou você usa várias zonas, ou volta para o expansor do gravador.",
   "A distância entre a câmera e a central é limitada pelo cabo de contato, não pela rede. Ponto muito distante pode não compensar.",
   "Se a central for totalmente sem fio, como o AX PRO, não há borne de zona para receber esse contato."],
  ideal:"Cliente que já tem central e quer que a câmera do portão ou do fundo do quintal vire uma zona de verdade, com sirene."},

 {id:"a3", n:"03", t:"Câmera com botoeira, funcionando como campainha",
  quando:"Cliente quer que alguém no portão consiga chamar, e ele atender pelo celular, sem instalar vídeo porteiro completo.",
  como:[
   {t:"Use a entrada de alarme como botão de chamada",
    d:"Câmeras com entrada de alarme aceitam um contato externo. Ligue uma botoeira comum nessa entrada. Na Intelbras VIP E6400, por exemplo, a entrada usa os pinos ALARM_IN1 e ALARM_GND e pode ser configurada como normalmente aberta ou normalmente fechada."},
   {t:"Configure a entrada para gerar notificação",
    d:"No menu de eventos da câmera, vincule o acionamento da entrada de alarme à notificação por aplicativo, com captura de imagem. Ao apertar a botoeira, o cliente recebe o aviso no celular já com a foto de quem está lá."},
   {t:"O áudio bidirecional completa a conversa",
    d:"Com microfone e alto-falante embutidos, o cliente abre o áudio pelo aplicativo e conversa com a pessoa no portão."},
   {t:"A fechadura pode entrar pela saída de alarme",
    d:"Se a câmera tiver saída de alarme livre, ela pode acionar um relé que libera a fechadura. Confirme a corrente da saída antes: na Hikvision confirmada são 500 mA no máximo, o que não alimenta fechadura diretamente — o relé é obrigatório, com fonte própria para a fechadura."},
   {t:"Onde isso é honestamente melhor que vídeo porteiro",
    d:"Quando não há como passar cabo até um monitor interno, quando o cliente só usa o celular mesmo, ou quando já vai haver câmera naquele ponto de qualquer jeito."}],
  limites:["Isto NÃO é um vídeo porteiro. Não existe monitor interno tocando campainha: é uma notificação de celular. Se o celular estiver no silencioso ou sem internet, ninguém atende.",
   "Não há o toque contínuo de campainha nem o botão físico de abrir porta dentro de casa.",
   "A conversa depende de o cliente abrir o aplicativo, o que leva alguns segundos. O visitante pode desistir antes.",
   "Alinhe isso com o cliente antes de vender, ou ele vai comparar com o vídeo porteiro da casa do vizinho e reclamar."],
  ideal:"Casa sem infraestrutura para vídeo porteiro, cliente que vive no celular, ou portão secundário que não justifica um sistema completo."}
 ],

 // ── modelos confirmados ──
 modelos:[
 {m:"Hikvision", mod:"DS-2CD2346G2-ISU/SL", tipo:"Turret 4 MP · AcuSense", conf:true,
  specs:{
   "Alarme":"1 entrada e 1 saída — máximo 24 Vdc / 24 Vac, 500 mA",
   "Áudio":"1 entrada e 1 saída em bloco de terminais, mais microfone e alto-falante embutidos",
   "Alto-falante":"1,2 W · nível máximo de 95 dB a 10 cm",
   "Dissuasão":"Luz de alerta estroboscópica e aviso sonoro programável",
   "Detecção":"Cruzamento de linha, intrusão, entrada e saída de região",
   "Classificação":"Pessoa e veículo, por aprendizado profundo",
   "Ações vinculadas":"Luz de alerta, aviso sonoro, gravação, captura, e-mail e notificação à central",
   "Lente e ângulo":"2,8 mm = 103° · 4 mm = 83° · 6 mm = 53° (horizontal)",
   "DORI 2,8 mm":"Detectar 60 m · Observar 23,8 m · Reconhecer 12 m · Identificar 6 m",
   "DORI 4 mm":"Detectar 80 m · Observar 31,7 m · Reconhecer 16 m · Identificar 8 m",
   "DORI 6 mm":"Detectar 120 m · Observar 47,6 m · Reconhecer 24 m · Identificar 12 m",
   "Infravermelho":"Até 30 m","Proteção":"IP67",
   "Alimentação":"12 Vdc ±25% com proteção contra inversão, ou PoE 802.3af Classe 3",
   "Consumo":"12 Vdc: 0,65 A, máximo 7,8 W · PoE: máximo 8,8 W",
   "Cartão":"micro SD até 512 GB, com gravação de reposição automática"},
  fonte:"Datasheet oficial DS-2CD2346G2-ISU/SL-C V5.5.112, Hikvision"},

 {m:"Hikvision", mod:"DS-2CD2T46G2-ISU/SL", tipo:"Bullet 4 MP · AcuSense", conf:true,
  specs:{
   "Diferença para o turret":"Mesmo conjunto de recursos, formato bullet",
   "Proteção":"IP67","Alimentação":"PoE 802.3af, 0,34 A a 0,21 A, máximo 12 W",
   "Dimensões":"Ø105 mm × 287,6 mm · cerca de 1.135 g",
   "Dissuasão":"Luz de alerta e aviso sonoro, com áudio bidirecional"},
  fonte:"Datasheet oficial DS-2CD2T46G2-ISU/SL-C, Hikvision"},

 {m:"Intelbras", mod:"VIP 3250 AL IA", tipo:"Bullet Full HD · com alarme", conf:true,
  specs:{
   "Alarme":"Entrada e saída de alarme, para interagir com sensores e centrais",
   "Inteligência":"Inteligência perimetral",
   "Infravermelho":"Até 50 m no modo Noite",
   "Atenção":"Confirme no manual se a saída é contato seco antes de ligar em zona"},
  fonte:"Página do produto VIP 3250 AL IA, Intelbras"},

 {m:"Intelbras", mod:"VIP 7250 D IA", tipo:"Dome · com alarme", conf:true,
  specs:{
   "Saída de alarme":"Normalmente aberta, ligada em ALARM_OUT e ALARM_OUT_GND",
   "ATENÇÃO — não é contato seco":"O manual avisa que por não ser contato seco pode ser necessário um relé, conforme a fonte utilizada e o circuito ligado à saída",
   "Entrada de alarme":"Disponível, com esquema de ligação no manual"},
  fonte:"Manual do usuário VIP 7250 D IA, Intelbras"},

 {m:"Intelbras", mod:"VIP E6400", tipo:"Com entrada e saída de alarme", conf:true,
  specs:{
   "Entrada de alarme":"Pinos 1 (ALARM_IN1) e 3 (ALARM_GND)",
   "Configurável":"Normalmente aberta ou normalmente fechada",
   "Como funciona NA":"O sensor externo manda sinal quando existe alarme",
   "Como funciona NF":"O sensor mantém sinal e corta quando há evento — é o modo que detecta corte de fio"},
  fonte:"Manual do usuário VIP E6400, Intelbras"},

 {m:"Intelbras", mod:"VIP 3280 B AL · VIP 5232 SD IA", tipo:"Outros com alarme", conf:false,
  specs:{
   "Observação":"Também trazem entrada e saída de alarme na linha VIP. Confirme no manual do modelo exato o tipo de saída e a corrente suportada antes de projetar."},
  fonte:"Confirmar no manual do modelo"}
 ],

 // ── comparação honesta ──
 critica:{
 t:"Câmera com alarme substitui a central?",
 blocos:[
 {t:"Em parte, e a parte importa",
  p:"A câmera resolve detectar, avisar e espantar. A central resolve armar e desarmar por teclado, funcionar na falta de energia com bateria própria, reportar para uma monitoradora em protocolo, integrar sensores de várias naturezas e tocar sirene alta de perímetro. São conjuntos diferentes de problema. Vender câmera com dissuasão como se fosse alarme completo gera cliente frustrado."},
 {t:"Onde a câmera ganha da central",
  p:"Onde o problema é alarme falso. A classificação entre pessoa e veículo resolve o que sensor infravermelho comum não resolve: animal, folha, chuva e sombra. Em área externa com vegetação, uma câmera dessas costuma dar menos alarme falso que um sensor externo bem instalado — e ainda registra a imagem do que aconteceu."},
 {t:"Onde a central ganha da câmera",
  p:"Na queda de energia e na queda da internet. A central com bateria continua protegendo e, com módulo celular, continua reportando. A câmera, sem energia, some. É por isso que em projeto que envolve monitoramento profissional a central continua sendo o centro do sistema."},
 {t:"O melhor projeto costuma usar as duas",
  p:"Câmera com dissuasão nos pontos externos, onde o alarme falso mata a credibilidade do sistema, e central com sensores nos pontos internos, onde importa armar, desarmar e reportar. A ponte entre elas é a saída de alarme da câmera entrando numa zona — que é exatamente o modo 02 desta página."},
 {t:"A diferença entre as marcas que mais dá problema",
  p:"A saída de alarme nem sempre é contato seco. O datasheet da Hikvision confirmada especifica limites elétricos claros de 24 V e 500 mA. O manual da Intelbras VIP 7250 D IA diz textualmente que a saída não é contato seco e pode exigir relé. Ligar uma saída com tensão direto numa zona de central danifica a zona. Confirme sempre, e na dúvida use relé — ele custa pouco e isola os dois lados."}]
 }
};
