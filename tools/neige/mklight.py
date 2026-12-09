"""Fonds de section clairs pour le style Neige fond blanc.
usage: mklight.py ASSETS NAME MODE SRC [YFRAC]
  MODE color : SRC est une photo couleur (ou déjà étalonnée couleur) ; recadrée à la proportion de j-NAME, à YFRAC*largeur du haut
  MODE mono  : SRC est le j-NAME sépia (pas d'original couleur dans le dépôt) ; version claire, gris chaud
Sort l-NAME.webp (1600 px) et l-NAME-960.webp."""
import sys
from PIL import Image, ImageEnhance, ImageOps
a, name, mode, src = sys.argv[1:5]
yf = float(sys.argv[5]) if len(sys.argv) > 5 else None
ref = Image.open(f'{a}/j-{name}.webp'); ratio = ref.height / ref.width
im = Image.open(f'{a}/{src}').convert('RGB')
white = lambda im: Image.new('RGB', im.size, (255, 255, 255))
if mode == 'color':
    if yf is not None:
        w = im.width; h = round(w * ratio); y = round(yf * w)
        im = im.crop((0, y, w, min(im.height, y + h)))
    im = ImageEnhance.Color(im).enhance(.85)
    im = ImageEnhance.Contrast(im).enhance(.88)
    im = Image.blend(im, white(im), .18)
else:
    g = ImageOps.autocontrast(im.convert('L'), cutoff=(1, .5))
    g = g.point([round(255 * (i / 255) ** .7) for i in range(256)])
    im = ImageOps.colorize(g, black=(46, 40, 34), white=(255, 253, 249), mid=(150, 143, 134))
    im = ImageEnhance.Contrast(im).enhance(.9)
    im = Image.blend(im, white(im), .3)
w, h = im.size
if w != 1600: im = im.resize((1600, round(h * 1600 / w)), Image.LANCZOS)
im.save(f'{a}/l-{name}.webp', quality=80)
im.resize((960, round(im.height * 960 / 1600)), Image.LANCZOS).save(f'{a}/l-{name}-960.webp', quality=78)
print('l-' + name, im.size)
