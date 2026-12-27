  active20:{
    src:"Manual resumido JFL Active 20 Ultra / Active 20 GPRS (v2.2, rev. 07)",
    box:"<strong>Onde ver os problemas</strong><span>Teclado de LEDs (TEC-100 / TEC-100R): aperte <em>PROB</em>. As teclas que acenderem mostram os problemas, conforme a lista abaixo.</span><span>Teclado LCD: o indicador <em>[P]</em> avisa que há problema; aperte <em>PROB</em> para ler o texto.</span>",
    howto:"Na Active 20, a tecla PROB mostra os problemas de uma vez: cada tecla acesa (1 a 0) é um problema. Não tem segundo nível.",
    note:"Toque nas teclas que acenderam depois do PROB.",
    cats:{1:{name:"Tecla acesa após PROB",labels:{1:"1 · AC",2:"2 · Bateria",3:"3 · Sirene",4:"4 · Teclado",5:"5 · Sensores",6:"6 · Linha telefônica",7:"7 · Rede GPRS",8:"8 · Rede Ethernet",9:"9 · Envio de SMS",10:"0 · Módulo de celular"},det:{
      1:dd("Falta de AC","crit",["Energia na tomada e no disjuntor","Fusível de proteção da central","Tensão de alimentação: Active 20 Ultra 90–250 VAC; Active 20 GPRS 127/220 VAC"],["Restabelecer a energia ou trocar o fusível queimado pelo mesmo valor"],"tabela de problemas (tecla 1) e especificações"),
      2:dd("Problema de bateria","warn",["Bateria conectada e com carga (12 V / 7 Ah)","Tensão do carregador: 13,8 V"],["Reconectar ou trocar a bateria"],"tabela de problemas (tecla 2) e especificações"),
      3:dd("Problema de sirene","crit",["Sirene desconectada ou em curto","Bateria com carga baixa (a sirene só toca com bateria)"],["Refazer a fiação da sirene","Carregar ou trocar a bateria"],"tabela de problemas (tecla 3)"),
      4:dd("Problema de teclado","warn",["Um ou mais teclados retirados ou sem comunicação","Supervisão de teclado habilitada (end. 801, LED 4)"],["Religar o teclado","Endereçar os teclados de novo (end. 810, valores 1 a 4, sem repetir); o TEC-100R precisa ser endereçado"],"tabela de problemas (tecla 4) e item 9"),
      5:dd("Problema de sensores","crit",["Sensor em curto ou com o tamper aberto","Resistor de fim de linha ausente (zonas com resistor: end. 804, tecla 1)","Teclado com zona programada desconectado"],["Refazer a fiação ou fechar o tamper","Instalar o resistor de fim de linha"],"tabela de problemas (tecla 5) e end. 804"),
      6:dd("Problema de linha telefônica","warn",["Linha telefônica desconectada do alarme"],["Religar a linha nos bornes da central"],"tabela de problemas (tecla 6)"),
      7:dd("Problema na rede GPRS","warn",["Chip sem crédito ou com limite de dados excedido","Cliente bloqueado na monitoramento","IP de destino (end. 702/703) e porta (706/707) programados errado","Problema na estação de monitoramento"],["Recarregar ou trocar o chip","Conferir a programação de destino"],"tabela de problemas (tecla 7) e item 14.2"),
      8:dd("Problema na rede Ethernet","warn",["Cabo de rede desconectado","IP configurado errado","IP ou porta local bloqueados por firewall","Destino programado errado ou problema na monitoramento"],["Refazer o cabo, corrigir o IP ou liberar a porta no firewall"],"tabela de problemas (tecla 8) e item 14.3"),
      9:dd("Falha no envio de SMS","info",["Chip sem crédito","Telefone de destino errado ou sem DDD"],["Recarregar o chip e corrigir o número com DDD"],"tabela de problemas (tecla 9)"),
      10:dd("Problema no módulo de celular","warn",["Módulo com defeito ou sem chip","PIN errado (end. 721/731), se o chip pedir PIN","Sem sinal de celular ou operadora não encontrada"],["Conferir o chip e o PIN","Testar outro chip ou posição da antena"],"tabela de problemas (tecla 0)")
    }}},
    meas:[{id:"bat",label:"Bateria nos polos",unit:"V=",ph:"12,7",hint:"Em repouso. Bateria 12 V / 7 Ah; carregador da central 13,8 V."},{id:"aux",label:"Saída auxiliar",unit:"V=",ph:"13,5",hint:"Carga máxima: 850 mA (versão 2.0 ou maior; desliga em 1 A) ou 650 mA (versões 1.0 a 1.9; desliga em 800 mA)."}],
    quick:["Fusível da central","Teste de zonas (ARM A audível / ARM B silencioso)","Teste de sirene","Endereço dos teclados (end. 810)","Linha telefônica","Chip GPRS","Cabo Ethernet","Aterramento"],
    ref:`<div class="tbl"><table>
      <tr><th>Função</th><th>Comando</th></tr>
      <tr><td>Entrar na programação (instalador 5678, ou 567890 com 6 dígitos)</td><td class="v">Segurar ESC 3 s + senha</td></tr>
      <tr><td>Sair da programação</td><td class="v">ENTER ou ESC</td></tr>
      <tr><td>Ver problemas</td><td class="v">PROB</td></tr>
      <tr><td>Zonas disparadas (memória)</td><td class="v">MEM (ARM B = zonas 11 a 20)</td></tr>
      <tr><td>Teste de zonas (dentro da programação)</td><td class="v">ARM A audível · ARM B silencioso · ESC sai</td></tr>
      <tr><td>Endereçar teclados</td><td class="v">End. 810, digitar 1 a 4 em cada teclado, ENTER</td></tr>
      <tr><td>Ver o valor de um endereço</td><td class="v">Dentro do endereço, MEM</td></tr>
      <tr><td>Arme forçado (zona aberta)</td><td class="v">AWAY + senha</td></tr>
      <tr><td>Chime liga/desliga</td><td class="v">Segurar 0 por 3 s</td></tr>
    </table></div>
    <h3>Endereços usados no diagnóstico</h3>
    <div class="tbl"><table>
      <tr><th>Endereço</th><th>Função</th></tr>
      <tr><td class="v">700</td><td>Reporte: 2 GPRS · 3 Ethernet · 7 inverte prioridade · 8 modo duplo</td></tr>
      <tr><td class="v">702 / 703 · 706 / 707</td><td>IP e porta de destino 1 e 2</td></tr>
      <tr><td class="v">721 / 731</td><td>PIN do chip 1 e 2</td></tr>
      <tr><td class="v">801</td><td>4 supervisão de teclado · 9 DHCP</td></tr>
      <tr><td class="v">803</td><td>7 dispara sirene na falha de comunicação armado · 8 reporta problema de GPRS/Ethernet</td></tr>
      <tr><td class="v">804</td><td>1 zonas com resistor de fim de linha · 2 curto dispara desarmado · 3 zonas duplas · 9 tamper de zona</td></tr>
      <tr><td class="v">811 a 814</td><td>Opções de cada teclado · tecla 5 bip se houver problema</td></tr>
    </table></div>
    <h3>Reset</h3>
    <div class="tbl"><table>
      <tr><th>Procedimento</th><th>Efeito</th></tr>
      <tr><td>Desligar rede e bateria · colocar o jumper RESET · ligar · o LED DISC pisca · tirar o jumper <strong>antes</strong> de o LED parar</td><td>Reset parcial: só a senha mestre (1234) e a de instalador (5678)</td></tr>
      <tr><td>Mesmo procedimento, tirando o jumper <strong>depois</strong> que o LED parar (~10 s)</td><td>Reset total: volta toda a programação de fábrica</td></tr>
    </table></div>
    <h3>Especificações</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação</td><td class="v">Ultra 90–250 VAC · GPRS 127/220 VAC</td></tr>
      <tr><td>Carregador / bateria</td><td class="v">13,8 V · 12 V / 7 Ah</td></tr>
      <tr><td>Saída auxiliar</td><td class="v">850 mA (v2.0+, desliga em 1 A) · 650 mA (v1.0–1.9)</td></tr>
      <tr><td>Consumo do teclado LED / LCD</td><td class="v">20 mA / 65 mA</td></tr>
      <tr><td>Módulo Ethernet</td><td class="v">150 mA</td></tr>
      <tr><td>PGM da placa</td><td class="v">1 A / 30 VDC ou 0,5 A / 127 VAC</td></tr>
    </table></div>
    <p class="foot">Fonte: Manual resumido JFL Active 20 Ultra e Active 20 GPRS, v2.2 (rev. 07, 21/8/2012).</p>`
  },
