"""
Transforma as fotos-base (peça em azul-cobalto) nas fotos de cada cor da loja.

  python scripts/tratar-fotos.py [pasta das brutas] [id ...]

Lê as cores de src/dados/cores.ts e os produtos de src/dados/produtos.ts e grava em
public/produtos/<id>/<cor>-<1|2|3>.webp. Fotos "amb-*" vão para public/ambiente.
Para usar fotos reais, basta gravar os arquivos com esses mesmos nomes.
Requer: pip install numpy pillow
"""
import pathlib
import re
import sys

import numpy as np
from PIL import Image, ImageFilter

RAIZ = pathlib.Path(__file__).resolve().parent.parent
BRUTAS = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else RAIZ / "brutas")  # fotos-base não vão para o repositório
SO = set(sys.argv[2:])
FUNDO = "#e5dfd3"


def lin(x):
    return np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4)


def srgb(x):
    x = np.clip(x, 0, 1)
    return np.where(x <= .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)


def cor(h):
    return lin(np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255)


def borrar(a, r):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype("uint8"))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), float) / 255


def preparar(arq, vista):
    """Separa a peça do fundo e mede a luz em cada ponto do tecido."""
    a = np.asarray(Image.open(arq).convert("RGB"), float) / 255
    l = lin(a)
    sat = (a[..., 2] - a[..., 0]) / (a.max(-1) + .04)  # azul menos vermelho: fundo bege fica negativo
    m = borrar(np.clip((sat - .08) / .2, 0, 1), .7)
    base = l.copy()
    if vista == 1:  # mesmo tom de fundo em todas as fotos de frente
        cantos = np.concatenate([l[:60, :60].reshape(-1, 3), l[:60, -60:].reshape(-1, 3)])
        luz = l.mean(-1) / np.median(cantos.mean(-1))
        base = np.clip(cor(FUNDO) * np.clip(luz, 0, 1.12)[..., None], 0, 1)
    # contorno: no lugar do pixel misturado com azul, usa o fundo que está ao lado
    fora = (m < .02).astype(float)
    peso = borrar(fora, 3)
    viz = np.stack([borrar(base[..., i] * fora, 3) for i in range(3)], -1) / np.maximum(peso, .02)[..., None]
    borda = np.clip(m / .25, 0, 1) * (peso > .04)
    base = base * (1 - borda[..., None]) + viz * borda[..., None]
    # reflexo azul da roupa na pele: perto da peça, o azul nunca passa do tom natural
    perto = np.clip(borrar((m > .3).astype(float), 45) * 6, 0, 1)
    r, gr = base[..., 0], base[..., 1]
    teto = np.where(r > gr * 1.25, gr * .85, np.maximum(r, gr))
    base[..., 2] -= np.clip(base[..., 2] - teto, 0, 1) * perto
    y = l @ np.array([.25, .5, .25])
    return m, base, np.clip(y / np.median(y[m > .95]), .03, 3)


def pintar(m, base, sombra, hexa, jeans):
    t = cor(hexa)
    ty = t.mean()
    g = (.85 if ty > .45 else .8 if ty > .12 else .95) * (1.12 if jeans and ty < .12 else 1)  # tecido claro pede sombra mais leve
    s = sombra ** g
    if ty > .45:
        s = np.where(s > 1, 1 + (s - 1) * .22, s) * .97
    elif ty > .12:  # tom médio claro: segura o brilho para não estourar
        s = np.where(s > 1, 1 + (s - 1) * .45, s)
    c = t * s[..., None]
    if ty < .05:
        c = c + .012 * np.clip(sombra - 1, 0, 2)[..., None]  # brilho suave no tecido escuro
    o = base * (1 - m[..., None]) + c * m[..., None]
    return Image.fromarray((srgb(o) * 255).round().astype("uint8"))


cores = dict(re.findall(r'^\s+"?([\w-]+)"?: \{ nome: "[^"]+", hex: "(#\w{6})"', (RAIZ / "src/dados/cores.ts").read_text("utf8"), re.M))
fonte = (RAIZ / "src/dados/produtos.ts").read_text("utf8")
produtos = {
    i: (re.findall(r'"([\w-]+)"', c), 'linha: "jeans"' in corpo)
    for i, corpo, c in re.findall(r'id: "([\w-]+)",(.*?)cores: \[(.*?)\]', fonte, re.S)
}

faltam = []
for pid, (lista, jeans) in produtos.items():
    if SO and pid not in SO:
        continue
    for v in (1, 2, 3):
        arq = BRUTAS / f"{pid}-{v}.png"
        if not arq.exists():
            faltam.append(arq.name)
            continue
        camadas = preparar(arq, v)
        pasta = RAIZ / "public/produtos" / pid
        pasta.mkdir(parents=True, exist_ok=True)
        for c in lista:
            pintar(*camadas, cores[c], jeans).save(pasta / f"{c}-{v}.webp", quality=86, method=5)

(RAIZ / "public/ambiente").mkdir(parents=True, exist_ok=True)
for arq in sorted(BRUTAS.glob("amb-*.png")):
    if SO and arq.stem not in SO:
        continue
    im = Image.open(arq).convert("RGB")
    if im.width > 1100:  # fotos de tela cheia
        im = im.resize((2200, round(2200 * im.height / im.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 55, 2))
    im.save(RAIZ / "public/ambiente" / f"{arq.stem}.webp", quality=86, method=5)

print(len(produtos), "produtos; faltam:", ", ".join(faltam) or "nada")
