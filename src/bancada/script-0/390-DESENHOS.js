
// mapa: qual desenho vai em qual etapa do Mão na Massa
const DESENHOS = {
 m4:[{s:"emenda", c:"As quatro etapas da emenda. Repare que o tubo termorretrátil entra no cabo antes de qualquer coisa — depois de soldar não tem mais como colocar."}],
 m5:[{s:"borne", c:"O erro mais comum no borne é prender o isolamento em vez do cobre. Parece conectado e não está."}],
 m6:[{s:"estados", c:"É isto que o resistor faz: transforma dois estados em três. Sem ele, a central não distingue normal de curto."},
     {s:"serie", c:"Na zona, o resistor fica em série — no meio do caminho, dentro da caixa do sensor."},
     {s:"paralelo", c:"Na sirene é diferente: em paralelo, atravessado entre os dois fios, junto da sirene."},
     {s:"errado", c:"E este é o erro que anula tudo: resistor preso na régua da central deixa todo o cabo desprotegido."}],
 m8:[{s:"coaxial", c:"O preparo do coaxial. A malha vai dobrada para trás sobre a capa, e o núcleo precisa sair limpo."},
     {s:"curto", c:"Um único fiozinho da malha encostando no núcleo é o que causa chuvisco."}]
};
