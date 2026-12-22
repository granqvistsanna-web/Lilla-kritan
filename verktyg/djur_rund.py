#!/usr/bin/env python3
"""Riggar ett runt djur på fyra ben (Sanna 2026-12-07: "one round body, one head and ears, legs tail eyes cheeks
mouth in code"). EN Flow-bild per djur: ett dockark med fyra bitar – en klotrund kropp, huvudet utan öron och ansikte,
två öron med lång rot. Allt annat (ben, svans, ögon, kinder, mun) görs i kod. Ingen tagning att passa mot:
delarna läggs efter några få mått, satta efter Sannas förlagor (ko-rund, gris-rund).

  python3 verktyg/djur_rund.py <mapp> <namn>

<mapp>/rund-spec.json (mått i kroppens radie R från klotets mitt, eller som andel av huvudets ruta):
  {"ark": "dockark.jpeg",
   "kropp_hojd": 0.85,                                 klotets höjd/bredd (<1 grundare mage)
   "huvud": {"hojd": 0.7, "plats": [-0.77, -0.6]},     huvudets höjd (andel av klotets höjd), mitt (i R från klotets mitt)
   "nacke": [0.75, 0.85],                              huvudets vridpunkt (andel av huvudets ruta)
   "oron": [{"plats": [0.12, 0.3], "vrid": 60, "skala": 0.45}, {...}],   örats rotände här (andel av huvudets ruta),
                                                        vridet (grader, moturs), höjd = skala × huvudets höjd; bakom huvudet
   "oga": [[fx, fy, r], [fx, fy, r]], "kinder": [[fx, fy, r], ...], "mun": [fx, fy, bredd]   (andel av huvudets bredd)
   "kind_farg": "#EE8C95",
   "ben": {"farg": "#E9D9BC", "klov": "#4A3328", "langd": 0.2, "bredd": 0.19},             i R
   "nos": [fx, fy, r], "nos_farg": "#E88A96",          valfritt: nosen i kod (musen, igelkotten), annars är den målad på huvudet
   "svans": {"sort": "mus" | "stump" ("langd", "bredd") | "tofs" | "knorr" | "bild" (+ "fil", "fäste" i bilden, "skala", "vrid"), "farg": "...", "tofs": "#2E2A28", "vinkel": -15, "storlek": 1}}
Savanndjur (lejonet 2026-12-21, rekvisita/lejon-fyra.md): kroppen en mjuk rektangel och arket med nio bitar (kropp, huvud, två
öron, fyra ben, svans). Nycklar för det: "ben": {"platser": [fram bortre, fram närmre, bak bortre, bak närmre] i R, "tass": true,
"linje", "bak"} (kodben med tass) eller {"sort": "bild", "ordning", "spegla", "mork", "smal", "inne"} (målade ben från arket),
"svans": {"sort": "ark", "plats", "vrid", "skala", "tjock"}, "hoger" (plats åt svansen), "kant" (vit kant i px),
"oron_fram" (öronen i manen, utan skaft och vit kant), "skugga": [oskärpa, dx, dy, styrka] (ritas av riggtestet).
Ansiktet (flodhästen 21/12): "malat": {"farg", "tjock", "naborrar": [[fx, fy, rx, ry]], "bryn": [[fx, fy, bredd, grader, båge]]}
målas in i huvudbiten; "oga_hojd" (ögonens höjd/bredd, 1,12); "mun_stil": {"farg", "tjock", "djup", "lyft", "hak"} (djup och lyft
i huvudets höjd, hak = liten båge i munnens högra ände i huvudets bredd) går till riggen och ritas av riggtestet.
"ren_kant": true (vita räven 22/12) tar bort svarta prickar i veck (yvig svans, päls).
Skriver cut/<namn>-*.png, <namn>-rigg.json (samma form som docka_fyra.py + kodben.py läser i 075:s djurRigg,
plus "kinder" och "kind_farg") och prov.jpg (vila, gå med lyfta diagonala benpar, äta med sänkt huvud).
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).parent))
import tunn_kant

mapp, namn = Path(sys.argv[1]), sys.argv[2]
S = json.load(open(mapp / 'rund-spec.json'))
if S.get('tva_ben'):   # fågel på två ben med hals (strutsen 21/12): djur_tva.py
    import djur_tva; djur_tva.kor(mapp, namn, S); sys.exit()
(mapp / 'cut').mkdir(exist_ok=True)
rng = np.random.default_rng(7)
hex_ = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)

# ---- bitarna på arket: störst = kropp, sedan huvud, de två minsta = öron (vänster, höger)
J = np.asarray(Image.open(mapp / S['ark']).convert('RGB'))
gra = (J.max(2).astype(int) - J.min(2) < 14) & (J.min(2) > S.get('skugga_fran', 150))     # grå skugga under bitarna bort (grå djur: höj skugga_fran, musen 215)
fyll = ndimage.binary_fill_holes(ndimage.binary_closing((J.min(2) < 228) & ~gra, iterations=3))
lab, n = ndimage.label(ndimage.binary_opening(fyll, iterations=2))
MAL = S['ben'].get('sort') == 'bild'   # målade ben på arket (lejonet 21/12)
NIO = (MAL or S.get('svans', {}).get('sort') == 'ark') and 'bitar' not in S   # arket har nio bitar: kropp, huvud, två öron, fyra ben, svans
stl = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); ids = 1 + np.argsort(-stl)[:9 if NIO else 4]
utsk = lambda i: (lambda r: (np.dstack([J[r], (lab[r] == i) * 255]).astype(np.uint8), r[1].start))(ndimage.find_objects(lab)[i - 1])
bit = {'body': utsk(ids[0]), 'huvud': utsk(ids[1])}
oron = sorted([utsk(ids[-2]), utsk(ids[-1])], key=lambda b: b[1])
if NIO:   # svansen = den bredaste av resten, benen = de fyra andra i ordning från vänster
    rest = sorted([utsk(i) for i in ids[2:-2]], key=lambda b: b[0].shape[0] / b[0].shape[1])
    bit['svans'] = rest[0]; malben = [b[0] for b in sorted(rest[1:], key=lambda b: b[1])]
bit = {k: v[0] for k, v in bit.items()}; bit['ora-1'], bit['ora-2'] = oron[0][0], oron[1][0]
if 'bitar' in S:   # bitarna efter ungefärlig plats på arket (elefanten 21/12: öronen är större än huvudet)
    ids = 1 + np.argsort(-stl)[:len(S['bitar'])]; cm = ndimage.center_of_mass(np.ones_like(lab), lab, ids)
    bit = {}
    for k, (fx, fy) in S['bitar'].items():
        j = min(range(len(ids)), key=lambda q: (cm[q][1] / J.shape[1] - fx) ** 2 + (cm[q][0] / J.shape[0] - fy) ** 2)
        bit[k] = utsk(ids[j])[0]
    if MAL: malben = [bit[k] for k in S['bitar'] if k.startswith('ben')]   # målade ben i bitar, i den ordning de står (för ben.ordning)

# ---- mått: klotet D = 600 px i en arbetsruta, allt räknas därifrån och skalas in i 1024 med fötterna på y = 960
D = 600.0; R = D / 2
kb = bit['body']; ks = D / kb.shape[0]; KH = S.get('kropp_hojd', 1.0)   # <1: klotet trycks ihop uppifrån (grundare mage)
hb = bit['huvud']; hs = S['huvud']['hojd'] * D / hb.shape[0]
ben = S['ben']; BL, BB = ben.get('langd', 0.2) * R, ben.get('bredd', 0.19) * R
hw, hh = hb.shape[1] * hs, hb.shape[0] * hs
hcx, hcy = S['huvud']['plats'][0] * R, S['huvud']['plats'][1] * R       # huvudets mitt, klotets mitt = (0, 0)
kw = kb.shape[1] * ks * S.get('kropp_bredd', 1)   # kropp_bredd: kroppen sträcks på längden (elefanten)
x0 = min(-kw / 2, hcx - hw / 2, -R * S.get('vanster', 0)); x1 = max(kw / 2, R * S.get('hoger', 1.25)); y0 = min(-R, hcy - hh / 2) - 0.12 * D; y1 = R * (2 * KH - 1) + BL
SKL = min(1.0, 900 / (y1 - y0), 960 / (x1 - x0))
OX = 512 - SKL * (x0 + x1) / 2; OY = 960 - SKL * y1
P = lambda x, y: (OX + SKL * x, OY + SKL * y)                              # arbetsruta → riggens 1024
H0 = P(hcx - hw / 2, hcy - hh / 2); HW, HH = hw * SKL, hh * SKL          # huvudets ruta i riggen
hp = lambda fx, fy: (H0[0] + fx * HW, H0[1] + fy * HH)
Rr = R * SKL; KC = P(0, 0)


def duk(a, skala, mitt, vrid=0, fast=None):
    """bit → 1024-duk, skalad, med 'fast' (bitens egna px, standard mitten) på 'mitt'."""
    im = Image.fromarray(a); fx, fy = fast if fast else (im.width / 2, im.height / 2)
    if vrid:
        w, h = im.width, im.height
        st = Image.new('RGBA', (w * 3, h * 3)); st.paste(im, (w, h))
        im = st.rotate(vrid, center=(w + fx, h + fy), resample=Image.BICUBIC); fx, fy = fx + w, fy + h
    sx, sy = skala if isinstance(skala, tuple) else (skala, skala)
    im = im.resize((max(1, round(im.width * sx)), max(1, round(im.height * sy))), Image.LANCZOS)
    ut = Image.new('RGBA', (1024, 1024)); ut.paste(im, (round(mitt[0] - fx * sx), round(mitt[1] - fy * sy)), None if S.get('ren_kant') else im)   # ren_kant: halvgenomskinliga kantpixlar blandas inte med svart
    a = np.asarray(ut).copy(); a[a[..., 3] == 0, :3] = 255
    return a


def kant(a, n=None, utan=None):
    n = S.get('kant', 10) if n is None else n
    rgb, al = tunn_kant.ny_alfa(a, n)
    lb, k = ndimage.label(al > 0.08)
    if k > 1: al = al * (lb == np.bincount(lb[lb > 0]).argmax())
    if utan is not None:   # kanten tonas bort mjukt (ingen trappa där den slutar)
        m = ndimage.gaussian_filter(utan.astype(float), 2); al = np.where(tunn_kant.fyllning(a), al, al * (1 - np.clip(m * 2, 0, 1)))
    return np.dstack([rgb, (al * 255).astype(np.uint8)])


B = {}
kropp = duk(kb, (ks * SKL * S.get('kropp_bredd', 1), ks * SKL * KH), P(0, -R * (1 - KH)))
if 'platser' in ben:   # ingen vit kant där benen går in under kroppen: där syns bara kroppens kritlinje
    utan = np.zeros((1024, 1024), bool)
    for f in ben['platser']:
        x = OX + SKL * f * R; utan[:, int(x - BB * SKL * 0.42):int(x + BB * SKL * 0.42)] = True
    utan &= np.arange(1024)[:, None] > P(0, R * 0.2)[1]
    B['body'] = kant(kropp, utan=utan)
else:
    B['body'] = kant(kropp)
B['huvud'] = kant(duk(hb, hs * SKL, P(hcx, hcy)), utan=tunn_kant.fyllning(B['body']) if S.get('ingen_kant_mot_kropp') else None)   # elefanten: bara kritlinjen mot kroppen   # vit kant runt hela huvudet, även mot kroppen (Sanna 2026-12-07)
if 'malat' in S:   # näsborrar och ögonbryn målade i huvudbiten (flodhästen 21/12): följer huvudet utan egen kod i scenen
    ml = S['malat']; tk = ml.get('tjock', 4.5); lag_ = Image.new('L', (4096, 4096)); d_ = ImageDraw.Draw(lag_)
    for fx, fy, rx, ry in ml.get('naborrar', []):   # [fx, fy, rx, ry] i huvudets ruta, radierna som andel av huvudets bredd
        x, y = hp(fx, fy); d_.ellipse([4 * (x - rx * HW), 4 * (y - ry * HW), 4 * (x + rx * HW), 4 * (y + ry * HW)], fill=255)
    for fx, fy, bw, v, *bg in ml.get('bryn', []):   # [fx, fy, bredd, lutning i grader, (båge 0.18)]: kort båge uppåt
        x, y = hp(fx, fy); bw *= HW; q = np.radians(v); bg = bg[0] if bg else 0.18
        pts = [(x + bw / 2 * u * np.cos(q) + bg * bw * (1 - u * u) * np.sin(q), y + bw / 2 * u * np.sin(q) - bg * bw * (1 - u * u) * np.cos(q)) for u in np.linspace(-1, 1, 24)]
        d_.line([(4 * a, 4 * b) for a, b in pts], fill=255, width=round(4 * tk), joint='curve')
        for a, b in (pts[0], pts[-1]): d_.ellipse([4 * a - 2 * tk, 4 * b - 2 * tk, 4 * a + 2 * tk, 4 * b + 2 * tk], fill=255)
    al_ = np.asarray(lag_.resize((1024, 1024), Image.LANCZOS)).astype(float) / 255 * ml.get('styrka', 0.9) * (B['huvud'][..., 3] > 128)
    h_ = B['huvud'].astype(float); h_[..., :3] = h_[..., :3] * (1 - al_[..., None]) + hex_(ml.get('farg', '#6B5866'))[None, None] * al_[..., None]
    B['huvud'] = h_.astype(np.uint8)
rigg = {'huvud': {'fil': f'cut/{namn}-huvud.png', 'vridpunkt': [round(v) for v in hp(*S['nacke'])]}}
for i, o in enumerate(S['oron'], 1):
    a = bit[f'ora-{i}']
    if o.get('spegla'): a = a[:, ::-1].copy()   # örat speglat (lejonet i profil: öppningen framåt)
    if S.get('oron_fram'):   # örat ligger i manen (lejonet 21/12): skaftet klipps bort, vridpunkten i skålens nederkant
        b_ = (a[..., 3] > 128).sum(1); top = b_.argmax(); kap = top + np.argmax(b_[top:] < 0.55 * b_.max()); a = a[:kap].copy()
        h_, w_ = a.shape[:2]; yy, xx = np.mgrid[:h_, :w_]   # nederkanten rund och mjukt uttonad i manen, ingen rak kant
        u = np.clip((yy - 0.68 * h_ + 0.2 * h_ * ((xx - w_ / 2) / (w_ / 2)) ** 2) / (0.3 * h_), 0, 1)
        a[..., 3] = (a[..., 3] * (1 - u * u * (3 - 2 * u))).astype(np.uint8)
    ys, xs = np.nonzero(a[..., 3])
    rot = (xs[ys > ys.max() - 6].mean(), ys.max() - (0.05 if S.get('oron_fram') else 0.12) * a.shape[0])   # rotänden: nedersta punkten, lite in
    if 'rot' in o: rot = (o['rot'][0] * a.shape[1], o['rot'][1] * a.shape[0])   # fästet satt för hand (elefantens skaft sitter på sidan)
    p = [round(v) for v in hp(*o['plats'])]
    B[f'ora-{i}'] = duk(a, o.get('skala', 0.45) * HH / a.shape[0], p, o.get('vrid', 0), rot)
    if S.get('ora_over'):   # örat ovanpå huvudet (elefanten från sidan 21/12): ingen vit kant mot huvudet, bara mot kroppen
        B[f'ora-{i}'] = kant(B[f'ora-{i}'], utan=tunn_kant.fyllning(B['huvud']))
    elif not S.get('oron_fram'): B[f'ora-{i}'] = kant(B[f'ora-{i}'])   # örat i manen: ingen vit kant, bara kritlinjen, nederkanten tonas ut
    rigg[f'ora-{i}'] = {'fil': f'cut/{namn}-ora-{i}.png', 'vridpunkt': p}

if 'snabel' in S:   # snabeln (elefanten 21/12): egen bit från arket, roten (överkantens mitt) i huvudets ruta, ligger framför huvudet
    sn = S['snabel']; a = bit['snabel']; ys, xs = np.nonzero(a[..., 3] > 128)
    p = [round(v) for v in hp(*sn['plats'])]
    B['snabel'] = kant(duk(a, sn.get('skala', 0.6) * HH / a.shape[0], p, sn.get('vrid', 0), (xs[ys < ys.min() + 8].mean(), ys.min() + 0.08 * a.shape[0])))
    rigg['snabel'] = {'fil': f'cut/{namn}-snabel.png', 'vridpunkt': p}

# ---- ben och svans i kod (samma kritstil som kodben.py)
SS = 3
def krita(mask, farg, mork=1.0):
    f = hex_(farg) * mork
    k = ndimage.gaussian_filter(rng.normal(0, 1, mask.shape), 0.7) * 5 + ndimage.gaussian_filter(rng.normal(0, 1, mask.shape), [1, 6]) * 14
    rgb = np.clip(f[None, None] + k[..., None], 0, 255)
    tjock = ndimage.distance_transform_edt(mask).max()
    e = mask & ~ndimage.binary_erosion(mask, iterations=max(1, min(4, round(tjock / 3))))   # smala delar: smal kant
    return rgb * (1 - 0.22 * (ndimage.gaussian_filter(e.astype(float), 1.5) * mask)[..., None])


def kodbit(lager, n=None):
    n = S.get('kant', 10) if n is None else n
    rgb = np.full((1024, 1024, 3), 255.0); stor = np.zeros((1024 * SS,) * 2, bool)
    for L, farg, mork in lager:
        L = np.asarray(L) > 127; stor |= L
        m = L.reshape(1024, SS, 1024, SS).mean((1, 3))
        rgb = rgb * (1 - m[..., None]) + krita(m > 0.5, farg, mork) * m[..., None]
    al = (ndimage.distance_transform_edt(~stor) / SS <= n).reshape(1024, SS, 1024, SS).mean((1, 3))
    return np.dstack([rgb.clip(0, 255), al * 255]).astype(np.uint8)


s = lambda *p: [q * SS for q in p]
ka = B['body'][..., 3] > 128
nederst = lambda x: np.nonzero(ka[:, int(round(x))])[0].max()          # kroppens underkant vid x
for nr, f in (zip([3, 4, 1, 2], ben['platser']) if MAL else []):   # målade ben: toppen gömd bak kroppen, foten på marken
    a = malben[ben['ordning'][nr - 1]]
    sp = ben.get('spegla'); sp = sp[nr - 1] if isinstance(sp, list) else sp   # per ben (lejonet: framben raka, bakben med lår)
    if sp: a = a[:, ::-1]
    x = OX + SKL * f * R; fot = 960 - (14 if nr % 2 else 0); inn = ben.get('inne', 0.35); topp = nederst(x) - (inn[nr - 1] if isinstance(inn, list) else inn) * Rr   # inne per ben (lejonet i profil: lårets topp högt på kroppen)
    sk = (fot - topp) / a.shape[0]; mork = ben.get('mork', [1, 1, 1, 1])[nr - 1]
    a = a.copy(); a[..., :3] = (a[..., :3] * mork).astype(np.uint8)
    B[f'ben-{nr}'] = kant(duk(a, (sk * ben.get('smal', 1), sk), (x, (topp + fot) / 2)))
    rigg[f'ben-{nr}'] = {'fil': f'cut/{namn}-ben-{nr}.png', 'vridpunkt': [round(x), round(topp + 0.2 * (fot - topp))]}
ben_fram = S.get('ben_fram')   # elefanten 21/12: närmre benen (2, 4) ligger framför kroppen
KODBEN = {} if MAL else dict(zip([3, 4, 1, 2], ben['platser'])) if 'platser' in ben else {3: -0.50, 4: -0.28, 1: 0.24, 2: 0.46}
for nr, f in KODBEN.items():   # udda = bortre (mörkare, lite högre), 1–2 bak, 3–4 fram
    x = KC[0] + f * Rr; nere = nederst(x) if 'platser' in ben else KC[1] - Rr * (1 - KH) + Rr * KH * np.sqrt(1 - f * f)   # kroppens underkant vid x
    fot = 960 - (14 if nr % 2 else 0); b = BB * SKL * (ben.get('bak', 1) if nr < 3 else 1); mork = 0.86 if nr % 2 else 1   # bak: bakbenen tjockare
    L, Hh = Image.new('L', (1024 * SS,) * 2), Image.new('L', (1024 * SS,) * 2)
    topp = nere - (ben.get('fram_topp', 0.6) if ben_fram and nr % 2 == 0 else 0.35) * Rr   # närmre ben framför kroppen: rund topp syns på kroppen
    ImageDraw.Draw(L).rounded_rectangle(s(x - b / 2, topp, x + b / 2, fot - b * 0.2), radius=b / 2 * SS, fill=255)
    e = ImageDraw.Draw(Hh)
    if ben.get('pelare'):   # tjock pelare med rund fot och tånaglar (elefanten 21/12)
        ImageDraw.Draw(L).rounded_rectangle(s(x - b * 0.54, fot - b * 0.5, x + b * 0.54, fot), radius=b * 0.2 * SS, fill=255)
        N_ = Image.new('L', (1024 * SS,) * 2); n_ = ImageDraw.Draw(N_)
        for u in (-0.3, 0.0, 0.3):
            nx = x + u * b - b * 0.04; n_.ellipse(s(nx - b * 0.12, fot - b * 0.2, nx + b * 0.12, fot + b * 0.06), fill=255)
        N_ = Image.fromarray((np.asarray(N_) > 127) & (np.asarray(L) > 127)).convert('L').point(lambda v: v * 255)
        lag = [(L, ben['farg'], mork), (N_, ben.get('nagel', '#F1E6CF'), 1)]
    elif ben.get('tass'):   # mjuk tass som pekar framåt (åt vänster) med två tålinjer (lejonet 21/12)
        th = b * 0.6; ImageDraw.Draw(L).rounded_rectangle(s(x - b / 2 - b * 0.26, fot - th, x + b / 2 + 1, fot), radius=th / 2 * SS, fill=255)
        for u in (0.22, 0.48):
            tx = x - b / 2 - b * 0.26 + u * b * 1.1; e.line(s(tx, fot - th * 0.42, tx, fot - 2), fill=255, width=max(2, round(b * 0.05)) * SS)
        lag = [(L, ben['farg'], mork), (Hh, ben['linje'], mork)]
    else:
        ImageDraw.Draw(L).rectangle(s(x - b / 2, fot - b * 0.5, x + b / 2, fot), fill=255)
        kh = b * 0.42
        e.rounded_rectangle(s(x - b / 2 - 3, fot - kh, x + b / 2 + 3, fot), radius=b * 0.28 * SS, fill=255)
        e.rectangle(s(x - b / 2 - 3, fot - kh, x + b / 2 + 3, fot - kh + b * 0.2), fill=255)
        lag = [(L, ben['farg'], mork), (Hh, ben['klov'], mork)]
    B[f'ben-{nr}'] = kodbit(lag)
    rigg[f'ben-{nr}'] = {'fil': f'cut/{namn}-ben-{nr}.png', 'vridpunkt': [round(x), fot]}

sv = S.get('svans')
if sv and sv['sort'] == 'ark':   # målad svans från arket: roten (vänstra änden) inne i kroppen vid 'plats' (i R)
    a = bit['svans']; ys, xs = np.nonzero(a[..., 3] > 128); y_ = ys[xs < xs.min() + 8].mean()
    rot = np.array(P(*(np.array(sv['plats']) * R)))
    tj = sv.get('tjock', 1); k_ = sv.get('skala', 1) * Rr / a.shape[1]   # tjock: svansen tjockare än på arket (före vridningen)
    a = np.asarray(Image.fromarray(a).resize((a.shape[1], round(a.shape[0] * tj)), Image.LANCZOS)); y_ *= tj
    B['svans'] = kant(duk(a, k_, rot, sv.get('vrid', 0), (xs.min() + 4, y_)), 8)
    rigg['svans'] = {'fil': f'cut/{namn}-svans.png', 'vridpunkt': [round(v) for v in rot]}
elif sv and sv['sort'] == 'bild':   # målad svans (grisens knorr från 075:s första gris), roten bakom kroppen
    a = np.radians(sv.get('vinkel', -15)); ut = np.array([np.cos(a), np.sin(a)])
    rot = np.array([KC[0] + 0.9 * Rr * ut[0], KC[1] - Rr * (1 - KH) + 0.9 * Rr * KH * ut[1]])
    im = Image.open(mapp / sv['fil']).convert('RGBA'); b = im.getbbox(); fx, fy = sv['fäste']
    B['svans'] = duk(np.asarray(im.crop(b)), sv.get('skala', 1) * Rr / 300, rot, sv.get('vrid', 0), (fx - b[0], fy - b[1]))
    rigg['svans'] = {'fil': f'cut/{namn}-svans.png', 'vridpunkt': [round(v) for v in rot]}
elif sv:
    a = np.radians(sv.get('vinkel', -15)); ut = np.array([np.cos(a), np.sin(a)])
    rot = np.array([KC[0] + 0.86 * Rr * ut[0], KC[1] - Rr * (1 - KH) + 0.86 * Rr * KH * ut[1]])                                    # roten inne i kroppen: svansen ligger bakom
    g_ = sv.get('storlek', 1); w = sv.get('bredd', 0.045) * Rr * g_; L, T = Image.new('L', (1024 * SS,) * 2), Image.new('L', (1024 * SS,) * 2)
    if sv['sort'] == 'knorr':   # roten ut ur kroppen, sedan en öppen, rund slinga spiral (1,1 varv) utanför kroppen
        r0 = 0.085 * g_ * Rr; nor = np.array([-ut[1], ut[0]]); ut_ = rot + ut * 0.26 * g_ * Rr
        v = np.linspace(0, 2.2 * np.pi, 220); r_ = r0 * (1 - 0.55 * v / (2.2 * np.pi))   # spiral: inre varvet syns innanför
        mitt = ut_ + ut * r0   # slingan ligger utanför kroppen
        kurva = np.vstack([np.linspace(rot, ut_, 20, endpoint=False), mitt + (-ut[None] * np.cos(v)[:, None] - nor[None] * np.sin(v)[:, None]) * r_[:, None]])
    elif sv['sort'] == 'mus':   # lång, mjuk S-båge uppåt (musen 078). Längden = storlek, pennans bredd = bredd
        u = np.linspace(0, 1, 80)[:, None]; lg = sv.get('langd', 1.0) * Rr
        kurva = rot + np.array([1, 0])[None] * lg * (0.75 * np.sin(u * np.pi * 0.62) - 0.10 * u ** 3) + np.array([0, 1])[None] * lg * (0.16 * np.sin(u * np.pi) - 0.85 * u ** 2)
    elif sv['sort'] == 'stump':  # kort, rund stump (igelkotten 078)
        kurva = rot + ut[None] * np.linspace(0, 1, 30)[:, None] * sv.get('langd', 0.3) * Rr
    else:                       # hänger: ut och ner i en båge

        u = np.linspace(0, 1, 60)[:, None]
        kurva = rot + ut[None] * 0.34 * Rr * u + np.array([0.04, 1])[None] * 0.55 * Rr * u ** 1.6
    d = ImageDraw.Draw(L)   # en rund pensel tätt längs kurvan: jämna kanter, smalnar lite mot spetsen
    tat = np.concatenate([np.linspace(p, q, max(2, int(np.hypot(*(q - p)) * 2)), endpoint=False) for p, q in zip(kurva, kurva[1:])] + [kurva[-1:]])
    for j, p in enumerate(tat):
        r = w / 2 * (1 - 0.25 * j / len(tat)); d.ellipse([*((p - r) * SS), *((p + r) * SS)], fill=255)
    lag = [(L, sv['farg'], 1)]
    if sv['sort'] == 'tofs':    # en droppe längs svansens riktning
        x, y = kurva[-1]; rt = 0.075 * Rr; dx, dy = (kurva[-1] - kurva[-5]) / np.hypot(*(kurva[-1] - kurva[-5]))
        a_ = np.linspace(0, 2 * np.pi, 72); lx = rt * (1 - np.cos(a_)) * 0.95; ly = rt * 0.62 * np.sin(a_) * (1 - 0.35 * (1 - np.cos(a_)) / 2) ** 1.5
        ImageDraw.Draw(T).polygon([((x + dx * p - dy * q) * SS, (y + dy * p + dx * q) * SS) for p, q in zip(lx, ly)], fill=255)
        lag.append((T, sv.get('tofs', '#2E2A28'), 1))
    B['svans'] = kodbit(lag, 8 if sv['sort'] == 'tofs' else 5); rigg['svans'] = {'fil': f'cut/{namn}-svans.png', 'vridpunkt': [round(v) for v in rot]}

for k, a in B.items(): Image.fromarray(a).save(mapp / 'cut' / f'{namn}-{k}.png', optimize=True)
lager = ['svans'] * ('svans' in B) + (['ben-1', 'ben-3', 'body', 'ben-2', 'ben-4'] if ben_fram else ['ben-1', 'ben-3', 'ben-2', 'ben-4', 'body']) + (['huvud', 'ora-1', 'ora-2'] if S.get('oron_fram') or S.get('ora_over') else ['ora-1', 'ora-2', 'huvud']) + ['snabel'] * ('snabel' in B)
lager = [k for k in lager if k in B]   # ett enda öra (elefanten från sidan)
pp = lambda L: [[*(round(v) for v in hp(fx, fy)), round(r * HW)] for fx, fy, r in L]
R_ = {'storlek': 1024, **({'skugga': S['skugga']} if 'skugga' in S else {}), 'kropp': f'cut/{namn}-body.png', 'lager': lager, 'delar': rigg,
      'oga': pp(S['oga']), 'mun': pp([S['mun']])[0], 'kinder': pp(S.get('kinder', [])), 'kind_farg': S.get('kind_farg', '#E98A8A'),
      **({'nos': pp([S['nos']])[0], 'nos_farg': S['nos_farg']} if 'nos' in S else {}),
      **({'snabel_huvud': {'rot': [round(v) for v in hp(*S['snabel_huvud']['rot'])], 'riktning': S['snabel_huvud']['riktning'],
                           'langd': round(S['snabel_huvud']['langd'] * HH)}} if 'snabel_huvud' in S else {}),
      **({'ora_vift': S['ora_vift']} if 'ora_vift' in S else {}),
      **({'oga_hojd': S['oga_hojd']} if 'oga_hojd' in S else {}),
      **({'ansikte': S['ansikte']} if 'ansikte' in S else {}), **({'bryn': pp([S['bryn']])[0]} if 'bryn' in S else {}),   # profilansikte (lejonet i profil 21/12): verktyg/profil_ansikte.py   # flodhästen 21/12: högre ovala ögon
      **({'mun_stil': {**S['mun_stil'], **{k: round(S['mun_stil'][k] * (HW if k == 'hak' else HH)) for k in ('djup', 'lyft', 'hak') if k in S['mun_stil']}}} if 'mun_stil' in S else {})}   # djup/lyft andel av huvudets höjd, hak av bredden → px   # snabeln sitter i huvudbiten och böjs där
json.dump(R_, open(mapp / f'{namn}-rigg.json', 'w'), indent=1, ensure_ascii=False)


# ---- prov: vila, gå (diagonala benpar lyfta), äta (huvudet sänkt). Ansiktet ritas som i 075:s djurRigg.
def ansikte(ut, st, hvp):
    d = ImageDraw.Draw(ut, 'RGBA'); g = np.radians(st.get('huvud', 0)); ned = st.get('ned', 0)
    def t(x, y):
        dx, dy = x - hvp[0], y - hvp[1]
        return hvp[0] + dx * np.cos(g) - dy * np.sin(g), hvp[1] + dx * np.sin(g) + dy * np.cos(g) + ned
    if R_.get('ansikte') == 'profil':
        import profil_ansikte; profil_ansikte.rita(ut, R_, t, mun=st.get('mun', 0)); return
    kf = hex_(R_['kind_farg']).astype(int)
    for x, y, r in R_['kinder']:
        x, y = t(x, y)
        for i in range(12, 0, -1): q = r * i / 12; d.ellipse([x - q, y - q * 0.8, x + q, y + q * 0.8], fill=(*kf, 22))
    for x, y, r in R_['oga']:
        x, y = t(x, y); oh = R_.get('oga_hojd', 1.12); d.ellipse([x - r, y - r * oh, x + r, y + r * oh], fill=(43, 37, 35))
        d.ellipse([x - r * 0.67, y - r * 0.72, x - r * 0.03, y - r * 0.08], fill=(255, 255, 255, 215))
    if 'nos' in R_:   # nosen i kod (musen och igelkotten 078): egen del, kan vicka när djuret nosar
        x, y, r = R_['nos']; x, y = t(x + st.get('nos', 0), y - abs(st.get('nos', 0)) * 0.5); f = hex_(R_['nos_farg']).astype(int)
        d.ellipse([x - r, y - r * 0.8, x + r, y + r * 0.8], fill=tuple((f * 0.8).astype(int))); d.ellipse([x - r * 0.84, y - r * 0.64, x + r * 0.84, y + r * 0.64], fill=tuple(f))
        d.ellipse([x - r * 0.45, y - r * 0.5, x + r * 0.05, y - r * 0.15], fill=(255, 255, 255, 110))
    mx, my, w = R_['mun']; o = st.get('mun', 0)
    ms = R_.get('mun_stil', {}); mf = tuple(hex_(ms['farg']).astype(int)) if 'farg' in ms else (90, 46, 20); ly = ms.get('lyft', 0)   # mun_stil: flodhästen 21/12
    a, b, c = t(mx - w / 2, my - 3 + ly / 2), t(mx, my + ms.get('djup', 6) + o * 1.6), t(mx + w / 2, my - 3 - ly / 2)
    kur = [((1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]) for u in np.linspace(0, 1, 20)]
    if o: d.polygon(kur, fill=mf)
    d.line(kur, fill=mf, width=ms.get('tjock', 5), joint='curve')
    if ms.get('hak'): hak(d, kur, ms['hak'], mf, ms.get('tjock', 5), g)


def hak(d, kur, h, f, w, g=0):
    """liten vågrät båge i munnens högra ände (flodhästen 21/12, som i förlagan), vriden med huvudet (g i radianer)."""
    c = np.array(kur[-1]); ro = np.array([[np.cos(g), -np.sin(g)], [np.sin(g), np.cos(g)]])
    pts = [tuple(c + ro @ np.array([u * h / 2, h * (0.05 * u - 0.24 * u * u)])) for u in np.linspace(-1, 1, 12)]
    d.line(pts, fill=f, width=w, joint='curve')
    for e in (pts[0], pts[-1]): d.ellipse([e[0] - w / 2, e[1] - w / 2, e[0] + w / 2, e[1] + w / 2], fill=f)


def bygg(st):
    ut = Image.new('RGBA', (1024, 1024), (205, 232, 168, 255)); hvp = rigg['huvud']['vridpunkt']
    for k in lager:
        im = Image.fromarray(B[k])
        if k.startswith('ben') and st.get(k): im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, st[k]), resample=Image.BICUBIC)
        if k == 'svans' and st.get('svans'): im = im.rotate(st['svans'], center=tuple(rigg['svans']['vridpunkt']), resample=Image.BICUBIC)
        if k.startswith('ora') or k in ('huvud', 'snabel'):
            if k.startswith('ora') and st.get(k): im = im.rotate(st[k], center=tuple(rigg[k]['vridpunkt']), resample=Image.BICUBIC)
            im = im.rotate(-st.get('huvud', 0), center=tuple(hvp), resample=Image.BICUBIC, translate=(0, st.get('ned', 0)))
        ut.alpha_composite(im)
        if k == 'huvud': ansikte(ut, st, hvp)
    return ut.convert('RGB')


lagen = [bygg({}), bygg({'ben-1': -26, 'ben-4': -26, 'svans': 12, 'nos': 6, 'ora-1': 8, 'ora-2': -8, 'huvud': -3}),
         bygg({'ned': 0.1 * Rr, 'huvud': 6, 'mun': 8, 'ora-1': -6, 'ora-2': 6, 'svans': -8})]
prov = Image.new('RGB', (3072, 1024)); [prov.paste(p, (i * 1024, 0)) for i, p in enumerate(lagen)]
prov.resize((1536, 512)).save(mapp / 'prov.jpg', quality=88)
print(json.dumps({'skala': round(SKL, 3), **{k: v['vridpunkt'] for k, v in rigg.items()}}))
