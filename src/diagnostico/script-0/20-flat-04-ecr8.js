  ecr8:{
    src:"Manual de instalação JFL ECR-8 Plus (rev. 07, 11/09/2007)",
    box:"<strong>Painel do eletrificador</strong><span><em>LIGADO</em> aceso = ligado. <em>PULSO</em> piscando = recebendo o retorno da alta-tensão. <em>REDE</em> aceso = na rede. <em>BATERIA</em> aceso = na bateria.</span><span>Dentro: <em>LED Liga</em> aceso = alta-tensão habilitada; piscando = programando o tempo de sirene.</span>",
    howto:"No ECR-8 Plus, o diagnóstico é pelos LEDs do painel e pelo comportamento da cerca.",
    note:"Toque no que você observou no eletrificador ou na cerca.",
    cats:{1:{name:"LED ou sintoma observado",labels:{1:"LED REDE apagado",2:"LED BATERIA aceso",3:"LED PULSO não pisca",4:"Choque fraco",5:"Disparos falsos",6:"Sirene não toca",7:"Não avisa a central de alarme"},det:{
      1:dd("Sem rede elétrica (LED REDE apagado)","crit",["Disjuntor e tomada","Jumper 110-220 na tensão certa"],["Restabelecer a rede e conferir o jumper de tensão"],"parte interna, itens 20 e 21"),
      2:dd("Funcionando na bateria (LED BATERIA aceso)","warn",["Falta de rede","Bateria selada 12 V; carregador 13,8 V"],["Restabelecer a rede"],"características técnicas"),
      3:dd("Sem retorno da alta-tensão (LED PULSO não pisca)","crit",["Cerca rompida ou aterrada","Cabos de saída e retorno (isolação mínima 15 kV, até 30 m cada)","Jumper J-A: sem ele o alarme da fiação fica inibido"],["Emendar a cerca e refazer os cabos","Testar: um curto entre a cerca e o terra com fio isolado deve disparar o eletrificador"],"ligação da cerca e considerações finais"),
      4:dd("Choque fraco","warn",GND.concat(["Umidade do solo e isolação da pessoa influenciam a sensação","Emendas e tensão mecânica dos fios"]),["Melhorar o aterramento em local úmido","Refazer emendas e esticar os fios"],"descrição geral e aterramento"),
      5:dd("Disparos falsos","warn",["Vegetação encostando na fiação","Faíscas (fuga) ao longo da cerca","Jumper de sensibilidade na posição máxima"],["Podar a vegetação e eliminar as fugas","Passar o jumper de sensibilidade para uma posição menos sensível"],"parte interna (item 4) e considerações finais"),
      6:dd("Sirene não toca","warn",["Jumper SIR conectado para usar sirene","Até 2 sirenes piezoelétricas","Tempo de disparo: 3 s, 30 s ou 5 min"],["Conectar o jumper SIR e conferir o tempo de disparo"],"instalação de sirenes e sensores"),
      7:dd("Não avisa a central de alarme","warn",["Contatos CM–NF ligados na zona da central","Jumper SIR desconectado para usar CM–NF","Bip de arme/desarme desabilitado","Fio até a central: até 400 m em 4 vias"],["Refazer a ligação e desconectar o jumper SIR"],"ligação em central de alarme")
    }}},
    meas:[{id:"bat",label:"Bateria nos polos",unit:"V=",ph:"12,7",hint:"Em repouso. Carregador do eletrificador: 13,8 V."},{id:"aux",label:"Saída (+) para acessórios",unit:"V=",ph:"13,8",hint:"13,8 VDC para sensores."}],
    quick:["Aterramento (haste 2,4 m)","Retorno da alta-tensão (LED PULSO)","Teste de curto da cerca ao terra","Vegetação e fugas","Jumper J-A","Jumper SIR / SEN","Jumper 110-220","Placas de advertência (a cada 5 m)"],
    ref:`<div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação</td><td class="v">127/220 VAC 60 Hz · 12 VDC bateria</td></tr>
      <tr><td>Consumo</td><td class="v">5 W (3,6 kWh/mês)</td></tr>
      <tr><td>Carregador</td><td class="v">13,8 V</td></tr>
      <tr><td>Tensão de saída</td><td class="v">8000 V ±10%</td></tr>
      <tr><td>Energia do pulso</td><td class="v">&lt; 1,2 J (IEC 60335-2-76: máx. 5 J)</td></tr>
      <tr><td>Pulsos</td><td class="v">51/min · 80 µs</td></tr>
      <tr><td>Corrente com 500 Ω</td><td class="v">2,8 A</td></tr>
    </table></div>
    <h3>Instalação</h3>
    <div class="tbl"><table>
      <tr><th>Regra</th></tr>
      <tr><td>Cabos entre cerca e aparelho: isolação mínima 15 kV, até 30 m cada</td></tr>
      <tr><td>Aterramento próprio: haste cobreada 2,4 m em local úmido; proibido usar o neutro</td></tr>
      <tr><td>Cabo de AT em conduíte, longe de sirene, telefone e rede</td></tr>
      <tr><td>Longe de discadora e receptores (mín. 3 m) e do quadro de energia (mín. 10 cm)</td></tr>
      <tr><td>Até 2 sirenes piezo (SIR), até 5 sensores IV com fio, reed switch até 5 kΩ de fiação</td></tr>
      <tr><td>Controles e sensores: hopping ou rolling code em 433,92 MHz</td></tr>
      <tr><td>Placa de advertência a cada 5 m de cerca</td></tr>
    </table></div>
    <h3>Jumpers e chaves</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Função</th></tr>
      <tr><td>J-A</td><td>Desconectado inibe o alarme da fiação da cerca</td></tr>
      <tr><td>SIR</td><td>Conectado para usar sirene; desconectado para usar CM–NF na central</td></tr>
      <tr><td>SEN</td><td>Retirar para usar sensores com fio</td></tr>
      <tr><td>Sensibilidade</td><td>Mínima = menos sensível · máxima = muito sensível</td></tr>
      <tr><td>110-220</td><td>Seleção da tensão da rede</td></tr>
      <tr><td>Trimpot</td><td>Uso exclusivo da JFL: não mexer</td></tr>
    </table></div>
    <p class="foot">Fonte: Manual de instalação JFL ECR-8 Plus, rev. 07 (11/09/2007).</p>`
  }
