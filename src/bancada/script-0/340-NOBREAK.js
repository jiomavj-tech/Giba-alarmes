
// ═══ NOBREAK — dados e cálculo ═══
const NOBREAK = {
 intro:{t:"A conta que quase todo mundo erra",
  p:"O número que aparece na caixa é VA, não watts. E a conversão entre os dois depende do fator de potência do aparelho, que na linha de entrada costuma ser 0,5. Isso significa que um nobreak de 1440 VA entrega, na prática, cerca de 720 W. Quem soma o consumo dos equipamentos em watts e compara direto com o VA da caixa compra metade do que precisava."},
 marcas:[
  {n:"Lacerda", p:"Tem linha desenvolvida especificamente para segurança eletrônica, e não adaptada de informática. É a diferença que importa: equipamento de CFTV fica ligado 24 horas e tem perfil de consumo diferente de um computador.", conf:false},
  {n:"Intelbras", p:"Linha XNB, com tabelas oficiais de autonomia por cenário de CFTV. A XNB 1440, por exemplo, tem fator de potência 0,5, quatro tomadas, baterias internas de 12 V e 7 Ah, e saída senoidal por aproximação.", conf:true}
 ],
 pontos:[
 {t:"VA não é watt",
  p:"Watts é a potência real que os equipamentos consomem. VA é a potência aparente que o nobreak declara. Watts = VA × fator de potência. Na XNB 1440 o fator é 0,5, então 1440 VA equivalem a 720 W. Sempre converta antes de comparar."},
 {t:"Senoidal pura ou por aproximação",
  p:"Gravadores, câmeras IP e switches usam fonte chaveada, e trabalham melhor com onda senoidal pura. A senoidal por aproximação funciona, mas a recomendação para equipamento de maior valor é a pura. Confira esse dado na ficha antes de comprar — é o que mais diferencia preço entre modelos de mesmo VA."},
 {t:"A autonomia depende da carga, não só do nobreak",
  p:"Quanto menor a carga em relação à capacidade, maior a autonomia. Por isso a regra prática é manter no nobreak só o essencial do sistema — gravador, switch, roteador e modem — e deixar o resto fora. É a forma mais barata de ganhar tempo de autonomia."},
 {t:"Não esqueça o roteador e o modem",
  p:"Proteger só o gravador mantém a gravação e perde a notificação. Se o cliente quer receber aviso durante a queda de energia, o roteador e o modem precisam estar no mesmo no-break."},
 {t:"A central de alarme já tem bateria",
  p:"Central de alarme tem bateria própria de 12 V e 7 Ah. Ela não precisa entrar na conta do nobreak — o que precisa é o que não tem bateria: gravador, switch, rede e monitor."},
 {t:"Rendimento e consumo em vazio",
  p:"Considere rendimento em torno de 90% e um consumo próprio do nobreak de cerca de 3% da potência máxima. São perdas pequenas, mas em cálculo apertado fazem diferença."}
 ],
 // consumos de referência, em watts
 cargas:[
  {n:"DVR sem HD", w:10, f:"Manual MHDX série 1100, Intelbras"},
  {n:"HD 3,5 polegadas", w:8, f:"Consumo típico de disco de vigilância"},
  {n:"Câmera bullet analógica com IR", w:2.3, f:"VHD 1220 B G6, Intelbras"},
  {n:"Câmera dome analógica com IR", w:1.5, f:"VHD 1220 D G6, Intelbras"},
  {n:"Câmera IP PoE 4 MP", w:8.8, f:"DS-2CD2346G2-ISU/SL, Hikvision"},
  {n:"Câmera IP PoE bullet", w:12, f:"DS-2CD2T46G2-ISU/SL, Hikvision"},
  {n:"Switch PoE 8 portas (só o switch)", w:15, f:"Consumo típico, sem contar o PoE entregue"},
  {n:"Roteador ou modem", w:10, f:"Consumo típico"},
  {n:"Monitor 19 polegadas", w:20, f:"Consumo típico"},
  {n:"Módulo de portaria MIP 1000", w:10, f:"Alimentação 5 Vdc / 2 A, Intelbras"}
 ]
};
