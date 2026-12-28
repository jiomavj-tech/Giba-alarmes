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

Aparelhos hoje (34): centrais Intelbras AMT 2018 E/EG, AMT 4010, AMT 8000, ANM 24 Net, JFL Active 20 e
Active 32 Duo, Genno Cloud Alarm e CS Supéria 4000; eletrificadores JFL ECR-18, Intelbras ELC 6012 NET e o módulo de choque XEL 5001;
porteiros Hikvision DS-KV6113 e DS-KB2411, Intelbras IV 7010 HS, IV 4010 HS, XPE 1001 Plus e IPR 1010;
controles de acesso Control iD iDTouch, AGL CA 2000s Wi-Fi e o terminal facial Hikvision DS-K1T342MFX; centrais de portão Intelbras CP 1001, Compatec RQC08ST, MKN Mixx G6 e o módulo AGL Izzy Open; fontes
CS FC 1210T e Intelbras FA 1220S; fechadura Intelbras FE 20150; câmera Hikvision DS-2CD2346G3-IZS2UY/SL (saída e entrada de alarme); facial Intelbras SS 3530 MF FACE; monitor Hikvision DS-KH6320-WTE1 (8 zonas e 2 relés); câmera Hikvision que lê placa iDS-2CD7A26G0/P-IZHSY(C); eletroímãs CS EL-180-2 e EL-280-2; relé sem fio Hikvision DS-PM1-O1L-WB (AX PRO, 433 MHz).

### Projeto de vídeo porteiro IP (Hikvision)

Na Bancada, **Projeto de vídeo porteiro IP** monta na hora do orçamento a instalação do DS-KV6113:
número de monitores (1 principal + até 5 extensões), plano de IP, número do monitor, tipo de fechadura
e bornes, tempo de porta aberta (1 a 225 s), TAGs, horário, atendimento pelo celular e o aviso de
reconhecimento facial. Sai um roteiro passo a passo, feito para a tela do próprio monitor quando o
programa do computador não abre, e uma folha em PDF com o cabeçalho da Giba. Cada passo diz de que
manual veio (Hikvision UD16095B, UD12920B, datasheet do KV6113 e procedimento da Hikvision do Brasil)
ou se é sugestão da Giba. Dados em `src/bancada/script-0/510-HIKVP.js`, tela em `script-1/30-hikvp.js`.
Atalho: `consulta.html#mod=hvp:home`.

As duas telas funcionam sem internet depois do primeiro acesso.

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

## Créditos

A coluna SIA do decodificador Contact ID usa o mapeamento Contact ID → SIA do projeto
[pysiaalarm](https://github.com/eavanvalkenburg/pysiaalarm), licença MIT, © 2021 E.A. van Valkenburg.

Referências: manuais dos fabricantes, ABNT NBR 5410, ABNT NBR 14565 e NR-10.

![Giba Alarmes](logo/giba-alarmes-completo.png)
