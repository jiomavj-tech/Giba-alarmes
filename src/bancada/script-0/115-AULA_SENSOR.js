
// Etapa transversal — vale para qualquer PIR de qualquer marca
const AULA_SENSOR = {
 id:"sx", n:"S", t:"Instalar um sensor infravermelho",
 dur:"Vale para qualquer marca",
 porque:"Sensor é onde o sistema encosta no mundo real, e é de onde vem quase todo alarme falso. Os manuais das três marcas repetem as mesmas proibições, o que já diz muito: quase todo problema de PIR vem de posição, altura ou fonte de calor, não do equipamento.",
 passos:[
  {t:"Instale transversal ao caminho do intruso", d:"O PIR enxerga bem quem atravessa os feixes e mal quem caminha na direção dele. JFL e Intelbras dizem a mesma coisa: posicione de modo que a pessoa corte todos os feixes ao entrar. Sensor de frente para o corredor detecta tarde."},
  {t:"A altura muda conforme o modelo", d:"Não existe uma altura universal. IRD 640 PET: 2,10 a 2,40 m. IVP 3000 PET: 2,1 a 2,2 m. IVP 3000 MW Pet: 2,0 a 2,2 m. IVP 3000 CF: 1,8 a 2,2 m. Confira o modelo antes de furar."},
  {t:"Altura errada mata a função PET", d:"Este é o ponto mais caro. A Intelbras diz que instalação abaixo de 2,1 m compromete a função PET no IVP 3000 PET, e abaixo de 2,0 m no MW Pet. Você instala baixo para 'melhorar a cobertura' e entrega um sensor que dispara com o cachorro."},
  {t:"PET só vale para animal rasteiro", d:"O manual da Intelbras é explícito e traz até desenho: a função PET é projetada para animais rasteiros. Se o animal subir num banco ou sofá, ele poderá ser detectado, anulando a função. Pergunte ao cliente se o bicho sobe no sofá antes de prometer imunidade."},
  {t:"Articulador: cada marca fala uma coisa", d:"A JFL proíbe: não utilize articulador, tanto no IRD 640 quanto no DS-410. A Intelbras permite, mas avisa que se o sensor ficar inclinado em relação ao solo as características da função PET se alteram. Nas duas, articulador e função PET não combinam bem."},
  {t:"Espere estabilizar antes de testar", d:"Cada modelo tem seu tempo: IRD 640 leva cerca de 1 minuto; IVP 3000 PET, 60 segundos; IVP 3000 CF, 40 segundos de LED piscando; DS-520 Bus, 15 segundos. Testar antes disso faz você trocar um sensor que estava bom."},
  {t:"Fonte de calor e ar em movimento derrubam qualquer PIR", d:"Ar-condicionado, aquecedor, ventilador, refrigerador e forno estão na lista de proibições da Intelbras. A JFL acrescenta locais com grande circulação de ar. Não é frescura: o PIR lê variação de calor, e o ar quente em movimento é exatamente isso."},
  {t:"Vidro e sol", d:"Não instale voltado para porta ou janela de vidro onde incida luz solar. A JFL inclui também porta de aço. O sol batendo no vidro aquece e esfria a superfície e o sensor lê como movimento."},
  {t:"Nada de superfície que vibra", d:"Divisória que balança gera disparo. Fixe em superfície plana, firme e sem tremulação."},
  {t:"Não encoste na lente", d:"Não toque na superfície do PIR. Se precisar limpar, a Intelbras manda usar pano macio e seco; no modelo externo MW EX, pano macio com álcool."},
  {t:"Teste caminhando, olhando o LED", d:"Ande devagar em toda a área que quer proteger. No IRD 640, os dois LEDs acesos juntos por 3 segundos indicam disparo, e cada LED sozinho mostra qual elemento detectou. Ajuste sensibilidade e posição até cobrir tudo."},
  {t:"Sensibilidade tem custo dos dois lados", d:"Na Intelbras, P. COUNT em 1P é sensibilidade máxima e 2P é indicado para ambiente com muita interferência EMI e RFI — o padrão de fábrica é 2P. Na JFL, o jumper vai de 1 (máxima) a 3 (mínima). Sensibilidade alta demais gera alarme falso; baixa demais deixa passar."}],
 erros:[
  "Instalar baixo para cobrir melhor e perder a função PET sem perceber.",
  "Prometer imunidade a animais sem perguntar se o bicho sobe em móvel.",
  "Usar articulador em sensor JFL, que proíbe no manual.",
  "Testar o sensor antes de terminar a estabilização e concluir que veio com defeito.",
  "Apontar para a porta de vidro da sala que pega sol da tarde.",
  "Deixar a sensibilidade no máximo para o cliente 'ficar mais seguro' e gerar alarme falso toda semana."],
 teste:"Depois de fixar, faça a caminhada de teste em toda a área protegida, no ritmo de quem realmente entraria. Se houver pet na casa, peça para o animal circular e confirme que não dispara — inclusive subindo onde ele costuma subir.",
 fonte:"Manuais IRD 640 PET e DS-410 (JFL) · IVP 3000 PET, IVP 3000 MW Pet, IVP 3000 MW EX e IVP 3000 CF (Intelbras) · DS-PDP15P-EG2-WE (Hikvision)"
};
