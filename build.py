#!/usr/bin/env python3
"""Monta as páginas do Giba Alarmes a partir da pasta src/.

Uso:
    python3 build.py           monta index.html e consulta.html
    python3 build.py --check   só confere se os arquivos publicados batem com src/

Cada página tem um molde (src/<pagina>/pagina.html) com marcas @@SCRIPT n@@.
Cada marca é trocada pelos arquivos de src/<pagina>/script-n/, colados em
ordem alfabética do nome. Para mudar o app, mude os arquivos de src/ e rode
este script: nunca edite index.html ou consulta.html à mão.
"""
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent
PAGINAS = {"diagnostico": "index.html", "bancada": "consulta.html"}


def montar(nome):
    pasta = RAIZ / "src" / nome
    molde = (pasta / "pagina.html").read_text(encoding="utf-8")

    def troca(m):
        sub = pasta / f"script-{m.group(1)}"
        arquivos = sorted(p for p in sub.iterdir() if p.suffix == ".js")
        return "".join(p.read_text(encoding="utf-8") for p in arquivos)

    return re.sub(r"@@SCRIPT (\d+)@@", troca, molde)


def main():
    conferir = "--check" in sys.argv
    erro = False
    for nome, saida in PAGINAS.items():
        texto = montar(nome)
        alvo = RAIZ / saida
        if conferir:
            atual = alvo.read_text(encoding="utf-8") if alvo.exists() else ""
            if atual != texto:
                print(f"DIFERENTE: {saida} não bate com src/{nome}. Rode python3 build.py.")
                erro = True
            else:
                print(f"ok: {saida}")
        else:
            alvo.write_text(texto, encoding="utf-8", newline="")
            print(f"montado: {saida} ({len(texto.encode('utf-8')) // 1024} KB)")
    sys.exit(1 if erro else 0)


if __name__ == "__main__":
    main()
