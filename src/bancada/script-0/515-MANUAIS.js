// ═══ MANUAIS OFICIAIS POR MARCA ═══
// Só endereços dos próprios fabricantes (hikvision.com, assets.hikvision.com,
// backend.intelbras.com, cs.ind.br), achados na busca de 28/12/2026.
// Os fabricantes trocam os arquivos de lugar: se um link quebrar, busque pelo nome no site da marca.
const MANUAIS_OFICIAIS=[
 {marca:"Hikvision", itens:[
  {n:"Módulo externo villa série 6 (DS-KV6113 e família), manual 2.2.3", d:"Ativação, cartões, tempo de porta aberta, botão de chamada, rede vinculada", u:"https://www.hikvision.com/content/dam/hikvision/products/S000000001/S000000083/S000000088/S000000091/OFR002937/M000044156/User_Manual/UD20205B-A_6-Series-Video-Intercom-Villa-Door-Station_User-Manual_2.2.3_20230321.pdf"},
  {n:"DS-KV6113-WPE1(C), datasheet 21/03/2025", d:"Relé de fechadura, alimentação, leitor de cartão", u:"https://assets.hikvision.com/prd/normal/all/doc/m000058902/fr-ca/DS-KV6113-WPE1C_Datasheet_20250321.pdf"},
  {n:"DS-KV6124-E1, datasheet em português 07/08/2025", d:"Outro módulo villa da série 6", u:"https://assets.hikvision.com/prd/normal/all/doc/m000168989/pt-pt/DS-KV6124-E1_Datasheet_20250807.pdf"},
  {n:"Monitor interno 6320, guia rápido V2.1.10", d:"Bornes: 8 entradas de alarme, 2 relés NO/COM, RS-485, 12 Vdc", u:"https://pinfo.hikvision.com/hkwsen/unzip/20260304203308_06183_doc/UD20183B-F_Multi-Lingual%20Network%20Indoor%20Station(6320)_QSG_V2.1.10.pdf"},
  {n:"DS-KH6320-WTDE1, guia de configuração 1.1", d:"Monitor de 7 polegadas da linha atual", u:"https://www.hikvision.com/content/dam/hikvision/products/S000000001/S000000083/S000000129/S000000131/OFR000164/M000059543/Configuration_Manual/UD28082B-A_DS-KH6320-WTDE1-Series-Network-Indoor-Station_Configuration-Guide_V1.1_20230214.pdf"},
  {n:"DS-PM1-O1L-WB (relé sem fio do AX PRO, 433 MHz), datasheet 12/11/2025", d:"Relé NO/NC até 36 Vcc e 5 A, alimentação 7 a 24 Vcc, 800 m", u:"https://assets.hikvision.com/prd/normal/all/doc/m000038131/DS-PM1-O1L-WB_Datasheet_20251112.pdf"},
  {n:"iDS-2CD7A26G0/P-IZHSY(C) (câmera que lê placa), datasheet", d:"Listas de liberados e bloqueados, saídas de alarme, Wiegand", u:"https://assets.hikvision.com/prd/public/all/doc/m000069961/iDS-2CD7A26G0_P-IZHSY-C_UK_Datasheet_V5.7.80_2025.pdf"},
  {n:"DS-2CD2346G3-IZS2UY/SL (câmera com luz e som), datasheet 15/08/2025", d:"Entrada e saída de alarme, áudio, alimentação", u:"https://assets.hikvision.com/prd/normal/all/doc/m000166891/DS-2CD2346G3-IZS2UY_SLRB_Datasheet_20250815.pdf"},
  {n:"DS-K1T342MFX (terminal facial), datasheet 06/05/2026", d:"Capacidade, saída de fechadura, entradas, alimentação", u:"https://assets.hikvision.com/prd/normal/all/doc/m000054134/DS-K1T342MFX_Datasheet_20260506.pdf"},
  {n:"DS-3WF0BC-2NT(B) (ponte para elevador), datasheet 05/03/2026", d:"200 m, PoE passivo, kit em par", u:"https://assets.hikvision.com/prd/normal/all/doc/m000146027/DS-3WF0BC-2NTB_Datasheet_20260305.pdf"},
  {n:"Linha de pontes sem fio para elevador (folheto)", d:"Todos os modelos da linha", u:"https://www.hikvision.com/content/dam/hikvision/en/brochures-download/product-flyer/Flyer---Elevator-Series-Wireless-Bridges.pdf"},
  {n:"AX PRO no Hik-ProConnect, guia rápido (Hikvision Reino Unido, 28/04/2021)", d:"Cadastrar a central na conta do instalador e configurar à distância", u:"https://www.hikvision.com/content/dam/hikvision/uk/products/ax-pro/Adding-AX-PRO-into-HIK-Proconnect-&-setting-up-quick-guide-20210428.pdf"},
  {n:"Catálogo de Produtos Hikvision 2023 (português)", d:"Linha completa no Brasil", u:"https://www.hikvision.com/content/dam/hikvision/pt-br/brochures/Cat%C3%A1logo-de-Produtos-Hikvision-2023.pdf"},
  {n:"Vídeo porteiro Hikvision, folheto em português 2021", d:"Kits e combinações de módulo externo e monitor", u:"https://www.hikvision.com/content/dam/hikvision/es/cat%C3%A1logos-y-folletos/portugu%C3%A9s/Brochure_Intercom_PT_2021.pdf"}
 ]},
 {marca:"Intelbras", itens:[
  {n:"AMT 2018 E Smart, manual de instalação 03-26", d:"Central mais usada; PGM, zonas, AUX", u:"https://backend.intelbras.com/sites/default/files/2026-11/Manual_insta_2018E_Smart_03-26_site_0.pdf"},
  {n:"AMT 2018 E Smart, manual técnico", d:"Programação completa", u:"https://backend.intelbras.com/sites/default/files/2026-07/Manual_Tecnico_AMT_2018_E_SMART_2.pdf"},
  {n:"AMT 1000 / 2018 E Smart com CFTV, guia 02-26", d:"Integração da central com o CFTV Intelbras", u:"https://backend.intelbras.com/sites/default/files/2026-08/Guia_AMT1000_2018E_SMART_CFTV_02-26_site_0.pdf"},
  {n:"AMT 2018 E / EG / 2118 EG / E3G, manual 03-26", d:"Geração anterior com 3G", u:"https://backend.intelbras.com/sites/default/files/2026-11/Manual_AMT_2018E_2018EG_2118EG_3G_03-26_site_0.pdf"},
  {n:"AMT 4010 Smart / Smart Net, manual 01-26", d:"Central de até 64 zonas", u:"https://backend.intelbras.com/sites/default/files/2026-02/Manual_AMT_4010_Smart_SmartNet_01-26_site.pdf"},
  {n:"AMT 4010 Smart Net, guia unificado 01-26", d:"Guia rápido de instalação", u:"https://backend.intelbras.com/sites/default/files/2026-02/Guia_unificado_AMT_4010_SmartNet_01-26_site.pdf"},
  {n:"AMT 8000 Lite / PRO, guia 01-24", d:"Versões Lite e PRO", u:"https://backend.intelbras.com/sites/default/files/2024-03/Guia_AMT_8000_PRO_Lite_01-24_site.pdf"},
  {n:"PGM 8000 (atuador sem fio), manual 02-25", d:"Relé de 10 A em Vac, alimentação, cadastro na AMT 8000, eventos", u:"https://backend.intelbras.com/sites/default/files/2025-12/Manual_PMG_8000_02-25_site.pdf"},
  {n:"TX 8000, manual completo 01-22", d:"Transmissor que leva contato seco para a AMT 8000", u:"https://backend.intelbras.com/sites/default/files/2022-10/Manual_completo_TX_8000_01-22_site.pdf"},
  {n:"ANM 24 Net, manual 04-26", d:"Central de 4 zonas com fio", u:"https://backend.intelbras.com/sites/default/files/2026-11/Manual_ANM_24_Net_04-26_site_0.pdf"},
  {n:"ELC 6012 NET, manual 04-26", d:"Eletrificador: status, ENT. LIGA, zona", u:"https://backend.intelbras.com/sites/default/files/2026-10/Manual_ELC_6012_NET_04-26_site_0.pdf"},
  {n:"ELC 6012 NET IND, manual unificado 05-26", d:"Versão industrial", u:"https://backend.intelbras.com/sites/default/files/2026-11/Manual_ELC_6012_NET_IND_unifi_05-26_site.pdf"},
  {n:"IV 7010 HS, manual 01-26", d:"Vídeo porteiro analógico", u:"https://backend.intelbras.com/sites/default/files/2026-02/Manual_IV_7010_HS_01-26_site.pdf"},
  {n:"IV 4010 HS, manual 01-26", d:"Vídeo porteiro analógico", u:"https://backend.intelbras.com/sites/default/files/2026-02/Manual_IV_4010_HS_01-26_site.pdf"},
  {n:"Linha IV com o Allo Box, configurações", d:"Integração do porteiro analógico com o Allo", u:"https://backend.intelbras.com/sites/default/files/2022-06/configuracoes-da-linha-iv-para-integracao-com-o-allo-box-.pdf"},
  {n:"FA 1220S Mini, guia 01-22", d:"Fonte de fechadura com bateria", u:"https://backend.intelbras.com/sites/default/files/2022-03/Guia_FA_1220S_Mini_01-22.pdf"},
  {n:"FA 1220S, datasheet", d:"Saídas e tempos", u:"https://backend.intelbras.com/sites/default/files/2024-12/FA1220S%20-%20Datasheet.pdf"},
  {n:"FA 1250S, guia 01-25", d:"Fonte de fechadura de 5 A", u:"https://backend.intelbras.com/sites/default/files/2025-10/Guia_FA1250S_01-25_site_.pdf"},
  {n:"FE 20150, guia 02-26", d:"Eletroímã 150 kgf, 12 Vdc 400 mA", u:"https://backend.intelbras.com/sites/default/files/2026-06/Guia_FE%2020150_02-26_site_0.pdf"},
  {n:"FE 22150, guia 02-24", d:"Eletroímã 150 kgf com sensor em alguns modelos", u:"https://backend.intelbras.com/sites/default/files/2024-09/Guia_FE_22150_02-24_site.pdf"},
  {n:"FE 20280, guia 05-26", d:"Eletroímã 280 kgf", u:"https://backend.intelbras.com/sites/default/files/2026-09/Guia_FE20280_05-26_site%20%283%29.pdf"},
  {n:"FE 10300, guia 02-24", d:"Eletroímã 300 kgf", u:"https://backend.intelbras.com/sites/default/files/2024-08/Guia_FE_10300_02-24_site.pdf"},
  {n:"FE 10600, guia 01-24", d:"Eletroímã 600 kgf", u:"https://backend.intelbras.com/sites/default/files/2024-08/Guia_FE_10600_portugues_01-24_site.pdf"},
  {n:"IVP 3000 MW EX (sensor externo com micro-ondas), manual 01-26", d:"Instalação externa, ajuste de alcance e do micro-ondas", u:"https://backend.intelbras.com/sites/default/files/2026-09/Manual_IVP_3000_MW_EX_01-26_site_0.pdf"},
  {n:"IVP 3000 PET, manual 01-25", d:"Sensor com imunidade a animais: altura e posição", u:"https://backend.intelbras.com/sites/default/files/2026-01/Manual_IVP_3000_PET_01-25_site_0.pdf"},
  {n:"IVP 3000 CF (cortina), manual 01-26", d:"Sensor de cortina para portas e janelas", u:"https://backend.intelbras.com/sites/default/files/2026-03/Manual_IVP_3000CF_01-26_site.pdf"},
  {n:"SS 3530 MF FACE (controle de acesso facial), manual 02-25", d:"Facial Intelbras: ligação da fechadura, cadastro, rede", u:"https://backend.intelbras.com/sites/default/files/2025-09/Manual_SS3530MF_FACE_bilingue_02-25_site.pdf"},
  {n:"XPE 1001 / 1013 Plus ID (porteiro com TAG), manual 02-26", d:"Porteiro de 1 ou 13 botões, cadastro de TAG, fechadura", u:"https://backend.intelbras.com/sites/default/files/2026-11/Manual_XPE_1001_1013_Plus_ID_02-26_site_0.pdf"},
  {n:"XPE 1001 / 1013 FIT, manual 02-26", d:"Porteiro eletrônico de linha mais simples", u:"https://backend.intelbras.com/sites/default/files/2026-11/Manual_XPE_1001_1013_FIT_02-26_site_0.pdf"},
  {n:"XPE 1001 IP, ficha técnica", d:"Porteiro eletrônico IP", u:"https://backend.intelbras.com/sites/default/files/2026-03/Ficha%20t%C3%A9cnica%20XPE%201001%20IP.pdf"},
  {n:"MHDX 1004 / 1008 / 1016C (DVR), manual 01-26", d:"Gravador de entrada, configuração e acesso remoto", u:"https://backend.intelbras.com/sites/default/files/2026-03/Manual_MHDX_1004_1008_1016C_01-26_site.pdf"},
  {n:"MHDX 1304 / 1308 / 1316 / 1332 (DVR), manual 02-26", d:"Gravador da série 1300", u:"https://backend.intelbras.com/sites/default/files/2026-12/Manual_MHDX_1304_1308_1316_1332_02-26_site_0.pdf"},
  {n:"MHDX 3104 / 3108 / 3116 (DVR), manual 01-26", d:"Gravador da série 3000", u:"https://backend.intelbras.com/sites/default/files/2026-11/Manual_MHDX_3104_3108_3116_01-26_site_0.pdf"}
 ]},
 {marca:"CS Comunicação e Segurança", itens:[
  {n:"EL-180-2 e EL-280-2 (eletroímãs), guia rápido", d:"12 Vcc, 380 e 400 mA, 150 e 250 kg, medidas", u:"https://cs.ind.br/wp-content/uploads/2020/09/02.009.008.028-Guia-R%C3%A1pido-de-Instala%C3%A7%C3%A3o-EL-180-2_EL-280-2.pdf"},
  {n:"FC 1210T (fonte com temporizador), guia rápido", d:"Tempo, botão, saída da fechadura", u:"https://cs.ind.br/wp-content/uploads/2017/02/02.009.016.030.04-Guia-R%C3%A1pido-de-Instala%C3%A7%C3%A3o-Fonte-Chaveada-com-Temporizador-FC-1210T_Livreto.pdf"},
  {n:"Botoeira K1-1, manual", d:"Botão de saída", u:"https://cs.ind.br/wp-content/uploads/2017/02/02.009.030.059.01-Manual-de-Refer%C3%AAncia-e-Instala%C3%A7%C3%A3o-K1-1.internet.pdf"},
  {n:"Catálogo de produtos 2026", d:"Eletroímãs EL180 e EL280, travas, fontes FC 1210T e CS 1230T/1250T", u:"https://cs.ind.br/wp-content/uploads/2026/08/CATALOGO-DE-PRODUTOS_FINAL_DIGITAL.pdf"},
  {n:"Fechadura AL 180, manual de referência e instalação", d:"Fechadura da linha AL", u:"https://cs.ind.br/wp-content/uploads/2017/04/02.009.030.018.02Manual-de-Refer%C3%AAncia-e-Instala%C3%A7%C3%A3o-AL-180-1.pdf"}
 ]}
];
