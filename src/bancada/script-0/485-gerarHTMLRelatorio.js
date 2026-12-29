
function gerarHTMLRelatorio(rel){
  const h=v=>String(v==null?"":v).replace(/[<>&"]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[m]));
  const assinaturaOk=typeof rel.assinatura==="string"&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(rel.assinatura);
  const linhas=(Array.isArray(rel.checklist)?rel.checklist:[]).map(c=>
    "<tr><td style='padding:7px 10px;border-bottom:1px solid #e5e5e5;width:26px'>"+(c.ok?"✅":"⬜️")+
    "</td><td style='padding:7px 10px;border-bottom:1px solid #e5e5e5'>"+String(c.item).replace(/[<>&]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[m]))+"</td></tr>").join("");
  const assin=assinaturaOk?`<img src="${rel.assinatura}" style="max-width:280px;border:1px solid #ccc;border-radius:6px;background:#fff">`:"<p style='color:#999'>Sem assinatura registrada.</p>";
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8">
<title>Relatório de entrega — ${h(rel.cliente)}</title>
<style>body{font-family:-apple-system,Arial,sans-serif;max-width:640px;margin:24px auto;padding:0 16px;color:#1a1a1a}
h1{font-size:20px}table{width:100%;border-collapse:collapse;margin:16px 0}
.mut{color:#777;font-size:13px}</style></head><body>
<p class="mut"><strong>Giba Soluções</strong> · (48) 98476-2698</p>
<h1>Relatório de entrega</h1>
<p><strong>Cliente:</strong> ${h(rel.cliente)}<br><strong>Endereço:</strong> ${h(rel.endereco||"—")}<br><strong>Data:</strong> ${h(rel.data)}</p>
<table>${linhas}</table>
${typeof relRedeTexto==="function"?relRedeTexto(rel):""}
<p><strong>Assinatura do cliente</strong></p>
${assin}
<p class="mut">Gerado pelo Giba Alarmes (Bancada) em ${new Date(rel.criado).toLocaleString("pt-BR")}.</p>
</body></html>`;
}
