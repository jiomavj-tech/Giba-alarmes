
// ═══ MONTADOR DE PROJETO ═══
// Famílias de central. A integração muda por família, não por modelo.
const FAMILIAS = [
{id:"jfl", marca:"JFL", nome:"Central JFL linha Active", cor:"t-jfl",
 modelos:"Active 8W · 20 Ultra · 20 Bus · Full 32 · 100 Bus",
 tipo:"Com fio e barramento, com receptor 433 MHz",
 base:{"Zonas com fio":"Sim, com resistor de fim de linha","PGM":"4 a 16 conforme o modelo",
   "Resistor zonas 1 a 9":"2K2 Ω","Resistor zonas 11 a 19":"3K3 Ω",
   "Configuração de zona":"Endereço 804, teclas 1 a 5","Partição de eletrificador":"Sim, além das 2 partições reais"}},
{id:"amt", marca:"Intelbras", nome:"Central Intelbras AMT", cor:"t-int",
 modelos:"AMT 2010 · 2110 · 2018 · 2018 E · 2118 EG",
 tipo:"Com fio, com receptor opcional",
 base:{"Zonas com fio":"Sim, 8 modos de ligação (0 a 7)","PGM":"Sim, contato normalmente aberto",
   "Resistor zona 01 do par":"2K2 Ω","Resistor segunda zona do par":"3K9 Ω",
   "Configuração de zona":"Configuração da ligação de sensores, modos 0 a 7",
   "Saída auxiliar":"1,2 A"}},
{id:"anm", marca:"Intelbras", nome:"Central Intelbras ANM", cor:"t-int",
 modelos:"ANM 24 Net · ANM 2004 MF · ANM 2008 MF",
 tipo:"Não monitorada, com receptor integrado",
 base:{"Zonas com fio":"4 zonas (01 a 04) na ANM 24 Net","Zonas sem fio":"20 (05 a 24)",
   "PGM":"13 Vdc / 50 mA","Saída auxiliar":"14,5 Vdc / 500 mA","Saída de sirene":"500 mA",
   "Limitação":"Não é monitorada — não reporta para central de monitoramento"}},
{id:"axpro", marca:"Hikvision", nome:"Central Hikvision AX PRO", cor:"t-hik",
 modelos:"AX PRO série 64 e 96",
 tipo:"Totalmente sem fio, Tri-X bidirecional",
 base:{"Zonas com fio":"Não possui na central: entram pelo transmissor DS-PM1-I1-WB ou pela entrada com fio do contato DS-PDMC-EG2-WB(B)",
   "Tipos de zona":"11, incluindo Fire, Gas, Panic, Timeout e Keyswitch",
   "Câmera vinculada":"Sim, câmera IP vinculada à zona","Saída":"Relé sem fio DS-PM1-O1L-WB (36 Vcc, 5 A)",
   "Configuração":"Hik-Partner Pro e Hik-Connect, sem endereço numérico"}}
];
