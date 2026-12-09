#!/usr/bin/env python3
"""Regrava js/dados.js com a largura e a altura de cada imagem de img/.
Rode depois de trocar ou adicionar imagens:  python3 tools/dims.py
Precisa do Pillow:  pip install pillow"""
import json, pathlib
from PIL import Image

raiz = pathlib.Path(__file__).resolve().parent.parent
dims = {}
for arq in sorted((raiz / "img").glob("*.webp")):
    with Image.open(arq) as im:
        dims[arq.stem] = list(im.size)
(raiz / "js" / "dados.js").write_text("window.DIM=" + json.dumps(dims, separators=(",", ":")) + ";\n")
print(len(dims), "imagens")
