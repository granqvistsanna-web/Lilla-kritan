#!/usr/bin/env python3
"""Mäter v2-bilderna till Gissa ljudet i fframes: data/<sak>.json med delarna (lager, vridpunkter, ögon) och barnteckningens
streck, spårade ur bilden själv (teckningen är bilden): för varje del dess synliga yta (delen minus det som ligger över), en
kontur i en mörk ton av delens färg, en sicksackfyllning i delens färg klippt i ytan, och inre färgfläckar (kons fläckar, mulen,
fönstren) som egna fyllningar. Sist ögonen som små prickar.

  python3 prep.py            # alla saker
  python3 prep.py ko bil     # bara några

Koordinaterna är bildens egna px (delarna delar samma duk). Rust (src/lib.rs) skalar duken in i bild.
"""
import json, sys, colorsys
from pathlib import Path
import cv2
import numpy as np

ROT = Path(__file__).resolve().parents[5]
REK = ROT / 'assets/rekvisita'
UT = Path(__file__).parent / 'data'

def rig(mapp, n, riktning=-1, liv=None):
    """en djur_rund-rigg (<n>-fyra): lagren ur <n>-rigg.json, ögon, mun och kinder i kod"""
    j = json.load(open(REK / mapp / f'{n}-rigg.json'))
    delar = []
    for l in j['lager']:
        if l == 'body': delar.append({'fil': f'{mapp}/cut/{n}-body.png', 'roll': 'kropp'})
        else:
            d = j['delar'][l]; roll = {'ben-1': 'ben-a', 'ben-4': 'ben-a', 'ben-2': 'ben-b', 'ben-3': 'ben-b'}.get(l, l.split('-')[0])
            if n == 'hona': roll = {'ben-1': 'ben-a', 'ben-2': 'ben-b'}.get(l, roll)
            delar.append({'fil': f'{mapp}/{d["fil"]}', 'roll': roll, 'vrid': d['vridpunkt']})
    return dict(delar=delar, ogon=j.get('oga') or [], mun=j.get('mun'), kinder=j.get('kinder') or [], kind_farg=j.get('kind_farg'), riktning=riktning)

SAKER = {
    'ko': rig('ko-fyra', 'ko'), 'gris': rig('gris-fyra', 'gris'), 'hast': rig('hast-fyra', 'hast'), 'hona': rig('hona-fyra', 'hona'),
    'katt': rig('katt-fyra', 'katt'), 'hund': rig('hund-fyra', 'hund'), 'mus': rig('mus-fyra', 'mus'),
    'far': rig('lamm-fyra', 'lamm'),   # Sanna 2026-12-18: "update sheep", den riggade v2-ullen i stället för far-vitt
    # grodan tittar åt vänster; ögat i kod på ögonbulan (groda-abc.md)
    'groda': dict(delar=[{'fil': f'groda-abc/cut/groda-{p}.png', 'roll': r} for p, r in [('body', 'kropp'), ('lar', 'detalj'), ('fot', 'detalj'), ('fram', 'detalj')]],
                  ogon=[[275, 92, 16]], riktning=-1),
    'traktor': dict(delar=[{'fil': 'traktor-gron-v2/cut/traktor-bak.png', 'roll': 'kropp'}, {'fil': 'traktor-gron-v2/cut/traktor-fram.png', 'roll': 'kropp'},
                           {'fil': 'traktor-gron-v2/cut/hjul-bak.png', 'roll': 'hjul', 'vrid': [291, 690], 'r': 186},
                           {'fil': 'traktor-gron-v2/cut/hjul-fram.png', 'roll': 'hjul', 'vrid': [801, 754], 'r': 119}], riktning=1),
    'bil': dict(delar=[{'fil': 'bil-rod/cut/bil-rod.png', 'roll': 'kropp'}, {'fil': 'bil-rod/cut/bil-rod-bakhjul.png', 'roll': 'hjul', 'vrid': [282, 725], 'r': 109},
                       {'fil': 'bil-rod/cut/bil-rod-framhjul.png', 'roll': 'hjul', 'vrid': [744, 726], 'r': 109}], riktning=1),
    # bussens hjul är målade: de rullar som en cirkel ur bilden (klipp), mätta 2026-12-18
    'buss': dict(delar=[{'fil': 'buss-rod/cut/buss-rod-v3.png', 'roll': 'kropp'}], hjulklipp=[[368, 691, 142], [1075, 691, 142]], riktning=1),
    # cykeln: bakhjulet i egen bild, framhjulet samma bild flyttad till främre navet; hjulen under ramen
    # Sannas Flow-bilder 2026-12-18 (Nano Banana 2.1): ögon i kod, mätta i bilden; tågets målade hjul rullar som cirklar ur bilden
    # kluster=5: fem färggrupper i stället för tre, så att basfyllningen blir största gruppens färg och resten egna fläckar
    'anka': dict(delar=[{'fil': 'anka-v2/cut/anka-v2.png', 'roll': 'kropp'}], ogon=[[590, 140, 13]], riktning=1),
    'bi': dict(delar=[{'fil': 'bi-v2/cut/bi-v2.png', 'roll': 'kropp'}], ogon=[[585, 420, 15]], ogonvita=True, kluster=5, bas=[237, 173, 75], riktning=1),   # bas: biet har mer brunt än orange, men fylls orange och får ränderna som fläckar
    'tag': dict(delar=[{'fil': 'tag-v2/cut/tag-v2.png', 'roll': 'kropp'}], hjulklipp=[[227, 493, 112], [479, 492, 112], [722, 492, 110]], kluster=5, riktning=1),
    'cykel': dict(delar=[{'fil': 'cykel-v2/cut/cykel-v2-hjul.png', 'roll': 'hjul', 'vrid': [237, 675], 'r': 168},
                         {'fil': 'cykel-v2/cut/cykel-v2-hjul.png', 'roll': 'hjul', 'vrid': [785, 675], 'dx': 548, 'r': 168},
                         {'fil': 'cykel-v2/cut/cykel-v2.png', 'roll': 'kropp'}], riktning=1),
    # planet: propellern i kod (flygplan-oppet.md: navet i (2045, 925))
    'flygplan': dict(delar=[{'fil': 'flygplan-oppet/cut/flygplan-oppet.png', 'roll': 'kropp'}], propeller=[2045, 925, 150], riktning=1),
}
ORDNING = ['kropp', 'ben-a', 'ben-b', 'svans', 'vinge', 'detalj', 'ora', 'huvud', 'hjul']

def las(fil, dx=0):
    im = cv2.imread(str(REK / fil), cv2.IMREAD_UNCHANGED)
    if dx: im = np.roll(im, dx, axis=1)
    return im

def bana(kontur, steg=12., sig=1.5):
    """en sluten kontur som jämna punkter, slätad, skriven som Catmull-Rom i kubiska bitar"""
    p = kontur.reshape(-1, 2).astype(float)
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(np.r_[p, p[:1]], axis=0).T))]
    n = max(8, int(d[-1] / steg))
    s = np.linspace(0, d[-1], n, endpoint=False)
    q = np.c_[np.interp(s, d, np.r_[p[:, 0], p[0, 0]]), np.interp(s, d, np.r_[p[:, 1], p[0, 1]])]
    k = np.exp(-np.arange(-4, 5) ** 2 / (2 * sig * sig)); k /= k.sum()
    q = np.c_[[np.convolve(np.r_[q[-4:, i], q[:, i], q[:4, i]], k, 'valid') for i in range(2)]].T
    m = len(q); P = lambda i: q[i % m]
    out = f'M{q[0][0]:.1f} {q[0][1]:.1f}'
    for i in range(m):
        p0, p1, p2, p3 = P(i - 1), P(i), P(i + 1), P(i + 2)
        a, b = p1 + (p2 - p0) / 6, p2 - (p3 - p1) / 6
        out += f' C{a[0]:.1f} {a[1]:.1f} {b[0]:.1f} {b[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}'
    return out + 'Z', d[-1]

def sick(mask, steg):
    """sicksack över ytans ruta, längs den längsta sidan (som sick() i gissa.js)"""
    ys, xs = np.nonzero(mask); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    if x1 - x0 >= y1 - y0:
        pts = [(x, y1 if i % 2 else y0) for i, x in enumerate(np.arange(x0, x1 + steg, steg / 2))]
    else:
        pts = [(x1 if i % 2 else x0, y) for i, y in enumerate(np.arange(y0, y1 + steg, steg / 2))]
    d = 'M' + ' L'.join(f'{x:.0f} {y:.0f}' for x, y in pts)
    return d, len(pts) * max(x1 - x0, y1 - y0)

def storsta(mask):
    c, _ = cv2.findContours(mask.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    return max(c, key=cv2.contourArea) if c else None

def hex_(c): return '#%02X%02X%02X' % tuple(int(v) for v in c)
def mork(c):
    """linjeFarg: samma ton, ljushet 30 % (gult blir mörkt orangebrunt)"""
    h, l, s = colorsys.rgb_to_hls(*(np.array(c) / 255))
    if l > 0.85 and s < 0.25: return '#6E6A66'   # vitt (ullen): grå kant
    r, g, b = colorsys.hls_to_rgb(h if not (0.1 < h < 0.18) else 0.08, 0.3, min(1, s * 1.1 + 0.1))
    return hex_((r * 255, g * 255, b * 255))

def gor(namn, s):
    lager = [las(d['fil'], d.get('dx', 0)) for d in s['delar']]
    H, W = lager[0].shape[:2]
    alfa = [(l[..., 3] > 128) for l in lager]
    allt = np.any(alfa, axis=0)
    ys, xs = np.nonzero(allt); bbox = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
    hojd = bbox[3] - bbox[1]
    krymp = max(6, int(0.018 * hojd))   # linjen innanför den vita kanten: mät kantens bredd (ringar inåt tills de inte är vita)
    k0 = next(i for i, d in enumerate(s['delar']) if d['roll'] == 'kropp')
    a0, g0 = alfa[k0].astype(np.uint8), lager[k0][..., :3].min(axis=2)
    ek = lambda r: cv2.erode(a0, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1,) * 2))
    for r in range(2, 60, 2):
        ring = (ek(r) > 0) & ~(ek(r + 2) > 0)
        if ring.any() and np.median(g0[ring]) < 225: krymp = max(krymp, r + 5); break
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * krymp + 1,) * 2)
    streck, B = [], 0.022 * hojd      # B: linjens bredd i bildens px (ca 2 % av höjden)
    # ytterkonturen först, i ett drag, i en mörk ton av huvudfärgen
    inne = cv2.erode(allt.astype(np.uint8), ker)
    ik = next(i for i, d in enumerate(s['delar']) if d['roll'] == 'kropp')
    rgb_alla = lager[ik][..., 2::-1][cv2.erode(alfa[ik].astype(np.uint8), ker) > 0]
    huvudfarg = np.median(rgb_alla, axis=0)
    d, L = bana(storsta(inne)); streck.append(dict(d=d, farg=mork(huvudfarg), bredd=B, vikt=L, klipp=None))
    ytor = []
    for i, (d0, l, a) in enumerate(zip(s['delar'], lager, alfa)):
        over = np.any(alfa[i + 1:], axis=0) if i + 1 < len(alfa) else np.zeros_like(a)
        syns = cv2.erode((a & ~over).astype(np.uint8), ker) > 0
        if syns.sum() < 0.004 * allt.sum(): continue
        ytor.append((ORDNING.index(d0['roll']), i, syns, l[..., 2::-1]))
    for _, i, syns, rgb in sorted(ytor, key=lambda x: (x[0], x[1])):
        px = rgb[syns].astype(np.float32)
        lab = cv2.cvtColor(px.reshape(-1, 1, 3).astype(np.uint8), cv2.COLOR_RGB2LAB).reshape(-1, 3).astype(np.float32)
        k = s.get('kluster', 3) if len(px) > 3000 else 1   # kluster=5: en bild i en enda del (biet, tåget), annars blandas färgerna
        _, lbl, _ = cv2.kmeans(lab, k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 3, cv2.KMEANS_PP_CENTERS) if k > 1 else (0, np.zeros((len(px), 1), np.int32), 0)
        lbl = lbl.ravel(); huvud = np.bincount(lbl).argmax()
        if s.get('bas') and k > 1:   # bas=[r, g, b]: basfyllningen är gruppen närmast den färgen i stället för den största
            huvud = int(np.argmin([np.linalg.norm(np.median(px[lbl == c], axis=0) - s['bas']) if (lbl == c).any() else 1e9 for c in range(k)]))
        farg = np.median(px[lbl == huvud], axis=0)
        kon = storsta(syns)
        if kon is None: continue
        dk, Lk = bana(kon)
        if i > 0 or len(ytor) > 1: streck.append(dict(d=dk, farg=mork(farg), bredd=B * 0.85, vikt=Lk, klipp=None))
        dz, Lz = sick(syns, 1.6 * B)
        streck.append(dict(d=dz, farg=hex_(farg), bredd=2.2 * B, vikt=0.35 * Lk, klipp=dk))
        # inre färgfläckar: andra klustret, sammanhängande, minst 1,2 % av ytan (högst 5)
        karta = np.full(syns.shape, -1); karta[syns] = lbl
        flackar = []
        for c in range(k):
            if c == huvud: continue
            m = (karta == c).astype(np.uint8)
            m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
            n, lb, st, _ = cv2.connectedComponentsWithStats(m)
            for j in range(1, n):
                if st[j, 4] > 0.005 * syns.sum() and (np.median(rgb[lb == j], axis=0).min() < 228 or farg.min() > 228): flackar.append((st[j, 4], lb == j, np.median(rgb[lb == j], axis=0)))
        for _, m, f in sorted(flackar, key=lambda x: -x[0])[:6]:
            kf = storsta(m); df, Lf = bana(kf, steg=8, sig=1.0)
            dz, _ = sick(m, 1.4 * B)
            streck.append(dict(d=dz, farg=hex_(f), bredd=1.9 * B, vikt=0.5 * Lf, klipp=df))
    for x, y, r in s.get('ogon', []):   # ögonen: små spiraler, sist
        t = np.linspace(0, 2.6 * 2 * np.pi, 40); rr = r * (0.1 + 0.9 * t / t[-1])
        streck.append(dict(d='M' + ' L'.join(f'{x + a * np.cos(b):.1f} {y + a * np.sin(b):.1f}' for a, b in zip(rr, t)),
                           farg='#2A2421', bredd=B * 0.8, vikt=60, klipp=None))
    ut = dict(storlek=[W, H], bbox=bbox, streck=streck,
              delar=[{**{k: v for k, v in d.items() if k != 'dx'}, 'fil': f'assets/rekvisita/{d["fil"]}', 'dx': d.get('dx', 0)} for d in s['delar']],
              **{k: s[k] for k in ['ogon', 'ogonvita', 'mun', 'kinder', 'kind_farg', 'riktning', 'hjulklipp', 'propeller'] if s.get(k) is not None})
    json.dump(ut, open(UT / f'{namn}.json', 'w'), ensure_ascii=False)
    print(f'{namn}: {len(streck)} streck, duk {W}×{H}, höjd {hojd}')

if __name__ == '__main__':
    UT.mkdir(exist_ok=True)
    for n in sys.argv[1:] or SAKER: gor(n, SAKER[n])
