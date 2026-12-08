# 076: beskär djurens skärmbilder (kort.mjs) till platta kort. Markskuggan (svag alfa) tas bort, boken lägger sin egen skugga.
# Kattungarna delas i tre kort (orange, grå, svartvit) vid de genomskinliga kolumnerna mellan dem.
import numpy as np
from PIL import Image
from pathlib import Path
K = Path(__file__).parent / 'kort'
def rensa(a):
    a = a.copy(); a[a[..., 3] < 150] = 0; return a
def trim(a):
    ys, xs = np.nonzero(a[..., 3]); return a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
def spara(a, namn):
    i = Image.fromarray(trim(a)); i.thumbnail((900, 900)); i.save(K / f'{namn}.png'); print(namn, i.size)
for n in ['katt', 'hund', 'asna', 'hast']:
    spara(rensa(np.array(Image.open(K / f'{n}-ra.png').convert('RGBA'))), n)
a = rensa(np.array(Image.open(K / 'kattungar-ra.png').convert('RGBA')))
fylld = (a[..., 3] > 0).any(0); delar, i = [], 0
while i < len(fylld):
    if fylld[i]:
        j = i
        while j < len(fylld) and fylld[j]: j += 1
        if j - i > 40: delar.append((i, j))
        i = j
    else: i += 1
for (x0, x1), namn in zip(delar, ['kattunge-orange', 'kattunge-gra', 'kattunge-svartvit']):
    spara(a[:, x0:x1], namn)
