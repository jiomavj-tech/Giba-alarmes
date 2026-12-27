
const CONCEITOS = [
{
 id:"c1", t:"O que o resistor faz numa zona",
 sub:"Por que o fabricante insiste nele",
 blocos:[
  {tt:"O problema que ele resolve",
   p:"Numa zona sem resistor, a central só sabe duas coisas: o laço está fechado ou está aberto. Sensor fechado significa tudo em ordem. Quem quer burlar o sistema não precisa mexer no sensor: basta achar o fio, descascar e torcer os dois condutores. O laço fica fechado para sempre, o sensor pode ser arrancado da parede e a central continua achando que está tudo bem. O manual da Intelbras descreve exatamente isso no modo 0: se o fio do sensor for colocado em curto-circuito, a central de alarme não irá reconhecer o problema."},
  {tt:"O que muda com o resistor",
   p:"Com o resistor no circuito, a central deixa de ler apenas aberto e fechado e passa a ler um valor. Em condição normal ela enxerga o valor do resistor. Se o fio for cortado, ela enxerga circuito aberto. Se o fio for colocado em curto, ela enxerga zero. São três estados diferentes em vez de dois, e é isso que permite reconhecer a sabotagem. O manual chama essa função de detecção de curto-circuito da fiação."},
  {tt:"Onde ele vai — o erro que anula tudo",
   p:"O resistor tem que ficar junto do sensor, na ponta da linha. O manual é explícito: o resistor de 2K2 Ω deve ser instalado junto com o sensor e não deve ser instalado diretamente no borne da zona, pois este não terá nenhuma utilidade. Se você prende o resistor na régua da central, ele passa a ficar do lado de cá do trecho de fio que você queria proteger. Quem cortar ou curto-circuitar o cabo lá fora não muda nada no que a central lê. É a instalação mais comum de se ver e não protege nada."},
  {tt:"O mesmo vale para a sirene",
   p:"Na saída de sirene o princípio é idêntico. A Intelbras manda ligar o resistor de 2K2 Ω, que acompanha a central, em paralelo com o fio da sirene, e ligado junto da sirene. A JFL vai além: o resistor de fim de linha deve ser usado mesmo se não houver nenhuma sirene conectada."},
  {tt:"Habilitar na programação",
   p:"Instalar o resistor não basta. Para que a central de alarme reconheça o corte ou curto-circuito do fio da sirene é necessário ativar esta função no modo de programação. O mesmo vale para as zonas: o modo de ligação é escolhido por programação, na seção Configuração da ligação de sensores. Resistor instalado com a função desligada é resistor decorativo."}],
 tabela:{tt:"Identificar o resistor pelas faixas",
   nota:"Quatro faixas, sendo a última a tolerância (dourada, 5%). Leia sempre a partir da ponta oposta à faixa dourada.",
   linhas:[["2K2 Ω","vermelho · vermelho · vermelho","Zona 01 na zona dupla, e final de linha"],
           ["3K9 Ω","laranja · branco · vermelho","Zona 05 na AMT 2010/2110 ou zona 11 na AMT 2018"],
           ["3K3 Ω","laranja · laranja · vermelho","Partição B no esquema de receptor da JFL"],
           ["1K Ω","marrom · preto · vermelho","Aparece no esquema de tamper da JFL"]]},
 aviso:"Na dúvida, meça com o multímetro na escala de resistência antes de instalar. Faixa lida errado é a causa de zona que aparece trocada no teclado.",
 fonte:"Manual_AMT_2010_2110_2018_0122_site.pdf itens 3.6 e 3.7 + manual-actives-rev17.pdf itens 8.6 e 8.11"
},
{
 id:"c2", t:"O que é dobrar as zonas",
 sub:"Dois sensores num par de fios",
 blocos:[
  {tt:"O que a zona dupla faz",
   p:"Com a função Zona dupla habilitada, o sistema reconhece duas zonas por borne de entrada. A AMT 2010/2110 sai de 4 para 8 zonas com fio na central, e a AMT 2018 sai de 8 para 16. Você não passa cabo novo e não troca a central: os dois sensores dividem o mesmo par de fios até o painel."},
  {tt:"Como a central distingue um do outro",
   p:"Cada sensor recebe um resistor de valor diferente em série. Os dois ramos ficam em paralelo no mesmo borne. Como cada resistor tem um valor próprio, o valor que chega na entrada muda conforme qual dos dois sensores abriu — e é assim que a central identifica qual zona foi violada, mesmo com os dois no mesmo fio. É por isso que trocar 3K9 por 3K3 achando que é quase igual faz a zona aparecer errada no teclado."},
  {tt:"Qual sensor vira qual zona",
   p:"O manual define a regra e ela não é escolha do instalador: o sensor ligado no resistor de 2K2 Ω fica sendo a zona 01, e o sensor ligado ao resistor de 3K9 Ω fica sendo a zona 05 na AMT 2010/2110, ou a zona 11 na AMT 2018. Ou seja, na AMT 2018, o par da zona 1 recebe também a zona 11; o da zona 2 recebe a 12, e assim por diante."},
  {tt:"O que a zona dupla não resolve",
   p:"Zona dupla economiza cabo, não melhora segurança por si só. O modo 4 é zona dupla e continua sem reconhecer curto-circuito da fiação — o manual diz que é a configuração menos segura para zonas duplas. Quem quer as duas coisas ao mesmo tempo, mais zonas e proteção contra sabotagem, usa o modo 6."},
  {tt:"As zonas do teclado ficam de fora",
   p:"Com zona dupla habilitada, as zonas do teclado continuam funcionando apenas como zona simples. E a configuração escolhida vale para todas as zonas do painel: não dá para deixar metade em zona dupla e metade em simples."}],
 tabela:{tt:"Quantas zonas você ganha",
   nota:"Contagem das zonas com fio no painel, sem contar as zonas de teclado adicionais.",
   linhas:[["AMT 2010 / 2110","4 zonas simples","8 zonas em modo duplo"],
           ["AMT 2018","8 zonas simples","16 zonas em modo duplo"]]},
 aviso:"Antes de dobrar as zonas, confirme se a fiação existente aguenta: cabo 4×26 AWG ou superior, até 100 m e resistência total de até 40 Ω. Zona dupla numa linha longa e fina é receita de leitura instável.",
 fonte:"Manual_AMT_2010_2110_2018_0122_site.pdf itens 3.7 a 3.9"
}
];
