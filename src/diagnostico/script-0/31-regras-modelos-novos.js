// Regras das medições dos modelos incluídos em 12/2026 (AMT 8000, ELC 6012 NET e Genno Cloud).
function faixaRede(min,max,txt){return v=>v<min?["crit","Abaixo de "+min+" V: fora da faixa "+txt+". Verificar disjuntor, tomada e cabo."]:v>max?["crit","Acima de "+max+" V: fora da faixa "+txt+". Verificar a instalação."]:["ok","Dentro da faixa "+txt+"."];}
Object.assign(RULESFLAT,{
  rede:faixaRede(90,265,"da fonte (90–265 V)"),
  rede250:faixaRede(90,250,"da central (90–250 V)"),
  rede6012:v=>v<100||v>240?["crit","Fora de 100–240 V, a faixa máxima citada pelo manual. Verificar a rede."]:v<115||v>230?["warn","Fora da faixa nominal de 115–230 V do item 1. Acompanhar."]:["ok","Dentro da faixa nominal (115–230 V)."],
  bat37:v=>v<2.8?["crit","Abaixo de 2,8 V: a central se desliga para proteger a bateria (item 4.2)."]:v<3.5?["warn","Baixa para uma bateria de 3,7 V. Deixar carregar com a rede presente e medir de novo."]:v>4.3?["warn","Acima do esperado para uma bateria de lítio de 3,7 V. Conferir se a medição foi nos polos da bateria da central."]:["ok","Compatível com a bateria de lítio de 3,7 V."],
  sinal:v=>v<1||v>10?["warn","Fora da escala de 1 a 10 do teclado XAT 8000. Conferir o valor."]:v<=2?["crit","Laranja (1 a 2): sinal fraco. Reposicionar o dispositivo ou usar o repetidor REP 8000."]:v<5?["warn","Entre as faixas do manual. Prefira 5 ou mais (verde)."]:["ok","Verde (5 a 10): sinal bom."]
});
