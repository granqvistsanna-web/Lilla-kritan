# Tyget på nallen (Sanna 21/12: "anything we can do to get a more fabric material for teddy"): en normalkarta bakad ur nallens
# egen yta, så att plyschen sitter fast på kroppen och bara fångar ljuset (inget korn i bild som glider).
# Varje texel i UV får sin 3D-punkt; höjden är brus i 3D (små lugg-tussar + finare fibrer), lutningen läggs i ytans plan
# och skrivs i tangentrummet (dP/du, dP/dv, som renderaren räknar). Tröjan (röd i färgkartan) får finare, svagare stickning.
#   python3 produktion/meshy-prov/nalle/nalle-tyg.py produktion/kritans-resa/savann-prov/fframes/data/nalle.glb ut.png
import json, struct, sys, io, numpy as np
from PIL import Image

b = open(sys.argv[1], 'rb').read()
L = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + L]); B0 = 20 + L + 8
def acc(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; n = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    dt = {5126: np.float32, 5125: np.uint32, 5123: np.uint16, 5121: np.uint8}[a['componentType']]
    off = B0 + v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride', 0)
    if st and st != n * np.dtype(dt).itemsize:
        raw = np.frombuffer(b, np.uint8, a['count'] * st, off).reshape(-1, st)[:, :n * np.dtype(dt).itemsize]
        return np.ascontiguousarray(raw).view(dt).reshape(-1, n)
    return np.frombuffer(b, dt, a['count'] * n, off).reshape(-1, n) if n > 1 else np.frombuffer(b, dt, a['count'], off)
pr = j['meshes'][0]['primitives'][0]; at = pr['attributes']
P, Nv, UV, I = acc(at['POSITION']).astype(float), acc(at['NORMAL']).astype(float), acc(at['TEXCOORD_0']).astype(float), acc(pr['indices']).reshape(-1, 3)
img = j['images'][0]; v = j['bufferViews'][img['bufferView']]
farg = np.asarray(Image.open(io.BytesIO(b[B0 + v.get('byteOffset', 0):B0 + v.get('byteOffset', 0) + v['byteLength']])).convert('RGB')).astype(int)
S = 2048; fh, fw = farg.shape[:2]
print('hörn', len(P), 'trianglar', len(I), 'höjd', P[:, 1].min().round(3), P[:, 1].max().round(3))

# 3D-brus (värdebrus, mjuk interpolation), meter
def hash3(x, y, z): h = (x * 73856093) ^ (y * 19349663) ^ (z * 83492791); h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) & 0xffff) / 65535.0
def vnoise(p):
    i = np.floor(p).astype(np.int64); f = p - i; u = f * f * (3 - 2 * f); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (u[:, 0] if dx else 1 - u[:, 0]) * (u[:, 1] if dy else 1 - u[:, 1]) * (u[:, 2] if dz else 1 - u[:, 2])
                r = r + w * hash3(i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz)
    return r
def hojd(p, troja):
    # plysch: tussar ca 9 mm och fibrer ca 2,5 mm; tröjan: stickning i lodräta rader
    plysch = 0.6 * vnoise(p / 0.009) + 0.4 * vnoise(p / 0.0025 + 17.3)
    stick = 0.75 * vnoise(p * np.array([1 / 0.0016, 1 / 0.0045, 1 / 0.0016]) + 5.1) + 0.25 * vnoise(p / 0.006 + 9.7)   # stickade maskor: smala lodräta rader
    return np.where(troja, stick, plysch)

# rasterisera i UV: 3D-punkt, normal och tangentram per texel
pos = np.zeros((S, S, 3)); nor = np.zeros((S, S, 3)); T = np.zeros((S, S, 3)); Bt = np.zeros((S, S, 3)); har = np.zeros((S, S), bool)
uvp = UV * S
for t in I:
    a, b2, c = uvp[t]; lo = np.floor(np.minimum(np.minimum(a, b2), c)).astype(int); hi = np.ceil(np.maximum(np.maximum(a, b2), c)).astype(int)
    lo = np.clip(lo, 0, S - 1); hi = np.clip(hi, 0, S - 1)
    xs, ys = np.meshgrid(np.arange(lo[0], hi[0] + 1) + 0.5, np.arange(lo[1], hi[1] + 1) + 0.5)
    d = (b2[1] - c[1]) * (a[0] - c[0]) + (c[0] - b2[0]) * (a[1] - c[1])
    if abs(d) < 1e-12: continue
    l0 = ((b2[1] - c[1]) * (xs - c[0]) + (c[0] - b2[0]) * (ys - c[1])) / d; l1 = ((c[1] - a[1]) * (xs - c[0]) + (a[0] - c[0]) * (ys - c[1])) / d; l2 = 1 - l0 - l1
    m = (l0 >= -0.02) & (l1 >= -0.02) & (l2 >= -0.02)
    if not m.any(): continue
    px, py = xs[m].astype(int), ys[m].astype(int); w = np.stack([l0[m], l1[m], l2[m]], 1)
    pos[py, px] = w @ P[t]; nor[py, px] = w @ Nv[t]
    # dP/du och dP/dv för triangeln
    e1, e2 = P[t[1]] - P[t[0]], P[t[2]] - P[t[0]]; du1, dv1 = UV[t[1]] - UV[t[0]]; du2, dv2 = UV[t[2]] - UV[t[0]]
    r = du1 * dv2 - du2 * dv1
    if abs(r) < 1e-14: continue
    T[py, px] = (e1 * dv2 - e2 * dv1) / r; Bt[py, px] = (e2 * du1 - e1 * du2) / r; har[py, px] = True
print('texlar', har.sum())

ix = np.where(har.ravel())[0]; p = pos.reshape(-1, 3)[ix]; n = nor.reshape(-1, 3)[ix]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
fy = np.clip((ix // S) * fh // S, 0, fh - 1); fx = np.clip((ix % S) * fw // S, 0, fw - 1); c = farg[fy, fx]
troja = (c[:, 0] > 150) & (c[:, 1] < 90) & (c[:, 2] < 90)
e = 0.0004; g = np.zeros_like(p)
for k in range(3):
    dp = np.zeros(3); dp[k] = e; g[:, k] = (hojd(p + dp, troja) - hojd(p - dp, troja)) / (2 * e)
STYRKA = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0032   # höjdens amplitud i m (ca 3 mm): lutningen = STYRKA × brusets gradient
gs = g - (g * n).sum(1, keepdims=True) * n
nb = n - STYRKA * gs; nb /= np.linalg.norm(nb, axis=1, keepdims=True)
t = T.reshape(-1, 3)[ix]; t = t - (t * n).sum(1, keepdims=True) * n; t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9
bt = Bt.reshape(-1, 3)[ix]; bt = bt - (bt * n).sum(1, keepdims=True) * n - (bt * t).sum(1, keepdims=True) * t; bt /= np.linalg.norm(bt, axis=1, keepdims=True) + 1e-9
ts = np.stack([(nb * t).sum(1), (nb * bt).sum(1), (nb * n).sum(1)], 1)
ut = np.zeros((S * S, 3)); ut[:] = (0, 0, 1); ut[ix] = ts
# fyll ut över öarnas kanter (så att mipnivåerna inte blandar in platt blått)
ut = ut.reshape(S, S, 3); fyllt = har.copy()
for _ in range(8):
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        k = np.roll(fyllt, (dy, dx), (0, 1)) & ~fyllt; ut[k] = np.roll(ut, (dy, dx), (0, 1))[k]; fyllt |= k
Image.fromarray(((ut * 0.5 + 0.5) * 255).round().clip(0, 255).astype(np.uint8)).save(sys.argv[2])
print('lutning, medel', np.degrees(np.arccos(np.clip(ts[:, 2], -1, 1))).mean().round(1), 'grader; tröja', troja.mean().round(2))
