// Genno (Nice) Cloud Alarm: Cloud 6, Cloud 10 e Cloud 10 + GPRS.
// Fonte: Manual de instalação Cloud Alarm (30005761, rev. 00), publicado pela Nice.
Object.assign(FLAT,{
  gennocloud:{
    src:"Manual de instalação Genno Cloud Alarm (Nice, 30005761 rev. 00)",
    box:"<strong>Painel frontal</strong><span><em>REDE</em> piscando rápido = tensão da rede fora do especificado.</span><span><em>BATERIA</em> piscando rápido = bateria fora do especificado · piscando lento com rede = carregando · piscando lento sem rede = precisa de carga.</span><span><em>Teclas das zonas</em>: acesa = armada · apagada = desarmada · piscando lento = zona violada com a central desarmada · piscando rápido = violada, com memória de disparo.</span>",
    howto:"Na Cloud Alarm o diagnóstico é pelos LEDs REDE e BATERIA e pelas teclas numéricas, que mostram o estado de cada zona.",
    note:"Toque no que você observou no painel ou na instalação.",
    cats:{1:{name:"LED ou sintoma observado",labels:{1:"LED REDE piscando rápido",2:"LED BATERIA piscando rápido",3:"LED BATERIA piscando lento sem rede",4:"Tecla de zona piscando lento",5:"Tecla de zona piscando rápido",6:"Zona sempre aberta",7:"Sirene não toca",8:"Teclado bipando a cada 2 s",9:"Não conecta no aplicativo",10:"Controle ou sensor sem fio falha",11:"Senha esquecida ou reset"},det:{
      1:dd("Rede fora do especificado (LED REDE piscando rápido)","crit",["Tensão na entrada: faixa de 90 a 250 VAC (fonte chaveada)","Disjuntor, tomada e cabo de alimentação"],["Corrigir a alimentação até a central"],"seções 4 e 7"),
      2:dd("Bateria fora do especificado (LED BATERIA piscando rápido)","crit",["Bateria 12 V / 7 Ah gel selada","Polaridade e terminais","Carregador: 13,8 VCC (flutuação de 13,5 a 13,8 V)"],["Corrigir a ligação ou trocar a bateria"],"seções 4 e 7"),
      3:dd("Bateria precisa de carga (LED BATERIA piscando lento, sem rede)","warn",["Falta de rede: a central está na bateria","Com a rede presente, piscando lento quer dizer só que está carregando (normal)"],["Restabelecer a rede e deixar a bateria carregar"],"seção 7"),
      4:dd("Zona violada com a central desarmada (tecla piscando lento)","warn",["Sensor aberto (porta, janela ou movimento)","Zona não usada sem o resistor de fechamento","Resistor errado no modo de zona dupla"],["Fechar o sensor ou refazer a fiação","Fechar as zonas não usadas ao negativo com o resistor da tabela da seção 28"],"seções 7, 15 e 28"),
      5:dd("Zona com memória de disparo (tecla piscando rápido)","warn",["Qual zona disparou: o número da tecla","Sensor com defeito ou mal posicionado, se dispara sem motivo"],["Conferir o local da zona e o sensor","Armar e desarmar limpa a memória"],"seção 7"),
      6:dd("Zona sempre aberta","warn",["Modo de zona (menu 1006): 0 = simples, sem resistor · 1 = dupla","Zona dupla: 1K em série no sensor das zonas 1 a 5 e 2K2 no das zonas 6 a 10","A Cloud 6 não tem zona dupla","Zonas não usadas sem fechamento"],["Conferir o menu 1006 e os resistores","Fechar ao negativo as zonas não usadas com o resistor da tabela"],"seções 9, 10, 15 e 28"),
      7:dd("Sirene não toca","warn",["Jumper SIRENE: com ele a saída dá 12 VCC; sem ele o relé vira contato seco (CM, NF e SIR como NA)","Saída auxiliar: 1 A no total, somando sirenes, sensores e acessórios"],["Colocar o jumper SIRENE para sirene de 12 V","Reduzir a carga da saída auxiliar"],"seções 4, 8 e 13"),
      8:dd("Teclado bipando a cada 2 segundos","info",["Teclado desassociado (depois do reset de teclado pelo botão da placa)","Até 3 teclados externos, mais o teclado da tampa"],["Associar de novo os teclados, conforme a seção 19"],"seções 19 e 52"),
      9:dd("Não conecta no aplicativo","info",["O aplicativo exige o módulo GPRS (Cloud 10 + GPRS)","Chip com dados e sinal"],["Gerar o código no app; na central: P + senha de programação, P (a tecla P pisca rápido), senha do usuário, código do app e P. Bipe de OK = associada"],"seção 54"),
      10:dd("Controle ou sensor sem fio falha","info",["Rádio 433,92 MHz · alcance até 100 m sem obstáculos","128 memórias para controles e sensores · códigos CL e RC (Peccinin)","Bateria do controle ou do sensor"],["Trocar a bateria do dispositivo","Apagar todos os controles: P + senha, 9901, P · sensores: 9902"],"seções 4, 49 e 50"),
      11:dd("Senha esquecida ou central desconfigurada","info",["Senha de programação de fábrica: 654321","Senha do usuário 1 de fábrica: 123456"],["Reset de funções (mantém senhas e dispositivos): P + senha, 9900, P","Reset geral pelo teclado (não desassocia teclados): P + senha, 9903, P","Reset geral físico: desligar rede e bateria, religar segurando o botão reset da placa por cerca de 5 s até o LED parar de piscar","Troque as senhas de fábrica logo depois"],"seções 22, 35 e 47 a 53")
    }}},
    meas:[{id:"rede250",label:"Rede AC na entrada",unit:"V~",ph:"220",hint:"90 a 250 VAC."},{id:"bat",label:"Bateria nos polos",unit:"V=",ph:"12,7",hint:"Em repouso. Bateria 12 V / 7 Ah gel selada; carregador 13,8 VCC."},{id:"aux",label:"Saída auxiliar",unit:"V=",ph:"12,5",hint:"12 VCC, 1 A no total (sirenes, sensores e acessórios)."}],
    quick:["Teste de zonas (teclas do painel)","Teste de sirene","Jumpers SIRENE e AUX","Resistores das zonas","Bateria","Controle remoto","Associação do teclado","Aterramento"],
    ref:`<div class="tbl"><table>
      <tr><th>Função</th><th>Comando</th></tr>
      <tr><td>Entrar na programação</td><td class="v">P + senha de programação (fábrica 654321) · P pisca lento</td></tr>
      <tr><td>Saída automática</td><td class="v">60 s sem tecla</td></tr>
      <tr><td>Modo de zona</td><td class="v">menu 1006: 0 simples · 1 dupla</td></tr>
      <tr><td>Reset de um usuário</td><td class="v">9001 a 9016 + P</td></tr>
      <tr><td>Reset de funções</td><td class="v">9900 + P</td></tr>
      <tr><td>Apagar controles / sensores</td><td class="v">9901 + P · 9902 + P</td></tr>
      <tr><td>Reset geral pelo teclado</td><td class="v">9903 + P</td></tr>
      <tr><td>Reset de teclado (placa)</td><td class="v">botão reset por cerca de 2 s</td></tr>
      <tr><td>Arme stay / arme rápido / chime</td><td class="v">segurar * / # / E por 3 s</td></tr>
      <tr><td>Pânico pelo teclado</td><td class="v">dígito de pânico (fábrica 9) + 5 primeiros dígitos da senha</td></tr>
    </table></div>
    <h3>Ficha técnica</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Modelos</td><td class="v">Cloud 6 (4 zonas mistas + 2 sem fio) · Cloud 10 e Cloud 10 + GPRS (10 zonas com zona dupla)</td></tr>
      <tr><td>Alimentação</td><td class="v">90–250 VAC · 0,5 W nominal, 21 W máximo</td></tr>
      <tr><td>Bateria</td><td class="v">12 V / 7 Ah gel · carregador 13,8 VCC</td></tr>
      <tr><td>Saída auxiliar</td><td class="v">12 VCC · 1 A no total</td></tr>
      <tr><td>Resistores (zona dupla)</td><td class="v">1K zonas 1–5 · 2K2 zonas 6–10</td></tr>
      <tr><td>Sem fio</td><td class="v">433,92 MHz · 128 memórias · até 100 m</td></tr>
      <tr><td>Teclados</td><td class="v">até 3 externos + o da tampa</td></tr>
    </table></div>
    <p class="foot">Fonte: Manual de instalação Genno Cloud Alarm (Nice), seções 4 a 55. O manual não informa o valor do fusível.</p>`
  }
});
