# Giba Alarmes – Diagnóstico de centrais

App de campo (PWA) para diagnóstico de centrais de alarme, organizado por fabricante e modelo.

- **Intelbras:** AMT 2010 / 2110 / 2018, AMT 2018 E / 2018 EG, AMT 4010 SMART / SMART NET e AMT 3010
- **Hikvision:** AX PRO
- **JFL:** família Active (8, 20, 20 Ethernet, 32 Duo), Active 20 Ultra / GPRS, eletrificadores ECR 18 Plus / 18i Plus e ECR-8 Plus

Funções: leitura das falhas do teclado, medições com OK / Não OK, testes livres e relatório de atendimento pronto para copiar.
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

Referências: manuais dos fabricantes, ABNT NBR 5410, ABNT NBR 14565 e NR-10.

![Giba Alarmes](logo/giba-alarmes-completo.png)
