
// ═══ AUTOMATIZADORES DE PORTÃO ═══
// Peso por metro quadrado: faixas de campo, para estimativa.
const PORTAO_MAT = [
 {id:"alum", n:"Alumínio", kgm2:20, obs:"Leve. Exige menos do conjunto mecânico."},
 {id:"chapa", n:"Chapa galvanizada fina", kgm2:30, obs:"Comum em portão residencial simples."},
 {id:"tubo", n:"Ferro tubular", kgm2:40, obs:"O mais comum no Brasil."},
 {id:"macico", n:"Ferro maciço", kgm2:55, obs:"Pesado. Confira o dimensionamento com folga."},
 {id:"madeira", n:"Madeira", kgm2:45, obs:"Varia muito com a espessura e a umidade."},
 {id:"misto", n:"Ferro com madeira", kgm2:65, obs:"O mais pesado dos comuns. Some sempre folga."}
];
