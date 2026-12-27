#!/usr/bin/env python3
"""Washingtons två dockor (130): python3 dockor/bygg.py [tvatt gas]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120), som i 124.
Ingen vit kant inne i djuret (Sanna 27/12), som 127: delarna klipps utan vit kant (cut/<djur>-<del>.png), och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak bakom hela djuret med samma vridning.
Ögonen, och den ljusa ringen runt tvättbjörnens öga på den mörka masken, ritas i kod (stopp/src/washington.rs)."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d; DL = B.DL
ARK = {'tvatt': 'ark-v2.jpeg', 'gas': 'ark-v2.jpeg'}
def stor(f): im = Image.open(f).convert('RGB'); return np.asarray(im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)).copy()
def ark(namn): J = stor(H / namn / 'original' / ARK[namn]); Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
PUNKTER = {}; SIL = []; KANT0 = DL.kant; ETIK0 = B.etiketter
def kant(a, utan=None, gor=None): s = KANT0(a, None, gor); s[..., :3] = 255; SIL.append(s); return KANT0(a, np.ones(a.shape[:2], bool), gor)
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def rita(namn, st):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024))
    for k in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{k}.png'); m = s.R['kopplad'].get(k); im = im.rotate(st[k], center=D[k]['vridpunkt'], resample=Image.BICUBIC) if st.get(k) else im; im = im.rotate(st[m], center=D[m]['vridpunkt'], resample=Image.BICUBIC) if m and st.get(m) else im; bak.alpha_composite(im)
    DL.SKUGGA = [7, 3, 6, 0 if namn == 'gas' else .35]          # gåsens hals tonas ut över bröstet och får ingen skugga där (samma i wa_docka)
    bak.alpha_composite(s.rita(st)); return bak
def bygg(namn):
    SIL.clear(); DL.kant = kant; B.etiketter = etiketter if namn == 'gas' else ETIK0; setattr(B, namn, globals()[namn]); B.bygg(namn); DL.kant = KANT0; S = json.loads((H / namn / 'lager-spec.json').read_text())
    for k, s in zip(S['delar'], SIL): Image.fromarray(s).save(H / namn / f'cut/{namn}-kant-{k}.png', optimize=True)
    (H / namn / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[namn].items()}) + '\n')
    b = Image.new('RGB', (1024 * len(S['poser']), 1024), '#6f9f8a')
    for i, p in enumerate(S['poser']): v = rita(namn, p); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=92)
def tvatt():
    """förlaga-v1:s hållning med delarna ur ark-v2. Måtten är lästa i 690 px breda bilder av arket och förlagan. Tassen: från frambenets fäste till framtassen"""
    k = 1.55; P = karta(k, (354, 200)); D_ = lambda x, y, rx, ry, px, py, s=1., **e: d(x, y, (rx, ry), P(px, py), k * s, **e)
    fram = lambda x, y, **e: D_(95, 284, 95, 247, x, y, 1.07, bit='ben-fram', **e); bak = lambda x, y, **e: D_(264, 284, 265, 250, x, y, 1.085, bit='ben-bak', **e); ora = lambda x, y, s, **e: D_(91, 101, 94, 115, x, y, s, bit='ora', **e)
    D = {'svans': D_(539, 290, 450, 308, 452, 196, 1.05, vrid=23), 'ben-bak-bort': bak(369, 228, mork=.8), 'ben-fram-bort': fram(231, 238, mork=.8), 'kropp': D_(527, 119, 527, 119, 328, 204, 1.15), 'ben-bak': bak(418, 240), 'ben-fram': fram(267, 250),
         'ora-bort': ora(150, 92, 1., mork=.86), 'huvud': D_(262, 106, 322, 130, 235, 180, 1.18), 'ora': ora(215, 98, 1.15)}
    PUNKTER['tvatt'] = dict(fot=P(322, 355), hoft=P(418, 240), tass=(-19 * k, 90 * k))
    alla = list(D); return D, dict(lager=alla, kant=4, sjalvkant={a: [b for b in alla if b != a] for a in alla}, kopplad={'ora': 'huvud', 'ora-bort': 'huvud'}, ansikte=dict(pa='huvud', oga=[.45, .54, .062], kind=[.7, .84, .06]),
        poser=[{}, {'huvud': 10, 'svans': 14, 'ben-fram': 24, 'ben-bak-bort': 20, 'ben-fram-bort': -20, 'ben-bak': -20}, {'huvud': -10, 'svans': -14, 'ben-fram': -24, 'ben-bak-bort': -20, 'ben-fram-bort': 20, 'ben-bak': 20, 'bl': 0}])
def etiketter(J, antal):
    """för gåsen: bröstet och bakdelen är nästan lika ljusa som den vita kanten. Bottnen (rosa) och kanten (vit) fylls utifrån in till kritlinjen, resten är biten"""
    J = J.astype(int); r, g, b = J[..., 0], J[..., 1], J[..., 2]; ute = ((r - g > 30) & (abs(g - b) < 16)) | (J.min(2) > 226); lab, _ = nd.label(np.pad(ute, 1, constant_values=True)); m = ~(lab == lab[0, 0])[1:-1, 1:-1]
    m = nd.binary_opening(m, iterations=3); lab, n = nd.label(m); stl = nd.sum(m, lab, range(1, n + 1)); ut = []
    for i in 1 + np.argsort(-stl)[:antal]: q = tuple(slice(max(v.start - 8, 0), v.stop + 8) for v in nd.find_objects(lab == i)[0]); ut.append((q, nd.binary_fill_holes(lab[q] == i), stl[i - 1]))
    return ut, sorted(stl)[-antal - 1] if n > antal else 0
def ark_gas(namn):
    """de vita fälten (kinden, bakdelen) sänks till varmvitt 222, under gränsen där tunn_kant räknar vitt som kant och byter färgen"""
    J = ark(namn)
    if namn != 'gas': return J
    for r, m, _ in etiketter(J, 4)[0]: q = J[r].astype(float); v = q.min(2); t = np.where(m & (v > 222), 222 / np.maximum(v, 1), 1.)[..., None]; J[r] = (q * t).astype(np.uint8)
    Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark_gas
def gas():
    """delarna ur ark-v2 (hel, rund kropp). Halsens nedre ände tonas ut över bröstet, så att ingen linje syns där. vatten: riggens y där vattnet når när hon simmar"""
    k = 2.2; P = karta(k, (352, 194)); D_ = lambda x, y, rx, ry, px, py, s=1., **e: d(x, y, (rx, ry), P(px, py), k * s, **e); ben = lambda x, y, **e: D_(577, 293, 585, 266, x, y, .93, bit='ben', **e)
    D = {'ben-bort': ben(327, 278, mork=.84), 'ben': ben(358, 290), 'kropp': D_(507, 113, 507, 113, 379.5, 224.5, .95), 'huvud': D_(114, 187, 135, 262, 271.5, 190, .92), 'vinge': D_(336, 275, 255, 260, 315, 185, .91)}
    PUNKTER['gas'] = dict(fot=P(342, 363))
    alla = list(D); return D, dict(lager=alla, kant=4, sjalvkant={a: [b for b in alla if b != a] for a in alla}, tona={'huvud': [.96, .8]}, ansikte=dict(pa='huvud', oga=[.52, .15, .042], kind=[.64, .23, .045]),
        poser=[{}, {'huvud': 12, 'vinge': 8, 'ben': 20, 'ben-bort': -20}, {'huvud': -10, 'vinge': -5, 'ben': -20, 'ben-bort': 20, 'bl': 0}])
def enbild(fil, namn, h, kant, led=1):
    """djur som är en enda bild (led 1: vänster till höger på arket): bara den vita kanten runt om, som dockorna -> lager/<namn>.png"""
    J = stor(H / fil); DL.KANT = kant; DL.kant = KANT0
    for n, (r, m, _) in zip(namn, sorted(ETIK0(J.astype(int), len(namn))[0], key=lambda e: e[0][led].start)):
        k = h / max(e[0][0].stop - e[0][0].start for e in ETIK0(J.astype(int), len(namn))[0]); ut = Image.fromarray(np.dstack([J[r], m * 255]).astype(np.uint8)); hh = round(ut.height * k)
        ut = Image.fromarray(KANT0(DL.lagg(ut, dict(hojd=hh, fast=[0, 0], plats=[40, 40])))); ut = ut.crop(ut.getchannel('A').getbbox()); ut.save(H.parent / f'lager/{n}.png', optimize=True); print(n, ut.size)
def ungar(): enbild('gas/original/ungar-v1.jpeg', ['unge-gar', 'unge-sim'], 560, 8)
def sover():
    """den sovande tvättbjörnen till fikapausen: ögat är en ljus, stängd båge på den mörka masken"""
    enbild('tvatt/original/sover-v1.jpeg', ['tvatt-sover'], 600, 7); from PIL import ImageDraw, ImageFilter
    f = H.parent / 'lager/tvatt-sover.png'; im = Image.open(f); b, h = im.size; k = 4; m = Image.new('L', (b * k, h * k)); ox, oy, r = .222 * b * k, .485 * h * k, .062 * b * k
    ImageDraw.Draw(m).arc((ox - r, oy - .75 * r, ox + r, oy + .75 * r), 20, 160, fill=255, width=round(.0125 * b * k)); [ImageDraw.Draw(m).ellipse((ox + s * (r - w) * .94 - w, oy + .342 * (.75 * r - w) - w, ox + s * (r - w) * .94 + w, oy + .342 * (.75 * r - w) + w), fill=255) for s in (-1, 1) for w in (.00625 * b * k,)]
    m = m.resize((b, h), Image.LANCZOS); im.paste((243, 234, 220, 255), (0, 0), m); im.save(f, optimize=True)
def nacke(): enbild('gas/original/nacke-v1.jpeg', ['gas-nacke'], 760, 6)
if __name__ == '__main__':
    for n in sys.argv[1:] or ('tvatt', 'gas', 'ungar', 'nacke', 'sover'): bygg(n) if n in ARK else globals()[n]()
