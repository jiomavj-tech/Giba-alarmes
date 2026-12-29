// ═══ PROJETO DE CÂMERAS IP HIKVISION (NVR COM PoE) ═══
// Limites dos datasheets oficiais dos gravadores da linha K (assets.hikvision.com).
const CIP_NVRS=[
 {id:"k1_4p", nome:"DS-7604NXI-K1/4P", canais:4,  poe:4,  poeW:50,  mbps:40,  hds:1, f:"Datasheet DS-7604NXI-K1/4P (Hikvision, 20/03/2026)"},
 {id:"k2_8p", nome:"DS-7608NXI-K2/8P", canais:8,  poe:8,  poeW:80,  mbps:80,  hds:2, f:"Datasheet DS-7608NXI-K2/8P (Hikvision, 05/02/2026)"},
 {id:"k2_16p",nome:"DS-7616NXI-K2/16P",canais:16, poe:16, poeW:200, mbps:160, hds:2, f:"Datasheet DS-7616NXI-K2/16P (Hikvision, 05/02/2026)"},
 // Linha I2 sem inteligência no gravador: a ficha não fala de perímetro nem de rosto.
 {id:"i2_8p", nome:"DS-7608NI-I2/8P",  canais:8,  poe:8,  poeW:120, mbps:80,  hds:2, semIA:true, f:"Datasheet DS-7608NI-I2/8P (Hikvision, 13/01/2026)"}
];
// Comum aos quatro datasheets: até 16 TB por HD, 4 entradas e 1 saída de alarme, PoE 802.3af/at.
// Só a linha K (NXI): até 16 TB por HD, 4 entradas e 1 saída de alarme,
// proteção de perímetro pelo gravador em 2 canais até 4 MP (1 canal de 5 a 8 MP), PoE IEEE 802.3af/at.
const CIP_LIM={tbPorHd:16, alarmeIn:4, alarmeOut:1, perimetro4mp:2, perimetro8mp:1};
// Sugestões da Giba (não estão nos datasheets dos gravadores):
const CIP_SUG={wCamera:12.95, mbpsCamera:4, caboMax:100, folgaPoe:0.8};
// Limites da norma na ponta da câmera: PoE (IEEE 802.3af) 12,95 W; PoE+ (IEEE 802.3at) 25,5 W.
const CIP_NORMA={af:12.95, at:25.5};
// Câmeras para escolher na lista: consumo máximo em PoE pela ficha oficial (é o PoE do gravador que alimenta).
const CIP_CAMS=[
 {id:"1123g3",  nome:"DS-2CD1123G3-LIU (dome 2 MP)",                 w:7.5, poe:"802.3af classe 3", f:"Datasheet DS-2CD1123G3-LIU (Hikvision, 14/05/2026)"},
 {id:"3043g2",  nome:"DS-2CD3043G2-IU (bullet 4 MP)",                w:7.5, poe:"802.3af classe 3", f:"Datasheet DS-2CD3043G2-IU (Hikvision, 20/01/2026)"},
 {id:"3023g2sl",nome:"DS-2CD3023G2-LIU/SL (2 MP com luz e som)",      w:16,  poe:"802.3at classe 4", f:"Datasheet DS-2CD3023G2-LIU/SL (Hikvision, 05/01/2026)"},
 {id:"2023g2",  nome:"DS-2CD2023G2-LI2U/SRB (2 MP com luz e som)",    w:16,  poe:"802.3at classe 4", f:"Datasheet DS-2CD2023G2-LI2U/SRB (Hikvision, 05/01/2026)"},
 {id:"2346g3",  nome:"DS-2CD2346G3-IZS2UY/SL (4 MP varifocal, luz e som)", w:18, poe:"802.3at classe 4", f:"Datasheet DS-2CD2346G3-IZS2UY/SL (Hikvision, 15/08/2025)"}
];
function cipCam(id){ return CIP_CAMS.find(x=>x.id===id)||null; }
