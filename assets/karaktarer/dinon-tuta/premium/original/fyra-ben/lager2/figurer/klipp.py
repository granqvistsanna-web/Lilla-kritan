# Klipper DA-1-familjens egna lager (syskon-1, syskon-2, mamma) ur Flow-tagningarna i <id>/original/ och lägger dem
# i hjältens koordinater (1344×756, samma ruta som ../kropp.png). Lyft och kantrensning är samma som ../lyft.py.
#   python3 klipp.py [id ...]      klipper lagren, skriver <id>/matt.json och <id>/prov.png (stillbild med hjältens ben, omfärgade)
# VAL per figur och del: fil = tagningen, s = skala, fran = fästpunkt i tagningen, till = samma punkt i hjältens ruta.
# Huvudets fästpunkt är vridpunkten (mitt i halsstumpen vid käklinjen); stumpen under 'stump' tonas bort över 'ton' px.
import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
W, H = 1344, 756
HJ = {'BF': [532, 560], 'BB': [721, 566], 'NF': [617, 560], 'NB': [787, 560]}   # hjältens benfästen (dino-docka.js BEN)
VAL = {
 'syskon-1': dict(mork=(242, 154, 58),
    kropp=dict(fil='kropp-sanna-2.jpg', s=0.67, fran=(218, 850), till=(462, 614)),   # nr 2: rund stängd bakdel (nr 1 slutar i en svansstump)
    huvud=dict(fil='huvud-sanna-1.jpg', s=0.59, fran=(796, 498), till=318, stump=515, ton=14, pivot='hals'), fyll=70, klipp=120, kxTopp=10, topp=110,   # fyll: dalen under nackstumpen fylls (se klipp)
    svans=dict(fil='svans-sanna-1.jpg', s=0.25, fran=(110, 521), till=(818, 505), rot=196), ben=dict(BF=6, NF=2, BB=0, NB=0),   # egen svans (gul, ränder, kräm undertill; den lånade var blekgrön under)
    oga=[(590, 300, 17, 25), (760, 320, 21, 30)], mun=[(560, 415), (610, 440), (670, 420)],
    vriden=dict(fil='huvud-vriden-sanna.jpg', ned=0.0, dx=-100, oga=[(0.30, 0.40), (0.55, 0.42)], mun=[(0.13, 0.69), (0.22, 0.74), (0.32, 0.69)], nos=[(0.12, 0.60), (0.20, 0.585)])),
 'syskon-2': dict(mork=(62, 143, 176),
    kropp=dict(fil='kropp-sanna-2.jpg', s=0.84, fran=(519, 554), till=(462, 614)),   # nr 2: rund stängd bakdel (nr 1 slutar i en svansstump)
    huvud=dict(fil='huvud-sanna-2.jpg', s=0.52, fran=(862, 488), till=288, stump=514, ton=18),
    svans=dict(hj=(1.06, 0.94)), ben=dict(BF=0, NF=2, BB=-6, NB=-6),
    hals=dict(x1=574, sx=574, kx=570), halstopp=14, vridDx=-42,   # taggarna når x 568 (annars står spetsarna kvar när halsen böjs); halstopp: se klipp
    oga=[(590, 265, 18, 26), (780, 290, 22, 31)], mun=[(520, 400), (580, 425), (650, 405)], munform=(0.76, 9),
    vriden=dict(fil='huvud-vriden-sanna-1.jpg', oga=[(0.29, 0.38), (0.48, 0.38)], mun=[(0.09, 0.69), (0.18, 0.74), (0.28, 0.69)], nos=[(0.04, 0.55), (0.11, 0.52)])),   # -1: längre nos, som sidohuvudet
 'mamma': dict(mork=(138, 92, 176),
    kropp=dict(fil='kropp-hals-sanna-2.jpg', s=0.70, fran=(329, 696), till=(455, 616)),   # ny kropp med rak hals, ingen vit mage (Sanna 19/12)
    huvud=dict(fil='huvud-sanna-1.jpg', s=0.41, fran=(916, 498), till=245, stump=524, ton=18),
    svans=dict(fil='svans-sanna-2.jpg', s=0.50, fran=(470, 190), till=(885, 428), rot=520),   # lång svans ur Flow; den stora roten ligger gömd bakom kroppen
    ben=dict(BF=18, NF=20, BB=56, NB=74),
    # halsX1=600 gällde den gamla kroppen; halsremsorna når över nackens taggar och knölen mot ryggen (axeln hittas vid en tagg, så x1 blev 571 och taggarna låg kvar i luften när halsen böjdes, 19/12)
    oga=[(640, 270, 20, 29), (840, 300, 24, 34)], mun=[(480, 425), (560, 455), (660, 430)], munform=(0.66, 8),
    vriden=dict(fil='huvud-vriden-sanna.jpg', oga=[(0.30, 0.37), (0.55, 0.40)], mun=[(0.12, 0.70), (0.21, 0.75), (0.31, 0.70)], nos=[(0.06, 0.55), (0.13, 0.52)])),
}

def lyft(fil):
    a = np.asarray(Image.open(fil).convert('RGB')); ai = a.astype(int)
    m = ndimage.binary_fill_holes((ai.max(2) - ai.min(2)) > 30)
    m = ndimage.binary_opening(m, iterations=2); m = ndimage.binary_dilation(m, iterations=1)
    l, n = ndimage.label(m); m = l == (np.argmax(ndimage.sum(m, l, range(1, n + 1))) + 1)
    return a, m

def rgba(a, m):
    # ren kant utan vit bård (som ../lyft.py): alfa i kantbandet ur avståndet till papperets vita, vitt räknas bort ur färgen
    m = ndimage.binary_dilation(m, iterations=1); band = m & ~ndimage.binary_erosion(m, iterations=4)
    af = a.astype(float); vit = np.median(af[~ndimage.binary_dilation(m, iterations=6)], axis=0)
    al = np.where(m, 1.0, 0.0); al[band] = np.clip((vit.min() - af.min(2)) / 95.0, 0, 1)[band]
    al = ndimage.gaussian_filter(al, 0.35) * m
    ut = af.copy(); k = np.maximum(al, 1e-3)[..., None]
    ut[band] = np.clip((af[band] - (1 - k[band]) * vit) / k[band], 0, 255)
    return np.dstack([ut, al * 255]).astype(np.uint8)

def lagg(bild, s, fran, till):
    """skalar delen och lägger fästpunkten fran (i tagningen) på till (i hjältens ruta)"""
    sx, sy = s if isinstance(s, tuple) else (s, s)
    im = Image.fromarray(bild); b = im.resize((round(im.width * sx), round(im.height * sy)), Image.LANCZOS)
    ut = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ut.paste(b, (round(till[0] - fran[0] * sx), round(till[1] - fran[1] * sy)))
    return np.array(ut)

def farga(lager, bas, mork):
    """hjältens rosa lager i figurens färger (bara för provbilden; riggen färgar om själv): rosa -> bas, hallon -> mork, kräm står kvar"""
    a = lager[..., :3].astype(float); L = a.mean(2); sat = (a.max(2) - a.min(2)) / np.maximum(a.max(2), 1)
    w = np.clip((sat - 0.22) / 0.12, 0, 1)[..., None]
    t = np.clip((176 - L) / (176 - 125), 0, 1.5)[..., None]          # 176 = hjältens rosa, 125 = hallonröda taggar
    ny = np.array(bas) * (1 - np.minimum(t, 1)) + np.array(mork) * np.minimum(t, 1)
    ny = ny * (1 - 0.35 * np.maximum(t - 1, 0)) * np.clip(L / 176, 1, 1.12)[..., None]
    return np.dstack([np.clip(a * (1 - w) + ny * w, 0, 255), lager[..., 3]]).astype(np.uint8)

def kontur(m):
    """konvext hölje som punktlista (som HULL i dino-docka.js)"""
    from scipy.spatial import ConvexHull
    ys, xs = np.nonzero(m); p = np.stack([xs, ys], 1); return p[ConvexHull(p).vertices].tolist()

def klipp(fid):
    v = VAL[fid]; D = fid + '/'
    # kropp
    k = v['kropp']; a, m = lyft(D + 'original/' + k['fil']); kb = rgba(a, m)
    if 'skarv' in k: xx = np.arange(kb.shape[1])[None, :]; kb[..., 3] = (kb[..., 3] * np.clip((k['skarv'] + 30 - xx) / 60.0, 0, 1)).astype(np.uint8)
    kropp = lagg(kb, k['s'], k['fran'], k['till'])
    km = kropp[..., 3] > 128; Y, X = np.mgrid[:H, :W]
    h = v['huvud']; hy = h['till']; r = np.nonzero(km[hy])[0]; h = dict(h, till=(int(r.min() + r.max() - 12) // 2 + h.get('dx', 0), hy))   # vridpunkten mitt i halsen
    # huvud: stumpen (halsbiten under käken) tonas bort, huvudet läggs med vridpunkten på halsen
    a, m = lyft(D + 'original/' + h['fil']); hb = rgba(a, m).astype(float)
    yy = np.arange(hb.shape[0])[:, None]; hb[..., 3] *= np.clip((h['stump'] - yy) / h['ton'], 0, 1)
    huvud = lagg(hb.astype(np.uint8), h['s'], h['fran'], h['till'])
    # halsen: axeln = raden där ryggen tar vid (bredden hoppar); halsens kanter per rad
    rad = [(y, np.nonzero(km[y])[0]) for y in range(H) if km[y].any()]
    topp = rad[0][0]; bredd = {y: (int(x.min()), int(x.max())) for y, x in rad}
    axel = next(y for y in range(topp + 40, H) if bredd[y][1] - bredd[y - 6][1] > 30) - 6
    x1 = v.get('halsX1') or max(bredd[y][1] for y in range(topp, axel)) + 1; x0 = min(bredd[y][0] for y in range(topp, axel + 80)) - 28
    hy = h['till'][1]
    # topp (px ovanför huvudets fäste): så mycket hals ligger kvar under huvudet (syskon-1: halsens taggar fortsätter upp till huvudets)
    # klipp (px under axeln): där kroppen slutar under remsorna; längre ner = kroppens raka klippkant sticker inte fram vid bröstet när halsen böjs mycket.
    # kxTopp (px under axeln): kroppens 4 px under remsornas bakkant (kx) behålls bara nedanför, där ryggen tar vid; ovanför står annars en smal halsbit kvar
    # och syns som streck när halsen böjs (dino-docka.js klipper bort den när HALS.kxTopp finns)
    hals = dict(bas=axel + 140, klipp=axel + v.get('klipp', 80), topp=hy - v.get('topp', 52), bojTopp=hy, x0=int(x0), x1=int(x1), sx=int(x1), kx=int(x1) - 4, steg=2, axel=int(axel), stump=int(topp))
    if 'kxTopp' in v: hals['kxTopp'] = int(axel) + v['kxTopp']
    if 'topp' in v: hals['toppHuvud'] = 1   # halsen ovanför fästet följer huvudets vinkel (dino-docka.js), så den lång dolda biten aldrig sticker fram bakom huvudet
    hals.update(v.get('hals', {}))   # figurens egna halsmått (den blå: bredare remsa som tar med taggarna, 19/12)
    halskant = [[y, bredd[y][0], min(bredd[y][1], x1)] for y in range(hy - 50, axel + 70, 10)]
    # gömd halstopp bort (den ligger under huvudet och sticker annars fram när huvudet vrids)
    kropp[..., 3][(Y < hals['topp']) & (X < x1 + 40)] = 0; km = kropp[..., 3] > 128
    # magens underkant (6 px in), var 8:e px
    xs = np.nonzero(km.any(0))[0]; mage = [[int(x), int(np.nonzero(km[:, x])[0].max()) - 6] for x in range(xs.min(), xs.max(), 8)]
    xr = int(xs.max()); yr = int(np.mean(np.nonzero(km[:, xr - 2])[0]))
    # svansfästet: på bakkantens nedre del, 29 px innanför bakkanten (hjälten: bakkant 875, fäste (846, 572))
    svf = [xr - 29, yr + 67]
    ben = {n: [HJ[n][0] + v['ben'][n], HJ[n][1]] for n in HJ}
    lager = {'kropp': kropp, 'huvud': huvud}
    if v['svans'] and 'fil' in v['svans']:
        s = v['svans']; a, m = lyft(D + 'original/' + s['fil']); sb = rgba(a, m)
        xx = np.arange(sb.shape[1])[None, :]; sb[..., 3] = (sb[..., 3] * np.clip((xx - s['rot'] + 90) / 60.0, 0, 1)).astype(np.uint8)
        lager['svans'] = lagg(sb, s['s'], s['fran'], s['till'])   # roten ligger gömd under kroppens skarv
    if v.get('fyll'):
        # kroppsbildens hals är smalare bakåt än huvudbildens nackstump: nackens bakre del dras ner till kroppen, kolumn för kolumn,
        # med huvudets egen sista hela rad (färg, korn och bakre konturen följer med), bara där kroppen är genomskinlig (19/12)
        hah = huvud[..., 3]
        for x in range(hals['x1'] - 12, W):
            hr = np.nonzero(hah[hy - 40:hy + 60, x] > 250)[0]
            if not len(hr): break
            yb = hy - 40 + hr.max()
            if yb < hy - 4: break   # huvudets runda bakkant: där slutar nacken
            px = huvud[yb - 2, x].copy()
            for y in range(yb - 2, yb + v['fyll']):   # i huvudlagret (inte kroppen), så att inget syns när det vridna huvudet visas
                ka = kropp[y, x, 3] / 255
                if ka > 0.98: break
                huvud[y, x, :3] = px[:3]; huvud[y, x, 3] = max(huvud[y, x, 3], round(255 * (1 - ka)))
    for n, b in lager.items(): Image.fromarray(b).save(D + n + '.png')
    v = dict(v, huvud=h)
    S = lambda p: [round(h['till'][0] + (p[0] - h['fran'][0]) * h['s'], 1), round(h['till'][1] + (p[1] - h['fran'][1]) * h['s'], 1)]
    h = v['huvud']; oga = [S(o) + [round(o[2] * h['s'], 1), round(o[3] * h['s'], 1)] for o in v['oga']]; mun = [S(p) for p in v['mun']]
    # munform (bredd, lyft px): munnen kortas kring mitten och lyfts från käklinjen, så att den blir lika stor som hjältens (ca 4,5 ögon bred)
    fb, ly = v.get('munform', (1, 0)); mun = [[round(mun[1][0] + (p[0] - mun[1][0]) * fb, 1), round(p[1] - ly, 1)] for p in mun]
    # näsborrar som hjältens: två prickar strax innanför nosens spets (spetsen = huvudets vänstraste punkt mellan ögat och munnen)
    e = oga[1][2]; ys = range(int(oga[0][1]), int(mun[1][1])); xs = [np.nonzero(huvud[y, :, 3] > 128)[0] for y in ys]
    yt = min((x.min(), y) for x, y in zip(xs, ys) if len(x))[1]; xt = min(x.min() for x in xs if len(x))
    nos = [[round(xt + 1.1 * e, 1), round(yt - 0.3 * e, 1)], [round(xt + 2.5 * e, 1), round(yt + 0.05 * e, 1)]]
    # vridpunkten: pivot='hals' mäter mitten av halsen på fästraden (utan ryggtaggarna som når fram dit), men huvudbilderna ligger kvar där de lades
    piv = list(h['till'])
    if h.get('pivot') == 'hals': r = np.nonzero(km[h['till'][1], :hals['x1'] + 1])[0]; piv = [int(r.min() + r.max()) // 2, h['till'][1]]
    matt = dict(figur=fid, ruta=[W, H], HUVUD=piv, HALS=hals, SVANS=svf, BEN=ben, OGA=oga, MUN=mun, MUNP=mun[1], NOS=nos,
                bakkant=[xr, yr], skarv=('kroppen tonas ut och svansen ligger under, ur samma bild: rita svansen före benen och låt den ligga still mot kroppen i vila' if 'skarv' in v['kropp'] else None), MAGE=mage, HALSKANT=halskant, HULL={n: kontur(b[..., 3] > 128) for n, b in lager.items()},
                kalla={n: v[n]['fil'] for n in ('kropp', 'huvud', 'svans') if v[n] and 'fil' in v[n]}, skala={n: v[n]['s'] for n in ('kropp', 'huvud', 'svans') if v[n] and 'fil' in v[n]})
    matt['HUVUD'][0] += v.get('vridDx', 0)   # huvudets vridpunkt flyttad längs käklinjen, lagret ligger kvar (den blå: vid strupen, så att halsen inte syns under hakan när huvudet vrids ner, 19/12)
    if v.get('vriden'): matt['VRID'] = vriden(v['vriden'], huvud, oga, mun, D)
    if v.get('halstopp'):
        # halsens topp skärs längs det vridna huvudets underkant, halstopp px in under huvudet (den blå, 19/12): Flow-halsen slutar rakt,
        # och huvudets underkant stiger från strupen mot nacken, så en rak topp sticker fram under hakan när huvudet vrids ner (plocka)
        hv = np.asarray(Image.open(D + 'huvud-vriden.png'))[..., 3] > 200; kropp = np.asarray(Image.open(D + 'kropp.png')).copy()
        for x in range(hals['x0'], hals['x1'] + 1):
            ys = np.nonzero(hv[:, x])[0]
            if len(ys): kropp[:max(0, ys.max() - v['halstopp']), x, 3] = 0
        Image.fromarray(kropp).save(D + 'kropp.png')
    json.dump(matt, open(D + 'matt.json', 'w'), ensure_ascii=False, indent=None, separators=(',', ':'))
    prov(fid, lager, matt).save(D + 'prov.png'); return matt

def vriden(vv, huvud, oga, mun, D):
    # huvudet vridet tre kvart åt vänster (Sanna 19/12, tomt, med vit kant i tagningen som lyft tar bort): lika brett som sidohuvudet,
    # mitt över det och lite lägre (huvudet sänks). Riggen tonar över till det när huvudet sänks; ansiktet har egna mått (VRID i matt.json).
    a, m = lyft(D + vv['fil']); ys, xs = np.nonzero(m); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    sy, sx = np.nonzero(huvud[..., 3] > 200); hx0, hx1, hy0, hy1 = sx.min(), sx.max(), sy.min(), sy.max()
    s = (hx1 - hx0) / (x1 - x0) * 0.98; tx = (hx0 + hx1) / 2 + vv.get('dx', 0); ty = hy0 + vv.get('ned', 0.06) * (hy1 - hy0)
    fran = ((x0 + x1) / 2, y0); lag = lagg(rgba(a, m), s, fran, (tx, ty)); Image.fromarray(lag).save(D + 'huvud-vriden.png')
    P = lambda f: [round(tx + ((x0 + f[0] * (x1 - x0)) - fran[0]) * s, 1), round(ty + ((y0 + f[1] * (y1 - y0)) - fran[1]) * s, 1)]
    O = [P(f) + oga[i][2:] for i, f in enumerate(vv['oga'])]; M = [P(f) for f in vv['mun']]; N = [P(f) for f in vv['nos']]
    return dict(OGA=O, MUN=M, MUNP=M[1], NOS=N)

def prov(fid, lager, matt, ansikte=True):
    """stillbild: figurens lager + hjältens ben (och svans om egen saknas), omfärgade, på genomskinlig botten"""
    v = VAL[fid]; kb = lager['kropp']; op = ndimage.binary_erosion(kb[..., 3] > 200, iterations=12)
    bas = np.median(kb[op][:, :3], axis=0); hj = lambda n: farga(np.array(Image.open('../' + n + '.png')), bas, v['mork'])
    ut = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    def pa(b, dx=0, dy=0, s=1, kring=None, mork=1.0):
        im = Image.fromarray(b)
        if mork != 1: im = Image.fromarray(np.dstack([(b[..., :3] * mork).astype(np.uint8), b[..., 3]]))
        if s != 1:
            box = im.getbbox(); c = im.crop(box); c = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS)
            im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); im.paste(c, (round(kring[0] + (box[0] - kring[0]) * s), round(kring[1] + (box[1] - kring[1]) * s)))
        lag = Image.new('RGBA', (W, H), (0, 0, 0, 0)); lag.paste(im, (round(dx), round(dy))); ut.alpha_composite(lag)
    if 'svans' in lager: pa(lager['svans'])
    else:
        sv = hj('svans'); sv[..., 3] = (sv[..., 3] * np.clip((np.arange(W)[None, :] - 800) / 50.0, 0, 1)).astype(np.uint8)   # roten tonas in
        hs = (v['svans'] or {}).get('hj', (1, 1)); c = Image.fromarray(sv).crop((780, 340, 1010, 600)); c = c.resize((round(230 * hs[0]), round(260 * hs[1])), Image.LANCZOS)
        xr, yr = matt['bakkant']; lag = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        lag.paste(c, (round(xr - 25 - (850 - 780) * hs[0]), round(yr - (503 - 340) * hs[1]) + (v['svans'] or {}).get('dy', 0))); ut.alpha_composite(lag)
    B = matt['BEN']; bf = hj('ben-bort-fram')
    pa(bf, B['BF'][0] - 532, 0, mork=0.93); pa(bf, B['BB'][0] - 532, B['BB'][1] - 560, s=0.88, kring=(532, 560), mork=0.88)
    pa(hj('ben-nara-fram'), B['NF'][0] - 617, 0); pa(hj('ben-nara-bak'), B['NB'][0] - 787, 0); pa(lager['kropp']); pa(lager['huvud'])
    if ansikte:
        d = ImageDraw.Draw(ut)
        for x, y, rx, ry in matt['OGA']:
            d.ellipse([x - rx, y - ry, x + rx, y + ry], fill=(55, 30, 34, 255)); d.ellipse([x + rx * .1, y - ry * .6, x + rx * .6, y - ry * .15], fill=(255, 255, 255, 255))
        (ax, ay), (bx, by), (cx, cy) = matt['MUN']; d.line([ax, ay, (ax + bx) / 2, (ay + by) / 2 + 2, bx, by, (bx + cx) / 2, (by + cy) / 2 + 2, cx, cy], fill=(110, 40, 55, 255), width=4, joint='curve')
    return ut

if __name__ == '__main__':
    for fid in (sys.argv[1:] or list(VAL)):
        m = klipp(fid); print(fid, 'HALS', m['HALS'], 'SVANS', m['SVANS'], 'bakkant', m['bakkant'])
