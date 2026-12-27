  active32:{
    src:"Manual JFL família Active (Active 8, 20, 20 Ethernet e 32 Duo)",
    box:"<strong>Onde ver os problemas</strong><span>Teclado LCD TEC-300 / TEC-220 Duo: aperte <em>PROB</em> e navegue com as setas. Touchscreen TS-400: <em>Menu → Problemas</em>.</span><span>O número e o nome do problema aparecem no visor. Para falhas de conexão, use também o diagnóstico do GPRS e da Ethernet.</span>",
    howto:"Na família Active, o visor mostra o número e o nome de cada problema (lista do Anexo 1 do manual).",
    note:"Toque no problema que o visor mostrou. Havendo mais de um, navegue com as setas e marque todos.",
    cats:{1:{name:"Problema mostrado no visor",labels:{1:"01 · AC",2:"02 · Bateria",3:"03 · Sirene",4:"04 · Teclado",5:"05 · Curto de zona",6:"06 · Linha telefônica",7:"07 · Monitoramento por GPRS",8:"08 · Monitoramento por Ethernet",9:"09 · SMS",10:"10 · Módulo de celular",11:"11 · Cabo de rede",12:"12 · DHCP",13:"13 · Tamper",14:"14 · Saída auxiliar",15:"15 · Supervisão sensor sem fio",16:"16 · Bateria fraca sem fio",17:"17 · Chip de celular",18:"18 · Sinal ou operadora",19:"19 · Módulo Ethernet / rede sem fio",20:"20 · Notificação",21:"21 · DDNS",23:"23 · Conflito de IP",24:"24 · SSID não encontrado",25:"25 · Autenticação sem fio",26:"26 · Senha da rede sem fio",28:"28 · AC no teclado sem fio",29:"29 · Servidor DNS",30:"30 · Destino 1",31:"31 · Destino 2",32:"32 · Bateria em curto ou invertida"},det:{
      1:dd("01 · Falta de AC","crit",["Energia elétrica no local","Fusível de 0,5 A da placa de rede","Jumper de tensão 127/220 V","Transformador: 17,5 V, mínimo 26,5 VA (1,5 A)"],["Restabelecer a energia ou trocar o fusível pelo mesmo valor"],"Anexo 1 e itens 19–20"),
      2:dd("02 · Problema de bateria","warn",["Bateria desconectada, invertida ou com carga baixa","Bateria que não segura carga (12 V / 7 Ah)","Carregador da central: 14 V"],["Reconectar, carregar ou trocar a bateria"],"Anexo 1 e item 20"),
      3:dd("03 · Problema de sirene","crit",["Sirene desconectada","Sirene ligada sem o resistor de fim de linha","Carga máxima da sirene: 1,45 A (desliga em 1,6 A)"],["Refazer a ligação e instalar o resistor de fim de linha"],"Anexo 1 e item 20"),
      4:dd("04 · Problema de teclado","warn",["Teclado retirado ou sem comunicação","Teclado sem fio fora do alcance","Fiação do teclado até 100 m"],["Religar o teclado ou aproximar o teclado sem fio","Endereçar os teclados (end. 810)"],"Anexo 1 e itens 8.3 e 20"),
      5:dd("05 · Curto de zona","crit",["Fiação do sensor em curto","Resistor de fim de linha ausente ou errado","Resistência máxima do loop: 100 Ω com resistor (1 kΩ sem resistor e sem zona dupla)"],["Eliminar o curto e corrigir o resistor"],"Anexo 1 e item 20"),
      6:dd("06 · Linha telefônica","warn",["Linha desconectada do alarme","Monitoramento de linha habilitado (end. 802, tecla 3)"],["Religar a linha"],"Anexo 1 e item 9.9"),
      7:dd("07 · Comunicação com monitoramento por GPRS","warn",["Chip sem crédito ou com limite de dados excedido (pacote mínimo 2 MB)","Internet da estação de monitoramento","LED GPRS do módulo: devagar = procurando sinal · rápido = conectando · aceso = conectado"],["Recarregar o chip","Conferir IP e porta de destino (end. 702/703 e 706/707) e reporte GPRS (end. 700, tecla 2)","Ver o nível de sinal: na programação, tecla STAY"],"Anexo 1 e item 9.2"),
      8:dd("08 · Comunicação com monitoramento por Ethernet","warn",["Faixa de portas de saída (end. 744) bloqueada por firewall (usa 10 portas a partir da programada)","Internet da estação de monitoramento","LEDs ONLINE 1 / ONLINE 2 do módulo: piscando = tentando · aceso = conectado"],["Liberar as 10 portas no firewall","Conferir destino e reporte Ethernet (end. 700, tecla 3)"],"Anexo 1 e itens 9.3 e 9.10"),
      9:dd("09 · SMS","info",["Chip sem crédito ou sem SMS","Telefone de destino errado ou sem DDD"],["Corrigir o chip e o número"],"Anexo 1"),
      10:dd("10 · Módulo de celular","warn",["Módulo com defeito ou solto do conector","Sem chip ou PIN errado","Sem sinal ou operadora não encontrada"],["Reencaixar o módulo, conferir chip e PIN, reposicionar a antena"],"Anexo 1"),
      11:dd("11 · Cabo de rede","warn",["Cabo Ethernet desconectado"],["Religar ou trocar o cabo"],"Anexo 1"),
      12:dd("12 · DHCP","warn",["A central não conseguiu IP automático"],["Conferir o roteador ou programar IP fixo (end. 740 a 744)"],"Anexo 1 e item 9.3"),
      13:dd("13 · Tamper","warn",["Chave tamper de algum sensor aberta","Resistores de fim de linha invertidos ou mal ligados"],["Fechar o sensor e corrigir os resistores"],"Anexo 1"),
      14:dd("14 · Saída auxiliar","crit",["Problema na saída + e − da central","Carga máxima: Active 8 400 mA (desliga em 500 mA); Active 20 e 32 800 mA (desliga em 1 A)"],["Medir a saída e desligar as cargas uma a uma até achar o curto"],"Anexo 1 e item 20"),
      15:dd("15 · Supervisão de sensor sem fio","warn",["Sensor sem fio fora do alcance (100 m sem obstáculos)"],["Aproximar o sensor ou usar retransmissão pelo teclado sem fio (item 7.6)"],"Anexo 1 e itens 7 e 20"),
      16:dd("16 · Bateria fraca de dispositivo sem fio","info",["Sensor, teclado ou controle sem fio com bateria fraca"],["Trocar a bateria do dispositivo"],"Anexo 1"),
      17:dd("17 · Chip de celular","warn",["Sem chip ou PIN errado"],["Inserir o chip ou corrigir o PIN"],"Anexo 1"),
      18:dd("18 · Sinal ou operadora","warn",["Sem sinal de celular ou operadora não encontrada"],["Reposicionar a antena externa ou trocar de operadora"],"Anexo 1"),
      19:dd("19 · Módulo Ethernet ou rede sem fio","warn",["Central sem comunicação com o módulo","Na Active 32, o cabo programador conectado impede o módulo de funcionar"],["Reencaixar o módulo e desconectar o cabo programador"],"Anexo 1 e item 9.3"),
      20:dd("20 · Notificação","info",["Falha no envio de notificação ao aplicativo"],["Conferir a programação do aplicativo (item 13)"],"Anexo 1"),
      21:dd("21 · DDNS","warn",["Servidor DDNS sem resposta","Usuário ou senha do DDNS errados","Faixa de portas (end. 744) bloqueada"],["Corrigir usuário/senha e liberar as portas"],"Anexo 1 e item 13.2"),
      23:dd("23 · Conflito de IP","warn",["Outro equipamento com o mesmo IP"],["Trocar o IP da central ou usar DHCP"],"Anexo 1"),
      24:dd("24 · SSID não encontrado","warn",["Ponto de acesso fora do alcance ou nome (end. 746) errado"],["Corrigir o SSID ou aproximar o roteador"],"Anexo 1 e item 9.3"),
      25:dd("25 · Autenticação sem fio não suportada","warn",["A central não suporta a autenticação do roteador (padrão 802.11 b/g)"],["Mudar a segurança do roteador para uma compatível"],"Anexo 1 e item 20"),
      26:dd("26 · Senha da rede sem fio inválida","warn",["O roteador recusou a senha (end. 747)"],["Corrigir a senha"],"Anexo 1"),
      28:dd("28 · AC no teclado sem fio","warn",["Teclado sem fio sem energia elétrica"],["Restabelecer a alimentação do teclado"],"Anexo 1"),
      29:dd("29 · Servidor DNS","warn",["Endereço não resolvido pelo DNS"],["Conferir o DNS da rede local (end. 740 a 744)"],"Anexo 1"),
      30:dd("30 · Destino 1","warn",["IP ou porta de destino 1 errados","Porta de destino fechada"],["Corrigir end. 702 / 706 e abrir a porta no destino"],"Anexo 1"),
      31:dd("31 · Destino 2","warn",["IP ou porta de destino 2 errados","Porta de destino fechada"],["Corrigir end. 703 / 707 e abrir a porta no destino"],"Anexo 1"),
      32:dd("32 · Bateria em curto ou invertida","crit",["Bateria da central em curto ou invertida"],["Corrigir a polaridade ou trocar a bateria"],"Anexo 1")
    }}},
    meas:[{id:"ac",label:"Secundário do transformador",unit:"V~",ph:"17,5",hint:"Transformador 127/220 V para 17,5 V, mínimo 26,5 VA (1,5 A)."},{id:"bat",label:"Bateria nos polos",unit:"V=",ph:"12,7",hint:"Em repouso. Bateria 12 V / 7 Ah; carregador da central 14 V."},{id:"aux",label:"Saída auxiliar",unit:"V=",ph:"13,5",hint:"Carga máxima: Active 8 400 mA; Active 20 e 32 800 mA."}],
    quick:["Fusível 0,5 A","Jumper 127/220 V","Teste de zonas (ARM A / ARM B)","Resistor de fim de linha","Sirene","Nível de sinal GPRS (STAY na programação)","LEDs GPRS / ONLINE do módulo","Portas liberadas (end. 744)","Aterramento"],
    ref:`<div class="tbl"><table>
      <tr><th>Função</th><th>Comando</th></tr>
      <tr><td>Entrar na programação (instalador 5678, ou 567890 com 6 dígitos)</td><td class="v">Segurar ESC 3 s + senha · Touch: Menu → Programação</td></tr>
      <tr><td>Ver problemas</td><td class="v">PROB (setas navegam) · Touch: Menu → Problemas</td></tr>
      <tr><td>Nível de sinal do GPRS (na programação)</td><td class="v">STAY · Touch: Comunicação → GPRS</td></tr>
      <tr><td>Apagar dado / campo na programação</td><td class="v">BYP / segurar BYP 3 s</td></tr>
      <tr><td>Bloquear o reset</td><td class="v">End. 400 = 159</td></tr>
    </table></div>
    <h3>Endereços usados no diagnóstico</h3>
    <div class="tbl"><table>
      <tr><th>Endereço</th><th>Função</th></tr>
      <tr><td class="v">700</td><td>2 reporte GPRS · 3 reporte Ethernet · 7 prioridade · 9 DHCP</td></tr>
      <tr><td class="v">702 / 703 · 706 / 707</td><td>IP e porta de destino 1 e 2</td></tr>
      <tr><td class="v">721–724 · 731–734</td><td>APN, login e senha dos chips (automático para Claro, Oi, Tim e Vivo)</td></tr>
      <tr><td class="v">740 a 744</td><td>Rede local (IP, máscara, gateway, DNS) · 744 faixa de portas de saída (10 portas)</td></tr>
      <tr><td class="v">746 / 747</td><td>SSID e senha da rede sem fio</td></tr>
      <tr><td class="v">802</td><td>3 monitoramento da linha telefônica</td></tr>
      <tr><td class="v">810</td><td>Endereçamento dos teclados</td></tr>
    </table></div>
    <h3>LEDs dos módulos</h3>
    <div class="tbl"><table>
      <tr><th>LED</th><th>Sinal</th><th>Significado</th></tr>
      <tr><td>GPRS</td><td>Apagado</td><td>GPRS desabilitado</td></tr>
      <tr><td>GPRS</td><td>Piscando devagar</td><td>Procurando sinal e operadora</td></tr>
      <tr><td>GPRS</td><td>Piscando rápido</td><td>Tentando conectar</td></tr>
      <tr><td>GPRS</td><td>Piscando muito rápido</td><td>Em espera (SMS ou reserva da Ethernet)</td></tr>
      <tr><td>GPRS</td><td>Aceso</td><td>Conectado por GPRS</td></tr>
      <tr><td>WF</td><td>Piscando / aceso</td><td>Tentando / conectado ao roteador</td></tr>
      <tr><td>ONLINE 1 / 2</td><td>Piscando / aceso</td><td>Tentando / conectado ao Active NET</td></tr>
    </table></div>
    <h3>Reset</h3>
    <div class="tbl"><table>
      <tr><th>Procedimento</th><th>Efeito</th></tr>
      <tr><td>Desligar bateria e rede · jumper RESET · ligar · LED DISC pisca · tirar o jumper <strong>antes</strong> de parar</td><td>Reset parcial: senha mestre (1234) e instalador (5678)</td></tr>
      <tr><td>Tirar o jumper <strong>depois</strong> que o LED parar (~10 s)</td><td>Reset total: apaga programação e dispositivos sem fio</td></tr>
    </table></div>
    <h3>Características técnicas</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação / fusível</td><td class="v">127/220 VAC 60 Hz · fusível 0,5 A</td></tr>
      <tr><td>Transformador (Active 8)</td><td class="v">17,5 V, mín. 26,5 VA (1,5 A)</td></tr>
      <tr><td>Carregador / bateria</td><td class="v">14 V · 12 V / 7 Ah</td></tr>
      <tr><td>Saída auxiliar</td><td class="v">Active 8: 400 mA · Active 20 e 32: 800 mA</td></tr>
      <tr><td>Sirene</td><td class="v">1,45 A (desliga em 1,6 A)</td></tr>
      <tr><td>PGM</td><td class="v">3 A / 12 VCC ou 2 A / 127–220 VCA</td></tr>
      <tr><td>Teclados com fio</td><td class="v">até 4, fiação até 100 m</td></tr>
      <tr><td>Consumo teclado LCD / touch</td><td class="v">70 mA / 125 mA</td></tr>
      <tr><td>Loop de zona</td><td class="v">100 Ω com resistor · 1 kΩ sem</td></tr>
      <tr><td>Sem fio</td><td class="v">Active 8/20: 433,92 MHz · Active 32: 863,55–868,95 MHz · 100 m</td></tr>
    </table></div>
    <p class="foot">Fonte: Manual JFL família Active (Active 8, Active 20, Active 20 Ethernet, Active 32 Duo), itens 2.15, 9, 16, 19, 20 e Anexo 1.</p>`
  },
