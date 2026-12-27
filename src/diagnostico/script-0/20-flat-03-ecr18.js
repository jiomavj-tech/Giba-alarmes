  ecr18:{
    src:"Manual do usuário JFL ECR 18 Plus / ECR 18i Plus (versão 2.3 ou superior)",
    box:"<strong>Painel do eletrificador</strong><span><em>REDE</em> vermelho = na rede; apagado = sem rede. <em>BATERIA</em> vermelho = na bateria. <em>PULSO</em> piscando lento = retorno da alta-tensão.</span><span><em>ZONA</em> vermelho = zonas fechadas; piscando rápido = sensor aberto; piscando lento = disparo. <em>ARMADO</em> verde = armado; piscando = armado parcial (modo dividido).</span>",
    howto:"Nos eletrificadores, o diagnóstico é pelos LEDs do painel e pelo comportamento da cerca.",
    note:"Toque no que você observou no eletrificador ou na cerca.",
    cats:{1:{name:"LED ou sintoma observado",labels:{1:"LED REDE apagado",2:"LED BATERIA aceso",3:"LED PULSO não pisca",4:"LED ZONA piscando rápido",5:"LED ZONA piscando lento",6:"Choque fraco",7:"Disparos falsos",8:"Não arma pelo controle",9:"Não cadastra controle ou sensor",10:"Senha do instalador esquecida"},det:{
      1:dd("Sem rede elétrica (LED REDE apagado)","crit",["Disjuntor e tomada","Fusível de 1 A da placa","Entrada de rede bivolt 85–265 VAC"],["Restabelecer a rede ou trocar o fusível pelo mesmo valor","Sempre desligar a bateria e o disjuntor antes de mexer"],"itens 3.1, 4.1 e 2"),
      2:dd("Funcionando na bateria (LED BATERIA aceso)","warn",["Falta de rede (ver LED REDE)","Bateria 12 V / 7 Ah selada; carregador 13,8 VCC (pulsativo)"],["Restabelecer a rede","Usar só bateria recarregável, em local ventilado"],"itens 2 e 4.1"),
      3:dd("Sem retorno da alta-tensão (LED PULSO não pisca)","crit",["Cerca rompida","Cabos de saída e retorno da alta-tensão (isolação mínima 20 kV, até 30 m cada)","Jumper JA: sem ele o choque fica inibido","Resistência do perímetro: máx. 5000 Ω (18 Plus) ou 13000 Ω (18i Plus)"],["Emendar a cerca e refazer os cabos","Recolocar o JA e armar/desarmar para ler o jumper","Se a cerca estiver boa, segurar PROGRAMAR até o LED apagar (restaura a sensibilidade)"],"itens 3.3, 3.4, 3.1 e 5.4.9"),
      4:dd("Sensor aberto (LED ZONA piscando rápido)","warn",["Sensor com fio na Z1 aberto (jumper ZONA retirado para usar Z1)","Sensor sem fio aberto"],["Fechar o sensor ou refazer a fiação"],"itens 4.1 e 3.1"),
      5:dd("Disparo (LED ZONA piscando lento)","warn",["Qual setor disparou: cerca, sensor com fio ou sem fio"],["Desarmar: após disparo o eletrificador dá 2 bips curtos a mais","Procurar fuga na cerca (vegetação, isolador)"],"itens 4.1 e 5.4.6"),
      6:dd("Choque fraco","warn",GND.concat(["Distância do terra da cerca a outros aterramentos: mais de 2 m (de preferência 10 m)","Cabos de alta isolação e isoladores de no mínimo 20 kV","Tensão de saída (chave AJ. TENSÃO): 1 = 18 kV · 2 = 15 kV · 3 = 12 kV (fábrica)","Perímetro longo demais: medir a resistência (aba Testes)"]),["Melhorar o aterramento","Subir a tensão na chave AJ. TENSÃO e armar/desarmar para aplicar","Aumentar a bitola do fio da cerca"],"itens 3.4, 3.5 e 5.4.8"),
      7:dd("Disparos falsos","warn",["Vegetação encostando na fiação","Centelha (fuga) entre fio e isolador","Cabos de alta-tensão junto com rede, telefone, sirene ou sensores (manter ~4 cm)","Chave SENSIBIL.: 2 habilita disparo por centelha"],["Podar a vegetação e trocar isoladores com fuga","Separar os cabos","Chave SENSIBIL. em 1 desabilita o disparo por centelha; em 2, reconhecer o perímetro de novo após qualquer reparo"],"itens 3, 5.4.9"),
      8:dd("Não arma pelo controle","info",["Entrada LIGA programada com retenção (o controle perde o arme)","Modo dividido: tecla 1 alarme, 2 eletrificador, 3 ou 4 total","Controle cadastrado"],["Voltar a entrada LIGA para sem retenção (PROGRAMAR + tecla 2 do controle 3 s)","Recadastrar o controle"],"itens 4.2 e 5.4.7"),
      9:dd("Não cadastra controle ou sensor","info",["Frequência 433,92 MHz e antena","Durante o reconhecimento de perímetro, controle e sensor não funcionam"],["Terminar o reconhecimento e repetir o cadastro pela tecla APRENDER"],"itens 3.1, 5.4.2 e 5.4.9"),
      10:dd("Senha do instalador esquecida","info",["Reset parcial volta a senha para 5678 sem apagar programação"],["Desligar bateria e rede 10 s · segurar APRENDER e ligar · soltar enquanto o LED APRENDER pisca (0–5 s) = parcial; soltar depois que parar (10 s) = total","O reset não apaga controles e sensores sem fio"],"item 6")
    }}},
    meas:[{id:"perim",label:"Resistência do perímetro",unit:"Ω",ph:"3000",hint:"Máximo: 5000 Ω (ECR 18 Plus) ou 13000 Ω (ECR 18i Plus)."},{id:"bat",label:"Bateria nos polos",unit:"V=",ph:"12,7",hint:"Em repouso. Bateria 12 V / 7 Ah; carregador 13,8 VCC."},{id:"aux",label:"Saída auxiliar (+/−)",unit:"V=",ph:"14",hint:"14 VCC, até 300 mA. Sirene: até 200 mA (uma sirene piezo)."}],
    quick:["Aterramento (haste 2,4 m)","Retorno da alta-tensão (LED PULSO)","Isoladores e vegetação","Cabos de alta isolação 20 kV","Jumper JA","Chave AJ. TENSÃO","Chave SENSIBIL. / perímetro","Placas de advertência","Fusível 1 A"],
    ref:`<div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação</td><td class="v">127–220 VCA (entrada 85–265) · bateria 12 V</td></tr>
      <tr><td>Consumo</td><td class="v">18 Plus 8 W · 18i Plus 11 W</td></tr>
      <tr><td>Tensão em aberto</td><td class="v">18.000 V ±10% (ajustável 18/15/12 kV)</td></tr>
      <tr><td>Energia do pulso</td><td class="v">18 Plus &lt; 0,5 J · 18i Plus 4 J (IEC 60335-2-76: máx. 5 J)</td></tr>
      <tr><td>Pulsos</td><td class="v">18 Plus 60/min · 18i Plus 50/min · 100 µs</td></tr>
      <tr><td>Perímetro máximo</td><td class="v">18 Plus 5000 Ω · 18i Plus 13000 Ω</td></tr>
      <tr><td>Saídas</td><td class="v">AUX 14 VCC 300 mA · SIR 200 mA</td></tr>
      <tr><td>Fusível</td><td class="v">1 A</td></tr>
      <tr><td>Capacitor</td><td class="v">18 Plus 5 µF/440 VCA · 18i Plus 40 µF/250 VCA</td></tr>
    </table></div>
    <h3>Instalação da cerca</h3>
    <div class="tbl"><table>
      <tr><th>Regra</th></tr>
      <tr><td>Cabos de alta isolação ≥ 20 kV, até 30 m cada; isoladores ≥ 20 kV</td></tr>
      <tr><td>Hastes a no mínimo 2 m de altura, espaçadas no máximo 3 m, fios sem "barriga"</td></tr>
      <tr><td>Aterramento próprio: haste cobreada 2,4 m, a mais de 2 m (ideal 10 m) de outros aterramentos</td></tr>
      <tr><td>Proibido usar o neutro como terra</td></tr>
      <tr><td>Cabos de AT separados ~4 cm de rede, telefone, sirene e sensores</td></tr>
      <tr><td>Perto de linha aérea: altura ≤ 3 m (2 m de faixa até 1 kV; 15 m acima de 1 kV)</td></tr>
      <tr><td>Cerca abaixo de 400 m: a JFL recomenda 12.000 V</td></tr>
    </table></div>
    <h3>Programação local</h3>
    <div class="tbl"><table>
      <tr><th>Função</th><th>Como fazer</th></tr>
      <tr><td>Tensão de saída</td><td>Chave AJ. TENSÃO (1 = 18 kV, 2 = 15 kV, 3 = 12 kV) e armar/desarmar</td></tr>
      <tr><td>Reconhecer perímetro</td><td>SENSIBIL. em 2 · armar · com PULSO piscando, segurar PROGRAMAR e tocar APRENDER · soltar · esperar o LED PROGRAMAR apagar</td></tr>
      <tr><td>Apagar reconhecimento</td><td>Desarmado, segurar PROGRAMAR 7 s</td></tr>
      <tr><td>Entrada LIGA com/sem retenção</td><td>Desarmado, segurar PROGRAMAR + tecla 2 do controle 3 s</td></tr>
      <tr><td>Bip de arme/desarme</td><td>Desarmado, segurar PROGRAMAR + tecla 3 do controle 3 s</td></tr>
      <tr><td>Reset (instalador volta a 5678)</td><td>Desligar 10 s · segurar APRENDER e ligar · soltar em 0–5 s (parcial) ou após 10 s (total)</td></tr>
      <tr><td>Programação remota</td><td>App via Bluetooth (ME-05 / MB-01), nuvem ou Programador Linha Cloud</td></tr>
    </table></div>
    <p class="foot">Fonte: Manual do usuário JFL ECR 18 Plus / ECR 18i Plus, versão 2.3 ou superior.</p>`
  },
