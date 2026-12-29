
// ═══ MODO REFORMA — o que já existe + o que o cliente quer = o que falta ═══

// O que se pergunta sobre a instalação existente
const REF_CAMPOS = [
{id:"central", t:"Central de alarme", opcoes:[
  {v:"nenhuma", r:"Não tem"},
  {v:"jfl", r:"JFL linha Active"},
  {v:"amt", r:"Intelbras AMT com fio"},
  {v:"amt8000", r:"Intelbras AMT 8000 (sem fio)"},
  {v:"anm", r:"Intelbras ANM"},
  {v:"axpro", r:"Hikvision AX PRO"},
  {v:"outra", r:"Outra marca"}]},
{id:"com", t:"Como a central se comunica hoje", opcoes:[
  {v:"nenhuma", r:"Só local, sem comunicação"},
  {v:"gprs", r:"GPRS / celular"},
  {v:"ethernet", r:"Cabo de rede"},
  {v:"wifi", r:"Wi-Fi"},
  {v:"nao_sei", r:"Não sei ainda"}]},
{id:"dvr", t:"Gravador", opcoes:[
  {v:"nenhum", r:"Não tem"},
  {v:"mhdx1100", r:"Intelbras MHDX 1100"},
  {v:"mhdx3100", r:"Intelbras MHDX 3100"},
  {v:"mhdx5000", r:"Intelbras MHDX 5000"},
  {v:"turbohd", r:"Hikvision Turbo HD"},
  {v:"outro", r:"Outro / não sei o modelo"}]},
{id:"vp", t:"Vídeo porteiro", opcoes:[
  {v:"nenhum", r:"Não tem"},
  {v:"iv7010", r:"Intelbras IV 7010"},
  {v:"analog", r:"Outro analógico"},
  {v:"iphik", r:"IP Hikvision"}]},
{id:"cerca", t:"Cerca elétrica", opcoes:[
  {v:"nao", r:"Não tem"},
  {v:"sim", r:"Tem, com contato seco"},
  {v:"nao_sei", r:"Tem, não sei se tem contato seco"}]},
{id:"net", t:"Internet no local", opcoes:[
  {v:"boa", r:"Boa e estável"},
  {v:"instavel", r:"Existe, mas cai"},
  {v:"nenhuma", r:"Não tem"}]}
];
