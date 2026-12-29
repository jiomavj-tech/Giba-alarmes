// ═══ PROJETO DE VÍDEO PORTEIRO IP HIKVISION ═══
// Tudo o que vira passo na folha do projeto sai de documento oficial da Hikvision:
//  M  = Video Intercom Villa Door Station User Manual (UD16095B, Hikvision, 2019), exemplo DS-KV6113-WPE1
//  G  = Network Indoor Station Configuration Guide (UD12920B, Hikvision, 2019), linha DS-KH6320
//  BR = "Como fazer KB8113 chamar em KH6350", Hikvision do Brasil (PDF no Drive da Giba)
//  D  = Datasheet DS-KV6113-WPE1(C), Hikvision (2025-03-21)
//  N  = Video Intercom Villa Door Station User Manual V2.2.65 (Hikvision, 2025-03-13), exemplo DS-KV6113-WPE1
// O que é sugestão da Giba (não está no manual) vem marcado com sug:true.
const HVP_FONTES={
 M:"Manual do módulo externo villa (Hikvision UD16095B)",
 G:"Guia de configuração do monitor interno (Hikvision UD12920B)",
 BR:"Procedimento da Hikvision do Brasil: KB8113 chamando KH6350",
 D:"Datasheet DS-KV6113-WPE1(C) (Hikvision, 21/03/2025)",
 N:"Manual do módulo externo villa V2.2.65 (Hikvision, 13/03/2025), exemplo DS-KV6113-WPE1"
};
const HVP_EXTERNOS=[
 {id:"kv6113", nome:"DS-KV6113-WPE1(C)", rele:{v:30,i:2}, wifi:true,
  d:"Villa, 1 botão, PoE ou 12 Vdc, leitor de cartão (até 10.000 cartões e 2.000 pessoas), 1 relé (NO, NC, COM) de até 30 Vcc e 2 A. O manual novo fala em cartão M1 (Mifare).", f:"D · N 6.7.14"},
 {id:"kb8113", nome:"Campainha DS-KB8113-IME1", rele:null,
  cartao:false,
  d:"É o modelo do procedimento da Hikvision do Brasil (KB8113 chamando KH6350). Pelo manual dela (item 2.1): B1 = COM, B2 = NO para fecho elétrico, B3 = NC para eletroímã, A1/A2 = entrada de alarme; IP de fábrica 192.0.0.65. O manual não dá o limite do relé nem fala de leitor de cartão.", f:"manual DS-KB8113 (Hikvision EUA)"},
 {id:"kv61x3", nome:"Outro módulo villa da série 6 (DS-KV61x3)", rele:null,
  d:"Mesmo manual da série. Confira na ficha do modelo o limite do relé e se tem leitor de cartão.", f:"M"}
];
const HVP_FECH={
 ima:{t:"Eletroímã ou trava magnética", borne:"NC e COM",
  d:"O manual põe NC/COM como padrão para trava magnética e fecho magnético (item 2.2.1). Sem energia ela solta: use fonte com bateria."},
 fecho:{t:"Fecho elétrico (fechadura elétrica comum)", borne:"NO e COM",
  d:"O manual põe NO/COM como padrão para fecho elétrico (item 2.2.1)."}
};
// Monitores internos que o projeto conhece. O roteiro de configuração vem do guia da linha KH6320 (G).
const HVP_MONITORES=[
 {id:"kh6320", nome:"DS-KH6320-WTE1", w:6, ext:5, ain:8, rele:true, caixa:"Caixa de embutir 75 × 75 × 50 mm",
  d:"7 polegadas, PoE 802.3af ou 12 Vdc, até 6 W, 8 entradas de alarme e 2 saídas de relé (NO1 e NO2) para comando. Até 5 extensões por principal (guia, item 1.2.4).",
  f:"datasheet DS-KH6320-WTE1 (Hikvision EUA) · guia rápido 6320 · G 1.2.4"},
 {id:"kh6110", nome:"DS-KH6110-WE1", w:4, ext:16, ain:4, rele:false, caixa:"Caixa de embutir (não acompanha; o guia rápido não dá a medida)",
  d:"4,3 polegadas, PoE 802.3af ou 12 Vdc, até 4 W, Wi-Fi 2,4 GHz, 4 entradas de alarme e nenhuma saída de alarme ou relé. A ficha dá até 16 extensões ligadas.",
  f:"datasheet DS-KH6110-WE1 (Hikvision, 11/04/2025) · guia rápido UD35564B (2023)"}
];
// Limites tirados dos manuais
const HVP_LIM={
 extensoes:5,           // G 1.2.4: até 5 extensões por monitor
 tempoMin:1, tempoMax:225, // M 5.3.7: "ranges from 1s to 225s" (escrito assim no manual)
 cartoes:10000,         // D: capacidade de 10.000 cartões
 pessoas:2000,          // D e N 7.4: 2.000 pessoas, até 5 cartões por pessoa
 desvioMax:20,          // G 1.5: desvio para o celular de 0 a 20 s
 ipExterno:"192.0.0.65", ipMonitor:"192.0.0.64", // M 4.1 e G 1.2.1
 senhaAdminMonitor:"888999", // G 1.3: senha de configuração de fábrica do monitor
 wExterno:10,           // D: módulo externo consome menos de 10 W
 wMonitor:6             // datasheet DS-KH6320-WTE1 (Hikvision EUA): até 6 W, PoE 802.3af ou 12 Vdc 1 A
};
