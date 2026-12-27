
function gerarICS(titulo, diasA, notas){
  const dt=new Date(Date.now()+diasA*86400000);
  const ymd=dt.toISOString().slice(0,10).replace(/-/g,"");
  const uidv=uid()+"@bancada";
  return "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Giba Alarmes//PT-BR\r\nBEGIN:VEVENT\r\nUID:"+uidv+
   "\r\nDTSTART;VALUE=DATE:"+ymd+"\r\nSUMMARY:"+String(titulo||"Retorno técnico").replace(/\r?\n/g," ")+
   "\r\nDESCRIPTION:"+String(notas||"").replace(/\r?\n/g,"\\n")+"\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n";
}
