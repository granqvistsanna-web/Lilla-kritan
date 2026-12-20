#!/usr/bin/env python3
"""Hjältens textur (DA-1): Meshys färgtextur + kritkorn + prickarna + kantutfyllnad.

    python3 textur/bake-krita.py [--utan-kant] [--ut fil.png]

Körs från da1-dino/. Skriver mat-i-tradet/media/dino-tex-krita.png och fframes/media/dino-tex-krita.png
(samma fil; alla hjältens crates och 101 laddar den första).

1. Grund: färgtexturen inbäddad i dino5-rigg.glb (bild 0, Meshys textur med ögat bortmålat).
2. Kritkorn, kritdrag och papperets tand, svagt (samma brus och frön som 19/12, så resultatet blir detsamma).
3. Prickarna ur ansikte.json målade på rätt UV (närmaste punkt, storlek ur UV-tätheten), prick.png.
4. Kantutfyllnad: UV-öarna ligger på svart. Varje ö fylls ut med sin egen färg (närmaste bildpunkt i ön) över
   hela den svarta ytan, så att bilinjär filtrering och mipmaps vid sömmarna aldrig drar in svart
   (tunna mörka streck längs magkanten och knäna, 20/12). Ön räknas ur UV-trianglarna, inte ur färgen.

--mjuk-sula (förslag 20/12, inte standard): fotsulorna är platta mörkare skivor i en kall malvarosa. Med flaggan målas
de om i fotens egen rosa, en aning mörkare mot mitten, med Meshys korn kvar; skrivs till textur/dino-tex-mjuk-sula.png.
"""
import argparse, io, json, struct
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

GLB = 'dino5-rigg.glb'
# prickarnas plats räknades 19/12 i dino2-riggens benrum (ansikte.json:s prickar); dino3–5 har flyttade benleder
GLB_PRICKAR = 'dino2-rigg.glb'
UT = ['mat-i-tradet/media/dino-tex-krita.png', 'fframes/media/dino-tex-krita.png']


def las_glb(fil):
    b = open(fil, 'rb').read()
    n = struct.unpack('<I', b[12:16])[0]
    j = json.loads(b[20:20 + n])
    return b, j, 20 + n + 8


def accessor(b, j, B, i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    o = B + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    comp = {5126: 'f4', 5125: 'u4', 5123: 'u2'}[a['componentType']]
    k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    r = np.frombuffer(b, dtype=comp, count=a['count'] * k, offset=o)
    return r.reshape(a['count'], k) if k > 1 else r


def grund(b, j, B):
    im = j['images'][0]; bv = j['bufferViews'][im['bufferView']]; o = B + bv.get('byteOffset', 0)
    return Image.open(io.BytesIO(b[o:o + bv['byteLength']])).convert('RGB')


def kritkorn(t):
    H, W, _ = t.shape
    def brus(skala, seed):
        g = np.random.default_rng(seed).random((max(2, H // skala), max(2, W // skala))).astype(np.float32)
        return np.asarray(Image.fromarray((g * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)).astype(np.float32) / 255
    fint = brus(1, 1) * 0.5 + brus(2, 2) * 0.5
    tand = np.clip((fint - 0.66) * 4, 0, 1)
    g = np.random.default_rng(3).random((H // 3, W // 32)).astype(np.float32)
    drag = np.asarray(Image.fromarray((g * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC).rotate(28, resample=Image.BICUBIC)).astype(np.float32) / 255
    moln = brus(64, 4) * 0.6 + brus(24, 5) * 0.4
    ljus = t + (1 - t) * 0.55
    f = 0.11 * tand + 0.045 * np.clip((drag - 0.5) * 2.2, 0, 1) + 0.05 * np.clip((moln - 0.5) * 2, 0, 1)
    mork = 0.035 * np.clip((0.45 - drag) * 2.5, 0, 1) + 0.04 * np.clip((0.5 - moln) * 2, 0, 1)
    return (t * (1 - f[..., None]) + ljus * f[..., None]) * (1 - mork[..., None])


def prickar(tex, P, UV, I, j):
    N = j['nodes']; parent = {}
    for i, nd in enumerate(N):
        for c in nd.get('children', []): parent[c] = i
    def world(i):
        t = np.zeros(3)
        while i is not None: t += np.array(N[i].get('translation', [0, 0, 0])); i = parent.get(i)
        return t
    namn = {nd.get('name'): i for i, nd in enumerate(N)}
    fix = lambda s: s.replace('LegR_', 'Leg.R_').replace('LegL_', 'Leg.L_')
    a = json.load(open('ansikte.json'))
    S = a['skala'] / 1.9; W = tex.width
    prick = Image.open('textur/prick.png')
    tri_of = {}
    for t, tri in enumerate(I):
        for v in tri: tri_of.setdefault(int(v), t)
    for pk in a['prickar']:
        bi = namn[fix(pk['ben'])]; q = world(bi) + np.array(pk['p'])
        v = int(np.linalg.norm(P - q, axis=1).argmin())
        A, Bv, C = I[tri_of[v]]
        dens = np.mean([np.linalg.norm((UV[p1] - UV[p2]) * W) / max(np.linalg.norm(P[p1] - P[p2]), 1e-6) for p1, p2 in [(A, Bv), (Bv, C), (C, A)]])
        rpx = 0.045 * S * pk['r'] * dens
        cx, cy = UV[v] * W
        st = prick.resize((max(2, int(rpx * 2.4)), max(2, int(rpx * 2.4 * 0.85))))
        tex.paste(st, (int(cx - st.width / 2), int(cy - st.height / 2)), st)
    return tex


def oarna(UV, I, W, H):
    """bildpunkter som täcks av någon UV-triangel (öarna), en bildpunkt utvidgat så att kanten räknas in"""
    m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
    for tri in I:
        d.polygon([(float(UV[v][0] * W), float(UV[v][1] * H)) for v in tri], fill=255)
    return ndimage.binary_dilation(np.asarray(m) > 0, iterations=1)


def kant(t, o):
    """utanför öarna: färgen från närmaste bildpunkt i en ö"""
    _, (iy, ix) = ndimage.distance_transform_edt(~o, return_indices=True)
    return t[iy, ix]


def mjuk_sula(t, P, UV):
    """sulskivorna (hörnen längst ned, deras färg) i fotens egen rosa, mitten högst 6 % mörkare, mjuk kant"""
    H, W, _ = t.shape
    nere = P[:, 1] < P[:, 1].min() + 0.012
    uv = (UV[nere] * [W, H]).astype(int).clip(0, [W - 1, H - 1])
    nara = np.zeros((H, W), bool); nara[uv[:, 1], uv[:, 0]] = True
    nara = ndimage.binary_dilation(nara, iterations=25)
    c = t[uv[:, 1], uv[:, 0]]; skiva_f = np.median(c[c[:, 0] < 0.92], 0)   # skivan är mörkare än fotens rosa (R ≈ 0,86 mot 0,95)
    skiva = nara & (np.linalg.norm(t - skiva_f, axis=2) < 0.06)
    skiva = ndimage.binary_opening(ndimage.binary_fill_holes(skiva), iterations=2)
    lab, n = ndimage.label(skiva)
    ut = t.copy(); korn = t - ndimage.gaussian_filter(t, (6, 6, 0))
    for k in range(1, n + 1):
        m = lab == k
        if m.sum() < 10000: continue   # bara de fyra skivorna, inte små fläckar i samma ton
        ring = ndimage.binary_dilation(m, iterations=40) & ~ndimage.binary_dilation(m, iterations=3)
        rc = t[ring]; hud = np.median(rc[(rc[:, 0] > 0.92) & (rc[:, 1] < 0.6)], 0)   # fotens rosa runt skivan, inte den ljusa ringen
        d = ndimage.distance_transform_edt(m); d = np.clip(d / max(d.max(), 1), 0, 1)
        mal = hud[None, None, :] * (1 - 0.06 * (d * d * (3 - 2 * d)))[..., None] + 0.6 * korn
        w = np.clip(ndimage.gaussian_filter(ndimage.binary_dilation(m, iterations=4).astype(np.float32), 2.5) * 1.6, 0, 1)[..., None]   # över skivans mörka kantlinje
        ut = ut * (1 - w) + np.clip(mal, 0, 1) * w
        print(f'sula {k}: {m.sum()} px, {np.round(skiva_f * 255)} → {np.round(hud * 255)}')
    return ut


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--utan-kant', action='store_true', help='som före 20/12 (svart runt öarna), för jämförelse')
    ap.add_argument('--ut', help='skriv bara hit')
    ap.add_argument('--mjuk-sula', action='store_true', help='förslag: sulorna i fotens egen rosa (textur/dino-tex-mjuk-sula.png)')
    arg = ap.parse_args()
    b, j, B = las_glb(GLB)
    pr = j['meshes'][0]['primitives'][0]
    P = accessor(b, j, B, pr['attributes']['POSITION']).astype(np.float64)
    UV = accessor(b, j, B, pr['attributes']['TEXCOORD_0']).astype(np.float64)
    I = accessor(b, j, B, pr['indices']).reshape(-1, 3)
    g = grund(b, j, B)
    t = np.asarray(g).astype(np.float32) / 255
    if arg.mjuk_sula: t = mjuk_sula(t, P, UV)
    t = kritkorn(t)
    tex = Image.fromarray((np.clip(t, 0, 1) * 255).astype(np.uint8))
    b2, j2, B2 = las_glb(GLB_PRICKAR)
    tex = prickar(tex, P, UV, I, j2)
    if not arg.utan_kant:
        o = oarna(UV, I, tex.width, tex.height)
        tex = Image.fromarray(kant(np.asarray(tex), o))
        print(f'öarna täcker {o.mean():.1%}; resten utfyllt med närmaste öns färg')
    for f in ([arg.ut] if arg.ut else ['textur/dino-tex-mjuk-sula.png'] if arg.mjuk_sula else UT):
        tex.save(f, optimize=True); print('skrev', f)


if __name__ == '__main__':
    main()
