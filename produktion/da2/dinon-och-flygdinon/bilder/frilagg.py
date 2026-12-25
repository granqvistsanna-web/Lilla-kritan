#!/usr/bin/env python3
"""Frilägger Flow-bilderna (vit botten -> alfa): äggen, sandkullen med boet, sandryggen och Utsiktsstenen. python3 bilder/frilagg.py
fri() är avsnitt 3:s (dinon-gommer-sig/bilder/frilagg.py): bara vitt som hänger ihop med bildens kant blir genomskinligt. matt.json får måtten i bildpunkter."""
import cv2, numpy as np, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def fri(fil, skala=1.5, hal=0):   # hal: vita hål större än så många bildpunkter tas också bort (mellan palmbladen), inte bara vitt som når bildens kant
    a = cv2.imread(f'original/{fil}').astype(np.float32); a = cv2.resize(a, None, fx=skala, fy=skala, interpolation=cv2.INTER_CUBIC).clip(0, 255)
    vit = (a.min(2) > 226).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(vit); kant = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]) | ({i for i in range(1, n) if st[i][4] > hal} if hal else set()); kant.discard(0)
    inne = cv2.erode(1 - np.isin(lab, list(kant)).astype(np.uint8), np.ones((3, 3), np.uint8)); al = cv2.GaussianBlur(inne.astype(np.float32), (0, 0), 1.1)
    karna = cv2.erode(inne, np.ones((7, 7), np.uint8)); vikt = cv2.GaussianBlur(karna.astype(np.float32), (0, 0), 5) + 1e-4   # vitt som blandats in i kanten: färgen hämtas inifrån
    inifran = cv2.GaussianBlur(a * karna[..., None], (0, 0), 5) / vikt[..., None]; band = ((inne == 1) & (karna == 0) & (a.min(2) > 150)) | (inne == 0)
    a[band] = inifran[band] * 0.82
    return np.dstack([a.clip(0, 255), al * 255]).astype(np.uint8)
def klipp(b, m=6): ys, xs = np.nonzero(b[..., 3] > 40); return b[max(0, ys.min() - m):ys.max() + m, max(0, xs.min() - m):xs.max() + m]
ut = {}
k = cv2.imread('tuva.png', -1); ut['tuva'] = [k.shape[1], k.shape[0]]   # grästuvan görs av tuva.py
k = klipp(fri('sten.jpg')); cv2.imwrite('sten.png', k); ut['sten'] = [k.shape[1], k.shape[0]]
# ---- manus 2 (boet): de tre äggen, sandkullen med boet och boets främre kant som eget kort (äggen ligger mellan kullen och den) ----
b = fri('agg.jpg', 1.0); n, lab, st, c = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8))
stora = sorted([i for i in range(1, n) if st[i][4] > 20000], key=lambda i: c[i][0]); assert len(stora) == 3, len(stora)
for j, i in enumerate(stora):
    k = b.copy(); k[lab != i] = 0; k = klipp(k); cv2.imwrite(f'agg{j+1}.png', k); ut[f'agg{j+1}'] = [k.shape[1], k.shape[0]]
# nederkanten: den raka mörka linjen tas bort och sanden tunnas ut med ojämn kant, så att den går över i sanden på marken (sandmark.png) och gräset. skona: kolumner med ormbunkar och småsten
def tunna(b, topp, djup, slut, skona=None):   # slut: under den raden är linjen, där blir allt genomskinligt
    h, w = b.shape[:2]; rng = np.random.default_rng(5); yy = np.mgrid[0:h, 0:w][0].astype(np.float32)
    def brus(sx, sy): n = cv2.GaussianBlur(rng.random((h, w)).astype(np.float32), (0, 0), sigmaX=sx, sigmaY=sy); return (n - n.mean()) / n.std()
    m = 1 / (1 + np.exp((yy - topp - djup * 0.5 - 0.22 * djup * brus(60, 1.5) * 1.0 - 0.3 * djup * brus(7, 2)) / (0.09 * djup)))
    m *= 1 / (1 + np.exp(np.clip((yy - slut) / 3, -50, 50)))
    if skona is not None: m = 1 - (1 - m) * cv2.GaussianBlur((~skona).astype(np.float32), (0, 0), 3)
    b[..., 3] = (b[..., 3] * m).astype(np.uint8); return b
# sandkjolen: bilden får mer sand nedåt och åt sidorna, i samma krita (färgen ur sanden närmast ovanför), med ojämn kant som tunnas ut i gräset. hel = bilden före tunna(), så att det inte blir hål i övergången
# Sanna 25/12: "make sand around the hills more sand colored, organic shapes": ljus sandfärg (SAND) i stället för kullens bruna skuggfärg, kanten i rundade tungor av olika storlek och lösa sandfläckar i gräset (flackar)
SAND = np.array((118, 203, 245), np.float32)
def brusf(rng, H, W, sx, sy): n = cv2.GaussianBlur(cv2.resize(rng.random((H // 4 + 1, W // 4 + 1)).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR) if min(sx, sy) >= 9 else rng.random((H, W)).astype(np.float32), (0, 0), sigmaX=sx, sigmaY=sy); return (n - n.mean()) / n.std()
def sandton(rng, H, W, bas): return np.clip(bas * (1 + 0.02 * brusf(rng, H, W, 50, 24) + 0.022 * np.clip(brusf(rng, H, W, 9, 2.6), -0.5, 2) + 0.012 * brusf(rng, H, W, 1.4, 1.2))[..., None], 0, 255)
def kritkant(rng, H, W, d): return 1 / (1 + np.exp(np.clip(-(d + 5 * brusf(rng, H, W, 3, 2.4) + 3.5 * brusf(rng, H, W, 1.3, 1.3)) / 2.6, -50, 50)))   # d = pixlar innanför kanten: kornig krita, inte en suddig ton
def kjol(b, hel, y0, sida, ner, tjock, fro=8):
    h, w = b.shape[:2]; H, W = h + ner, w + 2 * sida; rng = np.random.default_rng(fro); ram = lambda m: cv2.copyMakeBorder(m, 0, ner, sida, sida, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
    P = hel[y0 - 130:y0 - 40].astype(np.float32); v = (P[..., 3] > 250) & (P[..., 2] > 185) & (P[..., 0] < P[..., 2] * 0.6) & (P[..., 2] - P[..., 1] > 22)   # bara sand, inte konturen eller ormbunkarna
    rad = np.array([np.median(P[:, x][v[:, x]][:, :3], 0) if v[:, x].sum() > 30 else [np.nan] * 3 for x in range(w)], np.float32); ok = np.nonzero(~np.isnan(rad[:, 0]))[0]; ok = ok[(ok > ok[0] + 60) & (ok < ok[-1] - 20)]
    rad = np.stack([np.interp(np.arange(-sida, w + sida), ok, rad[ok, c]) for c in range(3)], 1); rad = cv2.GaussianBlur(rad[None], (0, 0), 70)[0]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); xv = xx + 0.16 * tjock * brusf(rng, H, W, 0.22 * tjock, 0.16 * tjock); yv = yy + 0.07 * tjock * brusf(rng, H, W, 0.22 * tjock, 0.16 * tjock); u = np.clip(1 - np.abs(xv - W / 2) / (W / 2 - 40), 0, 1)
    # tungor: en rad rundade bågar av olika bredd och längd, varannan utåt
    X = np.arange(W, dtype=np.float32); t = np.full(W, 0.42, np.float32); x = -60.0
    while x < W + 200: L = tjock * rng.uniform(1.3, 3.6); D = rng.uniform(0.25, 0.62); m = np.abs(X - x) < L / 2; t[m] = np.maximum(t[m], 0.42 + D * np.sqrt(1 - ((X[m] - x) / (L / 2)) ** 2)); x += L * rng.uniform(0.65, 1.15)
    t = cv2.GaussianBlur(t[None], (0, 0), 0.19 * tjock)[0][np.clip(xv, 0, W - 1).astype(int)]; e = np.sqrt(np.clip(u / 0.16, 0, 1)); mitt = y0 + 0.16 * tjock
    d = np.minimum(mitt + tjock * t * e - yv, yv - (mitt - 0.5 * tjock * e)); d[u <= 0] = -99; under = (ram(hel)[..., 3] > 200) & (yy > y0 - 170); d = np.where(under & (yy < mitt), 99, d); a = kritkant(rng, H, W, d)
    s = np.clip((yy - (y0 - 60)) / (0.55 * tjock), 0, 1)[..., None]; s = np.where((ram(hel)[..., 3] > 200)[..., None], s, 1); ut_ = sandton(rng, H, W, rad[None] * (1 - s) + SAND * s) * (1 - 0.10 * np.exp(-np.clip(d, 0, 99) / 7))[..., None]
    A = ram(b).astype(np.float32); oa = A[..., 3:] / 255; na = a[..., None]; aa = oa + na * (1 - oa)
    return np.dstack([(A[..., :3] * oa + ut_ * na * (1 - oa)) / np.maximum(aa, 1e-4), aa * 255]).clip(0, 255).astype(np.uint8)
# lösa sandfläckar i gräset strax utanför kanten: (x, y) som andel av bredden och pixlar från nederkanten, halva bredden
def flackar(k, F, fro=5):
    H, W = k.shape[:2]; rng = np.random.default_rng(fro); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); d = np.full((H, W), -99, np.float32); r0 = max(f[2] for f in F); xv = xx + 0.2 * r0 * brusf(rng, H, W, 0.3 * r0, 0.16 * r0); yv = yy + 0.05 * r0 * brusf(rng, H, W, 0.3 * r0, 0.16 * r0)
    for x, y, r in F: d = np.maximum(d, (1 - np.hypot((xv - x * W) / r, (yv - (H - y)) / (0.24 * r))) * 0.24 * r)
    a = kritkant(rng, H, W, d)[..., None]; A = k.astype(np.float32); oa = A[..., 3:] / 255; aa = oa + a * (1 - oa); return np.dstack([(A[..., :3] * oa + sandton(rng, H, W, SAND) * a * (1 - oa)) / np.maximum(aa, 1e-4), aa * 255]).clip(0, 255).astype(np.uint8)
# foten (Sanna 25/12: "add some crayon strokes, grass and details to make bottom of sand hills more integrated"): kritstreck i sanden, gröna streck som går in över sandens kant, grästuvor med mörk kontur, småsten och ormbunkar ur kullens egen bild
# sm = tuvornas skala, tomt = [(från, till)] där inget ska stå (foten där figurerna går och första tuvan)
def pynta(k, sten, orm, sm, antal, tomt=(), fro=3):
    H, W = k.shape[:2]; rng = np.random.default_rng(fro); korn = cv2.GaussianBlur(rng.random((H, W)).astype(np.float32), (0, 0), 1.1); korn = (korn - korn.mean()) / korn.std(); K = k.astype(np.float32); K[..., :3] *= K[..., 3:] / 255   # premultiplicerad
    al = k[..., 3] > 120; nere = np.array([H - 1 - int(np.argmax(al[::-1, x])) if al[:, x].any() else 0 for x in range(W)], np.float32); nere = cv2.GaussianBlur(nere[None], (0, 0), 14)[0]; nere[nere < 0.8 * H] = 0; fri_ = lambda x: 60 < x < W - 60 and nere[int(x)] > 0 and not any(p <= x <= q for p, q in tomt)
    def lagg(M, farg, op=1.0, kant=1.6):
        r, c = np.flatnonzero(M.any(1)), np.flatnonzero(M.any(0))
        if not len(r): return
        S = np.s_[r[0]:r[-1] + 1, c[0]:c[-1] + 1]; R = K[S]; a = (M[S] / 255 * op * np.clip(1.15 - 0.55 * np.clip(korn[S] - kant + 1.2, 0, 1), 0, 1))[..., None]; R[..., :3] = R[..., :3] * (1 - a) + np.array(farg, np.float32) * a; R[..., 3:] = R[..., 3:] * (1 - a) + 255 * a
    def streck(ps, b0, b1): M = np.zeros((H, W), np.uint8); n = len(ps); [cv2.line(M, tuple(np.int32(np.array(ps[i]) * 16)), tuple(np.int32(np.array(ps[i + 1]) * 16)), 255, max(1, int(round(b0 + (b1 - b0) * i / (n - 1)))), cv2.LINE_AA, 4) for i in range(n - 1)]; return M
    def bage(x, y, dx, dy, boj, n=9): return [(x + dx * u + boj * u * (1 - u) * 2, y + dy * u) for u in np.linspace(0, 1, n)]
    # 1. kritstreck i sanden längs foten: ljusa och mörka, lätt böjda
    for f, op in (((62, 128, 184), 0.5), ((150, 214, 250), 0.6)):
        M = np.zeros((H, W), np.uint8)
        for _ in range(int(antal * 2.6)):
            x = rng.uniform(0.06, 0.92) * W
            if nere[int(x)] > 0: L = sm * rng.uniform(50, 150); M = np.maximum(M, streck([(x + L * u, nere[int(x)] - sm * rng.uniform(35, 45) * 1.0 - _y - sm * 9 * np.sin(np.pi * u)) for _y in [sm * rng.uniform(0, 75)] for u in np.linspace(0, 1, 7)], sm * 5, sm * 2))
        lagg(M * (k[..., 3] > 200), f, op, 0.6)
    # 2. gröna kritstreck i markens färger över sandens kant
    for f in ((92, 158, 126), (112, 182, 156), (74, 138, 104)):
        M = np.zeros((H, W), np.uint8)
        for _ in range(int(antal * 3.5)):
            x = rng.uniform(0.02, 0.98) * W
            if 0 < x < W and nere[int(x)] > 0: y = nere[int(x)] - sm * rng.uniform(-6, 26); M = np.maximum(M, streck(bage(x, min(y, H - 6), sm * rng.uniform(-14, 14), -sm * rng.uniform(18, 46), sm * rng.uniform(-8, 8)), sm * 6, sm * 2))
        lagg(M, f, 0.85, 0.9)
    # 3. saker i foten, bakifrån och framåt
    def lapp(b, x, y, skala, spegla):
        b = b[:, ::-1] if spegla else b; b = cv2.resize(b, None, fx=skala, fy=skala, interpolation=cv2.INTER_AREA).astype(np.float32); h, w = b.shape[:2]; X, Y = int(x - w / 2), int(y - h)
        if X < 0 or Y < 0 or X + w > W or Y + h > H: return
        a = b[..., 3:] / 255; R = K[Y:Y + h, X:X + w]; R[..., :3] = R[..., :3] * (1 - a) + b[..., :3] * a; R[..., 3:] = R[..., 3:] * (1 - a) + 255 * a
    def tuva(x, y, st):
        n = int(rng.integers(7, 12)); S = [(x + sm * st * 6.5 * (i - n / 2 + rng.uniform(-.4, .4)), (i - n / 2) / n) for i in range(n)]; rng.shuffle(S)
        for X, u in S: P = bage(X, y - sm * abs(u) * 6, sm * st * (u * 62 + rng.uniform(-8, 8)), -sm * st * rng.uniform(48, 92) * (1 - 0.55 * abs(u)), sm * st * u * -16); lagg(streck(P, sm * st * 12, sm * st * 5), (44, 92, 52)); lagg(streck(P[:-1], sm * st * 6.5, sm * st * 1.6), [(88, 158, 108), (104, 186, 140), (78, 142, 92)][int(rng.integers(3))], 1, 2.2)
    G = []; x = 0.03 * W
    while x < 0.97 * W:   # grupper med luft emellan, inte en jämn rad
        for _ in range(int(rng.integers(1, 4))): G.append((x + sm * rng.uniform(-95, 95), sm * rng.uniform(-4, 44), 'tuva' if rng.random() < 0.72 else 'sten'))
        x += W / antal * rng.uniform(0.6, 1.5)
    G += [(q * W, sm * 34, 'orm') for q in orm[1]]
    for X, upp, typ in sorted(G, key=lambda g: -g[1]):
        if not fri_(X): continue
        y = min(nere[int(X)] - upp, H - 5)
        if typ == 'tuva': tuva(X, y, rng.uniform(0.75, 1.25))
        elif typ == 'sten': lapp(sten[int(rng.integers(len(sten)))], X, y, sm * rng.uniform(0.7, 1.15), rng.random() < 0.5)
        else: lapp(orm[0], X, y, sm * rng.uniform(0.62, 0.8), rng.random() < 0.5); tuva(X + sm * 34, y + sm * 6, 0.8)
    a = K[..., 3:] / 255; return np.dstack([K[..., :3] / np.maximum(a, 1e-3), K[..., 3:]]).clip(0, 255).astype(np.uint8)
b = fri('kulle-grop.jpg', 1.0); n, lab, st, _ = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8)); STEN = []
for i in range(1, n):
    if 1200 < st[i][4] < 20000: q = b.copy(); q[lab != i] = 0; STEN.append(klipp(q, 2))
q = b[945:1300, 2380:2640].copy(); gron = cv2.morphologyEx((q[..., 1].astype(int) > q[..., 2].astype(int) + 6).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); q[..., 3] = (cv2.GaussianBlur(gron.astype(np.float32), (0, 0), 0.8) * q[..., 3]).astype(np.uint8); ORM = klipp(q, 2); print('småsten', len(STEN), 'ormbunke', ORM.shape)
ys, xs = np.nonzero(b[..., 3] > 40); x0, y0, x1, y1 = xs.min() - 6, ys.min() - 6, xs.max() + 6, ys.max() + 6; k = b[y0:y1, x0:x1]
xx = np.mgrid[0:b.shape[0], 0:b.shape[1]][1]; k = tunna(b.copy(), 1225, 105, 1338, skona=xx > 1945)[y0:y1, x0:x1]; NER, SIDA = 230, 330
k = kjol(k, b[y0:y1, x0:x1], 1300 - y0, SIDA, NER, 185); k = pynta(k, STEN, (ORM, (0.33, 0.52)), 1.0, 11, tomt=[(0, 560)]); k = flackar(k, [(0.10, 66, 130), (0.47, 44, 150), (0.60, 26, 70), (0.93, 90, 120)]); cv2.imwrite('kulle.png', k); ut['kulle'] = ut['bo-fram'] = [k.shape[1], k.shape[0]]
# boets öppning i originalets bildpunkter (mätt i ett rutnät 25/12: boet är en grop i sanden): främre läppens överkant är nedre bågen av en ellips
CX, CY, RX, RY, BOTTEN, VANSTER, HOGER = 1652, 587, 410, 113, 1240, 1236, 2068
yy, xx = np.mgrid[y0:y1 + NER, x0 - SIDA:x1 + SIDA]; lapp = CY + RY * np.sqrt(np.clip(1 - ((xx - CX) / RX) ** 2, 0, 1))
fram = ((xx > VANSTER) & (xx < HOGER) & (yy > lapp) & (yy < BOTTEN)).astype(np.float32); f = k.copy(); f[..., 3] = (f[..., 3] * cv2.GaussianBlur(fram, (0, 0), 2)).astype(np.uint8); cv2.imwrite('bo-fram.png', f)
# backens form i meter: kullens topp (sanden bredvid boet, y 575 i originalet) är 0,85 m över kortets fot. z räknas från kortets mitt, y från foten
TOPP_Y, FOT_Y, TOPP_M = 575, y1 - 6, 0.85; M = TOPP_M / (FOT_Y - TOPP_Y); mz = lambda x: round((x - (x0 + x1) / 2) * M, 3); my = lambda y: round((FOT_Y - y) * M, 3)
al = b[..., 3] > 128; prof = [[mz(x), my(int(np.argmax(al[:, x])))] for x in range(x0 + 8, 950, 24) if al[:, x].any()] + [[mz(x), my(y)] for x, y in [(993, 689), (1060, 625), (1132, 562), (1175, 523), (1242, 540)]]   # ormbunken på kanten räknas inte
json.dump({'m_per_px': M, 'hojd': round((y1 - y0 + NER) * M, 3), 'ner': round(NER * M, 4), 'profil': prof, 'bo': {'z': mz(CX), 'rx': round(RX * M, 3), 'golv': my(CY + RY - 8), 'kant': my(CY), 'vagg_z': mz(VANSTER), 'hoger_z': mz(HOGER)}}, open('kulle.json', 'w')); print(json.load(open('kulle.json')))
# sandåsen med kottepalmer långt bak (Flow, 21:9): fond bakom kullen
k = klipp(fri('sandfond.jpg', 1.0, hal=12)); fh = k.shape[0]; hel = k.copy(); k = tunna(k, fh - 100, 60, fh - 52); k = kjol(k, hel, fh - 60, 300, 130, 128, 3); k = pynta(k, STEN, (ORM, (0.1, 0.3, 0.62, 0.9)), 0.62, 20, fro=6); k = flackar(k, [(0.16, 28, 100), (0.52, 28, 110), (0.59, 20, 50), (0.86, 32, 90)], 9); cv2.imwrite('sandfond.png', k); ut['sandfond'] = [k.shape[1], k.shape[0]]; ut['sandfond_ner'] = 130
json.dump(ut, open('matt.json', 'w')); print(ut)

