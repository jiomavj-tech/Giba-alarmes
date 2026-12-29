// ══════ CASOS DE CAMPO: VÍDEO PORTEIRO IP ══════
// Situações reais de bancada e de obra, contadas de forma genérica (sem cliente, sem IP real, sem senha).
// Cada passo diz a fonte: N = manual do módulo villa V2.2.65 (Hikvision, 13/03/2025), M e G como no projeto
// de vídeo porteiro, D = datasheet DS-KV6113-WPE1(C). O que não está em manual vem como sugestão da Giba.
function casosDados(){ return [
 {id:"faixa", t:"Kit montado na bancada e a rede do cliente é outra",
  sint:"Na casa do cliente os aparelhos chamam e abrem entre si, mas o app do celular fica desconectado e nada sai para a internet.",
  causa:"Os IPs fixos foram postos na faixa da bancada. No cliente, o roteador é de outra faixa, então o gateway e o DNS gravados não existem ali.",
  passos:[
   {o:"Celular no Wi-Fi do cliente",p:"Descubra o IP do roteador do cliente: com o celular no Wi-Fi da casa, veja o roteador (gateway) nos detalhes da rede. Roteador de operadora muitas vezes usa outra faixa, como 192.168.15.x.",sug:true},
   {o:"Página do roteador",p:"No roteador, veja a faixa do DHCP. Se os finais que você usou ficam fora dela, mantenha os finais e troque só a faixa. Se caem dentro, use finais altos, acima de 200, fora do DHCP.",sug:true},
   {o:"Tela de cada monitor",p:"Monitores: troque IP, máscara, gateway e DNS pela própria tela (Configurações → Configuração → Rede).",f:"G 1.2.1 · G 1.3"},
   {o:"SADP ou navegador",p:"Módulo externo e ponto de acesso: pelo notebook na rede do cliente, com o SADP ou o iVMS-4200, ou pelo navegador. Depois de mudar a rede de um aparelho, adicione-o de novo na lista de dispositivos do iVMS-4200.",f:"N 4.3.1"},
   {o:"Navegador do módulo e tela da extensão",p:"Refaça os vínculos (no firmware novo: Intercom → Video Intercom Network → Main Station IP → Save): no módulo externo, o Main Station IP é o IP do monitor principal; na extensão, o IP do principal. Se o módulo passou para o cabo, use o IP do cabo.",f:"N 5.5 · N 6.7.15 · G 2.4.3"},
   {o:"Celular no 4G",p:"Teste a chamada, a abertura e o Hik-Connect com o celular no 4G, fora do Wi-Fi da casa.",sug:true},
   {o:"Este app",p:"Atalho no app: no projeto de vídeo porteiro, troque a faixa da rede e o app refaz o plano de IP, com cabo e Wi-Fi.",sug:true},
   {p:"Ponto de acesso de teto (como o DS-3WAP622G-SI) é para dentro de casa. Para fora, caixa de proteção ou um modelo para área externa; confira na ficha do modelo. Outra saída é cabo com switch PoE alimentando o ponto de acesso e o módulo.",sug:true}
  ], go:"hvp:home", goT:"Abrir o projeto de vídeo porteiro"},
 {id:"fechadura", t:"Fechadura eletromecânica pelo relé do módulo externo",
  sint:"O relé do módulo abre a fechadura, mas o contato do relé sofre com o pico da bobina, ou a fechadura puxa mais corrente do que o relé aguenta.",
  causa:"O relé do módulo só fecha um contato e não dá energia. A bobina da fechadura devolve um pico de tensão cada vez que o contato abre.",
  passos:[
   {p:"O relé do DS-KV6113-WPE1(C) aguenta até 30 Vcc e 2 A. Ele só fecha o contato: a energia vem de uma fonte à parte.",f:"D"},
   {p:"Alimente a fechadura de 12 V (por exemplo, uma eletromecânica como a HDL C90) com fonte própria de 12 V, com folga sobre o consumo que está na etiqueta ou no manual da fechadura.",sug:true},
   {p:"Coloque um diodo 1N4007 nos bornes da fechadura, ao contrário: a listra (catodo) no + e a outra ponta no −. Ele dá caminho para o pico da bobina quando o relé abre e poupa o contato. Só em corrente contínua.",sug:true},
   {p:"Relé auxiliar (ou módulo relé de 12 V): o relé do módulo liga a bobina do auxiliar e o contato do auxiliar liga a fechadura. Use quando a fechadura passa de 2 A ou para poupar o relé do módulo. Diodo também na bobina do auxiliar (módulo relé pronto já costuma trazer) e o diodo da fechadura continua.",sug:true},
   {p:"Sem diodo: varistor ou supressor TVS nos bornes da fechadura também servem. Fechadura em corrente alternada não leva diodo: use varistor ou RC.",sug:true},
   {p:"Montagem do lado de fora: caixa isolante, prensa-cabo e cabos entrando por baixo, para a água não correr para dentro.",sug:true}
  ], desenho:true, go:"lig:home", goT:"Ligar dois aparelhos (porteiro, fonte e fechadura)"},
 {id:"toque", t:"Cancelei no monitor e o módulo externo continua tocando",
  sint:"Ao recusar a chamada no monitor, o módulo lá fora segue tocando por perto de um minuto. Atendendo, para na hora.",
  causa:"Não é defeito: o módulo toca até acabar o tempo de toque configurado nele.",
  passos:[
   {o:"iVMS-4200",p:"O manual dá o tempo máximo de toque de 15 a 60 segundos, mudado pela configuração remota (iVMS-4200).",f:"N 7.5.1"},
   {o:"Navegador do módulo",p:"Intercom → Call Priority (Prioridade de chamada): marque cada tipo de chamada e ajuste o Ring Duration dele; clique em Save.",f:"N 6.7.15"},
   {p:"Para tocar menos depois de recusar, diminua o tempo de toque. Avise o cliente na entrega, para ele não achar que é defeito.",sug:true},
   {p:"Na mesma bancada: a extensão só registra com a senha que o principal pede escrita igualzinha (maiúscula e minúscula contam), e a extensão nova sai com IP de fábrica, que deve ser trocado antes de registrar.",sug:true}
  ], go:"hvp:home", goT:"Abrir o projeto de vídeo porteiro"}
]; }
function casosFonteTxt(it){ return it.sug?"sugestão da Giba":(it.f?"fonte "+it.f:""); }
function casosDesenhoSVG(){
  return `<svg viewBox="0 0 380 270" role="img" aria-label="Esquema: fonte de 12 V, relé do módulo ligando a bobina do relé auxiliar, contato do auxiliar ligando a fechadura, diodo na bobina e na fechadura" style="width:100%;max-width:560px;background:#fff;border-radius:8px">
  <g font-family="Arial" font-size="11" fill="none" stroke="#111" stroke-width="1.6">
   <line x1="40" y1="30" x2="330" y2="30" stroke="#c00"/><line x1="40" y1="235" x2="330" y2="235"/>
   <rect x="14" y="95" width="52" height="70" fill="#fff"/>
   <line x1="40" y1="30" x2="40" y2="95" stroke="#c00"/><line x1="40" y1="165" x2="40" y2="235"/>
   <line x1="120" y1="30" x2="120" y2="57" stroke="#c00"/><circle cx="120" cy="60" r="3" fill="#fff"/><circle cx="120" cy="100" r="3" fill="#fff"/><line x1="120" y1="97" x2="136" y2="66"/><line x1="120" y1="103" x2="120" y2="130"/>
   <rect x="108" y="130" width="24" height="40" fill="#fff"/><line x1="120" y1="170" x2="120" y2="235"/>
   <line x1="120" y1="122" x2="165" y2="122"/><line x1="165" y1="122" x2="165" y2="178"/><line x1="120" y1="178" x2="165" y2="178"/><polygon points="158,156 172,156 165,144" fill="#111"/><line x1="157" y1="144" x2="173" y2="144" stroke-width="2"/>
   <line x1="132" y1="150" x2="250" y2="84" stroke-dasharray="4 4" stroke="#666"/>
   <line x1="250" y1="30" x2="250" y2="57" stroke="#c00"/><circle cx="250" cy="60" r="3" fill="#fff"/><circle cx="250" cy="100" r="3" fill="#fff"/><line x1="250" y1="97" x2="266" y2="66"/><line x1="250" y1="103" x2="250" y2="130"/>
   <rect x="225" y="130" width="50" height="40" fill="#fff"/><line x1="250" y1="170" x2="250" y2="235"/>
   <line x1="250" y1="122" x2="305" y2="122"/><line x1="305" y1="122" x2="305" y2="178"/><line x1="250" y1="178" x2="305" y2="178"/><polygon points="298,156 312,156 305,144" fill="#111"/><line x1="297" y1="144" x2="313" y2="144" stroke-width="2"/>
  </g>
  <g font-family="Arial" font-size="11" fill="#111">
   <text x="44" y="22" fill="#c00">+12 V</text><text x="44" y="252">0 V (−)</text>
   <text x="20" y="126">Fonte</text><text x="20" y="140">12 V</text>
   <text x="62" y="74">Relé do</text><text x="62" y="87">módulo</text><text x="140" y="66" font-size="10">COM</text><text x="140" y="104" font-size="10">NO</text>
   <text x="60" y="196" font-size="10">Bobina do</text><text x="60" y="208" font-size="10">relé auxiliar</text>
   <text x="268" y="66" font-size="10">Contato NA</text><text x="268" y="78" font-size="10">do auxiliar</text>
   <text x="229" y="148" font-size="10">Fecha-</text><text x="229" y="161" font-size="10">dura</text>
   <text x="172" y="196" font-size="10">1N4007</text><text x="312" y="196" font-size="10">1N4007</text>
   <text x="150" y="266" font-size="10">Diodo: listra (catodo) para o lado do +12 V</text>
  </g></svg>
  <p class="porque">Esquema simplificado (sugestão da Giba). O relé do módulo liga a bobina do relé auxiliar; o contato NA do auxiliar leva o +12 V à fechadura. Diodo 1N4007 em paralelo com a bobina e com a fechadura, sempre com a listra para o +. Sem relé auxiliar, o COM/NO do módulo entra no lugar do contato do auxiliar e a bobina sai do desenho.</p>`;
}
function renderCasos(v,b){
  leds(1,0,0,0,"Casos de campo");
  const C=casosDados(), c=C.find(x=>x.id===S.tela);
  if(!c){
    v.innerHTML=`<h1>Casos de campo: vídeo porteiro IP</h1>
      <p class="porque">Situações que aparecem na bancada ou na obra, com o que fazer. O que vem de manual traz a fonte; o resto é sugestão da Giba.</p>
      ${C.map(x=>`<button class="card" data-go="casos:${x.id}"><span class="tag t-hik">!</span><span class="card-b">
        <span class="card-t">${esc(x.t)}</span><span class="card-s">${esc(x.sint)}</span></span><span class="chev">›</span></button>`).join("")}`;
    b.innerHTML=`<button class="btn" data-go="hikp:home">Hikvision</button><button class="btn" data-go="home:home">Início</button>`;
    return;
  }
  v.innerHTML=`<h1>${esc(c.t)}</h1>
    <div class="block"><div class="block-t">O que aparece</div><p class="porque">${esc(c.sint)}</p></div>
    <div class="block"><div class="block-t">Por quê</div><p class="porque">${esc(c.causa)}</p></div>
    <h2>O que fazer</h2>
    ${c.passos.map((it,i)=>`<p class="porque"><b>${i+1}.</b> ${it.o?`<b>${esc(it.o)}:</b> `:""}${esc(it.p)} <span style="color:var(--muted,#8992A0);font-size:13px">(${esc(casosFonteTxt(it))})</span></p>`).join("")}
    ${c.desenho?`<h2>Desenho do circuito</h2>${casosDesenhoSVG()}`:""}
    <button class="card" data-go="${esc(c.go)}"><span class="tag t-hik">›</span><span class="card-b"><span class="card-t">${esc(c.goT)}</span></span><span class="chev">›</span></button>`;
  b.innerHTML=`<button class="btn" data-go="casos:home">Casos</button><button class="btn" data-go="hikp:home">Hikvision</button>`;
}
