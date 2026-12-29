
// Regras de ligação entre uma SAÍDA de um aparelho e uma ENTRADA de outro.
// Funções puras: recebem os dados de APARELHOS e devolvem o que fazer.
function ligNum(x){return String(Math.round(x*100)/100).replace(".",",");}
function ligA(i){return i==null?"não informado":(i<1?Math.round(i*1000)+" mA":ligNum(i)+" A");}
function ligV(v){return v==null?"não informada":ligNum(v)+" V";}
function ligNome(a){return a.marca+" "+a.nome;}
function ligQ(x){return "“"+x+"”";}
function ligCurto(a){return a.nome.split(" (")[0].split(" / ")[0];}

// Passos do relé intermediário quando a saída não é contato seco.
function ligPassosRele(A,s,destino,contato){
  contato=contato||"NA ou NF";
  const p=[], m=[];
  const vAux=(A.aux&&A.aux.v)||s.v;
  if(s.tipo==="neg"){
    m.push("Relé de 12 V com contato NA/NF");
    p.push("A saída "+ligQ(s.nome)+" do "+ligCurto(A)+" só fecha no negativo: não é contato seco. Use um relé de 12 V no meio.");
    p.push("Bobina do relé: um lado no AUX+ do "+ligCurto(A)+", o outro na saída "+ligQ(s.nome)+".");
    if(s.i!=null&&vAux){
      const rmin=Math.ceil(vAux/s.i);
      p.push("Essa saída aguenta no máximo "+ligA(s.i)+". Meça a bobina com o multímetro antes: precisa ter pelo menos "+rmin+" Ω (com "+ligV(vAux)+" na AUX, isso dá até "+ligA(s.i)+").");
    } else if(s.i!=null){
      p.push("Essa saída aguenta no máximo "+ligA(s.i)+". Escolha um relé cuja bobina puxe menos que isso.");
    }
    p.push("Contato do relé (COM e "+contato+") "+destino+".");
  } else if(s.tipo==="tensao"){
    m.push("Relé com bobina de "+ligV(s.v));
    p.push("A saída "+ligQ(s.nome)+" entrega "+ligV(s.v)+": tensão não pode entrar numa entrada de contato.");
    p.push("Ligue a bobina de um relé de "+ligV(s.v)+" nessa saída e use o contato do relé "+destino+".");
  }
  return {p,m};
}

function ligRegra(A,s,B,e){
  const docA=(s.doc||[]).includes(e.tipo), docB=(e.doc||[]).includes(s.tipo);
  const r={A,B,s,e,nivel:"direto",passos:[],avisos:[],mat:[],
    conf:(docA||docB)?"doc":"deduz",
    docDe:docA?ligNome(A):(docB?ligNome(B):""),
    serve:"Quando "+s.quando+", "+e.efeito+".",
    chave:A.id+"."+s.id+">"+B.id+"."+e.id};
  const cA=ligCurto(A), cB=ligCurto(B);
  const negComum=(A.negComum||B.negComum);

  // ── ENTRADAS DE SINAL: zona, contato, liga ──
  if(e.tipo==="zona"||e.tipo==="contato"||e.tipo==="liga"){
    if(s.tipo==="tensao") return null; // saída de força não serve de sinal
    let destino;
    if(e.tipo==="zona") destino="na "+ligQ(e.nome)+" do "+cB+" (zona e comum)";
    else if(e.tipo==="contato") destino="nos dois fios da entrada "+ligQ(e.nome)+" do "+cB;
    else destino="entre o negativo (−) do "+cB+" e o borne "+ligQ(e.nome);

    if(s.tipo==="neg"&&e.tipo==="liga"&&docB){
      r.esq="neg_liga";
      r.passos.push("Ligue a saída "+ligQ(s.nome)+" do "+cA+" no borne "+ligQ(e.nome)+" do "+cB+".");
      r.passos.push("Ligue o negativo (−) do "+cA+" no negativo (−) do "+cB+". Sem esse fio o comando não funciona.");
      r.passos.push(e.modo||"Programe essa saída para acionar no arme (ou no evento que você quiser) e deixe ligada enquanto o evento durar.");
    } else if(s.tipo==="neg"){
      r.nivel="rele"; r.esq="rele_sinal";
      if(s.releDoc){r.conf="doc";r.docDe=ligNome(A);}
      const x=ligPassosRele(A,s,destino,e.tipo==="zona"?"NA ou NF":"NA"); r.passos.push(...x.p); r.mat.push(...x.m);
      if(e.tipo==="liga"&&e.modo) r.passos.push(e.modo);
    } else { // contato seco
      if(e.tipo==="zona"){
        const nf=s.nf, so=s.soNA;
        r.esq="seco_zona";
        r.passos.push("Ligue o COM e o contato "+(nf?"NF":so?"NA":"NA ou NF")+" de "+ligQ(s.nome)+" "+destino+".");
        r.passos.push(e.resistor||("Coloque o resistor de fim de linha que a central pede junto do "+cA+", e não no borne da central."));
        r.passos.push("Programe a zona com o mesmo tipo de contato ("+(nf?"NF":so?"NA: essa saída não tem NF":"o que você usou")+").");
        if(A.tipo==="cerca"&&s.estado==="arme") r.passos.push("Esta saída só informa se a cerca está armada. Escolha o tipo da zona pelo que o cliente quer: a central disparar quando a cerca for desligada, ou só registrar.");
        else if(A.tipo==="cerca") r.passos.push(A.id==="elc6012"
          ?"Programe a zona como disparo de cerca elétrica, se a central tiver, ou como 24 horas (manual do ELC 6012 NET, item 4.1)."
          :"Programe como zona 24 horas, para a cerca avisar mesmo com o alarme desarmado.");
      } else if(e.tipo==="contato"){
        r.esq="seco_contato";
        r.passos.push("Ligue o COM e o NA de "+ligQ(s.nome)+" "+destino+", em paralelo com a botoeira se houver.");
        r.passos.push("Programe a saída do "+cA+" em pulso. Se ela ficar fechada direto, o "+cB+" fica acionado o tempo todo.");
      } else {
        r.esq="seco_liga";
        r.passos.push("Ligue o COM do contato no negativo (−) do "+cB+" e o NA no borne "+ligQ(e.nome)+".");
        r.passos.push(e.modo||("Programe a saída do "+cA+" para ficar ligada enquanto o sistema estiver armado (liga/desliga, não pulso)."));
      }
    }
    if(negComum&&!(s.tipo==="neg"&&e.tipo==="liga"&&docB)){
      r.avisos.push("Interligue o negativo do "+cA+" com o do "+cB+": o manual do "+(B.negComum?cB:cA)+" pede negativo comum.");
    }
    if(e.tipo==="zona"&&A.tipo==="cerca") r.avisos.push("Os fios da zona não podem passar junto com os cabos de alta tensão da cerca.");
  }

  // ── ENTRADA DE COMANDO POR TENSÃO (fonte no modo interfone) ──
  else if(e.tipo==="pulso"){
    if(s.tipo!=="tensao") return null; // contato seco vai na entrada de contato
    if(s.v==null||s.v<e.vmin||s.v>e.vmax){
      r.nivel="nao";
      r.passos.push("A saída "+ligQ(s.nome)+" dá "+ligV(s.v)+" e a entrada "+ligQ(e.nome)+" pede de "+ligNum(e.vmin)+" a "+ligNum(e.vmax)+" V.");
    } else {
      r.esq="tensao_carga";
      r.passos.push("Ligue o + e o − de "+ligQ(s.nome)+" do "+cA+" na "+ligQ(e.nome)+" do "+cB+", no lugar da fechadura.");
      r.passos.push("O pulso de "+ligV(s.v)+" que abria a fechadura passa a comandar a "+cB+", e quem alimenta a fechadura é a fonte, com bateria.");
    }
  }
  // ── ENTRADA DE FORÇA: fechadura ──
  else if(e.tipo==="carga"){
    const fonteTxt="uma fonte própria de "+ligV(e.v)+" com bateria, só para a fechadura";
    if(s.tipo==="tensao"){
      if(s.pulso&&e.failsafe){
        r.nivel="nao"; r.conf="deduz"; r.docDe="";
        r.passos.push("A saída "+ligQ(s.nome)+" dá energia só no pulso de abrir: é feita para fechadura elétrica comum.");
        r.passos.push("O eletroímã precisa de energia o tempo todo e abre quando a energia corta. Ligado aqui, ele fica destravado.");
        r.passos.push("Use um contato de relé (NF), ou ligue esta saída numa fonte que aceite comando por tensão (ex.: Intelbras FA 1220S no modo interfone).");
      } else if(e.i!=null&&s.i!=null&&e.i>s.i){
        r.nivel="nao";
        r.passos.push("A fechadura puxa "+ligA(e.i)+" e a saída "+ligQ(s.nome)+" dá no máximo "+ligA(s.i)+". Use uma fonte maior.");
      } else {
        r.esq="tensao_carga";
        r.passos.push("Ligue o + e o − de "+ligQ(s.nome)+" do "+cA+" no + e − da "+cB+".");
        if(s.eletroima) r.passos.push("A "+cA+" mantém a fechadura energizada e corta a energia pelo tempo programado. É o uso previsto pelo fabricante da fonte.");
        r.passos.push("Consumo da fechadura: "+ligA(e.i)+". A saída aguenta "+ligA(s.i)+".");
      }
    } else if(s.tipo==="rele"&&s.semNF&&e.failsafe){
      r.nivel="rele"; r.esq="fonte_temp";
      r.passos.push("A saída "+ligQ(s.nome)+" só tem contato NA. O eletroímã precisa de um contato que abra para destravar (NF).");
      r.passos.push("Ligue o COM e o NA no botão de uma fonte com temporizador para eletroímã (ex.: CS FC 1210T). A fonte alimenta a "+cB+" e corta a energia pelo tempo programado.");
      r.mat.push("Fonte com temporizador para eletroímã");
    } else if(s.tipo==="rele"&&s.i==null&&docA){
      r.esq="seco_carga";
      r.passos.push("Alimente a "+cB+" com "+fonteTxt+". O manual do "+cA+" pede alimentação externa.");
      r.passos.push(e.failsafe
        ?"Passe o + da fonte pelo contato: COM no + da fonte e NF no + da fechadura. Assim ela fica energizada (travada) e o relé corta a energia só no pulso de abrir."
        :"Passe o + da fonte pelo contato: COM no + da fonte e NA no + da fechadura.");
      r.passos.push("Ligue o − da fonte direto no − da fechadura.");
      r.avisos.push("O manual do "+cA+" não diz quanto o contato aguenta. Leia a corrente escrita no corpo do relé da placa antes: precisa passar de "+ligA(e.i)+".");
      r.mat.push("Fonte "+ligV(e.v)+" com bateria");
    } else if(s.tipo==="rele"&&s.i==null){
      r.nivel="rele"; r.esq="fonte_temp";
      r.passos.push("O manual do "+cA+" não diz quanto o contato aguenta. Não passe a corrente da fechadura por ele.");
      r.passos.push("Use o contato só como comando: COM e NA no botão de uma fonte com temporizador (ex.: CS FC 1210T), ou na bobina de um relé de força.");
      r.passos.push("A fechadura fica na fonte, que tem bateria e corta a energia na hora de abrir.");
      r.mat.push("Fonte com temporizador para eletroímã, ou relé de força");
    } else if(s.tipo==="rele"&&((e.i!=null&&e.i>s.i)||(s.v!=null&&e.v!=null&&e.v>s.v))){
      r.nivel="rele";
      r.esq="forca";
      r.passos.push("O contato aguenta "+ligA(s.i)+" / "+ligV(s.v)+" e a fechadura pede "+ligA(e.i)+" / "+ligV(e.v)+". Passe por um relé de força ou contactora.");
      r.mat.push("Relé de força ou contactora");
    } else if(s.tipo==="rele"){
      r.esq="seco_carga";
      r.passos.push("Alimente a "+cB+" com "+fonteTxt+".");
      if(e.failsafe){
        r.passos.push("Passe o + da fonte pelo contato: COM no + da fonte e NF no + da fechadura. Assim ela fica energizada (travada) e o relé corta a energia só no pulso de abrir.");
      } else {
        r.passos.push("Passe o + da fonte pelo contato: COM no + da fonte e NA no + da fechadura.");
      }
      r.passos.push("Ligue o − da fonte direto no − da fechadura.");
      r.passos.push("Contato de "+ligA(s.i)+" para uma fechadura de "+ligA(e.i)+": folga de "+ligNum(Math.floor(s.i/e.i*10)/10)+" vezes.");
      r.mat.push("Fonte "+ligV(e.v)+" com bateria");
    } else if(s.tipo==="neg"){
      if(e.i!=null&&e.i<=s.i&&s.v!=null&&e.v!=null&&e.v<=s.v){
        r.passos.push("Ligue o + da fechadura no AUX+ e o − na saída "+ligQ(s.nome)+".");
      } else {
        r.nivel="rele"; r.esq="neg_carga";
        if(s.releDoc){r.conf="doc";r.docDe=ligNome(A);}
        const x=ligPassosRele(A,s,"no + da fechadura: COM no + da fonte e o outro no + da fechadura",e.failsafe?"NF":"NA");
        r.passos.push(...x.p); r.mat.push(...x.m);
        r.passos.push("A fechadura fica numa fonte própria de "+ligV(e.v)+" com bateria. A saída "+ligQ(s.nome)+" só comanda o relé.");
        r.mat.push("Fonte "+ligV(e.v)+" com bateria");
        r.avisos.push("Se a mesma porta também abre pelo porteiro, prefira uma fonte com temporizador e ligue os dois contatos no botão dela.");
      }
    }
    if(e.failsafe) r.avisos.push("Eletroímã sem energia destrava. Sem bateria, falta de luz abre a porta.");
    if(B.id==="fe20150") r.avisos.push("Instale o circuito de proteção que acompanha a FE 20150: o guia diz que é obrigatório.");
  }
  else return null;
  if(s.secoNaoConfirmado) r.avisos.push("A ficha do "+ligCurto(A)+" não confirma que essa saída é contato seco (COM, NA e NF). Antes de ligar, meça com o multímetro: com o terminal desligado do resto, não pode haver tensão entre os bornes, e a continuidade tem que mudar quando a saída aciona.");
  // Aparelho alimentado pela saída auxiliar da central (ex.: módulo de choque XEL 5001)
  [[A,B],[B,A]].forEach(([C,X])=>{
    if(C.tipo==="central"&&X.consomeAux){
      r.avisos.push("O "+ligCurto(X)+" é alimentado pela saída auxiliar do "+ligCurto(C)+" e puxa "+ligA(X.consomeAux)+
        (C.aux&&C.aux.i?(". A auxiliar aguenta "+ligA(C.aux.i)+" no total"+(X.consomeAux>=C.aux.i*0.6?": sobra pouco para sensores e teclados.":", some o resto antes de ligar.")):"."));
    }
  });
  return r;
}

// Para que serve cada saída e o que cada entrada aceita. Evita sugerir ligação
// que funciona no fio mas não faz sentido (cerca disparada abrindo a porta).
//   comando = saída programável de central (o técnico escolhe o evento)
//   status  = informa um estado (disparo, arme, sirene): só serve para zona
//   abrir   = abre porta ou portão (relé de porteiro, módulo de portão)
function ligPapel(A,s){
  if(s.papel) return s.papel;
  if(A.tipo==="central") return "comando";
  if(A.tipo==="cerca") return "status";
  return "abrir";
}
function ligAceita(e){
  if(e.aceita) return e.aceita;
  return {zona:["comando","status","abrir"],contato:["comando","abrir"],liga:["comando"],carga:["comando","abrir"],pulso:["abrir"]}[e.tipo]||[];
}
// Tudo o que A pode comandar em B.
function ligarPar(A,B){
  const out=[];
  (A.saidas||[]).forEach(s=>(B.entradas||[]).filter(e=>!e.info&&ligAceita(e).includes(ligPapel(A,s))).forEach(e=>{
    const r=ligRegra(A,s,B,e); if(r) out.push(r);}));
  const ord={direto:0,rele:1,nao:2};
  return out.sort((x,y)=>ord[x.nivel]-ord[y.nivel]);
}
