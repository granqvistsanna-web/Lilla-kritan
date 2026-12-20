# Mammas kritbrus och svaga vita prickar (mamma-prickar.py, Sanna 20/12: "i like it") på de tre små: rosa dinon, blå och gul.
# Prickarna skalas efter texeltätheten mot mammas, så att de blir lika stora i bild; inga i ansiktet och inga vid sömmarna.
# python3 sma-prickar.py [--mask]   (--mask sparar ansikts- och kroppsmasken som mask-*.jpg att titta på)
# Sedan: fargskift.py på *-prickar.* -> *-skift.* (se nedan)
import sys, json, struct, numpy as np, cv2
R = '/Users/sannagranqvist/Documents/Lilla-kritan/'
U = R + 'avsnitt/101-var-ar-mamma/utkast-5/farg/'
M = R + 'produktion/meshy-prov/'
# glb, textur (- = glb:ns egen), ut, skala i filmen, ansiktsben, prickarnas styrka (ljusa färger lite svagare)
SMA = [('dino', M + 'da1-dino/dino5-rigg.glb', M + 'da1-dino/mat-i-tradet/media/dino-tex-krita.png', U + 'dino-prickar.png', 0.75, ['head', 'head_01', 'head_02', 'head_03', 'head_04'], 0.5),
       ('bla', M + 'da1-syskon-bla/syskon-bla3-rigg.glb', U + 'syskon-bla.jpg', U + 'bla-prickar.jpg', 1.0, ['neck2', 'head'], 0.6),
       ('gul', M + 'da1-syskon-gul/syskon-gul3-rigg.glb', '-', U + 'gul-prickar.jpg', 0.9, ['neck1', 'head'], 0.5)]
MAMMA = (M + 'da1-mamma/mamma3-lila-rigg.glb', 2.57)

T = {5126: ('f4', 4), 5123: ('u2', 2), 5125: ('u4', 4), 5121: ('u1', 1)}
N = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
def las(glb):
    f = open(glb, 'rb').read()
    jl = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + jl]); b = f[20 + jl + 8:]
    def acc(i):
        a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
        dt, sz = T[a['componentType']]; n = N[a['type']]
        off = bv.get('byteOffset', 0) + a.get('byteOffset', 0); st = bv.get('byteStride', sz * n)
        raw = np.frombuffer(b, dtype=np.uint8, count=st * (a['count'] - 1) + sz * n, offset=off)
        return np.lib.stride_tricks.as_strided(raw, (a['count'], sz * n), (st, 1)).copy().view(dt).reshape(a['count'], n).astype(np.float64)
    return j, b, acc

def prims(j, acc):
    for m in j['meshes']:
        for p in m['primitives']:
            a = p['attributes']
            if 'TEXCOORD_0' in a: yield a, acc(a['POSITION']), acc(a['NORMAL']), acc(a['TEXCOORD_0']), acc(p['indices']).astype(int).reshape(-1, 3)

def tathet(glb, skala):
    # texlar per meter i filmen: sqrt(UV-yta * 2048² / modellyta) / skala (median över trianglarna)
    j, b, acc = las(glb); d = []
    for a, pos, nor, uv, ind in prims(j, acc):
        p, q = pos[ind], uv[ind] * 2048
        A3 = np.linalg.norm(np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]), axis=1) / 2
        A2 = np.abs(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])) / 2
        ok = A3 > 1e-12; d.append(np.sqrt(A2[ok] / A3[ok]))
    return np.median(np.concatenate(d)) / skala

def masker(glb, W, H, ben):
    # kropp: där texturen används; ansikte: vertexar med mest vikt på huvudbenen och normal framåt/åt sidan
    j, b, acc = las(glb)
    skin = j['skins'][0]; leder = [j['nodes'][i].get('name') for i in skin['joints']]
    bi = [leder.index(n) for n in ben if n in leder]
    kropp = np.zeros((H, W), np.uint8); ans = np.zeros((H, W), np.uint8)
    for a, pos, nor, uv, ind in prims(j, acc):
        jo = acc(a['JOINTS_0']).astype(int); we = acc(a['WEIGHTS_0'])
        w = sum((we * (jo == k)).sum(1) for k in bi)
        n = nor / np.maximum(np.linalg.norm(nor, axis=1, keepdims=True), 1e-6)
        fr = (w > 0.45) & (n[:, 2] > -0.25)
        px = (uv * [W, H]).astype(np.int32)
        for t in ind:
            pts = px[t].reshape(-1, 1, 2)
            cv2.fillConvexPoly(kropp, pts, 1)
            if fr[t].sum() >= 2: cv2.fillConvexPoly(ans, pts, 1)
    # hela ön ska vara kropp (sprickor mellan trianglarna stängs), ansiktet med marginal
    kropp = cv2.morphologyEx(kropp, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    ans = cv2.dilate(cv2.morphologyEx(ans, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)), np.ones((25, 25), np.uint8))
    return kropp, ans

def bild(glb, tin):
    if tin != '-': return cv2.imread(tin)
    j, b, acc = las(glb)
    bc = j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']
    bv = j['bufferViews'][j['images'][j['textures'][bc]['source']]['bufferView']]
    return cv2.imdecode(np.frombuffer(b[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']], np.uint8), cv2.IMREAD_COLOR)

dm = tathet(*MAMMA)
tackm = masker(MAMMA[0], 2048, 2048, [])[0].mean()   # hur stor del av mammas textur kroppen täcker
for namn, glb, tin, tut, skala, ben, styrka in SMA:
    im = bild(glb, tin); H, W = im.shape[:2]
    k = tathet(glb, skala) / dm        # hur många gånger fler texlar per meter i bild än mamman
    # full skalning (k 2,5–3,2) gav fläckigt brus och stora suddiga prickar; mammas syns fint och små i bild, så bara en del av k
    k = min(k, 1.4)
    kropp, ans = masker(glb, W, H, ben)
    # 21 px erosion i mammas 2048 = avståndet från sömmen; samma i bild
    e = max(7, int(round(21 * k * 0.6)) | 1)
    inne = cv2.erode(kropp, np.ones((e, e), np.uint8))
    spr = inne * (1 - ans)
    if '--mask' in sys.argv:
        v = im.copy(); v[ans > 0] = v[ans > 0] // 2 + [0, 0, 120]; v[kropp == 0] //= 3; v[(inne == 0) & (kropp > 0)] = v[(inne == 0) & (kropp > 0)] // 2 + [120, 0, 0]
        cv2.imwrite(U + f'mask-{namn}.jpg', v)
    rng = np.random.default_rng(7)
    ut = im.astype(np.float32)
    # bruset: samma styrka i färgen, kornens storlek i bild som mammas
    n1 = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 1.2 * k)
    n2 = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), 5 * k)
    mjuk = cv2.GaussianBlur(inne.astype(np.float32), (0, 0), 3)
    ut = ut + (n1 / n1.std() * 2.0 + n2 / n2.std() * 1.0)[:, :, None] * mjuk[:, :, None]
    # vita prickar: lika stora i bild som mammas, lika tätt per yta i bild (550 på mammas kropp -> per texel / k²)
    antal = int(550 / tackm * kropp.mean() / (k * k) * 1.0)
    lay = np.zeros((H, W), np.float32); n = 0
    for _ in range(antal * 3):
        if n >= antal: break
        x, y = rng.integers(0, W), rng.integers(0, H)
        if not spr[y, x]: continue
        r = rng.uniform(1.8, 5.0) * k; a = rng.uniform(0.3, 0.7)
        cv2.ellipse(lay, ((float(x), float(y)), (r * 2, r * rng.uniform(1.4, 2.2)), float(rng.uniform(0, 180))), a, -1, lineType=cv2.LINE_AA); n += 1
    lay = np.clip(cv2.GaussianBlur(lay, (0, 0), 0.9), 0, 1)[:, :, None] * spr[:, :, None]
    # vitt med en aning av färgen under, så att det inte blir damm på de ljusa
    vit = np.array([246, 240, 250], np.float32) * 0.85 + ut * 0.15
    ut = ut * (1 - lay * styrka) + vit * (lay * styrka)
    cv2.imwrite(tut, np.clip(ut, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
    print(namn, 'k', round(k, 2), 'kropp', round(kropp.mean(), 3), 'prickar', n, '->', tut)
