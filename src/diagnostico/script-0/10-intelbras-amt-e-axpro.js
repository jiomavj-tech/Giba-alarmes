
(function(){
const MANUAL = "Manual AMT 2010/2110/2018";
const REF2010=/Enter 51|Enter \+ Anular|1,0 A|1,2 A|14,8|90–265|J4/;
function srcLine(d){
  if(isFlat())return FLAT[curModelId()].src+", "+d.r+".";
  if(curModelId()=="axpro")return "Manual do usuário Hikvision AX PRO (UD25814B, v1.2.7, 2022), item "+d.r+".";
  if(curModelId()=="amt4010")return "Guia unificado AMT 4010 SMART / SMART NET (01/26) e tutoriais técnicos Intelbras: "+d.r+".";
  if(curModelId()=="amt2018eg")return "Manual AMT 2018 E / 2018 EG (doc. 11779-02). Equivale ao manual AMT 2010, "+d.r+".";
  if(curModelId()=="amt3010")return "Manual AMT 3010 (rev. 01/17) e guia de instalação (01/17). Mesmos comandos da AMT 2010 ("+d.r+" naquele manual).";
  return MANUAL+", "+d.r;
}
function mark(x){return x;}
const CATS = {
  1:{name:"Alimentação",det:{
    1:{t:"Falta de rede elétrica",sev:"crit",
       m:["Tensão AC no borne de rede da central: 90–265 V","Disjuntor e tomada do circuito","Fusível de 1,0 A da placa de fonte (com tudo desligado)"],
       s:["Sem AC no borne: corrigir a alimentação até a central","Com AC e fusível bom: limpar as placas e reencaixar o cabo de 4 vias fonte ↔ placa (J4)","Persistindo com AC presente: suspeitar da fonte ou da placa"],
       r:"itens 3.4 e 5.24"},
    2:{t:"Bateria baixa",sev:"warn",
       m:["Bateria nos polos, desconectada há 30 min","≥ 12,6 V boa · 12,0–12,4 V descarregada · < 12,0 V substituir"],
       s:["Descarregada: deixar carregar 24 h com a rede normal","Abaixo de 12 V em repouso: trocar por 12 V / 7 Ah selada"],
       r:"item 3.3"},
    3:{t:"Bateria ausente ou invertida",sev:"warn",
       m:["Polaridade: vermelho no +, preto no −","Conector e terminais oxidados ou soltos","Tensão da bateria (0 V = bateria morta)"],
       s:["Reapertar ou limpar os terminais","Corrigir a polaridade","Trocar a bateria se estiver morta"],
       r:"item 3.3"},
    4:{t:"Bateria em curto-circuito",sev:"crit",
       m:["Cabo da bateria esmagado ou descascado","Bateria nos polos: perto de 10,5 V indica célula em curto"],
       s:["Trocar o cabo ou a bateria","Se a indicação 4 aparece mesmo SEM bateria ligada: é leitura falsa (cabo de 4 vias, sujeira ou placa)"],
       r:"item 3.3"},
    5:{t:"Sobrecarga na saída auxiliar",sev:"crit",
       m:["Tensão na AUX com as cargas ligadas (normal ≈ 13–14,8 V)","Consumo total da AUX: máximo 1,2 A"],
       s:["Tensão caindo: desligar as cargas uma a uma (não o teclado) até achar a que está em curto","Tensão normal e indicação mantida: leitura falsa, verificar cabo de 4 vias, limpeza e placa","Com a central ativada, esta falha dispara a sirene (Enter 51 5, tecla 1)"],
       r:"itens 3.5 e 5.23"}
  },labels:{1:"Falta de rede",2:"Bateria baixa",3:"Bateria ausente / invertida",4:"Bateria em curto",5:"Sobrecarga AUX"}},
  2:{name:"Teclado",det:{},labels:{1:"Teclado 01",2:"Teclado 02",3:"Teclado 03",4:"Teclado 04",5:"Tamper teclado 01",6:"Tamper teclado 02",7:"Tamper teclado 03",8:"Tamper teclado 04"}},
  3:{name:"Barramento",det:{},labels:{1:"Receptor 01",2:"Receptor 02",3:"Receptor 03",4:"Receptor 04",5:"Cerca elétrica"}},
  4:{name:"Sirene / linha",det:{
    1:{t:"Corte do fio da sirene",sev:"warn",
       m:["Continuidade dos fios da sirene","Resistor de 2K2 Ω em paralelo, montado JUNTO da sirene (não no borne)"],
       s:["Refazer emenda ou trocar o fio","Instalar o resistor de 2K2 Ω na sirene","Sem supervisão desejada: Enter 51 3, apagar tecla 1"],
       r:"itens 3.6 e 5.22"},
    2:{t:"Curto-circuito do fio da sirene",sev:"crit",
       m:["Resistência entre os fios com a sirene desligada","Sirene em curto interno"],
       s:["Eliminar o curto na fiação ou trocar a sirene","Supervisão de curto: Enter 51 3, tecla 2"],
       r:"itens 3.6 e 5.22"},
    3:{t:"Corte de linha telefônica",sev:"warn",
       m:["O local ainda tem linha fixa ligada na central?","Tensão da linha nos bornes LINHA"],
       s:["Sem linha fixa: Enter 51 3, apagar tecla 3","Com linha: verificar fios e bornes LINHA / FONE"],
       r:"item 5.22"},
    4:{t:"Falha ao comunicar evento",sev:"warn",
       m:["Linha telefônica ou meio de comunicação","Números da empresa de monitoramento programados"],
       s:["Corrigir a linha e testar o envio com a empresa de monitoramento"],
       r:"item 4.4"}
  },labels:{1:"Corte fio sirene",2:"Curto fio sirene",3:"Corte linha telefônica",4:"Falha ao comunicar"}},
  5:{name:"Bateria sensor sem fio",det:{},labels:{1:"Zonas 1–10",2:"Zonas 11–20",3:"Zonas 21–30",4:"Zonas 31–40",5:"Zonas 41–50"}},
  6:{name:"Tamper em zona",det:{},labels:{}},
  7:{name:"Curto em zona",det:{},labels:{}}
};
for(let z=1;z<=8;z++){CATS[6].labels[z]="Zona "+z;CATS[7].labels[z]="Zona "+z;}
// AMT 4010: índices dos dispositivos do barramento (guia unificado, item 4.37)
const BUS4010={1:"Receptor XAR 01",2:"Receptor XAR 02",3:"Receptor XAR 03",4:"Receptor XAR 04",5:"Expansor PGM XEP 01",6:"Expansor PGM XEP 02",7:"Expansor PGM XEP 03",8:"Expansor PGM XEP 04",9:"Expansor zonas XEZ 01",10:"Expansor zonas XEZ 02",11:"Expansor zonas XEZ 03",12:"Expansor zonas XEZ 04",13:"Expansor zonas XEZ 05",14:"Expansor zonas XEZ 06"};
const CATS_AX={
  1:{name:"Alimentação",labels:{1:"Falta de energia (rede)",2:"Bateria da central baixa",3:"Bateria da central ausente"},det:{
    1:{t:"Falta de energia na central",sev:"crit",m:["Fonte / tomada da central e disjuntor do circuito","Atraso de verificação da falta de energia (EN 50131-3 pede 10 s)"],s:["Restabelecer a alimentação da central","Enquanto isso, a central funciona pela bateria interna de lítio 4520 mAh (cerca de 12 h em repouso)","Verificar se o Modo de economia de energia não foi ligado por engano (desliga LED, voz, 4G e leitura de tag)"],r:"cap. 2 e 5.3.1 (Fault Check, System Management)"},
    2:{t:"Bateria da central baixa",sev:"warn",m:["Há quanto tempo a central está sem energia da rede","Bateria interna de lítio 4520 mAh, autonomia de cerca de 12 h"],s:["Restabelecer a rede e deixar a bateria carregar","Persistindo com a rede presente: assistência técnica Hikvision"],r:"cap. 2 e 5.3.1 (Fault Check)"},
    3:{t:"Bateria da central ausente",sev:"crit",m:["Conexão da bateria interna da central"],s:["Reconectar a bateria","Persistindo: assistência técnica Hikvision"],r:"5.3.1 (Fault Check)"}
  }},
  2:{name:"Comunicação",labels:{1:"Rede cabeada (LAN) perdida",2:"Wi-Fi perdido",3:"Rede celular (4G/GPRS) perdida",4:"Hik-Connect offline",5:"Alarme não chega ao app ou à central de monitoramento",6:"Conflito de IP",7:"Página web não abre",8:"Não consegue adicionar no app",9:"Câmera cai com frequência"},det:{
    1:{t:"Rede cabeada (LAN) perdida",sev:"warn",m:["Cabo de rede e switch/roteador","LED de rede da central (verde = conectado)"],s:["Refazer o cabo ou trocar a porta","Atraso de falha de LAN (LAN Lost Delay) muito curto gera avisos à toa"],r:"3.2.2 e 5.3.1 (Fault Check)"},
    2:{t:"Wi-Fi perdido",sev:"warn",m:["Sinal do Wi-Fi no local da central","Senha e rede do roteador"],s:["Reconfigurar o Wi-Fi pelo app: Configurar rede Wi-Fi (a central entra em modo AP e volta ao modo estação)","Trocou o roteador: aperte RESET atrás da central até ouvir \"Enter hotspot mode\" e reconfigure"],r:"3.2.3 e 5.2 (Wi-Fi Connection)"},
    3:{t:"Rede celular (4G/GPRS) perdida",sev:"warn",m:["Chip inserido e com dados ativos","LED de rede da central (verde = conectado)"],s:["Testar o chip num celular","Conferir as configurações de rede celular no app ou na web"],r:"3.2.2 e 5.3.6 (Cellular Data Network)"},
    4:{t:"Hik-Connect offline",sev:"warn",m:["A central acessa a internet (gateway e DNS)"],s:["Corrigir a configuração de rede da central (sem acesso à internet externa)"],r:"A.1.3"},
    5:{t:"Alarme não chega ao app ou à central de monitoramento",sev:"crit",m:["Notificações: \"alarme e tamper\" habilitado","Zona ligada ao detector, sem bypass e sem função silenciosa"],s:["Habilitar a notificação de alarme e tamper","Conferir as configurações de ARC / SIA-DC09 e fazer o teste de sinalização"],r:"A.1.6, 5.2 (Check Alarm Notification) e 5.4"},
    6:{t:"Conflito de IP",sev:"warn",m:["IP da central repetido na rede (teste com ping)"],s:["Escolher um IP livre, alterar e entrar de novo"],r:"A.1.1"},
    7:{t:"Página web da central não abre",sev:"info",m:["Cabo de rede e rede da central","Porta web alterada"],s:["Refazer a conexão de rede","Digitar a porta junto do endereço (ex.: http://IP:porta)","Achar o IP com o programa SADP (mesma rede)"],r:"A.1.2 e 3.2.1"},
    8:{t:"Não consegue adicionar no app",sev:"info",m:["Hik-Connect online na página web da central"],s:["Resolver o Hik-Connect offline primeiro","Central presa em outra conta: Desvincular (escanear o QR, apertar RESET 2 vezes rápido, código de verificação)"],r:"A.1.5 e 3.3.2"},
    9:{t:"Câmera cai com frequência",sev:"info",m:["Rede e imagem ao vivo da câmera"],s:["Corrigir a rede da câmera"],r:"A.1.4"}
  }},
  3:{name:"Zonas e periféricos",labels:{1:"Zona offline",2:"Tamper na zona",3:"Zona disparada / com falha",4:"Sinal fraco do periférico",5:"Interferência de RF (jamming)",6:"Sirene com falha",7:"Controle (keyfob) com bateria baixa"},det:{
    1:{t:"Zona offline",sev:"crit",m:["Bateria do detector (subtensão)","Sinal do detector (RSSI) no local","Obstáculos novos: portas, metal"],s:["Trocar a bateria do detector","Aproximar a central ou instalar um repetidor entre ela e o periférico","Seguir as regras de instalação: longe de metal, fora do chão, 50 cm livres em volta, de preferência na vertical"],r:"A.3.1 e 1.2–1.3"},
    2:{t:"Tamper na zona",sev:"warn",m:["Tampa do detector e botão de tamper"],s:["Fechar o detector de modo que o botão de tamper fique pressionado"],r:"A.3.2"},
    3:{t:"Zona disparada / com falha",sev:"warn",m:["Estado da zona no app"],s:["Reiniciar (resetar) o detector","Detectores de movimento: conferir o modo de restauração automática"],r:"A.3.3 e 5.3.1"},
    4:{t:"Sinal fraco do periférico",sev:"warn",m:["RSSI do periférico (aba Testes). Manual v1.2.7: acima de 120 verde, 81–120 amarelo, 60–80 vermelho, abaixo de 60 vermelho piscando. Manual v1.2.9 (2023): 66 ou mais verde, 50–65 amarelo, 40–49 vermelho, abaixo de 40 vermelho piscando"],s:["Instalar só com sinal acima de 80, que passa nas duas escalas; na dúvida, vale a cor que o app mostra","Não cobrir o detector com a mão durante o teste de sinal","Instalar um repetidor ou mudar a posição"],r:"cap. 2 (RSSI) e 1.2"},
    5:{t:"Interferência de RF (jamming)",sev:"warn",m:["Aparelhos de rádio perto da central ou dos periféricos"],s:["Afastar a fonte de interferência ou reposicionar a central","Ajustar a sensibilidade de detecção de jamming"],r:"5.3.1 (Jamming Sensitivity)"},
    6:{t:"Sirene com falha",sev:"crit",m:["Status da sirene no app","Sinal e bateria da sirene"],s:["Corrigir a sirene: ela impede armar sem forçar"],r:"6.1"},
    7:{t:"Controle (keyfob) com bateria baixa",sev:"info",m:["Bateria do controle"],s:["Trocar a bateria: ela impede armar sem forçar"],r:"6.1"}
  }},
  4:{name:"Armar e operação",labels:{1:"Não arma",2:"Não entra no modo de teste",3:"Não entra no modo de registro"},det:{
    1:{t:"Central não arma",sev:"warn",m:["Detector disparado, pânico, tamper, falha de comunicação, energia, bateria, sirene, central de monitoramento ou keyfob com bateria baixa"],s:["Corrigir a falha e armar de novo","Ou armar forçado (Forced Arming) com permissão nível 2: a zona com falha fica em bypass e fica registrado no log","Para o armamento forçado funcionar, desligar \"Arm With Faults\" nas opções de armar"],r:"6.1, A.4.1 e 5.3.1"},
    2:{t:"Não entra no modo de teste",sev:"info",m:["Mensagem \"falha na zona\": estado, alarme ou alimentação da zona"],s:["Normalizar a zona e tentar de novo (Manutenção → Teste de caminhada)"],r:"A.5.1 e 5.1.1 (Walk Test)"},
    3:{t:"Não entra no modo de registro",sev:"info",m:["Central em modo Hotspot (AP)"],s:["Passar a central para modo Station e tentar de novo"],r:"A.2.1"}
  }}
};
const CATINFO_AX={
  1:{what:"Falha na energia da central: rede ou bateria interna.",first:"Confira a fonte, a tomada e o status de energia no app."},
  2:{what:"A central perdeu uma via de comunicação ou não está entregando os avisos.",first:"Veja no app ou na web qual via caiu: LAN, Wi-Fi, 4G ou nuvem."},
  3:{what:"Um detector, sirene ou controle sem fio está com problema.",first:"Veja o status do periférico no app: offline, tamper, bateria ou sinal."},
  4:{what:"A central recusa armar ou entrar em um modo de serviço.",first:"Leia o motivo que a central fala ou mostra no app."}
};
// ---------- JFL: modelos com lista direta de problemas ----------
function dd(t,sev,m,s,r){return {t:t,sev:sev,m:m,s:s,r:r};}
const GND=["Aterramento: haste cobreada de 2,4 m em local úmido, ligada ao borne TERRA","Nunca usar o neutro da rede como terra"];
