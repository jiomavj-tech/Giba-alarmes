
// modelos de central por família, para a lista do projeto
const MODELOS_CENTRAL = {
 jfl:{t:"Centrais JFL linha Active", itens:[
  {mod:"Active 8W", nota:"Entrada, com receptor sem fio."},
  {mod:"Active 20 Ultra", nota:"Muito usada em residencial. Zonas 1 a 9 com 2K2 Ω, 11 a 19 com 3K3 Ω."},
  {mod:"Active 20 Bus", nota:"Versão com barramento, aceita módulos supervisionados."},
  {mod:"Active Full 32", nota:"Mais zonas, para residência grande ou comércio."},
  {mod:"Active 100 Bus", nota:"Linha alta, com barramento e mais PGMs."}]},
 amt:{t:"Centrais Intelbras AMT", itens:[
  {mod:"AMT 2010", nota:"4 zonas com fio. Resistor 2K2 na zona 01 do par, 3K9 na zona 05."},
  {mod:"AMT 2110", nota:"Similar, com receptor."},
  {mod:"AMT 2018", nota:"Mais zonas. Em zona dupla, 2K2 é a zona 01 e 3K9 é a zona 11."},
  {mod:"AMT 2018 E / EG", nota:"Versões monitoradas, com Ethernet e GPRS."},
  {mod:"AMT 2118 EG", nota:"Monitorada, comunicação por Ethernet e celular."}]},
 anm:{t:"Centrais Intelbras ANM", itens:[
  {mod:"ANM 24 Net", nota:"4 zonas com fio (01 a 04) e 20 sem fio. PGM de apenas 50 mA. Não monitorada."},
  {mod:"ANM 2004 MF", nota:"Linha não monitorada, com receptor."},
  {mod:"ANM 2008 MF", nota:"Idem, com mais zonas."}]},
 amt8000:{t:"Central Intelbras AMT 8000", itens:[
  {mod:"AMT 8000", nota:"Sem fio, 915 a 928 MHz. Até 64 sensores, 16 partições, 16 teclados, 16 sirenes, 98 controles e 4 repetidores (manual rev. 09/20)."},
  {mod:"Lite e PRO", nota:"Versões com guia próprio (01-24, nos Manuais). Confira os limites no guia antes de orçar."}]},
 axpro:{t:"Centrais Hikvision AX PRO", itens:[
  {mod:"AX PRO série 64", nota:"Até 64 zonas sem fio, protocolo Tri-X: 433 MHz na versão -WB (a vendida no Brasil), 868 MHz na -WE."},
  {mod:"AX PRO série 96", nota:"Até 96 zonas ou saídas sem fio (DS-PWA96-M-WB, datasheet 09/12/2025). Sem borne de zona com fio em nenhuma das duas: fio entra pelo transmissor DS-PM1-I1-WB."}]}
};
