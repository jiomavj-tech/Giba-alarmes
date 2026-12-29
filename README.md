# Giba Alarmes – Diagnóstico de centrais

App de campo (PWA) para diagnóstico de centrais de alarme, organizado por fabricante e modelo.

- **Intelbras:** AMT 2010 / 2110 / 2018, AMT 2018 E / 2018 EG, AMT 4010 SMART / SMART NET, AMT 3010, AMT 8000 e eletrificador ELC 6012 NET
- **Hikvision:** AX PRO
- **JFL:** família Active (8, 20, 20 Ethernet, 32 Duo), Active 20 Ultra / GPRS, eletrificadores ECR 18 Plus / 18i Plus e ECR-8 Plus
- **Genno (Nice):** Cloud Alarm (Cloud 6, Cloud 10 e Cloud 10 + GPRS)

Funções: leitura das falhas do teclado, medições com OK / Não OK, testes livres, relatório de atendimento
pronto para copiar e **relatório em PDF** no modelo da Giba Soluções (capa com foto, seções numeradas,
tabelas, fotos em grade com legenda e termo de entrega com assinaturas). O PDF sai pelo "Salvar como PDF"
da impressão do celular.
Funciona offline depois do primeiro acesso e pode ser instalado na tela inicial do celular.

## Consulta técnica

Na tela inicial, abaixo dos fabricantes, a entrada **Bancada** (`consulta.html`) abre a parte de
consulta: esquemas de ligação de zona com desenho próprio, casos específicos por fabricante,
códigos Contact ID, câmeras, DVR, vídeo porteiro, automatizadores de portão, proteção elétrica,
interfonia, instrumentos de bancada, normas e sete calculadoras de campo.

Na aba **Comandos** de cada modelo há atalhos que abrem direto a tela certa do Bancada, além dos
limites elétricos daquele modelo. Os atalhos usam endereço com `#`, por exemplo
`consulta.html#esq=intelbras:6`. Casos específicos são achados pelo título, não pela posição na
lista, então reordenar o conteúdo não quebra o atalho.

Na tela de códigos Contact ID de cada fabricante há um **decodificador**: cole a mensagem que a
monitoradora recebeu (16 dígitos, `E301`, ou só o código) e o app separa conta, qualificador, evento,
partição e zona ou usuário, e confere o dígito verificador.

**Passo a passo por marca**, dentro de cada fabricante, em Casos específicos, com cada passo dizendo
onde se faz (placa, teclado, controle ou celular) e as teclas exatas:

- **Intelbras AMT 8000 sem fio**: primeira programação tecla a tecla (cadastro de teclado, sirene,
  repetidor, atuador, sensor e controle, zonas, tempos, Wi-Fi e senhas), pelo manual revisão 09/20.
- **JFL Active 8, 20 e 32**: programação pelo teclado LCD (tipo e atributos de zona, 804, tempos,
  sem fio Duo pelo 883, teclado sem fio e senhas), pelo manual da linha Active.
- **JFL ECR 18 Plus**: cerca programada pelas teclas PROGRAMAR e APRENDER e pelo controle (zona,
  modo dividido, sirene, entrada LIGA, tensão, reconhecimento de perímetro e reset), pelo manual
  versão 2.3 ou superior.

Texto de manual que vinha numerado num parágrafo só ("1. ... 2. ...") aparece como lista.

### Ligar dois aparelhos

Na Bancada, **Ligar dois aparelhos** cruza os bornes de dois manuais: central de alarme, eletrificador,
vídeo porteiro, fonte de fechadura e fechadura. Para cada saída de um aparelho e entrada do outro,
o app diz se liga direto, se precisa de relé ou fonte no meio, ou se não pode, com o passo a passo,
o material e o aviso de cada manual. Cada ligação diz se está **descrita no manual** ou se é
**dedução** dos dois manuais (essas pedem teste na bancada). O botão *Testei em campo e funcionou*
guarda a marca no aparelho (entra no backup da Bancada).

Os dados ficam em `src/bancada/script-0/500-LIGAR.js` (um aparelho por bloco, só com valores do
manual oficial; valor que o manual não traz fica `null`) e as regras em `505-ligarRegras.js`.
Atalho: `consulta.html#lig=amt2018eg:elc6012`. A tela **Manuais** lista os que o app usa e os que faltam.
Cada ligação possível vem com um **esquema desenhado** (caixas, bornes, relé ou fonte no meio).
O app só sugere ligações que fazem sentido: a saída de estado de uma cerca vai em zona, não abre porta.

Aparelhos hoje (36): centrais Intelbras AMT 2018 E/EG, AMT 4010, AMT 8000, ANM 24 Net, JFL Active 20 e
Active 32 Duo, Genno Cloud Alarm e CS Supéria 4000; eletrificadores JFL ECR-18, Intelbras ELC 6012 NET e o módulo de choque XEL 5001;
porteiros Hikvision DS-KV6113 e DS-KB2411, Intelbras IV 7010 HS, IV 4010 HS, XPE 1001 Plus e IPR 1010;
controles de acesso Control iD iDTouch, AGL CA 2000s Wi-Fi e o terminal facial Hikvision DS-K1T342MFX; centrais de portão Intelbras CP 1001, Compatec RQC08ST, MKN Mixx G6 e o módulo AGL Izzy Open; fontes
CS FC 1210T e Intelbras FA 1220S; fechadura Intelbras FE 20150; câmera Hikvision DS-2CD2346G3-IZS2UY/SL (saída e entrada de alarme); facial Intelbras SS 3530 MF FACE; monitor Hikvision DS-KH6320-WTE1 (8 zonas e 2 relés); câmera Hikvision que lê placa iDS-2CD7A26G0/P-IZHSY(C); eletroímãs CS EL-180-2 e EL-280-2; relé sem fio Hikvision DS-PM1-O1L-WB e transmissor sem fio DS-PM1-I1-WB e contato magnético DS-PDMC-EG2-WB(B) com entrada com fio (AX PRO, 433 MHz).

### Hikvision: o que dá para fazer

Cartão na Bancada que junta tudo o que o app tem da Hikvision: os três projetos (porteiro IP, alarme AX PRO, câmeras IP), as ligações com outras marcas em que entra um aparelho Hikvision, a instalação do AX PRO, a câmera no elevador, a câmera como alarme e os manuais. Não tem dado próprio: cada item abre a tela que tem a fonte.

### Projeto de vídeo porteiro IP (Hikvision)

Na Bancada, **Projeto de vídeo porteiro IP** monta na hora do orçamento a instalação do DS-KV6113
(ou da campainha DS-KB8113): 1 ou 2 módulos externos, monitores DS-KH6320-WTE1 (1 principal + até 5
extensões) ou DS-KH6110-WE1 (até 16 extensões pela ficha, sem relé), plano de IP com IP do cabo e, se
usar Wi-Fi, um IP de Wi-Fi para cada aparelho, número do monitor, tipo de fechadura e bornes, tempo de porta aberta, TAGs com prazo e
horário, horário do aparelho, atendimento pelo celular, reconhecimento facial e integração com outros
sistemas. Sai a lista de material (com potência PoE), um roteiro passo a passo feito para a tela do
próprio monitor quando o programa do computador não abre (com os menus do firmware antigo e do novo e
uma parte "Se der problema") e uma folha em PDF com o cabeçalho da Giba e linhas para as senhas à mão.
Cada passo diz de que documento oficial veio (manuais villa UD16095B e V2.2.65, guias do monitor
UD12920B e UD30788B, guia rápido do monitor 6320, datasheets e o procedimento da Hikvision do Brasil)
ou se é sugestão da Giba. Dados em `src/bancada/script-0/510-HIKVP.js`, tela em `script-1/30-hikvp.js`.
Atalho: `consulta.html#mod=hvp:home`.

O roteiro sai em passos numerados, e cada passo começa dizendo onde é feito (tela do monitor, tela da
extensão, navegador do módulo, SADP, iVMS-4200, celular do cliente), com o caminho do menu, o que digitar
e o botão. Nome de menu ou botão não confirmado aparece como "provável, confira na tela". O cadastro de
TAG segue a tela do iVMS-4200 em português conferida na bancada.

**Casos de campo do vídeo porteiro** (`consulta.html#mod=casos:home`, no índice Hikvision): rede do
cliente em outra faixa de IP, fechadura eletromecânica com fonte própria, diodo 1N4007 e relé auxiliar
(com esquema desenhado) e o módulo que segue tocando depois de recusar no monitor (tempo de toque de 15
a 60 s, manual V2.2.65 item 7.5.1). Genéricos: sem nome de cliente, IP real ou senha
(`src/bancada/script-1/44-casos.js`).

As duas telas funcionam sem internet depois do primeiro acesso.

### Projeto de alarme AX PRO (Hikvision)

Na tela inicial da Bancada, "Projeto de alarme AX PRO". Começa pelas perguntas da visita e monta a lista de zonas (aparelho, tipo e área), os periféricos, os tempos e a comunicação da central DS-PWA96-M-WB, e confere tudo contra os limites do datasheet oficial (96 zonas ou saídas, 32 áreas, 8 teclados, 6 sirenes, 4 repetidores, 48 controles e tags) e o teto de 45 s do manual para entrada e saída. Avisa porta de entrada como instantânea, falta de zona temporizada e central sem comunicação. Sai em PDF com material, zonas, roteiro e linhas para as senhas escritas à mão. O que não está no manual aparece como sugestão da Giba.

A parte "No celular" leva clique a clique pelo Hik-Partner Pro: criar o local (aba Site, Add New Site), adicionar a central por QR code e ativar, colocar no Wi-Fi sem cabo (modo hotspot HAP_), criar áreas e armar por horário (Auto Arm), cadastrar os sensores com o tipo de zona com o nome que aparece no app (Delay Zone, Follow Zone...), tempos, usuários, senha do teclado e de coação, tags e controles, teste de caminhada (Walk Test) e passar ao cliente (Hand Over by Transferring, aceite no Hik-Connect). Fontes: manual da central UD25814B v1.2.9 (U) e manual do Hik-Partner Pro de 2023 (H). Nome de tela que não deu para confirmar aparece como "provável, confira na tela". As etapas 03, 04, 05 e 07 de Instalar o alarme AX PRO também ganharam o "Onde tocar".

### Projeto de câmeras IP (Hikvision)

Na tela inicial da Bancada, "Projeto de câmeras IP". Começa pelas perguntas da visita, escolhe o gravador da linha K com PoE (DS-7604NXI-K1/4P, DS-7608NXI-K2/8P ou DS-7616NXI-K2/16P) ou o DS-7608NI-I2/8P (120 W de PoE, sem análise de imagem no gravador), lista as câmeras com consumo, taxa de vídeo e metros de cabo, e confere canais, portas e potência PoE, banda de entrada e HD pelos datasheets oficiais. Estima os dias de gravação contínua (conta aproximada, marcada como sugestão da Giba). Câmera sem consumo ou taxa entra na conta com 12,95 W e 4 Mbps e o app avisa. PDF com material, câmeras, roteiro e linhas para senhas à mão. O roteiro do gravador pela tela (ativação, arquivo GUID, assistente, HD, câmeras PoE Plug-and-Play e agenda de gravação) segue o manual do gravador Hikvision 061220NA. O roteiro pelo celular (SADP do Hik-Partner Pro, Activate, inicialização automática, Auto Add ou Manually Select, Sort Channels, Add to Hik-Connect e Hand Over) segue o manual do Hik-Partner Pro de 2023. Cinco câmeras Hikvision podem ser escolhidas numa lista (DS-2CD1123G3-LIU, DS-2CD3043G2-IU, DS-2CD3023G2-LIU/SL, DS-2CD2023G2-LI2U/SRB e DS-2CD2346G3-IZS2UY/SL): o consumo em PoE sai da ficha oficial de cada uma, e câmera acima de 12,95 W ganha aviso de que precisa de porta PoE+ (802.3at).

### Orçamento e relatório de entrega

O Orçamento sai em texto (Baixar, com a margem, para uso interno) e em PDF para o cliente: a margem vai dentro do preço de cada linha, item sem preço sai como "a combinar" fora do total, e validade e forma de pagamento vêm de Meus preços quando preenchidas. O preço de cada item pode ser digitado na própria linha. O backup leva o orçamento em andamento e o nome do cliente.

O relatório de entrega tem botão PDF no modelo do Relatório 01: capa com logo e foto, seções numeradas (identificação, sistema instalado, testes, fotos em grade, termo de entrega com a assinatura do cliente). As fotos entram pelo Novo relatório, reduzidas a 1400 px, e ficam só na memória até fechar o app (`src/bancada/script-1/39-relpdf.js`). A seção "Endereços na rede" guarda o IP do cabo e o IP do Wi-Fi de cada aparelho (vem pronta do projeto de vídeo porteiro e pode ser corrigida) e o PDF traz uma linha em branco para a senha, escrita à mão (`src/bancada/script-1/43-relrede.js`).

No iPhone, com o app aberto pelo ícone da tela inicial, a tela de imprimir pode não abrir: o app mostra o caminho pelo Safari (`src/bancada/script-1/42-imprimir.js`).

### Material dos projetos no orçamento

Os três projetos Hikvision e o montador de Projeto têm o botão "Levar o material para o orçamento". Levar o mesmo projeto de novo troca o que ele tinha posto, sem dobrar. As peças entram no Orçamento com a quantidade do projeto. O preço vem de Meus preços quando o nome cadastrado aparece no nome da peça (por exemplo, "Câmera IP" cadastrada pega a linha "Câmera IP"); o que não achar entra sem preço, e o valor é digitado na própria linha do orçamento (`src/bancada/script-1/38-orcmat.js`).

O botão "Relatório de entrega" de cada projeto abre o Novo relatório já com o cliente, o endereço, o material instalado e os testes de entrega do projeto, todos desmarcados, mais o checklist padrão.

## Como mudar o app

Os arquivos publicados (`index.html` e `consulta.html`) são montados a partir da pasta `src/`:

- `src/diagnostico/` monta o `index.html` (diagnóstico por fabricante e modelo);
- `src/bancada/` monta o `consulta.html` (Bancada);
- em cada uma, `pagina.html` é o molde e `script-N/` tem os pedaços do código, colados em ordem de nome.

Cada modelo de central ou eletrificador do diagnóstico fica num arquivo próprio
(`src/diagnostico/script-0/20-flat-*.js`). Depois de mudar qualquer arquivo de `src/`, rode:

```
python3 build.py           # monta as duas páginas
python3 build.py --check   # confere se as páginas publicadas batem com src/
```

Nunca edite `index.html` ou `consulta.html` à mão: a próxima montagem apaga a mudança.

Para incluir um modelo novo no diagnóstico, crie um arquivo `src/diagnostico/script-0/2N-flat-<modelo>.js`
com `Object.assign(FLAT,{...})` (veja `21-flat-amt8000.js`), acrescente o modelo em `80-fabricantes.js`
e as regras das medições em `31-regras-modelos-novos.js`.

### Teste automático

```
npm install jsdom
node tests/teste-app.js
```

O teste abre as duas páginas num navegador simulado, passa por todos os modelos, marca falhas, gera o
relatório e o PDF, testa o decodificador Contact ID e clica em todos os botões da Bancada. Falha se
aparecer qualquer erro de script.

No GitHub, `.github/workflows/testes.yml` roda tudo isso sozinho a cada envio, junto com
`tests/fotos-celular.js`, que tira fotos das telas principais num celular de 390 × 844 e falha se
alguma tela sair da largura ou se um botão da barra de baixo ficar cortado. As fotos ficam guardadas
14 dias na própria execução do GitHub.

O teste também confere que todo botão tratado no clique principal da Bancada está na lista de seletores desse clique. Até 28/12/2026, 53 botões (Minha bancada, Reforma, Automação, Condomínio, Nobreak, Lote, Orçamento e Relatório) estavam fora dessa lista e não respondiam ao toque.

### Regra das fontes

Todo dado técnico (corrente, borne, menu, limite) sai de documento oficial do fabricante e diz de onde
veio. O que é dedução fica marcado como sugestão ou leitura da Giba. Quando a ficha não diz algo
(corrente do contato, se é contato seco), o app avisa e manda medir, em vez de chutar. A tela
**Manuais oficiais** (`script-0/515-MANUAIS.js`) só aceita links dos sites dos fabricantes; o teste confere.

## Créditos

A coluna SIA do decodificador Contact ID usa o mapeamento Contact ID → SIA do projeto
[pysiaalarm](https://github.com/eavanvalkenburg/pysiaalarm), licença MIT, © 2021 E.A. van Valkenburg.

Referências: manuais dos fabricantes, ABNT NBR 5410, ABNT NBR 14565 e NR-10.

![Giba Alarmes](logo/giba-alarmes-completo.png)
