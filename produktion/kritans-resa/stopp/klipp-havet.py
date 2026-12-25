#!/usr/bin/env python3
"""120: lägger havets lager (revväggen, godkänt 2026-12-25) i media/ som havet-*.png, havet.jpg och havet-sand.png (python3 klipp-havet.py).
Källa: avsnitt/120-bussen-till-havet/lager/ (klipp.py). Dockorna läggs in för sig, inte här.
Höjderna är ca 1,2 gånger den största i bussprovet (buss-prov.py). Det som också står långt bort får en liten kopia (-liten):
en bild som ritas under halva sin storlek kan bytas ut mot en annan i en hel rendering (README.md, fallgropen 23/12)."""
from pathlib import Path
from PIL import Image
R = Path(__file__).resolve().parents[3]; L = R / 'avsnitt/120-bussen-till-havet/lager'; M = Path(__file__).parent / 'media'
# lager: höjd i media (None = som den är klippt), höjd på den lilla kopian
HOJD = {'revvagg': (900, 230), 'fjarran-1': (230, None), 'fjarran-2': (240, None),
        'korall-rosa': (640, None), 'korall-orange': (340, None), 'svamp-gul': (190, None), 'korall-kupol': (110, None),
        'gras-hogt': (800, None), 'gras-1': (630, None), 'gras-2': (400, None), 'gras-knippe': (165, None),
        'sten-rund': (None, 85), 'sten-lag': (None, None),
        'grupp-stor': (420, None), 'grupp-mellan': (245, 125), 'grupp-liten': (165, 95),
        'fram-gras-teal': (500, None), 'fram-ror-rosa': (450, None), 'fram-gras-gron': (480, None), 'fram-kupol': (230, None)}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    im.save(M / ut, optimize=True); print(ut, im.size)
for k, (h, liten) in HOJD.items():
    im = Image.open(L / f'{k}.png').convert('RGBA'); spara(im, h, f'havet-{k}.png')
    if liten: spara(im, liten, f'havet-{k}-liten.png')
# vattnet och sanden i samma mått, så att de ligger kant i kant. De bleka reven (fjarran) ritas mellan dem.
B = (2048, 1162)
Image.open(L / 'havet.jpg').convert('RGB').resize(B, Image.LANCZOS).save(M / 'havet.jpg', quality=93); print('havet.jpg', B)
Image.open(L / 'havet-sand.png').convert('RGBA').resize(B, Image.LANCZOS).save(M / 'havet-sand.png', optimize=True); print('havet-sand.png', B)
