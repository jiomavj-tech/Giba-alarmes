
// ═══ CONFIGURAÇÃO DIGITAL — os aplicativos de cada fabricante ═══
// Nomes de app confirmados nos sites oficiais e nas lojas de aplicativo.
// Telas e botões dentro de cada app mudam com atualização — o caminho aqui é o geral, confirme na hora.
const DIGITAL = {
 intro:{
  t:"Duas coisas diferentes",
  p:"Até aqui este app ensinou a parte física: fio no borne, resistor, aterramento. Isso não muda de versão em versão. A parte digital é outra — cada fabricante tem um app pra o instalador configurar e outro pra o cliente usar no dia a dia, e essas telas mudam a cada atualização. O que não muda é a lógica: quem instala entra primeiro numa conta de instalador ou usa um app de programação; o cliente final usa um app separado, mais simples; e a ponte entre os dois — quem tem acesso a quê, e como o instalador continua ajudando depois de entregar — funciona de um jeito diferente em cada marca."
 },
 marcas:[

{id:"jfl", nome:"JFL", cor:"t-jfl",
 resumo:"A JFL separa por função: um app programa o equipamento, outro é o painel de controle do dia a dia. Não existe convite ou transferência de propriedade — o acesso é por endereço e senha.",
 apps:[
  {nome:"Programador JFL Mob", papel:"Instalador", icone:"P",
   cobre:"Centrais monitoráveis, centrais cloud, eletrificadores, centrais de comunicação, porteiros eletrônicos e placas de comando.",
   obs:"É o app de programação. Conecta na central por Bluetooth, através do módulo MB-01, ou por rede. Não é para o cliente usar no dia a dia."},
  {nome:"Active Mobile V4", papel:"Cliente final — e instalador a distância", icone:"A",
   cobre:"Centrais de alarme, eletrificadores, câmeras JFL e placas de comando.",
   obs:"É o painel de controle do dia a dia: armar, desarmar, PGM, ver zona, ver câmera. O mesmo app serve pro cliente e pro instalador que quer acompanhar remotamente — a diferença é só quem tem a senha."}
 ],
 etapas:[
  {id:"j1", n:"01", t:"Qual app abrir em cada momento",
   dur:"Antes de sair de casa",
   porque:"As duas primeiras vezes que alguém usa o app errado, geralmente é aqui que perde tempo: abrir o Active Mobile achando que vai programar zona, ou abrir o Programador procurando o botão de armar que não existe lá.",
   passos:[
    {t:"Programador JFL Mob é ferramenta de instalação", d:"Abra ele só na hora de configurar: zonas, senhas, endereços de programação, cadastro de sensor sem fio. Depois de pronto, ele não precisa ficar no celular do cliente."},
    {t:"Active Mobile V4 é o painel do dia a dia", d:"É o que fica no celular do cliente — e o seu também, se você quiser acompanhar. Arma, desarma, aciona PGM, mostra zona aberta, mostra câmera."},
    {t:"Conexão por Bluetooth não depende de internet", d:"O módulo MB-01 conversa com o Programador JFL Mob por Bluetooth, sem precisar de rede nem alimentação externa — funciona mesmo se a internet do local ainda não estiver pronta no dia da instalação."},
    {t:"Conexão por rede serve quando redes são diferentes", d:"Se o seu celular está na rede móvel e a central está no Wi-Fi do cliente, entre em Comunicação e informe o nome e senha da rede — é assim que os dois se encontram sem Bluetooth."}],
   erros:["Deixar o Programador JFL Mob instalado no celular do cliente sem necessidade — é ferramenta de técnico.",
    "Tentar programar zona pelo Active Mobile, que não foi feito pra isso."],
   teste:"Antes de ir embora, confirme no próprio celular do cliente que o Active Mobile abre, mostra a central e arma/desarma. É o teste que prova que a etapa de configuração terminou.",
   fonte:"jflalarmes.com.br, páginas dos produtos Programador JFL Mob e Active Mobile V4"},

  {id:"j2", n:"02", t:"Configurar a central pela primeira vez",
   dur:"Com o Programador JFL Mob",
   porque:"É aqui que a central recebe identidade: senha de programação, endereço de rede, zonas. Sem isso pronto, o Active Mobile não tem o que mostrar depois.",
   passos:[
    {t:"Central desligada, conecte o MB-01", d:"Com a central sem energia, encaixe o Módulo Programador Bluetooth na placa CPU."},
    {t:"Ligue e ative o Bluetooth do celular", d:"Energize a central de novo e ligue o Bluetooth do celular do técnico — é por ele que o app encontra o módulo."},
    {t:"Abra o Programador JFL Mob e conecte", d:"O app lista os módulos por perto. Selecione o da obra, informe a senha de programação da central e toque em Conectar."},
    {t:"Programe o que for preciso", d:"Zonas, senhas de usuário, endereços de comunicação — tudo o que normalmente seria feito digitando código no teclado, aqui é feito pela interface do app."},
    {t:"Para eletrificador, porteiro e placa de comando é o mesmo app", d:"O Programador JFL Mob programa também eletrificadores, centrais de comunicação, porteiros eletrônicos e placas de comando — não precisa de um app separado para cada equipamento JFL."}],
   erros:["Tentar conectar por Bluetooth com a central ainda sem o MB-01 instalado.",
    "Esquecer a senha de programação configurada e ter que resetar a central."],
   teste:"Desconecte o Programador e veja se a central mantém a programação — ligue e desligue a energia da central para confirmar que gravou.",
   fonte:"jflalarmes.com.br, Formas de programação das centrais monitoráveis JFL"},

  {id:"j3", n:"03", t:"Deixar pronto para o cliente usar",
   dur:"Com o Active Mobile V4",
   porque:"O acesso da JFL não é por convite — é por endereço, e quem tiver o endereço e a senha entra. Isso é rápido de configurar e também é o ponto de atenção: documente e não deixe escrito em qualquer lugar.",
   passos:[
    {t:"Baixe o Active Mobile no celular do cliente", d:"Está na App Store e na Play Store, gratuito."},
    {t:"Toque em Adicionar", d:"No menu de configuração do app, a opção de cadastrar um novo local."},
    {t:"Preencha nome do local e modelo", d:"Nome é livre — 'Alarme Casa', por exemplo. Modelo é o modelo exato da central instalada."},
    {t:"Escolha DNS e informe o endereço", d:"No campo Conectar usando, selecione DNS. No campo URL, digite o endereço fornecido pelo DDNS JFL — algo como xxxxxxxx.jflddns.com.br."},
    {t:"Guarde esse endereço com cuidado", d:"Ele é a chave de acesso remoto da central. Não é convite com permissão limitada — quem tiver o endereço e a senha da central tem acesso completo."},
    {t:"Confirme as notificações", d:"As notificações de arme, desarme e disparo chegam nos dois primeiros celulares cadastrados. Se o cliente quer que um terceiro celular também receba aviso, ele não vai receber — é limite do sistema, não bug."}],
   erros:["Perder o endereço DDNS e ter que buscar de novo com o suporte.",
    "Achar que dá para compartilhar acesso limitado, tipo 'só ver, não armar' — o JFL não separa esse nível de permissão.",
    "Cadastrar um terceiro celular esperando notificação e o cliente reclamar que 'não chegou aviso' — só os dois primeiros recebem."],
   teste:"Peça para o cliente armar e desarmar pelo Active Mobile na sua frente, e force um disparo de teste para confirmar que a notificação chega.",
   fonte:"besecure.com.br, Manual de utilização alarme JFL – Active Mobile"},

  {id:"j4", n:"04", t:"Câmeras e o que a JFL chama de automação",
   dur:"Sem regra formal de associação",
   porque:"Diferente da Intelbras e da Hikvision, a JFL não tem uma tela de 'se a zona X disparar, grave a câmera Y' dentro do Active Mobile. É importante saber disso antes de prometer ao cliente.",
   passos:[
    {t:"Câmeras aparecem no mesmo app", d:"O Active Mobile V4 mostra as câmeras JFL cadastradas, dentro do mesmo local do alarme — mas como visualização, não como regra automática entre sensor e câmera."},
    {t:"A automação da JFL mora em outro produto", d:"A linha JFL Home é o produto de automação residencial da marca — iluminação, tomada, cortina. É um ecossistema separado do alarme, não uma função dentro do Active Mobile."},
    {t:"PGM continua sendo o caminho de automação simples", d:"Se o cliente quer que o alarme dispare e algo aconteça — luz acender, portão abrir — o caminho é o físico que este app já ensinou: PGM acionando um relé. É automação por fiação, não por regra de app.",},
    {t:"Se o cliente quer câmera vinculada ao sensor de verdade", d:"Isso é recurso que a Intelbras e a Hikvision oferecem dentro do próprio app. Se for isso que o cliente quer, vale considerar essas marcas para aquele ponto específico, ou explicar a limitação antes de vender a expectativa."}],
   erros:["Prometer 'a câmera grava quando o sensor dispara' num sistema só JFL sem verificar se o modelo específico oferece isso.",
    "Confundir JFL Home com automação de alarme — são produtos diferentes."],
   teste:"Pergunte ao cliente exatamente o que ele espera que aconteça automaticamente, e confirme se o equipamento que você vendeu faz isso antes de instalar.",
   fonte:"jflalarmes.com.br, páginas de produto Active Mobile V4 e Automação/JFL Home"}
 ]},

{id:"intelbras", nome:"Intelbras", cor:"t-int",
 resumo:"A Intelbras separa igual à JFL — um app de instalador, outro de cliente — mas o app de cliente, o Guardian, tem regra de automação de verdade: sensor aciona câmera. Tem também uma armadilha que pega muito instalador desavisado.",
 apps:[
  {nome:"AMT Remoto Mobile", papel:"Instalador", icone:"R",
   cobre:"Todas as centrais monitoradas AMT com comunicação Ethernet ou GPRS.",
   obs:"Versão portátil do AMT Remoto de PC. O instalador modifica e envia configuração direto da central, sem decorar código de programação."},
  {nome:"Intelbras Guardian", papel:"Cliente final", icone:"G",
   cobre:"Alarme e CFTV Intelbras integrados — inclusive linha Multi-HD de DVR e NVR.",
   obs:"É onde existe automação real: Regras de Associação ligam um sensor a uma câmera, disparando gravação e notificação juntas."},
  {nome:"Intelbras iSIC Lite", papel:"Cliente final", icone:"C",
   cobre:"Só câmeras — visualização de CFTV sem o lado de alarme.",
   obs:"Use quando o projeto é só câmera, sem central de alarme integrada."}
 ],
 etapas:[
  {id:"i1", n:"01", t:"Qual app abrir em cada momento",
   dur:"Três apps, três papéis",
   porque:"Confundir esses três é comum porque os nomes parecem próximos. Cada um resolve uma etapa diferente do trabalho.",
   passos:[
    {t:"AMT Remoto Mobile programa a central", d:"É ferramenta de instalador. Fica no seu celular, não no do cliente — a não ser que o cliente também vá programar a própria central, o que raramente é o caso."},
    {t:"Intelbras Guardian é o painel do dia a dia com automação", d:"Fica no celular do cliente. Arma, desarma, vê câmera, e é onde se cria a regra de sensor acionando câmera."},
    {t:"iSIC Lite é só câmera", d:"Quando não há central de alarme Intelbras no projeto — só CFTV — use este em vez do Guardian."},
    {t:"Existe também o AMT Mobile V3", d:"Um app de monitoramento mais simples, de gerações anteriores de central. Se o cliente já usa ele e funciona bem, não há necessidade de migrar para o Guardian só por migrar."}],
   erros:["Instalar o AMT Remoto Mobile no celular do cliente sem necessidade.",
    "Usar o Guardian num projeto que é só câmera, quando o iSIC Lite seria mais simples."],
   teste:"Pergunte ao cliente o que ele espera fazer no dia a dia — só ver câmera, ou também armar o alarme — e escolha o app certo a partir disso.",
   fonte:"intelbras.com, Aplicativos de Segurança"},

  {id:"i2", n:"02", t:"Programar a central com o AMT Remoto Mobile",
   dur:"Instalador",
   porque:"É o app que substitui decorar sequência de código no teclado — a mesma programação, numa interface visual.",
   passos:[
    {t:"Conecte a central à rede antes de abrir o app", d:"O AMT Remoto Mobile exige que a central tenha comunicação Ethernet ou GPRS ativa."},
    {t:"Acesso pela rede interna, se a nuvem falhar", d:"Existe um caminho para acessar a central pelo AMT Remoto Mobile estando na mesma rede local dela — útil quando a central não conectou à nuvem ou há problema de internet no local."},
    {t:"Cadastro de controle remoto por alguns modelos", d:"Em centrais compatíveis, dá para cadastrar controle remoto direto pelo app, sem precisar do procedimento manual na central."},
    {t:"O manual da central continua sendo a referência", d:"O app não substitui o manual: para o significado de cada programação e função, o próprio suporte da Intelbras remete ao manual da central."}],
   erros:["Tentar programar sem a central ter comunicação ativa.",
    "Não saber do caminho de rede interna e ficar travado quando a nuvem cai no meio da instalação."],
   teste:"Depois de programar, saia do app, entre de novo e confirme que a configuração foi mantida — prova que a gravação na central funcionou, não só no celular.",
   fonte:"intelbras.com, App AMT Remoto Mobile e página de Ajuda e Downloads"},

  {id:"i3", n:"03", t:"Configurar o Guardian com automação",
   dur:"Cliente final, com sua ajuda na primeira vez",
   porque:"A Regras de Associação é a função que faz o sistema parecer inteligente: sensor abriu, câmera daquele ponto começa a gravar e o cliente recebe a notificação com a imagem. Vale configurar isso você mesmo antes de entregar.",
   passos:[
    {t:"Crie ou entre na Conta Intelbras", d:"O Guardian pede uma conta Intelbras — a mesma serve para outros produtos da marca."},
    {t:"Cadastre a central e as câmeras", d:"O app aceita uma ampla lista de centrais — AMT 4010 Smart, AMT 4010 Smart Net, AMT 4010 RF, ANM 24 Net, AMT 8000, AMT 2118 EG, AMT 2018 E, AMT 1016 Net, AMT 2016 E3G, AMT 2018 E Smart, AMT 2018 E3G, AMT 8000 Lite — e gravadores e câmeras da linha Multi-HD."},
    {t:"Ajuste o Encoder antes de criar a regra", d:"Para a associação funcionar bem, configure o Main Stream do menu Encoder do DVR, NVR ou câmera para gravação em modo Regular. É um passo no próprio equipamento, não no app — sem ele a associação pode não gravar direito."},
    {t:"Crie a Regra de Associação", d:"Dentro do Guardian, associe o sensor à câmera do mesmo ambiente. Ao abrir o sensor, o app aciona a gravação daquela câmera e manda a notificação já com a imagem."},
    {t:"Não prometa 100% de compatibilidade", d:"O próprio manual do Guardian avisa: a integração pode ter limitação por hardware ou software do equipamento, e nem toda funcionalidade do app está garantida para todo produto. Teste a regra antes de vender a promessa ao cliente."}],
   erros:["Criar a regra sem ajustar o Encoder para modo Regular, e a gravação não sair como esperado.",
    "Prometer que toda combinação de sensor e câmera vai funcionar, sem testar antes.",
    "Confiar só na interface do Guardian para configuração fina — o próprio manual recomenda usar a interface local do equipamento quando precisar de precisão."],
   teste:"Abra o sensor de propósito e confirme, na hora, que a câmera certa começou a gravar e que a notificação chegou com imagem.",
   fonte:"guardian.intelbras.com, Manual do usuário · play.google.com, Intelbras Guardian"},

  {id:"i4", n:"04", t:"A armadilha do login único",
   dur:"Isso pega muito instalador de surpresa",
   porque:"Se você usa a conta do cliente para ajudar remotamente e esquece de avisar, o cliente é derrubado do próprio app sem entender por quê — e liga reclamando que 'o alarme parou de funcionar'.",
   passos:[
    {t:"O Guardian não aceita dois logins ao mesmo tempo", d:"É uma regra do próprio app: ao entrar em outro dispositivo com a mesma conta, o primeiro dispositivo é desconectado automaticamente."},
    {t:"Isso vale pra você também", d:"Se você loga no celular da van pra verificar algo, o celular do cliente cai da conta naquele instante, sem aviso prévio."},
    {t:"Avise antes de logar remotamente", d:"Ligue ou mande mensagem antes de acessar a conta do cliente para verificação remota, para ele não estranhar a desconexão."},
    {t:"Considere ter conta própria de suporte, quando o produto permitir", d:"Se o produto oferecer algum nível de acesso de suporte separado do login do cliente, prefira esse caminho a usar a conta dele diretamente."}],
   erros:["Entrar na conta do cliente sem avisar e gerar uma reclamação de 'o app caiu sozinho'.",
    "Fazer isso repetidamente e o cliente perder confiança no sistema."],
   teste:"Não há teste técnico aqui — é um combinado com o cliente. Deixe escrito no relatório de entrega que login simultâneo não é suportado.",
   fonte:"guardian.intelbras.com, Manual do usuário"}
 ]},

{id:"hikvision", nome:"Hikvision", cor:"t-hik",
 resumo:"A Hikvision é a mais formalizada das três: o instalador ativa tudo numa conta profissional, depois transfere a propriedade para o cliente, e o cliente pode devolver acesso limitado ao instalador quando precisar de suporte. É o modelo mais próximo do que você descreveu.",
 apps:[
  {nome:"Hik-Partner Pro", papel:"Instalador", icone:"P",
   cobre:"Painéis de alarme AX PRO, DVR, NVR e câmeras — organizados por site, um por cliente.",
   obs:"Todo equipamento Hikvision deve ser ativado primeiro numa conta de instalador, antes de qualquer coisa. É o app que organiza vários clientes ao mesmo tempo."},
  {nome:"Hik-Connect", papel:"Cliente final — e instalador, com permissão", icone:"H",
   cobre:"DVR, NVR, câmeras, vídeo porteiro e painel de alarme, todos no mesmo app.",
   obs:"É o único app de cliente que já reúne as quatro categorias deste app inteiro numa tela só. Tem o recurso que você descreveu: compartilhar dispositivo com terceiros, com permissão limitada, sem entregar a propriedade da conta."}
 ],
 etapas:[
  {id:"h1", n:"01", t:"A ordem certa: instalador primeiro, sempre",
   dur:"Isso vale pra qualquer equipamento Hikvision",
   porque:"É a regra que mais gente pula. Ativar direto na conta do cliente funciona no primeiro dia e te tranca fora depois — você não consegue mais configurar nada remotamente.",
   passos:[
    {t:"Crie o site no Hik-Partner Pro antes de instalar", d:"Site é o registro do local — nome e endereço do cliente. Um site por cliente, mesmo que ele tenha vários equipamentos."},
    {t:"Ative o equipamento na conta de instalador", d:"Painel, DVR, NVR ou câmera — o primeiro cadastro é sempre na conta profissional, nunca direto na do cliente."},
    {t:"Faça toda a configuração fina antes de transferir", d:"Zonas, tipos de detecção, agenda de gravação, regras — tudo o que dá mais trabalho, faça enquanto o equipamento ainda é seu."},
    {t:"Só depois disso, transfira ou compartilhe", d:"A ordem importa: configurar depois de transferir é possível, mas configurar antes é mais rápido e evita ida e volta pedindo permissão ao cliente."}],
   erros:["Ativar o equipamento direto na conta do cliente — perde acesso de configuração remota depois.",
    "Transferir antes de terminar a configuração e ter que pedir o dispositivo de volta."],
   teste:"Confirme no Hik-Partner Pro que o site aparece com o equipamento online antes de sair do local.",
   fonte:"AX PRO User Manual, Hikvision, itens 3.1 e 4.1 · apps.apple.com, Hik-Connect"},

  {id:"h2", n:"02", t:"Entregar ao cliente sem perder o acesso",
   dur:"Hand Over × Share — a diferença que importa",
   porque:"São dois botões parecidos que fazem coisas bem diferentes. Um entrega de verdade, o outro só empresta.",
   passos:[
    {t:"Hand Over transfere a propriedade", d:"O dispositivo passa a pertencer à conta do cliente. É o que se usa na entrega definitiva — o cliente vira o dono."},
    {t:"O cliente precisa aceitar", d:"Ele recebe a solicitação nas notificações do Hik-Connect e precisa confirmar. Só depois disso o equipamento aparece na lista dele."},
    {t:"Share dá acesso sem entregar a posse", d:"É o recurso que aparece na descrição do próprio app: partilha de dispositivos com terceiros, com permissões limitadas. Você pode manter uma janela de acesso pra dar suporte, mesmo depois do Hand Over."},
    {t:"O cliente pode revogar quando quiser", d:"Depois de entregue, é o cliente quem decide se mantém ou cancela o acesso compartilhado do instalador. Combine isso — não é automático nem permanente."},
    {t:"Para câmera pura, sem alarme, funciona igual", d:"Mesmo num projeto só de CFTV, sem painel AX PRO, o Hik-Connect compartilha DVR, NVR e câmera do mesmo jeito — é exatamente o cenário de 'o provedor só visualiza, não é o proprietário' que você descreveu."}],
   erros:["Fazer Hand Over achando que ainda vai poder configurar livremente depois — sem o Share, você perde esse acesso.",
    "Prometer que o compartilhamento é permanente — o cliente pode revogar."],
   teste:"Depois do Hand Over e do Share, peça para o cliente confirmar que vê o equipamento como dono, e confirme você mesmo que ainda consegue abrir a câmera ou o painel pelo acesso compartilhado.",
   fonte:"AX PRO User Manual, Hikvision, Device Maintenance e User Management · apps.apple.com, descrição Hik-Connect"},

  {id:"h3", n:"03", t:"Automação: vincular câmera à zona e criar notificação",
   dur:"Dentro do Hik-Partner Pro ou do Hik-Connect",
   porque:"É a automação mais completa das três marcas — porque o vínculo é feito no nível do próprio painel, não só como regra de aplicativo.",
   passos:[
    {t:"Vincule a câmera à zona no painel", d:"No AX PRO, cada zona pode ter uma câmera de rede associada. O vínculo é feito pela configuração do painel, dentro do Hik-Partner Pro."},
    {t:"O disparo já vem com imagem", d:"Zona com câmera vinculada manda o alarme acompanhado de imagem para quem estiver com o Hik-Connect aberto, e o e-mail de alarme sai com vídeo anexado."},
    {t:"Sem alarme, o vínculo é por regra de detecção", d:"Em projeto só de câmera, sem painel, a associação equivalente é a regra de detecção de movimento da própria câmera ou do gravador, configurada no menu do equipamento e refletida nas notificações do Hik-Connect."},
    {t:"Ative a notificação certa para cada canal", d:"Cliente, monitoradora, e-mail e telefone têm listas de eventos configuráveis separadamente — não assuma que marcar um marca todos."}],
   erros:["Vincular a câmera à zona errada e o cliente receber imagem de um ambiente quando outro dispara.",
    "Deixar a notificação desligada num dos canais e o cliente achar que 'o app não avisa nada'."],
   teste:"Provoque o disparo daquela zona específica e confirme que a imagem que chega é da câmera certa.",
   fonte:"AX PRO User Manual, Hikvision, seções de Video e Notification Push"}
 ]}
 ]
};
