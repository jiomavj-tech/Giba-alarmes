const REF={
  amt2010:`<p class="howto">No <strong>XAT 2000</strong>, use <span class="cmd">Prog</span> no lugar do primeiro <span class="cmd">Enter</span>. Entre antes no modo de programação com a senha do instalador.</p>
    <div class="tbl"><table>
      <tr><th>Função</th><th>Comando</th><th>Item</th></tr>
      <tr><td>Entrar/sair da programação</td><td class="v">Prog + 9090</td><td>5.1</td></tr>
      <tr><td>Ver problemas</td><td class="v">F1 + F1</td><td>4.4</td></tr>
      <tr><td>Último disparo</td><td class="v">Anular + Enter</td><td>4.7</td></tr>
      <tr><td>Zonas por grupo (1–10, 11–20…)</td><td class="v">1 + Enter, 2 + Enter…</td><td>4.6</td></tr>
      <tr><td>Limpar bateria fraca e barramento</td><td class="v">Enter + Anular + Enter</td><td>5.21</td></tr>
      <tr><td>Supervisão: 1 corte sirene · 2 curto sirene · 3 linha tel.</td><td class="v">Enter + 51 3 + Enter</td><td>5.22</td></tr>
      <tr><td>Problema gera disparo: 1 AUX · 2 barramento · 3 sirene · 4 linha · 5 fiação · 6 nenhum</td><td class="v">Enter + 51 5 + Enter</td><td>5.23</td></tr>
      <tr><td>Funções gerais (grupos 0, 1, 2)</td><td class="v">Enter + 51 0/1/2 + Enter</td><td>5.22</td></tr>
      <tr><td>Tempo para envio da falha de AC (01–99 min)</td><td class="v">Enter + 48 XX + Enter</td><td>5.24</td></tr>
    </table></div>
    <h3>Valores de referência</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação de rede</td><td class="v">90–265 V~</td></tr>
      <tr><td>Fusível da central</td><td class="v">1,0 A</td></tr>
      <tr><td>Fonte (placa 4260504)</td><td class="v">14,5 V / 1,8 A</td></tr>
      <tr><td>Saída AUX, corrente máxima</td><td class="v">1,2 A</td></tr>
      <tr><td>Sirene sem / com bateria</td><td class="v">200 mA / 1 A</td></tr>
      <tr><td>Corte de sirene e AUX (bateria)</td><td class="v">&lt; 10 V</td></tr>
      <tr><td>Resistor de supervisão da sirene</td><td class="v">2K2 Ω</td></tr>
      <tr><td>Aterramento, cabo</td><td class="v">≥ 1 mm²</td></tr>
      <tr><td>Senhas de fábrica: master / instalador</td><td class="v">1234 / 9090</td></tr>
    </table></div>
    <p class="foot">Fontes: Manual Intelbras AMT 2010/2110/2018 (rev. 01/22), itens 3.3–3.6, 4.4–4.7, 5.21–5.24; etiqueta da placa de fonte; ABNT NBR 5410 e NR-10.</p>`,
  amt2018eg:`<p class="howto">No <strong>XAT 2000</strong>, use <span class="cmd">Prog</span> no lugar do primeiro <span class="cmd">Enter</span>. Entre antes no modo de programação com a senha do instalador.</p>
    <div class="tbl"><table>
      <tr><th>Função</th><th>Comando</th></tr>
      <tr><td>Entrar/sair da programação (instalador 9090, master 1234)</td><td class="v">Enter + senha</td></tr>
      <tr><td>Ver problemas</td><td class="v">F1 + F1 · LCD: segurar ▲ 3 s</td></tr>
      <tr><td>Último disparo</td><td class="v">Anular + Enter</td></tr>
      <tr><td>Zonas por grupo (1–10, 11–20…)</td><td class="v">1 + Enter, 2 + Enter…</td></tr>
      <tr><td>Limpar bateria fraca e barramento</td><td class="v">Enter + Anular + Enter</td></tr>
      <tr><td>Supervisão: 1 corte sirene · 2 curto sirene · 3 linha tel.</td><td class="v">Enter + 51 3 + Enter</td></tr>
      <tr><td>Problema gera disparo: 1 AUX · 2 barramento · 3 sirene · 4 linha · 5 fiação · 6 nenhum</td><td class="v">Enter + 51 5 + Enter</td></tr>
      <tr><td>Funções gerais (grupos 0, 1, 2)</td><td class="v">Enter + 51 0/1/2 + Enter</td></tr>
      <tr><td>Tempo para envio da falha de AC (01–99 min)</td><td class="v">Enter + 48 XX + Enter</td></tr>
      <tr><td>Nível de sinal GSM (fora da programação)</td><td class="v">Segurar Anular 2 s</td></tr>
      <tr><td>Status das conexões IP1/IP2 (fora da programação)</td><td class="v">Segurar 9 por 2 s</td></tr>
    </table></div>
    <h3>LEDs da placa da central</h3>
    <div class="tbl"><table>
      <tr><th>LED</th><th>Sinal</th><th>Significado</th></tr>
      <tr><td>LED2 (ETH)</td><td>Aceso fixo</td><td>Lendo configurações ao ligar</td></tr>
      <tr><td>LED2 (ETH)</td><td>0,5 s aceso / 0,5 s apagado</td><td>Funcionando, sem conexão com IP1/IP2</td></tr>
      <tr><td>LED2 / LED3</td><td>1 flash (ciclo 1,5 s)</td><td>Conectado ao IP1</td></tr>
      <tr><td>LED2 / LED3</td><td>2 flashes (ciclo 1,5 s)</td><td>Conectado ao IP2</td></tr>
      <tr><td>LED3 (GPRS)</td><td>Aceso fixo</td><td>Iniciando o modem celular</td></tr>
      <tr><td>LED3 (GPRS)</td><td>Apagado</td><td>Módulo GPRS sem comunicação com a central (na 2018 E, sem placa GPRS, fica apagado)</td></tr>
      <tr><td>LED3 (GPRS)</td><td>0,5 s aceso / 0,5 s apagado</td><td>Sinal baixo ou antena desconectada</td></tr>
    </table></div>
    <h3>LEDs da placa expansora GPRS (2018 EG)</h3>
    <div class="tbl"><table>
      <tr><th>LED</th><th>Sinal</th><th>Significado</th></tr>
      <tr><td>LD1 / LD2</td><td>Aceso fixo</td><td>Chip 1 / chip 2 em uso</td></tr>
      <tr><td>LD3 (GSM)</td><td>Apagado</td><td>Modem desligado, sem chip ou PIN não configurado</td></tr>
      <tr><td>LD3 (GSM)</td><td>0,5 s aceso / 0,5 s apagado</td><td>Procurando rede, autenticando ou fazendo login</td></tr>
      <tr><td>LD3 (GSM)</td><td>1 flash, 3 s apagado</td><td>Registrado na rede da operadora</td></tr>
      <tr><td>LD3 (GSM)</td><td>2 flashes, 3 s apagado</td><td>Dados ativos (não confirma conexão com o monitoramento: veja o LED3 da placa ou a tecla 9)</td></tr>
    </table></div>
    <h3>Valores de referência</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação de rede</td><td class="v">90–265 V~</td></tr>
      <tr><td>Fonte da central</td><td class="v">1,8 A</td></tr>
      <tr><td>Fusível da central</td><td class="v">1,0 A</td></tr>
      <tr><td>Saída AUX, corrente máxima</td><td class="v">1,2 A</td></tr>
      <tr><td>Sirene sem / com bateria</td><td class="v">400 mA / 1 A</td></tr>
      <tr><td>Corte de sirene e AUX (bateria)</td><td class="v">&lt; 10 V</td></tr>
      <tr><td>Resistor de supervisão da sirene</td><td class="v">2K2 Ω</td></tr>
      <tr><td>Potência média (com bateria + 1 teclado LCD)</td><td class="v">2018 E: 5 W · EG: 5,5 W</td></tr>
      <tr><td>Receptor XAR 4000 SMART</td><td class="v">AUX ou fonte 12–15 V / 1,8 A, sem bateria</td></tr>
    </table></div>
    <p class="foot">Fonte: Manual do usuário AMT 2018 E / 2018 EG (Intelbras, doc. 11779-02). O arquivo recebido tinha a codificação corrompida e foi decodificado; alguns acentos se perderam, mas números e comandos ficaram legíveis.</p>`,
  amt4010:`<p class="note"><span><strong>Senhas:</strong> centrais novas saem com a senha master (4 dígitos) e a de acesso remoto (6 dígitos) impressas na etiqueta QR CODE da tampa. Depois de um reset geral voltam a 1234 (master) e 878787 (acesso remoto). Instalador: 9090.</span></p>
    <div class="tbl"><table>
      <tr><th>Função</th><th>Comando</th></tr>
      <tr><td>Entrar/sair da programação</td><td class="v">Enter + senha</td></tr>
      <tr><td>Ver problemas (LCD)</td><td class="v">Segurar ▲ 3 s</td></tr>
      <tr><td>Versão / IP local / MAC da central</td><td class="v">Segurar 1 / 3 / 6 por 3 s</td></tr>
      <tr><td>Zonas 1–10 … 61–64</td><td class="v">1 a 7 + Enter</td></tr>
      <tr><td>Limpar bateria fraca e barramento</td><td class="v">Enter + Anular + Enter</td></tr>
      <tr><td>Teste de dispositivos do barramento</td><td class="v">Enter + 59 + 0 + Enter</td></tr>
      <tr><td>Varredura manual do barramento (v3.80+): habilitar / executar</td><td class="v">Enter + 518 + Enter, tecla 5 · Enter + 37 + Enter</td></tr>
      <tr><td>Teclados e receptores no A-B (1–4 teclados, 5–8 receptores)</td><td class="v">Enter + 517 + Enter + teclas + Enter</td></tr>
      <tr><td>Supervisão (grupo 3): 1 corte sirene · 2 curto sirene · 3 linha tel.</td><td class="v">Enter + 51 + 3 + Enter</td></tr>
      <tr><td>Problema gera disparo (grupo 5): 1 AUX · 2 barramento · 3 sirene · 4 linha · 5 fiação</td><td class="v">Enter + 51 + 5 + Enter</td></tr>
      <tr><td>Ajuste de corrente sirene/AUX (0 a 3)</td><td class="v">Enter + 56 + ajuste + Enter</td></tr>
      <tr><td>Particionamento: habilitar / zonas das partições A–D</td><td class="v">Enter + 510 + Enter, tecla 1 · Enter + 01…04 + grupo + Enter</td></tr>
      <tr><td>Chips GPRS (1 = chip 1, 2 = chip 2)</td><td class="v">Enter + 832 + Enter + teclas + Enter</td></tr>
      <tr><td>Login / senha / APN do chip 1</td><td class="v">Enter + 8221 / 8231 / 8241 + Enter</td></tr>
      <tr><td>DNS do GPRS (usar o da operadora)</td><td class="v">Enter + 8281 + 008.008.008.008 + Enter</td></tr>
      <tr><td>Tempo de espera da conexão GPRS (060–120 s)</td><td class="v">Enter + 820 + ??? + Enter</td></tr>
      <tr><td>IP / máscara / gateway da central</td><td class="v">Enter + 8120 / 8130 / 8140 + Enter</td></tr>
      <tr><td>Gravar senha master / instalador / acesso remoto</td><td class="v">Enter + 20 + 00 / 62 / 63 + senha + Enter</td></tr>
      <tr><td>Reset de eventos pendentes</td><td class="v">Enter + 16 + Enter</td></tr>
    </table></div>
    <h3>Índices do barramento (buffer de eventos)</h3>
    <div class="tbl"><table>
      <tr><th>Dispositivo</th><th>Índice</th></tr>
      <tr><td>Teclados XAT 1 a 4</td><td class="v">1 a 4</td></tr>
      <tr><td>Receptores XAR 1 a 4</td><td class="v">5 a 8</td></tr>
      <tr><td>Expansores de PGM XEP 1 a 4</td><td class="v">9 a 12</td></tr>
      <tr><td>Expansores de zonas XEZ 1 a 6</td><td class="v">13 a 18</td></tr>
    </table></div>
    <p class="foot">Exemplo: "Problema no dispositivo do barramento 14" = XEZ 02. Ao ligar, a central (v5.0+) gera o evento 3 531 para cada dispositivo encontrado.</p>
    <h3>Barramentos</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>T1/T2</th><th>A-B (RS485)</th></tr>
      <tr><td>Distância máxima</td><td>100 m</td><td>1 km (sem ruído)</td></tr>
      <tr><td>Cabo</td><td>4 × 26 AWG, até 10 Ω</td><td>Par trançado blindado 22–24 AWG, emendas soldadas</td></tr>
      <tr><td>Topologia</td><td>Estrela</td><td>Cascata; casamento de impedância só no último</td></tr>
      <tr><td>Teclados</td><td>XAT 2000 LCD, XAT 3000 LED, XAT 4000 LCD</td><td>Só XAT 4000 LCD (JPR3 aberto, cabo no CN4)</td></tr>
      <tr><td>Alimentação dos dispositivos</td><td>AUX da central</td><td>AUX ou fonte 12–15 VDC a no máx. 50 cm (1,8 A por expansor, 100 mA por teclado)</td></tr>
      <tr><td>Medição (central desligada)</td><td>—</td><td>A–B ≈ 120 Ω · A–GND e B–GND ≈ 2,5 kΩ</td></tr>
    </table></div>
    <h3>Jumpers no barramento A-B</h3>
    <div class="tbl"><table>
      <tr><th>Dispositivo</th><th>Seleção A-B</th><th>Casamento de impedância</th></tr>
      <tr><td>XAT 4000 LCD</td><td>JPR3 aberto</td><td>JPR2</td></tr>
      <tr><td>XAR 4000 SMART</td><td>JP5 na posição A-B</td><td>JP6</td></tr>
      <tr><td>XEZ 4008 SMART</td><td>—</td><td>JP2</td></tr>
    </table></div>
    <h3>APN das operadoras</h3>
    <div class="tbl"><table>
      <tr><th>Operadora</th><th>Login / senha</th><th>APN</th></tr>
      <tr><td>TIM</td><td>tim / tim</td><td class="v">tim.br</td></tr>
      <tr><td>Claro</td><td>claro / claro</td><td class="v">claro.com.br ou generica.claro.com.br</td></tr>
      <tr><td>Vivo</td><td>vivo / vivo</td><td class="v">zap.vivo.com.br</td></tr>
      <tr><td>Oi</td><td>oi / oi</td><td class="v">gprs.oi.com.br</td></tr>
    </table></div>
    <p class="foot">O módulo GPRS (XG/XEG 4000 SMART) trabalha só em 2G.</p>
    <h3>Senha esquecida e reset</h3>
    <div class="tbl"><table>
      <tr><th>Procedimento</th><th>Efeito</th></tr>
      <tr><td>Desligar rede AC e bateria · curto nos bornes da sirene · religar <strong>só na rede AC</strong></td><td>Por 30 s a master volta a 1234 e o instalador a 9090. Trocar as senhas nesse intervalo (Enter + 20 + 00 / 62 + nova + Enter)</td></tr>
      <tr><td>Enter + 0000 + Enter</td><td><strong>Apaga todas as configurações</strong>, menos os dispositivos sem fio e as mensagens do LCD</td></tr>
      <tr><td>Bootloader (cabo USB A-B)</td><td>Atualiza o firmware com a central desligada e o jumper de gravação fechado. A placa da central e o módulo GPRS são atualizados separadamente</td></tr>
    </table></div>
    <h3>Valores de referência</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Fonte chaveada</td><td class="v">90–265 VAC · saída 14,5 VDC / 1,8 A</td></tr>
      <tr><td>Saída AUX (datasheet)</td><td class="v">1,2 A / 14,5 VDC</td></tr>
      <tr><td>Ajuste de corrente (Enter + 56): sirene / AUX</td><td class="v">0: 1,0/0,5 · 1: 1,0/1,0 · 2: 1,3/0,7 · 3: 1,5/0,5 A</td></tr>
      <tr><td>Sirene com / sem bateria</td><td class="v">1 A / 400 mA</td></tr>
      <tr><td>PGMs da placa</td><td class="v">3 × 50 mA, chaveadas no negativo</td></tr>
      <tr><td>Resistores de zona</td><td class="v">alta 3K9 · baixa 2K2 · fim de linha 2K2 Ω</td></tr>
      <tr><td>Cabeamento de zona</td><td class="v">até 100 Ω por zona</td></tr>
      <tr><td>Consumo em standby</td><td class="v">2 Wh</td></tr>
      <tr><td>Buffer de eventos</td><td class="v">256 com data e hora</td></tr>
    </table></div>
    <p class="foot">O datasheet dá 1,2 A na AUX e o guia traz a tabela de ajuste de corrente (máx. 1,0 A na AUX). Na dúvida, use o menor valor.</p>
    <h3>Mudanças de firmware que afetam o diagnóstico</h3>
    <div class="tbl"><table>
      <tr><th>Versão</th><th>Mudança</th></tr>
      <tr><td>3.30</td><td>Mensagens do LCD só editáveis pelo AMT Remoto; dispositivos sem fio só cadastram na programação</td></tr>
      <tr><td>3.80</td><td>Varredura manual do barramento e opção de abrir as zonas do XEZ na falha</td></tr>
      <tr><td>5.00</td><td>SMS removido; falha do XEZ passa a ser acusada com ~75% de falha de comunicação; eventos de keep alive (1 360 GPRS, 1 361 Ethernet) e de dispositivo no barramento (3 531)</td></tr>
    </table></div>
    <p class="foot">Fontes: Guia unificado AMT 4010 SmartNet (01/26); Datasheet AMT 4010 SMART NET (02/19); Informativo AMT 4010 (01/22); tutoriais Intelbras: Barramento A-B (2019), Medidas do barramento AB, Conexão GPRS (2020), Reset temporário, Bootloader e Particionamento (2020); Guia de compatibilidade Intelbras.</p>`,
  axpro:`<p class="howto">O AX PRO não tem comandos de teclado como as centrais com fio: tudo é feito pelo app Hik-Connect / Hik-ProConnect, pela página web ou pelo programa SADP.</p>
    <div class="tbl"><table>
      <tr><th>Tarefa</th><th>Onde fazer</th></tr>
      <tr><td>Ver falhas e estado de zonas, sirenes, teclados e repetidores</td><td>App: Manutenção → Status · Web: Maintenance → Device Status</td></tr>
      <tr><td>Teste de caminhada</td><td>App: Manutenção → Manutenção do dispositivo → Teste → Iniciar</td></tr>
      <tr><td>Escolher quais falhas a central verifica</td><td>System → System Options → System Fault Check</td></tr>
      <tr><td>Armar forçado (com zona em falha)</td><td>System Management → Forced Arming (desligar "Arm With Faults")</td></tr>
      <tr><td>Reiniciar a central</td><td>App: Manutenção → Reiniciar · Web: Maintenance → Reboot</td></tr>
      <tr><td>Restaurar padrão parcial / total</td><td>Web: Maintenance → Partly Restore / Restore All</td></tr>
      <tr><td>Atualizar central e periféricos</td><td>App: Manutenção → Atualização do dispositivo / de detectores e periféricos</td></tr>
      <tr><td>Achar o IP e ativar a central</td><td>Programa SADP (computador na mesma rede)</td></tr>
      <tr><td>Trocar o Wi-Fi da central</td><td>Botão RESET atrás da central até ouvir "Enter hotspot mode"</td></tr>
      <tr><td>Desvincular de outra conta</td><td>Escanear o QR da etiqueta, RESET 2 vezes rápido, código de verificação</td></tr>
      <tr><td>Registro para suporte Hikvision</td><td>App: Manutenção → Coleta remota de log</td></tr>
    </table></div>
    <h3>Sinal dos periféricos (RSSI)</h3>
    <div class="tbl"><table>
      <tr><th>Sinal</th><th>RSSI</th><th>Indicação</th><th>Instalação</th></tr>
      <tr><td>Forte</td><td class="v">&gt; 120</td><td>Verde</td><td>OK</td></tr>
      <tr><td>Médio</td><td class="v">81–120</td><td>Amarelo</td><td>OK</td></tr>
      <tr><td>Fraco</td><td class="v">60–80</td><td>Vermelho</td><td>Não recomendado, mas funciona</td></tr>
      <tr><td>Inválido</td><td class="v">0–59</td><td>Vermelho piscando</td><td>Não instalar</td></tr>
    </table></div>
    <p class="foot">Escala acima: manual v1.2.7. O manual v1.2.9 (2023) usa outra escala: forte 66 ou mais (verde, instalar), médio 50–65 (amarelo, não recomendado), fraco 40–49 (vermelho, não instalar), inválido abaixo de 40 (vermelho piscando). Confira a cor que o app mostra; acima de 80 passa nas duas.</p>
    <h3>Regras de instalação</h3>
    <div class="tbl"><table>
      <tr><th>Regra</th></tr>
      <tr><td>Não instalar sobre metal, nem dentro de caixa metálica, nem no chão</td></tr>
      <tr><td>Deixar 50 cm livres em volta do aparelho (menos a superfície de fixação)</td></tr>
      <tr><td>Repetidor entre a central e o periférico distante</td></tr>
      <tr><td>Instalar de preferência na vertical</td></tr>
      <tr><td>Testar o sinal sem cobrir o detector com a mão; portas fechadas mudam o sinal</td></tr>
    </table></div>
    <h3>Indicações e armar</h3>
    <div class="tbl"><table>
      <tr><th>Indicação</th><th>Significado</th></tr>
      <tr><td>LED de energia verde</td><td>Central alimentada</td></tr>
      <tr><td>LED de rede verde</td><td>Conectada à rede (LAN, Wi-Fi ou chip)</td></tr>
      <tr><td>LED de armar azul fixo por 5 s</td><td>Armou</td></tr>
      <tr><td>LED de armar piscando por 30 s</td><td>Desarmou pela rota de entrada</td></tr>
    </table></div>
    <h3>Controle por SMS</h3>
    <div class="tbl"><table>
      <tr><th>Mensagem</th><th>Ação</th></tr>
      <tr><td class="v">0010</td><td>Desarmar todas as áreas</td></tr>
      <tr><td class="v">0110</td><td>Armar ausente todas as áreas</td></tr>
      <tr><td class="v">0210</td><td>Armar em casa (stay) todas as áreas</td></tr>
      <tr><td class="v">0310</td><td>Silenciar o alarme</td></tr>
    </table></div>
    <p class="foot">Formato: comando (00 desarmar, 01 ausente, 02 em casa, 03 silenciar) + 1 (área) + área (0 = todas, 1 = área 1…).</p>
    <h3>Dados da central</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Bateria interna</td><td class="v">Lítio 4520 mAh · ~12 h em repouso</td></tr>
      <tr><td>Comunicação</td><td class="v">LAN, Wi-Fi, 4G/GPRS</td></tr>
      <tr><td>Monitoramento</td><td class="v">SIA-DC09, Contact ID e SIA</td></tr>
      <tr><td>Rádio</td><td class="v">Tri-X bidirecional, AES-128, salto de frequência</td></tr>
      <tr><td>Tempo de entrada (EN 50131-1)</td><td class="v">até 45 s</td></tr>
    </table></div>
    <p class="foot">Fonte: Hikvision AX PRO User Manual (UD25814B, v1.2.7, 2022), caps. 1–6 e apêndice A. O manual não traz tensão de fonte nem tabela completa de LEDs; por isso a aba Testes deste modelo mede só o sinal (RSSI).</p>`,
  amt3010:`<p class="howto">No <strong>XAT 2000</strong>, use <span class="cmd">Prog</span> no lugar do primeiro <span class="cmd">Enter</span>. Os comandos de instalador exigem a senha do instalador.</p>
    <div class="tbl"><table>
      <tr><th>Função</th><th>Comando</th></tr>
      <tr><td>Entrar/sair da programação (instalador 9090, master 1234)</td><td class="v">Enter + senha</td></tr>
      <tr><td>Ver problemas</td><td class="v">F1 + F1 · LCD: segurar ▲ 3 s</td></tr>
      <tr><td>Último disparo</td><td class="v">Anular + Enter</td></tr>
      <tr><td>Zonas de 1–10 / 11–20 / 21–30 / 31–40</td><td class="v">1 / 2 / 3 / 4 + Enter</td></tr>
      <tr><td>Grupo com zona aberta</td><td class="v">Ativar + Enter</td></tr>
      <tr><td>Limpar bateria fraca e barramento</td><td class="v">Enter + Anular + Enter</td></tr>
      <tr><td>Supervisão: 1 corte sirene · 2 curto sirene · 3 linha tel.</td><td class="v">Enter + 51 3 + Enter</td></tr>
      <tr><td>Problema gera disparo: 1 AUX · 2 barramento · 3 sirene · 4 linha · 5 fiação · 6 nenhum</td><td class="v">Enter + 51 5 + Enter</td></tr>
      <tr><td>Funções gerais (grupos 0, 1, 2)</td><td class="v">Enter + 51 0/1/2 + Enter</td></tr>
      <tr><td>Ajuste de corrente sirene/AUX (0 a 3)</td><td class="v">Enter + 56 + ajuste + Enter</td></tr>
      <tr><td>Tempo para envio da falha de AC (01–99 min)</td><td class="v">Enter + 48 XX + Enter</td></tr>
      <tr><td>Gravar senha (00 master, 01–60 secundárias, 61 coação)</td><td class="v">Enter + 20 + NN + senha + Enter</td></tr>
      <tr><td>Apagar senha (01–61)</td><td class="v">Enter + 20 + NN + Enter</td></tr>
      <tr><td>Relógio / calendário</td><td class="v">Enter + 400 hhmmss / 401 DDMMAA + Enter</td></tr>
      <tr><td>Anular zonas na ativação (até 30 s antes)</td><td class="v">Anular + zonas (2 dígitos) + Anular + senha</td></tr>
      <tr><td>Anular / cancelar anulação na programação</td><td class="v">Anular + XX + Enter · Anular + Anular + Enter</td></tr>
      <tr><td>Ativar modo noturno (Stay) · só partição A / B</td><td class="v">Ativar + 1 + senha · Ativar + 1 / 2 + senha</td></tr>
    </table></div>
    <h3>Senha esquecida</h3>
    <div class="tbl"><table>
      <tr><th>Procedimento</th><th>Efeito</th></tr>
      <tr><td>Desligar rede AC e bateria · curto nos bornes da sirene · religar</td><td>Por 30 s a master volta a 1234 e o instalador a 9090, sem apagar a programação</td></tr>
      <tr><td>Enter + 0000 + Enter (na programação)</td><td><strong>Apaga toda a programação</strong> e as senhas secundárias. Bloqueado se o Bloqueio de Reset estiver ativo</td></tr>
    </table></div>
    <h3>Ajuste de corrente (Enter + 56)</h3>
    <div class="tbl"><table>
      <tr><th>Ajuste</th><th>Sirene</th><th>AUX</th></tr>
      <tr><td>0</td><td class="v">1,0 A</td><td class="v">0,5 A</td></tr>
      <tr><td>1</td><td class="v">1,0 A</td><td class="v">1,0 A</td></tr>
      <tr><td>2</td><td class="v">1,3 A</td><td class="v">0,7 A</td></tr>
      <tr><td>3</td><td class="v">1,5 A</td><td class="v">0,5 A</td></tr>
    </table></div>
    <h3>Valores de referência</h3>
    <div class="tbl"><table>
      <tr><th>Item</th><th>Valor</th></tr>
      <tr><td>Alimentação AC (secundário do transformador)</td><td class="v">16,5 VAC</td></tr>
      <tr><td>Transformador recomendado</td><td class="v">16,5 VAC / 2,0 A</td></tr>
      <tr><td>Saída AUX</td><td class="v">12 VDC, até 1,0 A (ajuste)</td></tr>
      <tr><td>Saída de sirene</td><td class="v">até 1,5 A (ajuste)</td></tr>
      <tr><td>Bateria</td><td class="v">12 V / 7 Ah</td></tr>
      <tr><td>Consumo médio (com teclado)</td><td class="v">7 W</td></tr>
      <tr><td>Corte de sirene e AUX (bateria)</td><td class="v">&lt; 10 V</td></tr>
      <tr><td>Resistor da sirene (vem com a central)</td><td class="v">2K2 Ω junto da sirene</td></tr>
      <tr><td>Fiação das zonas</td><td class="v">4 × 26 AWG, até 100 m, até 10 Ω</td></tr>
      <tr><td>Zona dupla: Z1 / Z2 / Z3 / Z4</td><td class="v">zonas 5 / 6 / 7 / 8</td></tr>
    </table></div>
    <h3>Indicações do XAT 2000 LCD na AMT 3010</h3>
    <div class="tbl"><table>
      <tr><th>Indicação</th><th>Significado</th></tr>
      <tr><td>! piscando / aceso</td><td>Problema detectado / exibindo problemas</td></tr>
      <tr><td>P no canto inferior esquerdo</td><td>Pronta para ativar (zonas fechadas)</td></tr>
      <tr><td>P no canto superior direito</td><td>Modo de programação</td></tr>
      <tr><td>A na linha do relógio</td><td>Há zona anulada</td></tr>
      <tr><td>LED abaixo do visor</td><td>Central ativada</td></tr>
    </table></div>
    <p class="foot">Fontes: Manual AMT 3010 (rev. 01/17), Guia de instalação AMT 3010 (01/17) e Guia do usuário AMT 3010 (02/11). Programação por computador: AMT Remoto, versão 6.0.9.49 (30/07/2024).</p>`
};
