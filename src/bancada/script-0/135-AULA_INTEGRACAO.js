
const AULA_INTEGRACAO = {
 id:"ix", n:"I", t:"Integrar a central com o resto do sistema",
 dur:"Cerca, DVR, portão, iluminação",
 porque:"Central de alarme quase nunca trabalha sozinha. Junto vêm cerca elétrica, DVR, portão e iluminação, e é na emenda entre eles que aparecem os defeitos mais difíceis de achar. Quase todos vêm da mesma raiz: contato seco e polaridade.",
 passos:[
  {t:"Tudo se fala por contato seco", d:"A regra vale para qualquer equipamento: se ele precisa avisar a central, tem que oferecer um contato seco para ligar numa zona. Se a central precisa avisar ele, use a PGM. Nunca ligue saída com nível de tensão numa zona da central — o manual do eletrificador JFL é explícito sobre isso."},
  {t:"Confira a polaridade antes de ligar", d:"Zona de central costuma esperar contato normalmente fechado; saída de alarme de DVR costuma ser normalmente aberta. Ligar direto faz a central acusar zona aberta permanentemente. Resolva com configuração ou com um relé intermediário — jamais jumpeando a saída."},
  {t:"Resistor de fim de linha também vale na integração", d:"Para ligar o eletrificador numa central monitorável, o manual da JFL manda usar os resistores de fim de linha que acompanham a central. E na própria JFL o valor depende da zona: zonas 1 a 9 com 2K2 e zonas 11 a 19 com 3K3."},
  {t:"Duas saídas no eletrificador, dois papéis", d:"DISP monitora o disparo do eletrificador e é normalmente fechada. ARME monitora arme e desarme. São zonas diferentes na central, com finalidades diferentes: uma vira alarme, a outra vira status. Não junte as duas na mesma zona."},
  {t:"PGM é comando, não é força", d:"Para acionar portão, refletor ou lâmpada, use relé alimentado pela saída auxiliar e leve a carga pelo contato do relé. Carga alta pede contactora. Ligar direto queima a saída."},
  {t:"Some as correntes antes de pendurar tudo na AUX", d:"A saída auxiliar tem limite: 1,2 A na AMT 2010/2110/2018, 500 mA na ANM 24 Net, 300 mA no eletrificador ECR-18. Teclado, receptor, sensores e relés saem todos dali. Se estourar, use fonte auxiliar e interligue o negativo dela ao da central."},
  {t:"Fiação de sinal longe de alta tensão", d:"O manual do eletrificador proíbe que a fiação dos sensores passe junto com os cabos de alta tensão da cerca. Vale o mesmo princípio para cabo de teclado perto da rede elétrica, que a JFL também desaconselha."},
  {t:"Confirme se o equipamento tem a entrada que você quer usar", d:"Vários DVRs de linha básica não têm entrada nem saída de alarme. Confira na ficha antes de vender a integração ao cliente."},
  {t:"Teste o caminho inteiro, dos dois lados", d:"Dispare a cerca e confirme que a central recebeu. Arme a cerca e confirme que a central mudou o status. Provoque movimento na câmera e veja se a zona abre. Só o teste ponta a ponta prova que a emenda está boa."}],
 erros:["Ligar saída com tensão numa zona da central em vez de usar contato seco.",
  "Jumpear a saída do DVR para a central parar de acusar zona aberta.",
  "Pendurar teclado, receptor e relés na saída auxiliar sem somar a corrente.",
  "Passar cabo de sensor junto com o cabo de alta tensão da cerca.",
  "Usar a mesma zona para DISP e ARME do eletrificador.",
  "Esquecer o resistor de fim de linha na zona que recebe o eletrificador."],
 teste:"Faça o teste nos dois sentidos e com o cliente vendo: dispare a cerca e confirme o evento na central e na monitoradora; arme e desarme e confirme a mudança de status; acione a PGM e veja o portão ou o refletor responder.",
 fonte:"Manual ECR-18 (JFL) itens 7.1 a 7.3 · manuais AMT (Intelbras) · orientações de suporte dos fabricantes"
};

SENSORES.push(...SENSORES2);
