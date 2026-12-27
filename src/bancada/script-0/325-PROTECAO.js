
// ═══ PROTEÇÃO ELÉTRICA ═══
const PROTECAO = {
 intro:{t:"O item que some do orçamento e volta na garantia",
  p:"Protetor de surto é o componente mais cortado do orçamento e o mais lembrado depois da tempestade. O manual da Intelbras é direto: a garantia não cobre dano causado por descarga elétrica, e a falta de aterramento torna o equipamento mais suscetível a queima e a ruído. Quem instala sem proteção assume um risco que não é dele."},
 itens:[
 {t:"DPS — dispositivo de proteção contra surtos",
  p:"Instalado no quadro de distribuição, desvia para o terra a sobretensão que vem pela rede elétrica. É o item previsto pela NBR 5410 e pela NBR 5419 para proteger a instalação. Sem aterramento funcionando, o DPS não tem para onde mandar a energia — os dois andam juntos.",
  quando:"Em toda instalação, e obrigatoriamente onde houver equipamento eletrônico ligado 24 horas: gravador, central de alarme, automatizador."},
 {t:"Protetor de surto na linha de sinal",
  p:"A rede elétrica não é o único caminho da descarga. Cabo de câmera em poste, cabo de cerca elétrica em muro alto e cabo de rede entre prédios são caminhos de entrada. Existem protetores específicos para linha de vídeo, para rede e para linha telefônica.",
  quando:"Câmera em poste ou ponto alto, cabo entre edificações, região com muita descarga atmosférica."},
 {t:"Protetor contra falta e inversão de fase",
  p:"Em instalação trifásica, protege motor contra funcionamento com fase faltando ou em sequência invertida — situação que queima motor rapidamente. Aplica-se a portão de condomínio e bomba, não a equipamento monofásico comum.",
  quando:"Automatizador trifásico, portão de condomínio, instalação com motor trifásico."},
 {t:"Estabilizador e no-break",
  p:"O manual do DVR recomenda estabilizador para operação estável e maior vida útil. O no-break vai além: mantém o sistema funcionando na queda de energia. Lembre que a central de alarme já tem bateria própria, mas o gravador e o roteador não.",
  quando:"Gravador em local com rede instável. No-break onde a gravação não pode parar, ou onde a internet precisa continuar para as notificações saírem."},
 {t:"Aterramento",
  p:"Não é acessório, é a base de tudo. Sem terra, o DPS não funciona, o equipamento fica suscetível a ruído e a garantia não cobre. O ponto de aterramento do gravador fica no painel traseiro, no parafuso indicado pelo símbolo.",
  quando:"Sempre. É o primeiro item, não o último."}
 ],
 aviso:"Um detalhe que passa despercebido: o no-break protege o gravador, mas se o roteador e o modem não estiverem no mesmo no-break, a internet cai junto e as notificações não saem. Proteger o gravador sozinho resolve a gravação e não resolve o aviso."
};
