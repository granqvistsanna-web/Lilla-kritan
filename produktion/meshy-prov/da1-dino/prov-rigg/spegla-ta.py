# Höger framtå lika stark som vänster (hjälten, 20/12): frontToe.R tar bara 57 % av den vikt frontToe.L tar
# (30° vrider foten 15 mm i stället för 27 mm), så höger framfot böjer sig knappt.
# För varje hörn som höger underben och tå delar på hämtas spegelhörnet (x → −x, närmaste hörn) och tåns andel
# av vänster underben + tå där. Summan för hörnet är oförändrad; kropp, övre ben och vänster sida rörs inte.
# python3 spegla-ta.py ../dino5-rigg.glb dino6-rigg.glb
import json, struct, sys, numpy as np
from scipy.spatial import cKDTree

IN, UT = sys.argv[1], sys.argv[2]
f = bytearray(open(IN, 'rb').read())
L = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + L]); BIN = 20 + L + 8
sk = j['skins'][0]; NAMN = [j['nodes'][i]['name'] for i in sk['joints']]

def vy(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    dt = {5126: np.float32, 5121: np.uint8, 5123: np.uint16}[a['componentType']]; n = {'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[a['type']]
    assert bv.get('byteStride', 0) in (0, np.dtype(dt).itemsize * n)
    return BIN + bv.get('byteOffset', 0) + a.get('byteOffset', 0), dt, n, a['count']
def las(i):
    o, dt, n, c = vy(i); return np.frombuffer(bytes(f[o:o + np.dtype(dt).itemsize * n * c]), dtype=dt).reshape(c, n).copy()
def skriv(i, arr):
    o, dt, n, c = vy(i); b = np.ascontiguousarray(arr.astype(dt)).tobytes(); f[o:o + len(b)] = b

at = j['meshes'][0]['primitives'][0]['attributes']
P = las(at['POSITION']).astype(float); J = las(at['JOINTS_0']).astype(int); W = las(at['WEIGHTS_0']).astype(float)
full = np.zeros((len(P), len(NAMN))); np.add.at(full, (np.repeat(np.arange(len(P)), 4), J.ravel()), W.ravel())
lw, tl, rw, tr = (NAMN.index(n) for n in ('frontLwr.L', 'frontToe.L', 'frontLwr.R', 'frontToe.R'))
_, spegel = cKDTree(P).query(P * np.array([-1, 1, 1]))
summa = full[:, rw] + full[:, tr]
vl = full[spegel, lw] + full[spegel, tl]
m = (summa > 1e-4) & (vl > 1e-4) & (P[:, 0] < 0)
andel = full[spegel, tl] / np.maximum(vl, 1e-9)
fore = full[:, tr].sum()
full[m, tr] = summa[m] * andel[m]; full[m, rw] = summa[m] * (1 - andel[m])
print(f'hörn {m.sum()}, frontToe.R vikt {fore:.0f} → {full[:, tr].sum():.0f} (frontToe.L {full[:, tl].sum():.0f})')
topp = np.argsort(-full, axis=1)[:, :4]; nw = np.take_along_axis(full, topp, 1); nw /= nw.sum(1, keepdims=True)
skriv(at['JOINTS_0'], topp); skriv(at['WEIGHTS_0'], nw)
open(UT, 'wb').write(f); print('skrev', UT)
