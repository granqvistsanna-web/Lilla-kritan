"""Sandhögen framför kaninen i sandlådan (media/sandhog.png), klippt ur sandlådans egen sand så att färg och krita är desamma.
   uv run --with pillow --with numpy python3 avsnitt/103-vad-gor-djuren-i-boken/storyboard/sandhog.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
R = Path(__file__).resolve().parents[3]
im = Image.open(R / 'assets/rekvisita/sandlada/cut/sandlada.png').convert('RGB')
W, H = 1000, 260
sand = np.asarray(im.crop((230, 370, 800, 470)).resize((W, round(W * 100 / 570)), Image.LANCZOS)).astype(float)
sand = np.concatenate([sand, sand[::-1]])[:H]
x = np.linspace(-1, 1, W); y = np.arange(H)[:, None]
# en bred, mjuk hög som döljer kaninens fötter, med en liten topp vid spaden
kulle = lambda m, b, h: h * np.exp(-((x - m) / b) ** 2)
s = lambda u: np.clip(u, 0, 1) ** 2 * (3 - 2 * np.clip(u, 0, 1))
topp = 150 * s((x + .98) / .5) * s((.99 - x) / .26) + kulle(.66, .16, 34) + kulle(-.25, .3, 10)
topp += 3 * np.sin(x * 13 + .6) + 1.5 * np.sin(x * 29 + 1)
d = y - (H - 30 - topp)                       # px under högens överkant
bredd = np.clip((1 - np.abs(x)) / .12, 0, 1)
a = np.clip(d / 3, 0, 1) * np.clip((H - y) / 45, 0, 1) * bredd   # foten tonar ut i sanden
ljus = 1.07 - .16 * np.clip(d / 150, 0, 1)    # ljusare krön, lite mörkare ner
kant = np.exp(-((d - 5) / 5) ** 2) * .16      # tunn mörkare kritlinje på krönet
ut = np.clip(sand * (ljus - kant)[..., None], 0, 255)
Image.fromarray(np.dstack([ut, a * 255]).astype('uint8'), 'RGBA').save(R / 'avsnitt/103-vad-gor-djuren-i-boken/fframes/media/sandhog.png')
