const RULESFLAT={
  bat:v=>RULES.bat(v),
  aux:v=>v<11?["crit","Baixa: sobrecarga ou fonte fraca. Desligar as cargas uma a uma."]:v<12?["warn","Um pouco baixa. Conferir o consumo das cargas."]:["ok","Tensão normal para a saída de acessórios."],
  ac:v=>v<14?["crit","Muito abaixo de 17,5 V: transformador ou rede com problema."]:v<16?["warn","Abaixo do nominal de 17,5 V. Medir o primário."]:v>21?["warn","Acima do esperado para 17,5 V. Conferir o primário 127/220 V."]:["ok","Próximo do nominal de 17,5 V. Em vazio, o secundário mede um pouco acima."],
  perim:v=>v<=5000?["ok","Dentro do limite dos dois modelos (até 5000 Ω)."]:v<=13000?["warn","Acima do limite do ECR 18 Plus (5000 Ω). Só serve para o ECR 18i Plus (até 13000 Ω)."]:["crit","Acima de 13000 Ω: aumente a bitola do fio ou divida a cerca."]
};

