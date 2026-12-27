
// ═══ MÓDULOS DE CONECTIVIDADE ═══
const MODWIFI = {
 intro:{t:"Quando o módulo do próprio equipamento é a resposta",
  p:"Nem toda automação precisa passar pela central de alarme. Vários automatizadores e equipamentos têm módulo de conectividade próprio, que conecta direto na placa e cria um aplicativo separado. Quando o cliente quer só abrir o portão pelo celular, esse caminho costuma ser mais simples e mais barato que puxar cabo até a central e gastar uma PGM."},
 comparacao:[
 {t:"Módulo próprio do equipamento",
  bom:"Instalação simples, sem cabo novo, sem consumir PGM. O cliente ganha um app dedicado àquele equipamento.",
  ruim:"Mais um aplicativo no celular do cliente. Não integra com o alarme: o portão não sabe se o sistema está armado, e o alarme não sabe se o portão abriu."},
 {t:"Pela PGM da central de alarme",
  bom:"Tudo num aplicativo só. Permite regra conjunta — por exemplo, o portão abrir e a central desarmar, ou registrar no histórico quem abriu.",
  ruim:"Exige cabo até a central, relé, e uma PGM disponível. Em central com poucas PGMs, isso compete com outras automações."},
 {t:"Como escolher",
  bom:"Se o cliente quer só conveniência de abrir o portão, use o módulo do equipamento. Se ele quer o portão como parte do sistema de segurança, com histórico e regra conjunta, vá pela central.",
  ruim:"Vender os dois sem necessidade é o erro comum: o cliente paga duas vezes pela mesma conveniência."}
 ],
 nota:"Confirme sempre a compatibilidade do módulo com a placa exata do equipamento. Dentro de uma mesma marca, placas de geração diferente costumam exigir módulos diferentes."
};
