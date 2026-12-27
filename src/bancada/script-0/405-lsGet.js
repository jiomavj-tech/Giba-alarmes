function lsGet(k,def){
  if(!LS_OK) return def;
  try{ const v=localStorage.getItem("bc_"+k); return v?JSON.parse(v):def; }catch(e){ return def; }
}
