#!/usr/bin/env python3
"""Flodväxterna, omgång 2 (Sanna 24/12: "trees bushes could look nicer and be more of river fauna … aligned with similar videos"):
python3 vaxter-v2.py  ->  ny/<namn>.png ur original/flodvaxter-*.jpeg, och kontaktarket ../lager-prov-v2.jpg.
Samma urklipp ur den rosa bottnen som klipp.py. Rör inte stopp/media: inkopplingen görs i klipp.py när Sanna valt."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
H = Path(__file__).resolve().parent; R = H.parents[2]; NY = H / 'ny'; NY.mkdir(exist_ok=True)
# ark: sakerna från vänster till höger, None: den saken tas ur det andra arket
ARK = {'flodvaxter-trad-2': ['flodtrad', None], 'flodvaxter-trad-1': [None, 'palm'], 'flodvaxter-smatt-1': ['papyrus', 'flodbuske', 'nackros']}
def klipp():
    for ark, namn in ARK.items():
        J = np.asarray(Image.open(H / f'original/{ark}.jpeg').convert('RGB')).astype(float); botten = np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0)
        m0 = ndimage.binary_opening(np.linalg.norm(J - botten, axis=2) > 70, iterations=2)
        bit, _ = ndimage.label(m0); m0 &= ~np.isin(bit, np.setdiff1d(np.r_[bit[:, 0], bit[:, -1]], 0))          # ett näckrosblad som skärs av bildkanten tas bort
        lab, n = ndimage.label(ndimage.binary_dilation(m0, iterations=30)); yta = ndimage.sum(m0, lab, range(1, n + 1)); ids = 1 + np.argsort(-yta)[:len(namn)]
        for k, i in zip(namn, sorted(ids, key=lambda i: ndimage.center_of_mass(lab == i)[1])):
            if k is None: continue
            m = m0 & (lab == i)
            if k == 'nackros':          # blomman är ljusrosa på rosa botten: en lägre gräns (bottnens brus är under 5), bara det som sitter ihop med bladen och den gula mitten
                svag, _ = ndimage.label(ndimage.binary_opening(np.linalg.norm(J - botten, axis=2) > 12, iterations=2) & ndimage.binary_dilation(lab == i, iterations=90)); ny = np.isin(svag, np.setdiff1d(svag[m], 0)) & ~m
                rest, nr = ndimage.label(ny); m = ndimage.binary_fill_holes(m | np.isin(rest, 1 + np.nonzero(ndimage.sum(ny, rest, range(1, nr + 1)) > 2000)[0]))          # bara blombladen, inte rosa rester i bladens hack
            hal, nh = ndimage.label(ndimage.binary_fill_holes(m) & ~m)          # bara små hål fylls: mellan grenar och blad syns himlen
            if nh: m |= np.isin(hal, 1 + np.nonzero(ndimage.sum(np.ones_like(hal), hal, range(1, nh + 1)) < 300)[0])
            inne = ndimage.binary_erosion(m, iterations=5)          # det rosa som blött in i kanten får färgen inifrån
            inne |= ndimage.binary_erosion(m, iterations=2) & ~ndimage.binary_dilation(inne, iterations=6)
            inne &= ~((J[..., 0] > J[..., 1] + 25) & (J[..., 2] > J[..., 1] + 12)) | (k == 'nackros')          # näckrosens blomma är rosa
            _, (y, x) = ndimage.distance_transform_edt(~inne, return_indices=True); rgb = np.where(inne[..., None], J, J[y, x])
            a = np.clip((ndimage.gaussian_filter(ndimage.binary_erosion(m, iterations=2).astype(float), 1.8) - .5) * 2.2 + .5, 0, 1)
            r = ndimage.find_objects(ndimage.binary_dilation(m, iterations=2).astype(int))[0]
            im = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), a * 255])[r].astype(np.uint8)); im.save(NY / f'{k}.png', optimize=True); print(k, im.size)
def prov():
    B = Image.open(H / 'floden-himmel.jpg').convert('RGB'); MOLN = Image.open(H / 'moln-bred.png')
    L = lambda k: Image.open(NY / f'{k}.png' if (NY / f'{k}.png').exists() else H / f'{k}.png').convert('RGBA')
    def grund(s=0):
        g = Image.new('RGB', (1640, 830))
        for i in range(3): g.paste(B if i % 2 == 0 else B.transpose(0), (i * 1640 - s, -40))
        g.paste(MOLN, (-s, -40), MOLN); return g
    def sak(g, k, x, y, h, vand=False):
        i = L(k); i = i.resize((round(i.width * h / i.height), round(h)), Image.LANCZOS); i = i.transpose(0) if vand else i; g.paste(i, (round(x - i.width / 2), round(y - h)), i)
    # samma platser i alla tre: stoppet vid trädet och busken, och strandkanten
    def scen(trad, buske, extra):
        g = grund(420)
        if extra: sak(g, 'nackros', 560, 668, 78); sak(g, 'nackros', 1010, 622, 52, True)
        sak(g, trad, 300, 796, 690); sak(g, buske, 730, 800, 300 if buske == 'buske' else 270); sak(g, 'sten', 985, 804, 80)
        if extra: sak(g, 'papyrus', 1200, 798, 450)
        sak(g, 'vass', 1480, 800, 560)
        return g
    rutor = [scen('trad', 'buske', False), scen('flodtrad', 'flodbuske', True), scen('palm', 'flodbuske', True)]
    b, h = 816, 413; ark = Image.new('RGB', (3 * b + 16, h), 'white')
    for i, g in enumerate(rutor): ark.paste(g.resize((b, h), Image.LANCZOS), (i * (b + 8), 0))
    ark.save(H.parent / 'lager-prov-v2.jpg', quality=92); print('lager-prov-v2.jpg: nu · förslag A (flodträdet) · förslag B (palmen)')
if __name__ == '__main__':
    klipp(); prov()
