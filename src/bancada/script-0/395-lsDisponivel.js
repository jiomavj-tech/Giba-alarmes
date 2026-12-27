
// ═══ MINHA BANCADA — dados salvos só neste aparelho, via localStorage ═══
function lsDisponivel(){
  try{ const k="__t"; localStorage.setItem(k,"1"); localStorage.removeItem(k); return true; }
  catch(e){ return false; }
}
