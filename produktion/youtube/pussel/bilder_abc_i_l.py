"""Bilderna till ABC Mix 3, I–L (2026-12-25): jojon och jordgloben ur Flow, krokodilen och lejonet ur riggarna i viloläge med ansikte.
Kör från repots rot: python3 produktion/youtube/pussel/bilder_abc_i_l.py
tunn_kant.py passar inte jojon och jordgloben: den fyller öglan och springan vid bågen med färgstrimmor. Här blir de vita."""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
sys.path.insert(0, 'verktyg')
from egen_kant import kant_mask
R, O = 'assets/rekvisita/', 'produktion/youtube/pussel/bilder/cut/'


def urklipp(src, ut, n=11, matta=False):
    a = np.pad(np.asarray(Image.open(src).convert('RGB')), ((40, 40), (40, 40), (0, 0)), constant_values=255).astype(float)
    inne = kant_mask(a.astype(int), 12)
    vit = (a.min(2) > 226) & (a.max(2) - a.min(2) < 24)
    f = ndimage.binary_opening(inne & ~vit, iterations=1); lab, k = ndimage.label(f)
    s = ndimage.sum(f, lab, range(1, k + 1)); f = np.isin(lab, 1 + np.nonzero(s > .01 * s.max())[0])
    utanpa = ~ndimage.binary_dilation(f, iterations=2)
    a[utanpa] = 255                                     # allt utanför färgen blir rent vitt, också öglan och springan
    if matta:                                           # ljusreflexerna i det röda tonas ner mot grundfärgen
        bas = np.array([227., 80., 58.]); rod = f & (a[..., 0] > 215) & (a[..., 1] > bas[1] + 6) & (a[..., 1] < 175) & (a[..., 2] < 150) & (a[..., 1] - a[..., 2] < 45)
        v = ndimage.gaussian_filter(rod.astype(float), 1.5)[..., None] * .75; a = a * (1 - v) + bas * v
    d = ndimage.distance_transform_edt(~ndimage.binary_fill_holes(f))
    al = np.clip(ndimage.gaussian_filter(np.clip(n + .5 - d, 0, 1), .8), 0, 1)
    im = Image.fromarray(np.dstack([a, al * 255]).clip(0, 255).astype(np.uint8)); im.crop(im.getchannel('A').getbbox()).save(ut); print(ut)


def djur(mapp, namn):
    argv, sys.argv = sys.argv, ['x', mapp, namn, 'x.mp4']
    from djur_rund_riggtest import Djur
    sys.argv = argv; d = Djur(mapp, namn, 0)
    st = {'andas': 0, 'svans': 0, 'ora-1': 0, 'ora-2': 0, 'luta': 0, 'blick': 0, 'bl': 1, 'ben': {f'ben-{i}': 0 for i in range(1, 5)},
          'gung': 0, 'huvud': 0, 'ned': 0, 'mun': 0, 'hopp': 0, 'sq': 0, 'gl': 0, 'snabel': 0}
    d.lage = lambda t: st
    im = d.rita(0); im.crop(im.getchannel('A').getbbox()).save(O + namn + '.png'); print(namn, im.getbbox())


if __name__ == '__main__':
    urklipp(R + 'jojo-abc/original/jojo-abc-4.jpeg', R + 'jojo-abc/cut/jojo-abc.png', matta=True)
    # Gissa J: utan inbakad kant (gissa.js lägger den) i en 1024-ruta; [299, 138] är samma hörn som urklippet med kant
    T = R + 'jojo-abc/cut/jojo-abc-1024.png'; urklipp(R + 'jojo-abc/original/jojo-abc-4.jpeg', T, n=1, matta=True)
    i = Image.open(T); c = Image.new('RGBA', (1024, 1024)); c.paste(i, (309, 148)); c.save(T)
    urklipp(R + 'jordglob-abc/original/jordglob-abc-1.jpeg', R + 'jordglob-abc/cut/jordglob-abc.png')
    djur(R + 'krokodil-fyra', 'krokodil'); djur(R + 'lejon-sida', 'lejon')
