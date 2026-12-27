#!/usr/bin/env python3
"""Berlins två dockor (128): python3 dockor/bygg.py [sparv vildsvin]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120), som i 124.
INGEN VIT KANT INNE I DJURET (Sanna 27/12), på samma sätt som 127: varje del klipps helt utan vit kant (cut/<djur>-<del>.png), och delens vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak, bakom hela djuret, med samma vridning.
Måtten på arket är i 690-rutor (arket nedskalat till 690 brett). Platserna är i förlagans 920-rutor, så dockan byggs ihop som på förlagan."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d; DL = B.DL
ARK = {'sparv': 'ark-v1.jpeg', 'vildsvin': 'ark-v1.jpeg'}
def stor(f): im = Image.open(f).convert('RGB'); return np.asarray(im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)).copy()
def ark(namn): J = stor(H / namn / 'original' / ARK[namn]); Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
PUNKTER = {}; SIL = []; KANT0 = DL.kant
def kant(a, utan=None, gor=None):
    """delen utan vit kant, och siluetten med kant i vitt för sig"""
    s = KANT0(a, None, gor); s[..., :3] = 255; SIL.append(s); return KANT0(a, np.ones(a.shape[:2], bool), gor)
DL.kant = kant
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def rita(namn, st, utan=()):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; s.R['lager'] = [k for k in s.R['lager'] if k not in utan]; bak = Image.new('RGBA', (1024, 1024))
    for k in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{k}.png')
        for q in (k, s.R['kopplad'].get(k)):
            if q and st.get(q): im = im.rotate(st[q], center=D[q]['vridpunkt'], resample=Image.BICUBIC)
        bak.alpha_composite(im)
    bak.alpha_composite(s.rita(st)); return bak
def bygg(namn):
    SIL.clear(); setattr(B, namn, globals()[namn]); B.bygg(namn); S = json.loads((H / namn / 'lager-spec.json').read_text())
    for k, s in zip(S['delar'], SIL): Image.fromarray(s).save(H / namn / f'cut/{namn}-kant-{k}.png', optimize=True)
    (H / namn / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[namn].items()}) + '\n')
    b = Image.new('RGB', (1024 * len(S['poser']), 1024), '#6f9f8a')
    for i, p in enumerate(S['poser']): v = rita(namn, p, () if namn != 'sparv' else ('kropp',) if i == 1 else ('burr',)); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=92)
if __name__ == '__main__': [bygg(n) for n in sys.argv[1:] or ('sparv', 'vildsvin')]
