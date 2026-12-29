// ═══ PROJETO DE ALARME HIKVISION AX PRO ═══
// Limites do datasheet oficial do DS-PWA96-M-WB e tipos de zona do manual do AX PRO.
//  D = Datasheet DS-PWA96-M-WB (Hikvision, arquivo de 09/12/2025)
//  U = AX PRO User Manual UD25814B v1.2.9 (seção Zone Management e anexo de tipos de zona)
//  R = Datasheet DS-PM1-O1L-WB (relé sem fio de 433 MHz, Hikvision, 12/11/2025)
// O que é sugestão da Giba vem com sug:true.
const AXP_FONTES={
 D:"Datasheet DS-PWA96-M-WB (Hikvision, arquivo de 09/12/2025)",
 U:"AX PRO User Manual UD25814B v1.2.9 (Hikvision)",
 R:"Datasheet DS-PM1-O1L-WB (Hikvision, 12/11/2025)",
 T:"Datasheet DS-PM1-I1-WB V1.0 (Hikvision, 03/2023) e manual UD23557B-A",
 MC:"Datasheet DS-PDMC-EG2-WB(B) (Hikvision, 11/11/2025)",
 PIR:"Datasheet DS-PDP15P-EG2-WB(B) (Hikvision, 11/11/2025)",
 PC:"Datasheet DS-PDPC12P-EG2-WB(B) (Hikvision, 11/11/2025)",
 H:"Hik-Partner Pro Mobile Client User Manual (Hikvision, 2023)"
};
// Nome de cada tipo de zona como aparece em Zone Type no aplicativo (manual U, Device Management).
const AXP_ZONA_APP={delay:"Delay Zone",follow:"Follow Zone",instant:"Instant Zone",panic:"Panic Zone",fire:"Fire Zone",gas:"Gas Zone",medical:"Medical Alarm",h24:"24-hour Zone",key:"Keyswitch Zone",timeout:"Timeout Zone",off:"Disabled"};
// Aparelho de referência da Hikvision (433 MHz) para cada tipo de zona, pela ficha oficial.
const AXP_FICHA={
 "Contato magnético":{m:"DS-PDMC-EG2-WB(B)", f:"MC",
   t:"Abre até 43 mm entre ímã e sensor, 1 pilha CR123A (até 5 anos em repouso), 1,2 km em campo aberto. Tem entrada com fio NF, NA ou contagem de pulsos."},
 "Infravermelho":{m:"DS-PDP15P-EG2-WB(B)", f:"PIR",
   t:"Alcance de 15 m, imune a animal de até 30 kg, altura de 1,8 a 2,4 m, 1 pilha CR123A (até 5 anos em repouso), 1,2 km em campo aberto."},
 "Infravermelho com câmera (PIRCAM)":{m:"DS-PDPC12P-EG2-WB(B)", f:"PC",
   t:"Alcance de 12 m, imune a animal de até 30 kg, foto de até 640 × 480, altura de 1,8 a 2,4 m, 3 pilhas CR123A (até 6 anos em repouso), 800 m em campo aberto."}
};
const AXP_LIM={
 zonas:96,        // D: 96 zonas ou saídas sem fio
 pircam:48,       // D: até 48 PIRCAM
 teclados:8,      // D: 8 teclados (contando leitor de tag)
 tags:48,         // D
 sirenes:6,       // D: 6 sirenes sem fio
 repetidores:4,   // D
 controles:48,    // D: 48 controles
 areas:32,        // D
 usuarios:46,     // D: 1 instalador, 1 administrador e 46 usuários
 tempoMax:45,     // U: tempo de entrada ou saída até 45 s (EN 50131-1)
 bateriaH:12      // D: até 12 horas na bateria interna
};
// Tipos de zona do manual (anexo de tipos de zona), com o uso de cada um.
const AXP_TIPOS=[
 {id:"delay",   t:"Temporizada (Delay)",   d:"Porta de entrada e saída, onde fica o teclado."},
 {id:"follow",  t:"Seguidora (Follow)",    d:"Caminho até o teclado: temporizada só durante o tempo de entrada."},
 {id:"instant", t:"Instantânea (Instant)", d:"Dispara na hora com o sistema armado."},
 {id:"panic",   t:"Pânico (Panic)",        d:"24 horas: botão de pânico, fumaça, quebra de vidro."},
 {id:"fire",    t:"Incêndio (Fire)",       d:"24 horas, reporta incêndio."},
 {id:"gas",     t:"Gás (Gas)",             d:"24 horas, reporta gás."},
 {id:"medical", t:"Médica (Medical)",       d:"24 horas, reporta alarme médico."},
 {id:"h24",     t:"24 horas (24-hour)",    d:"Sempre ativa, com som e luz, armada ou não."},
 {id:"key",     t:"Chave (Keyswitch)",     d:"Arma e desarma por contato externo."},
 {id:"timeout", t:"Tempo limite (Timeout)", d:"Alarma se ficar acionada além do tempo."},
 {id:"off",     t:"Desabilitada (Disabled)", d:"Ignora o detector (use no lugar de arrancar um com defeito)."}
];
// O transmissor de entrada é o DS-PM1-I1-WB: o texto guardado nos projetos fica o mesmo, só o nome mostrado muda.
const AXP_TRANSM="Transmissor de entrada (contato seco)";
function axpDispNome(d){ return d===AXP_TRANSM?"Transmissor DS-PM1-I1-WB (contato seco ou cerca)":d; }
const AXP_DISP=["Contato magnético","Infravermelho","Infravermelho com câmera (PIRCAM)","Infravermelho externo","Fumaça","Botão de pânico","Quebra de vidro","Transmissor de entrada (contato seco)","Outro"];
