

// DECODIFICADOR CONTACT ID — tabela geral dos códigos de evento (padrão SIA DC-05) e leitura
// da mensagem completa que chega na monitoradora (conta, tipo, qualificador, evento,
// partição, zona ou usuário e dígito verificador).
// A coluna SIA de cada código vem do mapeamento Contact ID → SIA do projeto pysiaalarm
// (https://github.com/eavanvalkenburg/pysiaalarm), licença MIT, © 2021 E.A. van Valkenburg.
// As descrições em português são da Giba Alarmes. Quando o fabricante tem tabela própria
// no Bancada, ela vale primeiro.
const CID_PADRAO={
"100":["Emergência médica","MA"],"101":["Emergência pessoal (botão de pânico portátil)","QA"],
"110":["Incêndio","FA"],"111":["Fumaça","FA"],"112":["Combustão","FA"],"113":["Fluxo de água (sprinkler)","WA"],"114":["Calor","KA"],"117":["Chama","FA"],
"120":["Pânico","PA"],"121":["Coação","HA"],"122":["Pânico silencioso","HA"],"124":["Coação: acesso liberado","HA"],"125":["Coação: saída","HA"],
"130":["Disparo de zona (intrusão)","BA"],"131":["Disparo de zona de perímetro","BA"],"132":["Disparo de zona interna","BA"],"133":["Disparo de zona 24 horas","BA"],"134":["Disparo de zona de entrada / saída","BA"],"135":["Disparo de zona dia / noite","BA"],"136":["Disparo de zona externa","BA"],"137":["Tamper","TA"],"138":["Quase alarme","BA"],"139":["Verificação de intrusão","BA"],"140":["Alarme geral","BA"],
"143":["Falha de módulo de expansão","ET"],"144":["Tamper de sensor","TA"],"146":["Disparo silencioso","HA"],
"150":["Alarme 24 h auxiliar","UA"],"151":["Gás detectado","GA"],"158":["Temperatura alta","KA"],"159":["Temperatura baixa","ZA"],"162":["Monóxido de carbono","GA"],
"300":["Problema no sistema","YX"],"301":["Falta de rede AC","AT"],"302":["Bateria do sistema baixa","YT"],"303":["Erro de memória RAM","YX"],"304":["Erro de memória ROM","YX"],"305":["Reset do sistema","YW"],"306":["Programação alterada","YX"],"307":["Falha no autoteste","YX"],"308":["Sistema desligado","YX"],"309":["Falha no teste de bateria","YT"],"310":["Falha de aterramento","YX"],"311":["Bateria ausente ou descarregada","YM"],"312":["Sobrecarga na fonte","YP"],
"320":["Problema na sirene ou relé","RC"],"321":["Problema na sirene 1","YX"],"322":["Problema na sirene 2","YX"],"323":["Problema no relé de alarme","RC"],"324":["Problema no relé de problema","RC"],"325":["Problema no relé de inversão","RC"],
"330":["Problema em periférico do sistema","YX"],"331":["Barramento aberto","YX"],"332":["Curto no barramento","YX"],"333":["Falha de módulo de expansão","ET"],"334":["Falha do repetidor","YX"],"337":["Falta de alimentação no expansor","ET"],"338":["Bateria baixa no expansor","ET"],"339":["Reset do expansor","ET"],"341":["Tamper do expansor","ET"],"342":["Falta de AC no expansor","ET"],"343":["Falha no autoteste do expansor","ET"],"344":["Interferência no receptor de RF","YC"],
"350":["Problema de comunicação","YC"],"351":["Falha na linha telefônica 1","LT"],"352":["Falha na linha telefônica 2","LT"],"353":["Falha no transmissor de longo alcance","YC"],"354":["Falha ao comunicar evento","YC"],"355":["Perda de supervisão do rádio","YC"],
"373":["Problema no laço de incêndio","FT"],"374":["Zona aberta no arme (erro de saída)","EA"],"375":["Problema na zona de pânico","PT"],"376":["Problema na zona de coação","HT"],
"380":["Problema em sensor","YX"],"381":["Perda de supervisão de sensor sem fio","YC"],"382":["Perda de supervisão de sensor do barramento","YC"],"383":["Tamper de sensor","YX"],"384":["Bateria baixa em dispositivo sem fio","YX"],"393":["Sensor de fumaça precisa de limpeza","YX"],
"400":["Arme / desarme","OP"],"401":["Arme / desarme pelo usuário","OP"],"402":["Arme / desarme de grupo","OB"],"403":["Arme / desarme automático","OA"],"406":["Cancelamento pelo usuário","OC"],"407":["Arme / desarme remoto","OQ"],"408":["Arme rápido","OP"],"409":["Arme / desarme por chave","OS"],
"421":["Acesso negado","DD"],"423":["Porta forçada","DF"],"441":["Armado em modo stay (parcial)","CG"],"453":["Não desarmou no horário","OI"],"454":["Não armou no horário","CI"],"456":["Arme parcial","CG"],"457":["Erro de saída pelo usuário","EE"],
"461":["Senha incorreta","DD"],"462":["Senha correta digitada","DO"],"463":["Rearme após alarme","YY"],"570":["Zona anulada (bypass)","BB"],
"601":["Teste manual","RX"],"602":["Teste periódico","RP"],"604":["Teste de incêndio","FX"],"608":["Teste periódico com problema no sistema","TX"],
"622":["Buffer de eventos 50% cheio","JL"],"623":["Buffer de eventos 90% cheio","JL"],"624":["Buffer de eventos cheio","JO"],"625":["Data e hora alteradas","JT"],"626":["Data e hora incorretas","JD"],"627":["Entrou na programação","LB"],"628":["Saiu da programação","LX"]
};
const CID_QUALIF={"1":"Evento novo (E): disparo, falha ou desarme","3":"Restauração (R): zona normalizada, falha resolvida ou arme","6":"Status anterior (repetição de um evento já enviado)"};
// Lê a mensagem e devolve as partes. Aceita 16 dígitos (com verificador), 15 (sem verificador),
// a forma curta Q EEE GG CCC, E/R + código, ou só o código do evento.
function cidLer(txt,fab){
  const t=String(txt||"").toUpperCase().replace(/[^0-9ER]/g,"");
  if(!t)return null;
  let r={};
  let m=t.match(/^([ER])(\d{3})(\d{2})?(\d{3})?$/);
  if(m){r={q:m[1]=="E"?"1":"3",ev:m[2],gg:m[3]||"",ccc:m[4]||""};}
  else if(/^\d+$/.test(t)){
    if(t.length>=15){r={conta:t.slice(0,4),mt:t.slice(4,6),q:t.slice(6,7),ev:t.slice(7,10),gg:t.slice(10,12),ccc:t.slice(12,15)};
      if(t.length>=16){const ds=t.slice(0,16).split("").map(Number);const soma=ds.reduce((a,d)=>a+(d===0?10:d),0);r.ver=soma%15===0;}}
    else if(t.length==9){r={q:t[0],ev:t.slice(1,4),gg:t.slice(4,6),ccc:t.slice(6,9)};}
    else if(t.length==4&&/[136]/.test(t[0])){r={q:t[0],ev:t.slice(1)};}
    else if(t.length==3){r={ev:t};}
    else return {erro:"Formato não reconhecido. Use os 16 dígitos da mensagem, ou E/R + código (ex.: E301), ou só o código (ex.: 301)."};
  } else return {erro:"Use só números, ou E/R antes do código."};
  const qs=r.q?[r.q,r.q=="1"?"E":"R"]:[];
  const propria=fab&&fab.cid?fab.cid.find(x=>x.c===r.ev||qs.some(q=>x.c===q+r.ev)):null;
  r.desc=propria?propria.d:(CID_PADRAO[r.ev]||[])[0]||"";
  r.fonteDesc=propria?"tabela do fabricante":(CID_PADRAO[r.ev]?"tabela geral Contact ID":"");
  r.sia=(CID_PADRAO[r.ev]||[])[1]||"";
  r.qual=r.q?(CID_QUALIF[r.q]||"Qualificador desconhecido ("+r.q+")"):"";
  r.quem=r.ev&&/^4/.test(r.ev)?"Usuário":"Zona";
  if(r.mt&&r.mt!=="18"&&r.mt!=="98")r.avisoMt="Tipo de mensagem "+r.mt+": o normal do Contact ID é 18 ou 98.";
  return r;
}
