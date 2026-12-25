#!/usr/bin/env python3
"""Riggar flygödlans unge: flygodleunge.glb (Meshy) -> flygodleunge-rigg.glb. Kör här: python3 bygg-rigg.py
Meshy riggar inte flygödlor (unsupported_body_type, 2026-12-25). Varje punkt får ett ben ur sin plats, sedan jämnas vikterna
ut längs ytan (inte genom luften), så klorna som står nära huvudet följer aldrig med det. Ränderna på ryggen målas bort."""
import json, os, struct, numpy as np, cv2
from scipy.sparse import coo_matrix, diags
from scipy.sparse.csgraph import connected_components

b = open('flygodleunge.glb', 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); B = b[28 + n:]
def acc(i):
    a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; t = {5126: '<f4', 5125: '<u4', 5123: '<u2'}[a['componentType']]; k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    return np.frombuffer(B, t, a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k)
pr = J['meshes'][0]['primitives'][0]; P, N, UV, I = (acc(i) for i in (pr['attributes']['POSITION'], pr['attributes']['NORMAL'], pr['attributes']['TEXCOORD_0'], pr['indices'])); T = I.reshape(-1, 3).astype(int)

# ---- lederna, i modellens rum (+z fram, y upp, vingarna i x) ----
LED = {'kropp': (0, -.55, 0), 'huvud': (0, -.09, 0), 'axelV': (-.27, -.17, -.02), 'handV': (-.58, -.1, -.03), 'axelH': (.27, -.17, -.02), 'handH': (.58, -.1, -.03),
       'benV': (-.19, -.66, 0), 'fotV': (-.21, -.86, -.03), 'benH': (.19, -.66, 0), 'fotH': (.21, -.86, -.03), 'svans': (0, -.55, -.24), 'svans2': (.1, -.68, -.4)}
FAR = {'huvud': 'kropp', 'axelV': 'kropp', 'handV': 'axelV', 'axelH': 'kropp', 'handH': 'axelH', 'benV': 'kropp', 'fotV': 'benV', 'benH': 'kropp', 'fotH': 'benH', 'svans': 'kropp', 'svans2': 'svans'}
NAMN = list(LED); ID = {k: i for i, k in enumerate(NAMN)}

# ---- svetsat nät: samma punkt med flera uv blir en ----
_, forst, inv = np.unique(np.round(P, 5), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); W = P[forst]; F = inv[T]; m = len(W)
e = np.vstack([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); e = np.vstack([e, e[:, ::-1]]); A = coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (m, m)).tocsr(); A.data[:] = 1
x, y, z = W.T; ax = abs(x); r = np.hypot(x, z)
fri = ~((y < -.05) & (r < .29)); fri[(y < -.14)] = False                       # halsen spärras: det som hänger ihop med kammen är huvudet
idx = np.where(fri)[0]; k_, lab = connected_components(A[idx][:, idx]); topp = lab[np.where(idx == np.argmax(np.where(z < -.3, y, -9)))[0][0]]
huvud = np.zeros(m, bool); huvud[idx[lab == topp]] = True
s = np.where(x < 0, 0, 1); ben = np.full(m, ID['kropp'])
svans = (z < -.25) & (y < -.33); vinge = ~huvud & (ax > .29) & (y > -.52)
lar = ~svans & (((ax > .19) & (y < -.6)) | ((ax > .06) & (y < -.74)))
for i, h in enumerate('VH'):
    ben[vinge & (s == i)] = ID['axel' + h]; ben[vinge & (s == i) & (ax > .58)] = ID['hand' + h]; ben[lar & (s == i)] = ID['ben' + h]; ben[lar & (s == i) & (y < -.86)] = ID['fot' + h]
ben[svans] = ID['svans']; ben[svans & (z < -.41)] = ID['svans2']; ben[huvud] = ID['huvud']
V = np.eye(len(NAMN))[ben]; D = diags(1 / np.maximum(1, np.asarray(A.sum(1)).ravel())) @ A
for _ in range(45): V = .5 * V + .5 * (D @ V)
# framsidan (magen) hör till kroppen: annars drar den lyfta vingen maghuden åt sidan
mage = np.clip((z + .02) / .08, 0, 1) * np.clip((-.2 - y) / .08, 0, 1) * np.clip((.42 - ax) / .06, 0, 1)
for k in ('axelV', 'handV', 'axelH', 'handH'): d = V[:, ID[k]] * mage; V[:, ID[k]] -= d; V[:, ID['kropp']] += d
for _ in range(6): V = .5 * V + .5 * (D @ V)
print({k: int((ben == i).sum()) for k, i in ID.items()}, 'huvud y', W[huvud, 1].min().round(3), 'huvud |x|max', ax[huvud].max().round(2))
o = np.argsort(-V, 1)[:, :4]; w = np.take_along_axis(V, o, 1); w[w < .004] = 0; w /= w.sum(1, keepdims=True)
JO = o[inv].astype('<u2'); WE = w[inv].astype('<f4'); JO[WE == 0] = 0

# ---- texturen: ljusa ränder på ryggen, sidorna och svansen blir hudens orange ----
bi = J['images'][0]; v = J['bufferViews'][bi['bufferView']]; tex = cv2.imdecode(np.frombuffer(B, 'u1', v['byteLength'], v.get('byteOffset', 0)), 1); H = tex.shape[0]
c = P[T].mean(1); fram = N[T].mean(1)[:, 2]
rygg = ((c[:, 2] < -.02) & (abs(c[:, 0]) < .47) & ~((abs(c[:, 0]) > .3) & (c[:, 1] > -.5))) | (c[:, 1] > .1) | huvud[F].all(1)
mask = np.zeros((H, H), 'u1')
for t in T[rygg]: cv2.fillConvexPoly(mask, np.round(UV[t] * H).astype(np.int32), 255)
hsv = cv2.cvtColor(tex, cv2.COLOR_BGR2HSV); ljus = (hsv[..., 1] < 125) & (mask > 0); hud = np.median(tex[(mask > 0) & ~ljus], 0)
ljus = cv2.dilate(ljus.astype('u1'), np.ones((9, 9))) & (mask > 0); tex[ljus > 0] = hud; print('hud (bgr)', hud, 'ommålat', int(ljus.sum()), 'av', H * H)
cv2.imwrite('flygodleunge-tex.png', tex); png = cv2.imencode('.png', tex)[1].tobytes()

# ---- större kam och näbb, närmare mammans (Sanna 2026-12-25: "Bigger crest first") ----
KAM, NABB = float(os.environ.get('KAM', .6)), float(os.environ.get('NABB', .15))   # så mycket längre, i modellens mått
sm = lambda v, a, b_: (lambda u: u * u * (3 - 2 * u))(np.clip((v - a) / (b_ - a), 0, 1))
W2 = W.copy(); rot, spets = np.array([.03, .66, -.27]), np.array([.066, .925, -.53]); d = spets - rot; L = np.linalg.norm(d); d /= L; q = W - rot; t = q @ d; rad = np.linalg.norm(q - t[:, None] * d, axis=1)
BAK = float(os.environ.get('BAK', 1.05)); rikt = np.array([0, 1, -BAK]); rikt /= np.linalg.norm(rikt)   # kammens lutning: 0 = rakt upp, 1 = 45° bakåt
g = huvud * sm(t, .1 * L, L) * (1 - sm(rad, .2, .34)); bred = huvud * sm(t, 0, .5 * L) * (1 - sm(t, .55 * L, 1.1 * L)) * (1 - sm(rad, .2, .34))
u_ = W - np.array([0, .4, 0]); vin = np.arccos(np.clip(u_ @ rikt / np.linalg.norm(u_, axis=1), -1, 1))
W2 += (q - t[:, None] * d) * (.85 * bred)[:, None] + (KAM * (.5 * g + .5 * huvud * np.clip(1 - vin / 1.25, 0, 1) ** 2.2))[:, None] * rikt   # hela bakhuvudet dras ut mot kammen, som mammans, och spetsen lite till
skarv = (huvud * np.exp(-((t + .02) / .16) ** 2) * (1 - sm(rad, .26, .46)))[:, None]   # vecket där kammen möter huvudet jämnas ut
for _ in range(int(os.environ.get('JAMN', 150))): W2 += .9 * skarv * (D @ W2 - W2)
nr = np.hypot((x + .02) / 1.15, y - .15); W2 += (huvud * (z > .1) * np.clip(1 - nr / .33, 0, 1) ** 1.6)[:, None] * NABB * np.array([0, -.22, 1.])   # näbben: framåt och lite neråt
rort = np.linalg.norm(W2 - W, axis=1) > 1e-5; fn = np.cross(W2[F[:, 1]] - W2[F[:, 0]], W2[F[:, 2]] - W2[F[:, 0]]); N2 = np.zeros((m, 3))
for k in range(3): np.add.at(N2, F[:, k], fn)
N2 /= np.linalg.norm(N2, axis=1, keepdims=True) + 1e-12; P = np.where(rort[inv][:, None], W2[inv], P); N = np.where(rort[inv][:, None], N2[inv], N); print('kamspets', W2[np.argmax(W2[:, 1])].round(3), 'näbbspets', W2[np.argmax(W2[:, 2])].round(3))

# ---- GLB med skelett ----
ut, vy, ac = b'', [], []
def lagg(d, typ=None, ct=None, mal=None, **kw):
    global ut
    r_ = d if isinstance(d, bytes) else d.tobytes(); ut += b'\0' * (-len(ut) % 4); vy.append({'buffer': 0, 'byteOffset': len(ut), 'byteLength': len(r_), **({'target': mal} if mal else {})}); ut += r_
    if typ: ac.append({'bufferView': len(vy) - 1, 'componentType': ct, 'count': len(d), 'type': typ, **kw}); return len(ac) - 1
    return len(vy) - 1
IBM = np.tile(np.eye(4, dtype='<f4'), (len(NAMN), 1, 1))
for i, k in enumerate(NAMN): IBM[i, 3, :3] = -np.array(LED[k])                   # kolumnvis: förflyttningen i sista raden
at = {'POSITION': lagg(P.astype('<f4'), 'VEC3', 5126, 34962, min=P.min(0).tolist(), max=P.max(0).tolist()), 'NORMAL': lagg(N.astype('<f4'), 'VEC3', 5126, 34962), 'TEXCOORD_0': lagg(UV.astype('<f4'), 'VEC2', 5126, 34962),
      'JOINTS_0': lagg(JO, 'VEC4', 5123, 34962), 'WEIGHTS_0': lagg(WE, 'VEC4', 5126, 34962)}
ind = lagg(I.astype('<u4'), 'SCALAR', 5125, 34963); ib = lagg(IBM, 'MAT4', 5126); bild = lagg(png)
nod = [{'name': k, 'translation': (np.array(LED[k]) - np.array(LED[FAR[k]] if k in FAR else (0, 0, 0))).round(5).tolist()} for k in NAMN]
for k, f in FAR.items(): nod[ID[f]].setdefault('children', []).append(ID[k])
nod.append({'name': 'unge', 'mesh': 0, 'skin': 0})
G = {'asset': {'version': '2.0', 'generator': 'bygg-rigg.py'}, 'scene': 0, 'scenes': [{'nodes': [ID['kropp'], len(NAMN)]}], 'nodes': nod, 'skins': [{'joints': list(range(len(NAMN))), 'skeleton': 0, 'inverseBindMatrices': ib}],
     'meshes': [{'primitives': [{'attributes': at, 'indices': ind, 'material': 0}]}], 'materials': [{'pbrMetallicRoughness': {'baseColorTexture': {'index': 0}, 'metallicFactor': 0, 'roughnessFactor': .8}}],
     'textures': [{'source': 0}], 'images': [{'bufferView': bild, 'mimeType': 'image/png'}], 'accessors': ac, 'bufferViews': vy, 'buffers': [{'byteLength': len(ut) + (-len(ut) % 4)}]}
j = json.dumps(G).encode(); j += b' ' * (-len(j) % 4); ut += b'\0' * (-len(ut) % 4)
open('flygodleunge-rigg.glb', 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(j) + len(ut)) + struct.pack('<I4s', len(j), b'JSON') + j + struct.pack('<I4s', len(ut), b'BIN\0') + ut)
