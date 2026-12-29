// ═══ PROJETO DE CÂMERAS IP HIKVISION (NVR COM PoE) ═══
// Limites dos datasheets oficiais dos gravadores da linha K (assets.hikvision.com).
const CIP_NVRS=[
 {id:"k1_4p", nome:"DS-7604NXI-K1/4P", canais:4,  poe:4,  poeW:50,  mbps:40,  hds:1, f:"Datasheet DS-7604NXI-K1/4P (Hikvision, 20/03/2026)"},
 {id:"k2_8p", nome:"DS-7608NXI-K2/8P", canais:8,  poe:8,  poeW:80,  mbps:80,  hds:2, f:"Datasheet DS-7608NXI-K2/8P (Hikvision, 05/02/2026)"},
 {id:"k2_16p",nome:"DS-7616NXI-K2/16P",canais:16, poe:16, poeW:200, mbps:160, hds:2, f:"Datasheet DS-7616NXI-K2/16P (Hikvision, 05/02/2026)"}
];
// Comum aos três datasheets: até 16 TB por HD, 4 entradas e 1 saída de alarme,
// proteção de perímetro pelo gravador em 2 canais até 4 MP (1 canal de 5 a 8 MP), PoE IEEE 802.3af/at.
const CIP_LIM={tbPorHd:16, alarmeIn:4, alarmeOut:1, perimetro4mp:2, perimetro8mp:1};
// Sugestões da Giba (não estão nos datasheets dos gravadores):
const CIP_SUG={wCamera:12.95, mbpsCamera:4, caboMax:100, folgaPoe:0.8};
// Limites da norma na ponta da câmera: PoE (IEEE 802.3af) 12,95 W; PoE+ (IEEE 802.3at) 25,5 W.
const CIP_NORMA={af:12.95, at:25.5};
