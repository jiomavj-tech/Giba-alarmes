// Critério DORI (norma EN 62676-4), em pixels por metro
const DORI=[
 {k:"Identificar", px:250, d:"Dá para afirmar com segurança quem é a pessoa, mesmo sem conhecê-la. É o nível exigido para uso da imagem como prova de identidade."},
 {k:"Reconhecer",  px:125, d:"Dá para reconhecer alguém que você já conhece. Não serve para identificar um desconhecido."},
 {k:"Observar",    px:62,  d:"Dá para ver características como roupa e comportamento, mas não o rosto."},
 {k:"Detectar",    px:25,  d:"Dá para afirmar que há uma pessoa ali, e nada mais."},
 {k:"Insuficiente",px:0,   d:"Abaixo do mínimo da norma. A imagem registra que algo se moveu, sem valor prático."}
];
