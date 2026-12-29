#!/usr/bin/env python3
"""Havets fyra dockor (120): python3 dockor/bygg.py [djur …]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json. Måtten i DJUR är i arkets 690-rutor (arket 2400 × 1792 nedskalat till 690 brett), så de går att läsa av på bilden."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[2] / 'verktyg')); import djur_lager as DL
Q = 2400 / 690
def d(x, y, rot, till, s, **k): return dict(mitt=(x, y), rot=rot, till=till, s=s, **k)          # bitens mitt, vridpunkten på arket, vridpunkten i riggen, skalan
def krabba():
    X = lambda x, y: (512 + (x - 330) * 1.6, 520 + (y - 245) * 1.6); D = {}
    for sida, m in (('v', lambda x: x), ('h', lambda x: 690 - x)):
        T = (lambda x, y: X(x, y)) if sida == 'v' else (lambda x, y: X(660 - x, y)); t = 1 if sida == 'v' else -1
        # lilla klon är den andra sidans bit: den böjer sig in mot den stora, foten göms bakom den (Sanna 29/12: "small claw is turned reverse on both")
        andra = 'h' if sida == 'v' else 'v'; D |= {f'finger-{sida}': d(690 - m(72), 287, (690 - m(70), 322), T(160, 165), 1.6 * 1.3, vrid=-20 * t, bit=f'finger-{andra}'), f'arm-{sida}': d(m(152), 250, (m(172), 275), T(180, 262), 1.75), f'klo-{sida}': d(m(115), 130, (m(125), 200), T(125, 195), 1.6)}
        for i, (x, y, v) in enumerate(((190, 292, -20), (190, 325, -10), (205, 350, 0), (232, 372, 10))):
            a = 90 if i % 2 == 0 else 205; r = 122 if i % 2 == 0 else 230; D[f'ben-{sida}{i + 1}'] = d(m(a), 415, (m(r), 380), T(x, y), 1.6, vrid=v * t, bit=f'ben-{sida}-{i % 2}')
    D['kropp'] = d(345, 240, (345, 350), X(330, 412), 1.6 * 1.27)
    lager = [f'ben-{s}{i}' for i in (1, 2, 3, 4) for s in 'vh'] + ['finger-v', 'finger-h', 'arm-v', 'arm-h', 'kropp', 'klo-v', 'klo-h']
    return D, dict(lager=lager, kant=6, sjalvkant={**{f'ben-{s}{i}': ['kropp'] + [f'ben-{s}{j}' for j in range(1, i)] for s in 'vh' for i in range(1, 5)}, 'arm-v': ['kropp', 'klo-v'], 'arm-h': ['kropp', 'klo-h'], 'klo-v': ['arm-v', 'finger-v'], 'klo-h': ['arm-h', 'finger-h'], 'kropp': [f'{k}-{s}' for k in ('arm', 'ben') for s in ('v', 'h')][:2] + [f'ben-{s}{i}' for s in 'vh' for i in range(1, 5)]},
        kopplad={f'{k}-{q}': f'arm-{q}' for k in ('klo', 'finger') for q in 'vh'},          # klon och fingret följer armen
        ansikte=dict(pa='kropp', oga=[[.283, .09, .047], [.717, .09, .047]], kind=[[.22, .57, .06], [.78, .57, .06]], mun=[.5, .5, .15], mun_lyft=0),
        poser=[{}, {'arm-v': -8, 'finger-v': 20, 'arm-h': 8, 'finger-h': -20}, {'bl': 0, 'ben-v1': 8, 'ben-v3': 8, 'ben-h2': 8, 'ben-h4': 8}])
def skoldpadda():
    s = 1.6; X = lambda x, y: (512 + (x - 330) * s, 512 + (y - 265) * s)
    D = {'fena-bort': d(150, 365, (118, 275), X(240, 285), s * .72, vrid=-14, mork=.8), 'bakfena-bort': d(362, 400, (322, 365), X(455, 312), s * .8, vrid=-8, mork=.8), 'svans': d(585, 410, (500, 400), X(530, 278), s * .75, vrid=24),
         'huvud': d(150, 125, (255, 180), X(275, 247), s), 'skal': d(475, 180, (475, 180), X(400, 222), s * .96), 'fena': d(150, 365, (122, 275), X(290, 292), s * .85, vrid=8, bit='fena-bort'), 'bakfena': d(362, 400, (322, 365), X(500, 300), s * .95, vrid=4, bit='bakfena-bort')}
    return D, dict(lager=list(D), kant=4.3, sjalvkant={'huvud': ['skal'], 'skal': ['huvud', 'svans', 'fena-bort', 'bakfena-bort'], 'fena': ['skal', 'fena-bort'], 'bakfena': ['skal', 'bakfena-bort'], 'svans': ['skal'], 'fena-bort': ['skal'], 'bakfena-bort': ['skal']},
        ansikte=dict(pa='huvud', oga=[.27, .37, .05], kind=[.31, .63, .07], mun=[.14, .7, .13]), poser=[{}, {'huvud': 8, 'fena': -28, 'fena-bort': -24, 'bakfena': -10}, {'huvud': -5, 'fena': 22, 'fena-bort': 18, 'bakfena': 12, 'bl': 0}])
def blackfisk():
    s = 1.5; X = lambda x, y: (512 + (x - 345) * s, 160 + (y - 20) * s); A = [((175, 195), (215, 250), (32, -6)), ((135, 285), (215, 285), (45, -20)), ((190, 370), (252, 300), (28, -38)), ((270, 390), (305, 300), (10, -45))]; D = {}
    for i, (m, r, f) in enumerate(A):
        for sida in 'vh':
            t = (lambda x: x) if sida == 'v' else (lambda x: 690 - x); D[f'arm-{sida}{i + 1}'] = d(t(m[0]), m[1], (t(r[0]), r[1]), X(t(r[0] + f[0]), r[1] + f[1]), s)
    D['huvud'] = d(347, 145, (347, 260), X(345, 260), s); alla = [k for k in D if k != 'huvud']
    return D, dict(lager=alla + ['huvud'], kant=4.7, sjalvkant={'huvud': alla, **{k: ['huvud'] + [q for q in alla if q != k] for k in alla}},
        ansikte=dict(pa='huvud', oga=[[.32, .6, .06], [.68, .6, .06]], kind=[[.19, .75, .075], [.81, .75, .075]], mun=[.5, .73, .16], mun_lyft=0), poser=[{}, {'arm-h1': -20, 'arm-v1': 4, 'arm-v2': 8, 'arm-h2': -8, 'arm-v3': -6}, {'bl': 0, 'arm-v4': 10, 'arm-h4': -10, 'arm-v3': 10, 'arm-h3': -10, 'arm-v2': -8, 'arm-h2': 8}])
def delfin():
    s = 1.42; X = lambda x, y: (460 + (x - 345) * s, 512 + (y - 255) * s)
    D = {'fena-bort': d(340, 425, (320, 375), X(250, 312), s * .85, vrid=6), 'stjart': d(540, 395, (467, 400), X(553, 273), s), 'kropp': d(310, 225, (310, 225), X(305, 220), s), 'fena': d(155, 415, (140, 365), X(318, 288), s * .95)}
    return D, dict(lager=list(D), kant=3.6, sjalvkant={'kropp': ['stjart', 'fena-bort'], 'stjart': ['kropp'], 'fena': ['kropp', 'fena-bort'], 'fena-bort': ['kropp']}, tona={'fena': [.13, .32]},
        ansikte=dict(pa='kropp', oga=[.185, .65, .024], kind=[.235, .79, .03], mun=[.085, .82, .08]), poser=[{}, {'stjart': 9, 'fena': -16, 'fena-bort': -12}, {'stjart': -11, 'fena': 14, 'fena-bort': 10, 'bl': 0}])
def ark(namn):
    """arket som sparas som dockark.png: små lagningar innan bitarna klipps"""
    J = np.asarray(Image.open(H / namn / 'original/ark-v1.jpeg').convert('RGB')).copy(); b = J[4, 4]
    if namn == 'delfin': J[round(255 * Q):round(305 * Q), round(568 * Q):] = b          # den smala stjälken: stjärtfenan har en egen
    if namn == 'skoldpadda':          # svansen ur variant B, munstrecket bort
        B = np.asarray(Image.open(H / namn / 'original/ark-v2.jpeg').convert('RGB')); r = np.s_[round(365 * Q):round(425 * Q), round(485 * Q):round(655 * Q)]; J[r] = B[r]
        y0, y1, x0, x1 = (round(v * Q) for v in (163, 180, 66, 92)); bit = J[y0:y1, x0:x1].astype(float); ljus = np.array([176, 178, 114.]); m = np.median(J[round(120 * Q):round(150 * Q), round(80 * Q):round(140 * Q)].reshape(-1, 3), 0); mork = np.linalg.norm(bit - m, axis=2) > 22
        _, (yy, xx) = nd.distance_transform_edt(nd.binary_dilation(mork, iterations=5), return_indices=True); J[y0:y1, x0:x1] = bit[yy, xx]
    Image.fromarray(J).save(H / namn / 'dockark.png'); return J
def etiketter(J, antal):
    """de största bitarna var för sig (djur_lager.bitar slår ihop bitar som ligger tätt)"""
    J = J.astype(int); b = J[4, 4]; f = (J.min(2) < 225) & (np.abs(J - b).max(2) > 34); f = nd.binary_opening(f, iterations=4); lab, n = nd.label(f); stl = nd.sum(f, lab, range(1, n + 1)); ut = []
    for i in 1 + np.argsort(-stl)[:antal]:
        r = tuple(slice(max(q.start - 8, 0), q.stop + 8) for q in nd.find_objects(lab == i)[0]); m = nd.binary_fill_holes(nd.binary_closing(np.pad(lab[r] == i, 6), iterations=4))[6:-6, 6:-6]; ut.append((r, m, stl[i - 1]))
    return ut, sorted(stl)[-antal - 1] if n > antal else 0
def bygg(namn):
    J = ark(namn).astype(int); D, S = globals()[namn](); kant = S.pop('kant'); hh, ww = J.shape[:2]
    bitar = {}
    for k, q in D.items(): bitar.setdefault(q.get('bit', k), q['mitt'])
    E, nasta = etiketter(J, len(bitar)); assert len(E) == len(bitar), len(E); ruta, bild = {}, {}; print(namn, 'minsta biten', round(min(e[2] for e in E)), 'px, nästa', round(nasta))
    mitt = [((r[1].start + r[1].stop) / 2 / Q, (r[0].start + r[0].stop) / 2 / Q) for r, _, _ in E]; tagna = set()
    for k, (x, y) in bitar.items():
        i = min(range(len(E)), key=lambda i: (mitt[i][0] - x) ** 2 + (mitt[i][1] - y) ** 2); assert i not in tagna, k; tagna.add(i); r, m, _ = E[i]; ys, xs = np.nonzero(m); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        ruta[k] = (slice(r[0].start + y0, r[0].start + y1), slice(r[1].start + x0, r[1].start + x1)); bild[k] = Image.fromarray(np.dstack([J[ruta[k]], m[y0:y1, x0:x1] * 255]).astype(np.uint8))
    delar = {}
    for k, q in D.items():
        r = ruta[q.get('bit', k)]; h, w = r[0].stop - r[0].start, r[1].stop - r[1].start; e = {'bit': q.get('bit', k), 'hojd': round(h / Q * q['s'], 1), 'fast': [round((q['rot'][0] * Q - r[1].start) / w, 4), round((q['rot'][1] * Q - r[0].start) / h, 4)], 'plats': [round(v, 1) for v in q['till']]}
        delar[k] = e | {v: q[v] for v in ('vrid', 'mork') if v in q}
    S = {'ark': 'dockark.png', 'bitar': {k: [x * Q / ww, y * Q / hh] for k, (x, y) in bitar.items()}, 'delar': delar, **S}; json.dump(S, open(H / namn / 'lager-spec.json', 'w'), indent=1, ensure_ascii=False)
    DL.KANT = kant; DL.SKUGGA = [7, 3, 6, 0 if namn == 'delfin' else .35]; DL.bitar = lambda *a: bild; DL.bygg(H / namn, namn)
    if namn == 'delfin':          # kroppens bakkant tonas över stjärtfenans skaft, så att skarven inte syns
        f = H / namn / 'cut/delfin-kropp.png'; a = np.asarray(Image.open(f)).copy(); x1 = np.nonzero((a[..., 3] > 128).any(0))[0].max(); t = np.clip((x1 - 3 - np.arange(1024)) / 26, 0, 1); a[..., 3] = (a[..., 3] * (t * t * (3 - 2 * t))).astype(np.uint8); Image.fromarray(a).save(f, optimize=True)
    s = DL.Docka(H / namn, namn); b = Image.new('RGB', (1024 * 3, 1024), '#9fe3e6')
    for i, p in enumerate(S['poser']): v = s.rita(p); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=90)
if __name__ == '__main__': [bygg(n) for n in sys.argv[1:] or ('krabba', 'skoldpadda', 'blackfisk', 'delfin')]
