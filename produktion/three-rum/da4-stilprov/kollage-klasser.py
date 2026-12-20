# Hjältens textur (DA-1, Meshy) sorterad i platta färgytor för kollage.html look B (2026-12-20).
# Klass per texel: 0 rosa kropp, 1 gräddvit mage, 2 magenta taggar och kam, 3 magenta prickar (på kroppen), 4 klor (gräddvita, små).
# Målade streck, smetar och sömmar i texturen försvinner: bara klassen läses. Utfil: kollage-klasser.png (R = klass), kollage-farger.json.
#   python3 produktion/three-rum/da4-stilprov/kollage-klasser.py
import json, numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd

HAR = Path(__file__).parent
TEX = HAR / '../../meshy-prov/da1-dino/fframes/media/dino-tex-krita.png'
im = np.asarray(Image.open(TEX).convert('RGB')).astype(np.float32) / 255
PAL = np.array([[0.96, 0.54, 0.62], [0.96, 0.85, 0.76], [0.78, 0.17, 0.38]])   # rosa, grädde, magenta (startvärden)
for _ in range(3):   # k-medel med tre färger
  d = ((im[..., None, :] - PAL) ** 2).sum(-1); k = d.argmin(-1)
  PAL = np.array([np.median(im[k == i], axis=0) for i in range(3)])
# majoritet i ett 9 px fönster: strecken och smetarna bort
en = np.stack([nd.uniform_filter((k == i).astype(np.float32), 9) for i in range(3)], -1); k = en.argmax(-1)
ut = np.zeros_like(k)
for klass, liten, stor in ((1, 4, 1), (2, 3, 2)):   # små öar: grädde -> klor, magenta -> prickar
  lab, n = nd.label(k == klass); yta = nd.sum(np.ones_like(k), lab, range(1, n + 1))
  sma = np.isin(lab, 1 + np.nonzero(yta < 7000)[0])
  ut[(k == klass) & ~sma] = stor; ut[sma] = liten
  print(klass, 'öar', n, 'små', int((yta < 7000).sum()), 'största', sorted(yta)[-6:])
Image.fromarray((ut * 50).astype(np.uint8)).save(HAR / 'kollage-klasser.png')
hexa = lambda c: '#' + ''.join(f'{round(float(v) * 255):02X}' for v in c)
json.dump({'rosa': hexa(PAL[0]), 'gradde': hexa(PAL[1]), 'magenta': hexa(PAL[2])}, open(HAR / 'kollage-farger.json', 'w'))
print({'rosa': hexa(PAL[0]), 'gradde': hexa(PAL[1]), 'magenta': hexa(PAL[2])})
