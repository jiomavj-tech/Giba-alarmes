function lsSet(k,val){
  if(!LS_OK) return false;
  try{ localStorage.setItem("bc_"+k, JSON.stringify(val)); return true; }catch(e){ return false; }
}
