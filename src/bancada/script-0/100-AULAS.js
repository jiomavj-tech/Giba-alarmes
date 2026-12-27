
// AULAS DE INSTALAÇÃO — todo conteúdo extraído dos manuais em /mnt/project
const AULAS = {
titulo:"Instalar uma central de alarme",
sub:"Oito etapas, na ordem em que se faz na obra. Vale para JFL linha Active e Intelbras AMT.",
lista:[

{id:"a1", n:"01", t:"Escolher onde a central vai morar",
 dur:"Antes de furar a parede",
 porque:"Central mal posicionada é o erro que mais custa caro depois: o invasor acha o painel, o sinal sem fio não fecha, ou a fiação não alcança. Nada disso se conserta sem refazer.",
 passos:[
  {t:"Local discreto e alto", d:"Longe do alcance de crianças e de pessoas estranhas. Se possível perto de uma tomada de rede elétrica e da linha telefônica."},
  {t:"Fixar com parafuso e bucha", d:"A caixa tem que suportar o peso da central mais a bateria selada. Fita dupla face não segura bateria de 7 Ah."},
  {t:"Nunca dentro de móvel de madeira", d:"O manual da JFL é explícito: nunca instale a central dentro de armários, guarda-roupas ou outros móveis de madeira."},
  {t:"Pensar no sinal sem fio antes de fixar", d:"Se o receptor é integrado na central, o local da central define o alcance. Se o receptor fica no teclado, é o local do teclado que manda."},
  {t:"Teclado perto da saída", d:"Instale o teclado próximo ao local de saída e em altura confortável para todos os usuários. Quem chega em casa tem tempo de entrada contado — se o teclado está longe, o tempo estoura e a sirene toca."},
  {t:"Sirene longe da central", d:"Nunca instale a sirene ao lado da central. Isso ajuda o invasor a localizar o painel e quebra a segurança do local."}],
 erros:[
  "Central dentro do armário do hall — parece discreto, mas é o primeiro lugar que se procura e abafa o sinal RF.",
  "Teclado no fundo do corredor: o cliente não consegue desarmar dentro do tempo de entrada.",
  "Caixa presa só com bucha plástica pequena, sem considerar o peso da bateria."],
 teste:"Antes de fixar em definitivo, segure a central no ponto escolhido e teste o sensor sem fio mais distante da casa. Se já falha com a caixa aberta na mão, vai falhar pior fechada e parafusada.",
 fonte:"manual-actives-rev17.pdf itens 2.1, 8.6 e 8.7"},

{id:"a2", n:"02", t:"Energia elétrica e aterramento",
 dur:"Com o disjuntor desligado",
 porque:"O aterramento é o item que mais se pula e o que mais aparece na garantia negada. A Intelbras é direta: sem terra a central funciona, mas fica desprotegida contra raio, e a garantia não cobre o dano.",
 passos:[
  {t:"Disjuntor primeiro", d:"A fiação de alimentação deve ter interruptor ou disjuntor de proteção que permita desligar sem abrir o equipamento. Deixe isso pronto antes de energizar."},
  {t:"JFL com transformador — escolher o borne certo", d:"Para 127 V, ligue o cabo nos bornes 0 e 127 Vac. Para 220 V, nos bornes 0 e 220 Vac. Ligar 220 V no borne de 127 V queima o transformador."},
  {t:"Qual fio vai em qual borne", d:"O borne 0 recebe FASE ou NEUTRO dependendo do local: FASE se a tensão de fase for 127 V; NEUTRO se a tensão de fase for 220 V, comum em cidades com tomadas de uso geral em 220 V."},
  {t:"Cabo de alimentação", d:"Intelbras recomenda bitola ≥ 1 mm para a rede elétrica. Use cordão com plugue acessível ao usuário."},
  {t:"Aterramento é obrigatório", d:"Conecte o terminal Terra ao terra da instalação elétrica. Se a instalação não tiver aterramento, instale uma barra de aterramento e conecte o terminal a ela."},
  {t:"Fusível da JFL", d:"O gabinete tem fusível de 0,5 A protegendo a rede elétrica, com garras para acesso ao terminal porta-fusível. Guarde um sobressalente do mesmo valor na caixa de ferramentas."}],
 erros:[
  "Pular o terra porque a central liga do mesmo jeito. Liga — e o primeiro raio na região leva a placa, sem garantia.",
  "Ligar 220 V no borne de 127 V da JFL.",
  "Trocar o fusível de 0,5 A por um de valor maior para 'não queimar mais'. Ele queima justamente para proteger a placa."],
 teste:"Com tudo ligado, meça a tensão nos bornes antes de energizar a placa. Depois de energizar, confirme a indicação de rede presente no teclado.",
 fonte:"manual-actives-rev17.pdf itens 2.2 e 2.3 + Manual_AMT_2010_2110_2018 item 3.4"},

{id:"a3", n:"03", t:"Bateria e autonomia",
 dur:"Depois do AC funcionando",
 porque:"A bateria é o que mantém o sistema vivo quando falta luz — que é exatamente quando o cliente mais precisa. E é aqui que existe um risco real de incêndio se a escolha for errada.",
 passos:[
  {t:"Bateria recomendada: 12 V / 7 Ah", d:"Chumbo ácido. Tensão do carregador: 14,3 V. Carregador em 3 etapas: corrente constante, tensão constante e tensão de flutuação por 24 horas."},
  {t:"Nunca use bateria veicular", d:"O carregador foi projetado para até 7 Ah. Bateria maior pode causar danos permanentes, superaquecimento e até incêndio. Se o projeto exige mais autonomia, use um inversor."},
  {t:"Polaridade", d:"Vermelho no positivo, preto no negativo. As centrais têm proteção contra inversão, mas a proteção pode acusar problema em vez de simplesmente funcionar."},
  {t:"Recarga automática", d:"Na JFL, quando a bateria cai a 13,3 V o carregador religa sozinho."},
  {t:"Calcular a autonomia", d:"Divida a capacidade da bateria em mA·h pelo consumo total em mA. Exemplo do manual: consumo total de 350 mA com bateria de 7 Ah, que são 7000 mA·h."},
  {t:"AMT 8000 é diferente", d:"Não use bateria de 12 V nela. A AMT 8000 usa bateria de 3,7 Vdc de lítio recarregável que já acompanha a central, e alimentação DC de 5,7 V vinda da fonte XFT 8000."}],
 erros:[
  "Colocar bateria de carro para 'durar mais'. Risco de incêndio, e a garantia cai.",
  "Vender autonomia sem calcular: se o consumo dos periféricos é alto, 7 Ah pode dar poucas horas.",
  "Tentar trocar a bateria da AMT 8000 por uma selada de 12 V."],
 teste:"Com o sistema completo montado, desligue o AC no disjuntor e cronometre. Compare com a conta que você fez. Anote o número real no relatório de entrega.",
 fonte:"manual-actives-rev17.pdf itens 26.5 e 26.5.1 + Manual_AMT_8000 item 1"},

{id:"a4", n:"04", t:"Ligar a sirene",
 dur:"Cabo exclusivo, sempre",
 porque:"Sirene é a etapa com mais armadilha: o resistor de fim de linha vai mesmo quando não há sirene, e compartilhar o negativo com outros acessórios cria falhas que aparecem só no dia do disparo.",
 passos:[
  {t:"Resistor de fim de linha sempre", d:"A JFL é clara: o resistor deve ser usado mesmo se nenhuma sirene estiver conectada. Sem ele, a central acusa falta de sirene."},
  {t:"Intelbras: 2K2 Ω em paralelo, junto da sirene", d:"O resistor de 2K2 Ω acompanha a central e vai em paralelo com o fio da sirene, ligado junto da sirene e não na placa."},
  {t:"O chiado é normal", d:"Sem o resistor a sirene faz um barulho baixo enquanto desligada. Isso vem do circuito de detecção de corte ou curto e não danifica nada — mas incomoda o cliente."},
  {t:"Cabo exclusivo para a sirene", d:"Compartilhar o negativo com outros acessórios pode causar falha de comunicação com o teclado, ou disparo de outra zona no momento em que a sirene tocar."},
  {t:"Quantas sirenes cabem — Intelbras", d:"Corrente total: 200 mA sem bateria, 1 A com bateria. Para ligar mais de uma sirene o sistema precisa estar equipado com bateria."},
  {t:"Só sirene do próprio fabricante — JFL", d:"O manual recomenda usar somente sirenes JFL: a bateria da central é pequena e pode não suportar a corrente de sirenes de outros fabricantes."},
  {t:"Ativar a detecção na programação", d:"Para a central reconhecer corte ou curto do fio da sirene, é preciso ativar essa função no modo de programação. Instalar o resistor sem ativar não protege."}],
 erros:[
  "Colocar o resistor na régua da placa em vez de junto da sirene.",
  "Puxar o negativo da sirene do mesmo par do teclado — a falha só aparece quando a sirene dispara, e é dificílima de rastrear depois.",
  "Instalar o resistor e esquecer de habilitar a detecção na programação."],
 teste:"Dispare a sirene com o sistema na bateria. Na JFL, com a central sem energia elétrica o som cai 20% para economizar bateria — isso é esperado, não é defeito. Depois desconecte o fio da sirene e confirme que a central acusa o problema.",
 fonte:"manual-actives-rev17.pdf itens 8.6 e 8.7 + Manual_AMT_2010_2110_2018 item 3.6"},

{id:"a5", n:"05", t:"Ligar as zonas e escolher o modo",
 dur:"A etapa mais longa",
 porque:"O modo de ligação define se o sistema resiste a sabotagem. Zona sem resistor é a mais fácil de instalar e a mais fácil de burlar: basta pôr o fio do sensor em curto e a central não percebe.",
 passos:[
  {t:"Fiação: bitola, comprimento e resistência", d:"Intelbras: cabo 4×26 AWG ou superior, comprimento máximo de 100 m e resistência total de até 40 Ω. Acima disso a leitura fica instável."},
  {t:"Solde todas as emendas", d:"A JFL exige emenda soldada para não oxidar com o tempo. Emenda torcida com fita funciona no dia da instalação e falha no ano seguinte."},
  {t:"Como ler a borneira", d:"Os bornes vêm em grupos de três terminais: o do meio é o comum (COM) e os das laterais são entradas de zona. Em zona simples, o número da zona é o do lado da palavra COM."},
  {t:"Modo 0 — zona simples sem resistor", d:"O mais simples e o mais vulnerável. Se o fio do sensor for colocado em curto, a central não reconhece o problema. AMT 2010/2110 fica com 4 zonas; AMT 2018 com 8."},
  {t:"Modo 2 — zona simples com resistor e detecção de curto", d:"Aqui o sistema passa a reconhecer curto na fiação e pode disparar a sirene ou só reportar, conforme a configuração."},
  {t:"Modo 4 — zona dupla sem resistor", d:"Dobra as zonas: AMT 2010/2110 vai a 8 e AMT 2018 a 16. O sensor no resistor de 2K2 Ω vira a zona 01; o do resistor de 3K9 Ω vira a zona 05 na AMT 2010/2110 ou a zona 11 na AMT 2018."},
  {t:"Modo 6 — zona dupla completa", d:"Zona dupla com resistor de final de linha, detecção de tamper e de curto-circuito da fiação. É o mais seguro dos modos duplos."},
  {t:"O modo vale para todas as zonas", d:"A configuração escolhida vale para todas as zonas do painel, exceto as do teclado. Não dá para misturar modos na mesma central."},
  {t:"JFL — resistores por função", d:"Na JFL, o valor do resistor também define comportamento: 2K2 arma e desarma a partição A, 3K3 a partição B, e há esquema com 1K para zona com reconhecimento de tamper. O endereço 804 define qual esquema está ativo."},
  {t:"Zonas do teclado são sempre simples", d:"Com zona dupla habilitada, as zonas do teclado continuam funcionando só como zona simples."}],
 esquemas:true,
 erros:[
  "Entregar tudo no modo 0 porque é mais rápido. O sistema vira decorativo contra quem sabe o que está fazendo.",
  "Trocar 3K9 por 3K3 achando que é 'quase igual'. Muda a zona reconhecida.",
  "Passar de 100 m de fiação em zona e culpar o sensor pelo disparo intermitente."],
 teste:"Percorra a casa acionando um sensor por vez e confira no teclado se a zona que acende é a que está no seu croqui. Depois faça um curto proposital em uma zona: no modo com detecção, a central tem que acusar.",
 fonte:"Manual_AMT_2010_2110_2018 itens 3.7 a 3.9 + manual-actives-rev17.pdf item 8.11"},

{id:"a6", n:"06", t:"Ligar os teclados",
 dur:"Um par de fios por teclado",
 porque:"Teclado é onde o cliente encosta todo dia. Fiação compartilhada ou passada junto da rede elétrica gera falha de comunicação que aparece de forma aleatória — o pior tipo de defeito para diagnosticar.",
 passos:[
  {t:"Fiação independente para cada teclado", d:"A JFL exige uma fiação independente por teclado. Não emende dois teclados no mesmo par."},
  {t:"Longe da rede elétrica", d:"Evite passar o cabo do teclado junto com a rede elétrica: a rede influencia a comunicação e gera falhas eventuais."},
  {t:"Cabo blindado em ambiente ruidoso", d:"Em ambientes industriais ou com muito ruído elétrico, use cabo blindado."},
  {t:"Intelbras — T1 e T2", d:"Ligue o T1 do teclado no T1 da central e o T2 do teclado no T2 da central. A alimentação vem da saída auxiliar: vermelho no positivo da AUX, preto no negativo."},
  {t:"Saída auxiliar tem limite", d:"Intelbras: corrente máxima de 1,2 A na AUX, cabo de bitola ≤ 26 AWG. ANM 24 Net: 14,5 Vdc / 500 mA. Some o consumo de tudo que você pendurou ali."},
  {t:"Fonte auxiliar quando estourar", d:"Se a quantidade de teclados passar da capacidade da fonte, use fonte auxiliar e conecte o negativo dela ao negativo da central. Sem esse negativo comum, não funciona."},
  {t:"Endereçar cada teclado", d:"Na JFL, programe o endereço de 01 a 04, ou de 01 a 16 na Active 100 Bus. O teclado com endereço 01 tem tratamento diferenciado."},
  {t:"Caso específico", d:"A Active 100 Bus alimenta 16 teclados TEC-500, mas para 16 teclados TEC-300 é preciso fonte externa."}],
 erros:[
  "Dois teclados no mesmo par de fios para economizar cabo.",
  "Cabo de teclado dentro do mesmo eletroduto da rede elétrica.",
  "Fonte auxiliar sem o negativo interligado ao da central — o teclado simplesmente não conversa."],
 teste:"Com todos os teclados ligados, veja se cada um responde no seu endereço. Depois meça a tensão na AUX com o sistema em disparo, que é o pior caso de consumo.",
 fonte:"manual-actives-rev17.pdf itens 7.4 e 7.5 + Manual_AMT_2010_2110_2018 item 3.5"},

{id:"a7", n:"07", t:"Ajustar os tempos",
 dur:"Programação, com o cliente junto",
 porque:"Tempo mal ajustado é a causa número um de alarme falso e de cliente irritado. E é o ajuste mais barato de fazer: só programação.",
 passos:[
  {t:"Tempo de entrada — padrão 60 s", d:"Tempo que o usuário tem para entrar passando por uma zona temporizada e desarmar sem que a sirene dispare. Endereços 401 e 411 na JFL."},
  {t:"Tempo de saída — padrão 60 s", d:"Tempo para sair passando por zonas temporizadas 1, 2 ou seguidora depois de armar, sem disparo. Endereços 402 e 412."},
  {t:"Meça o tempo real do cliente", d:"Cronometre o percurso do portão até o teclado, andando no ritmo de quem chega com sacola na mão. Depois some folga. 60 s de fábrica pode ser demais numa loja e de menos num sítio."},
  {t:"Tempo de disparo da sirene — padrão 5 min", d:"Tempo em minutos que a sirene fica tocando quando há violação. Endereços 403, 405, 413 e 415 na JFL. A Active 100 Bus usa só o 403."},
  {t:"Zona inteligente", d:"Endereço 425: tempo em segundos dentro do qual precisam acontecer duas aberturas da zona para gerar disparo. Serve para reduzir alarme falso em ponto sensível."},
  {t:"Combine com a vizinhança", d:"Sirene tocando 5 minutos às três da manhã é o que faz o cliente desligar o sistema por conta própria. Explique o número antes de programar."}],
 erros:[
  "Deixar tudo no padrão sem cronometrar o percurso real.",
  "Reduzir demais o tempo de entrada e gerar disparo toda vez que o cliente chega.",
  "Programar zona da garagem como instantânea quando ela deveria ser temporizada."],
 teste:"Arme e saia pelo caminho normal. Volte pela porta principal e desarme, cronometrando. Faça isso com o cliente do lado, na velocidade dele, não na sua.",
 fonte:"manual-actives-rev17.pdf itens 8.4.1 a 8.4.4"},

{id:"a8", n:"08", t:"Testar antes de entregar",
 dur:"Não pule esta",
 porque:"A instalação só está pronta quando você provou que funciona. Testar na frente do cliente também transfere confiança — e evita o chamado de garantia na semana seguinte.",
 passos:[
  {t:"Zona por zona", d:"Acione cada sensor e confirme no teclado que a zona correta acende. Use a função de teste de sensores da central em vez de armar e disparar a casa inteira."},
  {t:"Bateria de sensor sem fio", d:"As centrais têm teste de bateria de sensores sem fio. Rode antes de entregar: um sensor com bateria fraca vai gerar chamado em poucas semanas."},
  {t:"Queda de energia real", d:"Desligue o disjuntor e confirme que o sistema continua armando, desarmando e disparando. Cronometre para saber a autonomia real."},
  {t:"Sirene sob bateria", d:"Dispare com o AC desligado. Na JFL o som cai 20% nessa condição — é normal, mas confirme que continua audível de fora."},
  {t:"Corte e curto propositais", d:"Desconecte o fio da sirene: a central deve acusar. Faça curto em uma zona com detecção: deve acusar também. Se não acusar, a função não foi habilitada."},
  {t:"Comunicação", d:"Force um evento e confirme com a monitoradora que ele chegou. Não confie no LED — confirme do outro lado."},
  {t:"Limpar os problemas pendentes", d:"Depois de tudo corrigido, limpe a indicação de bateria fraca e de problemas no barramento, para o cliente receber o teclado limpo."},
  {t:"Ensinar o cliente", d:"Arme, desarme, mostre onde vê zona aberta, explique o bip de saída e o que fazer se a sirene disparar sem motivo. Deixe anotado o croqui de zonas."}],
 erros:[
  "Entregar sem testar em bateria — o defeito só aparece na primeira queda de energia.",
  "Confiar no LED da central para dizer que a comunicação está OK, sem confirmar com a monitoradora.",
  "Sair sem explicar o sistema. O cliente desarma errado três vezes e liga achando que o equipamento está com defeito."],
 teste:"O teste desta etapa é a própria entrega: deixe o cliente armar e desarmar sozinho na sua frente, sem você tocar no teclado.",
 fonte:"Manual_AMT_2010_2110_2018 itens 5.20 e 5.21 + manual-actives-rev17.pdf item 8.7"}
]
};
