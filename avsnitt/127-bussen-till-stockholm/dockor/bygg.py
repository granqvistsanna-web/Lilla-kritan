#!/usr/bin/env python3
"""Stockholms två dockor (127): python3 dockor/bygg.py [koltrast baver simmar]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120), som i 124.
INGEN VIT KANT INNE I DJURET (Sanna 27/12): varje del klipps helt utan vit kant (cut/<djur>-<del>.png), och delens vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak, bakom hela djuret, med samma vridning.
Då är linjen mellan delarna bara den tunna kritlinjen i varje pose, och en del som rör sig ut från kroppen har sin ytterkant kvar."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d; DL = B.DL
ARK = {'koltrast': 'ark-v1.jpeg', 'baver': 'ark-v1.jpeg'}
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
def rita(namn, st):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024))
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
    for i, p in enumerate(S['poser']): v = rita(namn, p); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=92)
