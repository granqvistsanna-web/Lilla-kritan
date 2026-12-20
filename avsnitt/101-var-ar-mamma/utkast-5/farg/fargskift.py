# Lager 2 (Sanna 20/12, bildboksstilen): mjukt färgskifte över kroppen, bakat i texturen ur modellens egen form.
# Ryggen och det som vetter uppåt en aning ljusare, buken, benen och det som vetter nedåt mörkare och varmare.
# Lager 1 bakat i samma textur: små mörka prickar där kroppen vetter nedåt och bort (buken, benen), så att de följer med figuren.
# python3 fargskift.py <modell.glb> <textur in | -> <textur ut>   (- = modellens egen basfärgsbild)
import sys, json, struct, numpy as np, cv2
glb, tin, tut = sys.argv[1:4]
f = open(glb, 'rb').read()
jl = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + jl]); b = f[20 + jl + 8:]
T = {5126: ('f4', 4), 5123: ('u2', 2), 5125: ('u4', 4), 5121: ('u1', 1)}
N = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
def acc(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    dt, sz = T[a['componentType']]; n = N[a['type']]
    off = bv.get('byteOffset', 0) + a.get('byteOffset', 0); st = bv.get('byteStride', sz * n)
    raw = np.frombuffer(b, dtype=np.uint8, count=st * (a['count'] - 1) + sz * n, offset=off)
    out = np.lib.stride_tricks.as_strided(raw, (a['count'], sz * n), (st, 1)).copy().view(dt).reshape(a['count'], n)
    return out.astype(np.float64)
if tin == '-':
    bc = j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']
    bv = j['bufferViews'][j['images'][j['textures'][bc]['source']]['bufferView']]
    im = cv2.imdecode(np.frombuffer(b[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']], np.uint8), cv2.IMREAD_COLOR).astype(np.float32)
else:
    im = cv2.imread(tin).astype(np.float32)
H, W = im.shape[:2]
hoj = np.zeros((H, W), np.float32); upp = np.zeros((H, W), np.float32); vikt = np.zeros((H, W), np.float32)
P = []; prims = []
for m in j['meshes']:
    for p in m['primitives']:
        a = p['attributes']
        if 'TEXCOORD_0' not in a: continue
        pos = acc(a['POSITION']); nor = acc(a['NORMAL']); uv = acc(a['TEXCOORD_0']); ind = acc(p['indices']).astype(int).reshape(-1, 3)
        prims.append((pos, nor, uv, ind)); P.append(pos)
allp = np.vstack(P); y0, y1 = np.percentile(allp[:, 1], 2), np.percentile(allp[:, 1], 98)
for pos, nor, uv, ind in prims:
    h = np.clip((pos[:, 1] - y0) / (y1 - y0), 0, 1)
    u = nor[:, 1] / np.maximum(np.linalg.norm(nor, axis=1), 1e-6)
    px = np.stack([uv[:, 0] * W, uv[:, 1] * H], 1)
    for tri in ind:
        q = px[tri].astype(np.float32)
        x0, yy0 = np.floor(q.min(0)).astype(int); x1, yy1 = np.ceil(q.max(0)).astype(int)
        x0, yy0 = max(x0, 0), max(yy0, 0); x1, yy1 = min(x1, W - 1), min(yy1, H - 1)
        if x1 < x0 or yy1 < yy0: continue
        gx, gy = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(yy0, yy1 + 1) + 0.5)
        (ax, ay), (bx, by), (cx, cy) = q
        d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(d) < 1e-9: continue
        l1 = ((by - cy) * (gx - cx) + (cx - bx) * (gy - cy)) / d
        l2 = ((cy - ay) * (gx - cx) + (ax - cx) * (gy - cy)) / d
        l3 = 1 - l1 - l2
        inn = (l1 >= -0.02) & (l2 >= -0.02) & (l3 >= -0.02)
        if not inn.any(): continue
        sl = (slice(yy0, yy1 + 1), slice(x0, x1 + 1))
        hoj[sl][inn] += (l1 * h[tri[0]] + l2 * h[tri[1]] + l3 * h[tri[2]])[inn]
        upp[sl][inn] += (l1 * u[tri[0]] + l2 * u[tri[1]] + l3 * u[tri[2]])[inn]
        vikt[sl][inn] += 1
ok = vikt > 0
hoj[ok] /= vikt[ok]; upp[ok] /= vikt[ok]
# fyll utanför öarna (så att mipmaps och sömmar inte blöder), mjuka övergångar
for a in (hoj, upp):
    a[~ok] = 0
    m = ok.astype(np.uint8)
    a[:] = cv2.inpaint(np.clip(a * 127 + 128, 0, 255).astype(np.uint8), (1 - m) * 255, 5, cv2.INPAINT_TELEA).astype(np.float32) / 127 - 128 / 127 if a is upp else \
        cv2.inpaint(np.clip(a * 255, 0, 255).astype(np.uint8), (1 - m) * 255, 5, cv2.INPAINT_TELEA).astype(np.float32) / 255
    a[:] = cv2.GaussianBlur(a, (0, 0), 6)
# ljus = uppåt och högt; mörk = nedåt och lågt
s = np.clip(0.55 * upp + 0.9 * (hoj - 0.5), -1, 1)[:, :, None]
ljus = np.array([1.035, 1.03, 1.025], np.float32)          # BGR: lite ljusare, neutralt
mork = np.array([0.87, 0.895, 0.94], np.float32)          # BGR: mörkare och varmare (mindre blått)
fakt = np.where(s > 0, 1 + (ljus - 1) * s, 1 + (1 - mork) * s)
ut = im * fakt
# prickarna: tätare ju mer skugga, mörkare ton av färgen under, svaga
rng = np.random.default_rng(5); sk = np.clip(-s[:, :, 0], 0, 1) * ok
lay = np.zeros((H, W), np.float32); r0 = W / 2048
for _ in range(int(9000 * r0 * r0)):
    x, y = rng.integers(0, W), rng.integers(0, H)
    if rng.random() > sk[y, x] * 1.6: continue
    cv2.circle(lay, (int(x), int(y)), max(1, int(round(rng.uniform(1.0, 2.6) * r0))), float(rng.uniform(0.35, 0.8)), -1, lineType=cv2.LINE_AA)
lay = np.clip(cv2.GaussianBlur(lay, (0, 0), 0.7), 0, 1)[:, :, None] * 0.32
ut = ut * (1 - lay) + ut * np.array([0.66, 0.7, 0.78], np.float32) * lay
cv2.imwrite(tut, np.clip(ut, 0, 255).astype(np.uint8))
print('klar', tut, 'täckning', ok.mean().round(3))
