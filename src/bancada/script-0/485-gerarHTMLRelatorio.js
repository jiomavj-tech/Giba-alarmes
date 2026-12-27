
function gerarHTMLRelatorio(rel){
  const linhas=rel.checklist.map(c=>
    "<tr><td style='padding:7px 10px;border-bottom:1px solid #e5e5e5;width:26px'>"+(c.ok?"✅":"⬜️")+
    "</td><td style='padding:7px 10px;border-bottom:1px solid #e5e5e5'>"+String(c.item).replace(/[<>&]/g,m=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[m]))+"</td></tr>").join("");
  const assin=rel.assinatura?`<img src="${rel.assinatura}" style="max-width:280px;border:1px solid #ccc;border-radius:6px;background:#fff">`:"<p style='color:#999'>Sem assinatura registrada.</p>";
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8">
<title>Relatório de entrega — ${rel.cliente}</title>
<style>body{font-family:-apple-system,Arial,sans-serif;max-width:640px;margin:24px auto;padding:0 16px;color:#1a1a1a}
h1{font-size:20px}table{width:100%;border-collapse:collapse;margin:16px 0}
.mut{color:#777;font-size:13px}</style></head><body>
<h1>Relatório de entrega</h1>
<p><strong>Cliente:</strong> ${rel.cliente}<br><strong>Endereço:</strong> ${rel.endereco||"—"}<br><strong>Data:</strong> ${rel.data}</p>
<table>${linhas}</table>
<p><strong>Assinatura do cliente</strong></p>
${assin}
<p class="mut">Gerado pelo app Bancada em ${new Date(rel.criado).toLocaleString("pt-BR")}.</p>
</body></html>`;
}
