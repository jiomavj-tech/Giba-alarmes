function switchModel(id){
  if(id==loadedModel)return;
  loadedModel=id;st=load()||blank();st.rep.tecnico=st.rep.tecnico||keepTec;renderAll();
}
function renderAll(){render();renderMeas();renderTests();renderForm();renderRef();buildReport();}


// ---------- fabricantes e modelos ----------
// Para incluir um fabricante ou modelo novo: acrescente aqui e crie a tela do modelo.
