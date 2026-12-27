// Intelbras ELC 6012 NET (eletrificador de cerca com setor de alarme e Wi-Fi Connect).
// Fonte: Manual do usuário ELC 6012 NET rev. 04/26, publicado pela Intelbras.
Object.assign(FLAT,{
  elc6012:{
    src:"Manual do usuário Intelbras ELC 6012 NET (rev. 04/26)",
    box:"<strong>Painel do eletrificador</strong><span><em>LIGADO</em> aceso = na rede · piscando = na bateria · apagado = sem alimentação.</span><span><em>CERCA</em> 1 piscada por segundo = armada com retorno do choque (normal) · 2 piscadas por segundo = houve disparo, com retorno · piscando rápido = disparo sem retorno · piscando lento depois de desarmar = disparo anterior.</span><span><em>ALARME</em> aceso = armado · piscando rápido = disparo · piscando lento = disparo anterior. <em>INTELBRAS CLOUD</em> aceso = na nuvem.</span>",
    howto:"No ELC 6012 NET o diagnóstico é pelos quatro LEDs do painel (Ligado, Cerca, Alarme e Intelbras Cloud), pelos jumpers da placa e pelo comportamento da cerca.",
    note:"Toque no que você observou no eletrificador ou na cerca.",
    cats:{1:{name:"LED ou sintoma observado",labels:{1:"LED LIGADO apagado",2:"LED LIGADO piscando",3:"LED CERCA piscando rápido",4:"LED CERCA 2 piscadas por segundo",5:"LED ALARME piscando rápido",6:"Choque fraco",7:"Disparos falsos",8:"Sirene fraca ou muda",9:"LED CLOUD piscando lento",10:"LED CLOUD 1 piscada por segundo",11:"Não cadastra controle ou sensor",12:"Senha esquecida"},det:{
      1:dd("Sem alimentação (LED LIGADO apagado)","crit",["Disjuntor e tomada: faixa de 115 a 230 Vac (o capítulo de cuidados cita 100 a 240 Vac)","Fusível F1: 1 A, 5×20 mm, com retardo","Bateria 12 V / 7 Ah (não acompanha o produto)"],["Restabelecer a rede ou trocar o fusível pelo mesmo valor","Sempre desligar o disjuntor e a bateria antes de mexer na placa"],"itens 1, 4.8 e 7.1"),
      2:dd("Funcionando na bateria (LED LIGADO piscando)","warn",["Falta de rede AC","Bateria 12 V / 7 Ah selada, própria para segurança"],["Restabelecer a rede","Depois de passar para a bateria, o módulo Wi-Fi leva cerca de 1 minuto para reiniciar"],"itens 1 e 7.1"),
      3:dd("Disparo sem retorno do choque (LED CERCA piscando rápido)","crit",["Fio da cerca rompido ou encostado no aterramento","Cabos de saída e retorno da alta-tensão: isolação mínima de 20 kV","Isoladores quebrados ou fio encostando em estrutura (manter 15 cm)"],["Emendar o fio ou refazer os cabos de alta-tensão","Conferir o aterramento da cerca antes de religar"],"itens 4.4, 4.10 e 7.1"),
      4:dd("Disparo com retorno do choque (LED CERCA 2 piscadas por segundo)","warn",["Fuga intermitente: vegetação, isolador trincado, fio frouxo","Quantidade de pulsos falhos para disparar: fábrica 10 (3 a 32 pelo app)","Jumper 1 da JPR2 (sensibilidade)"],["Podar a vegetação e trocar isoladores","Desarmar e rearmar para limpar a indicação"],"itens 6.3, 7.1 e 9.2.1.3"),
      5:dd("Disparo no setor de alarme (LED ALARME piscando rápido)","warn",["Sensor sem fio disparado ou com bateria fraca","Zona Z1 com fio: jumper de Z1 retirado e sensor aberto","Cabo da Z1: até 4×26 AWG, no máximo 100 m e 40 Ω"],["Fechar ou reposicionar o sensor","Se a Z1 não é usada, manter o jumper de Z1 fechado"],"itens 4.5 e 7.1"),
      6:dd("Choque fraco","warn",["Aterramento: haste com mais de 2 m em local úmido (barra cobreada), ligada ao borne de terra","Nunca usar o neutro da rede como terra","Distância do terra da cerca para outros aterramentos: no mínimo 2 m (de preferência 10 m)","Jumper 2 da JPR2: com jumper = 18.000 V · sem jumper = 12.000 V","Comprimento do perímetro: até 7.000 m com fio inox 0,9 mm ou 5.000 m com 0,6 mm, em 18 kV"],["Melhorar o aterramento (mais hastes, local úmido)","Colocar o jumper 2 para 18 kV em cercas longas","Dividir a cerca se passar do comprimento máximo"],"itens 1, 2, 5 e 6.3"),
      7:dd("Disparos falsos","warn",["Vegetação encostando na fiação","Fio a menos de 15 cm do muro ou de estruturas","Cabos de alta-tensão no mesmo eletroduto de rede elétrica, sinal, áudio ou vídeo","Jumper 1 da JPR2: com jumper = sensibilidade máxima (detecta pequenas fugas)"],["Podar e afastar os fios das estruturas","Separar os cabos de alta-tensão dos outros cabos","Em instalação fora do ideal, tirar o jumper 1 (sensibilidade mínima: só dispara com perda total de retorno por 10 pulsos)"],"itens 5.1 e 6.3"),
      8:dd("Sirene fraca ou não toca","warn",["Corrente da sirene: 1,5 A com bateria e só 300 mA sem bateria","Tempo de sirene: fábrica 240 s (4 a 240 s)","Jumper 3 da JPR2 só liga e desliga o bipe de arme"],["Ligar a bateria para a sirene ter corrente total","Conferir a fiação da saída SIR+"],"itens 1, 4.3, 6.3 e 9.2.1.5"),
      9:dd("Wi-Fi não conecta (LED CLOUD piscando lento)","info",["Nome (SSID) e senha da rede Wi-Fi digitados certo","Rede de 2,4 GHz, segurança WPA-PSK ou WPA2-PSK (Wi-Fi 6 em modo Mixed)","Nome e senha sem acento nem caracteres especiais"],["Reprogramar a rede pelo app: segurar PROGRAMAR até o LD1 acender e soltar (modo programador, rede WiFiConnect_ + MAC, 5 min para conectar)"],"itens 7.1, 7.2 e 9.1"),
      10:dd("Sem internet (LED CLOUD 1 piscada por segundo)","info",["Módulo conectado ao Wi-Fi do local, mas a internet do roteador caiu","Bloqueio no roteador ou firewall"],["Testar a internet do local com o celular na mesma rede","Reiniciar o roteador"],"item 7.1"),
      11:dd("Não cadastra controle ou sensor","info",["Memória: 28 dispositivos (7 sensores e 21 controles)","Rádio 433,92 MHz · alcance do controle até 100 m em visada direta","Cerca e alarme desarmados durante a programação"],["Controle: apertar C, A ou A+C (LEDs Choque e Alarme acendem), apertar o botão do controle; 2 piscadas = cadastrado","Sensor: apertar S e acionar o sensor; 2 piscadas = cadastrado","Se os LEDs apagarem, o dispositivo já estava cadastrado ou a memória está cheia","Apagar todos de uma função: segurar a tecla até os LEDs acenderem (3 s) e apagarem (3 s) e soltar com os LEDs apagados"],"itens 6, 6.1 e 6.2"),
      12:dd("Senha mestre esquecida (app)","info",["Tecla PROGRAMAR do módulo Wi-Fi Connect e o LED LD1"],["Reset temporário: segurar PROGRAMAR e soltar quando o LD1 piscar lento. A senha mestre vira 1234 por 5 minutos: troque pelo app","Reset do módulo: soltar quando o LD1 piscar rápido. Volta ao padrão de fábrica (senha mestre 1234), sem apagar o MAC","Troque a senha padrão logo depois"],"item 7.2")
    }}},
    meas:[{id:"rede6012",label:"Rede AC na entrada",unit:"V~",ph:"220",hint:"115 a 230 Vac (item 1)."},{id:"bat",label:"Bateria nos polos",unit:"V=",ph:"12,7",hint:"Em repouso. Bateria 12 V / 7 Ah, não acompanha."},{id:"aux",label:"Saída AUX+",unit:"V=",ph:"14,0",hint:"14,5 Vdc, no máximo 250 mA."}],
    quick:["Aterramento (haste com mais de 2 m)","Retorno do choque (LED CERCA 1 piscada/s)","Isoladores e vegetação","Cabos de alta isolação 20 kV","Jumpers 1, 2 e 3 da JPR2","Jumper da zona Z1","Placas de advertência a cada 10 m","Fusível F1 1 A","Teste de sirene"],
    ref:`<div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação</td><td class="v">115–230 Vac · 7 W · bateria 12 V / 7 Ah</td></tr>
      <tr><td>Choque</td><td class="v">12.000 V (sem jumper 2) ou 18.000 V (com jumper 2) ±10%</td></tr>
      <tr><td>Energia do pulso</td><td class="v">&lt; 0,7 J · 360 µs · 1 pulso por segundo</td></tr>
      <tr><td>Perímetro</td><td class="v">7.000 m (inox 0,9 mm) ou 5.000 m (0,6 mm) em 18 kV</td></tr>
      <tr><td>Sirene</td><td class="v">14,5 V · 1,5 A com bateria · 300 mA sem bateria</td></tr>
      <tr><td>AUX+</td><td class="v">14,5 Vdc · 250 mA</td></tr>
      <tr><td>Saídas de status</td><td class="v">contato seco (DISP. atua NF; CERCA NA com o sistema desativado) · até 100 m, 80 Ω · como PGM: máx. 15 Vdc / 50 mA</td></tr>
      <tr><td>Fusível F1</td><td class="v">1 A · 5×20 mm · retardo</td></tr>
      <tr><td>Sem fio</td><td class="v">433,92 MHz · 7 sensores + 21 controles</td></tr>
      <tr><td>Wi-Fi</td><td class="v">2,4 GHz · 802.11 b/g</td></tr>
    </table></div>
    <h3>Jumpers da JPR2</h3>
    <div class="tbl"><table>
      <tr><th>Jumper</th><th>Com jumper</th><th>Sem jumper</th></tr>
      <tr><td>1 · Sensibilidade</td><td>máxima: 10 pulsos falhos</td><td>mínima: só perda total</td></tr>
      <tr><td>2 · Tensão</td><td>18.000 V</td><td>12.000 V</td></tr>
      <tr><td>3 · Bipe</td><td>bipe ligado</td><td>bipe desligado</td></tr>
    </table></div>
    <h3>Instalação da cerca</h3>
    <div class="tbl"><table>
      <tr><th>Regra</th></tr>
      <tr><td>Aterramento próprio, haste com mais de 2 m, a 2 m (ideal 10 m) de outros aterramentos</td></tr>
      <tr><td>Proibido usar o neutro como terra</td></tr>
      <tr><td>Cabos e isoladores de 20 kV; cabo de alta-tensão de no máximo 60 m</td></tr>
      <tr><td>Hastes a 2,10 m de altura no mínimo, espaçadas no máximo 3 m; fios a 15 cm de estruturas</td></tr>
      <tr><td>Placas amarelas de 100 × 200 mm, dos dois lados, a cada 10 m e em cada portão</td></tr>
      <tr><td>Não eletrificar arame farpado; nunca duas centrais na mesma cerca</td></tr>
      <tr><td>Perto de linha aérea: cerca com altura máxima de 3 m</td></tr>
    </table></div>
    <p class="foot">Fonte: Manual do usuário Intelbras ELC 6012 NET, rev. 04/26. O manual traz 15 cm (item 5.1) e 2 cm (item 6.3) para a distância dos fios: use 15 cm.</p>`
  }
});
