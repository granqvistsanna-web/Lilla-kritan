# Mjukare knän och hasor för djupa böjar (hjälten, 20/12: sov-läget med benen vikta mot magen).
# Meshy lade övergången mellan över- och underben 10–15 cm under knäleden, så underbenet vrids kring en punkt ovanför sin egen hud
# och huden mellan leden och övergången viks till en kil. Skriptet fördelar om varje hörns vikt mellan övre ben och knä
# (summan oförändrad) efter höjden mot knäleden: underbenets andel = smoothstep över ±band kring leden + mitt (meter, + = nedanför).
# Tår, kropp och mage rörs inte.
# python3 laga-knan.py dino4-rigg.glb dino5-rigg.glb [--mitt 0.0] [--band 0.05]
import json, struct, sys, numpy as np

arg = [a for a in sys.argv[1:] if not a.startswith('--')]
IN, UT = arg[0], arg[1]
opt = lambda n, d: float(sys.argv[sys.argv.index(n) + 1]) if n in sys.argv else d
MITT, BAND = opt('--mitt', 0.0), opt('--band', 0.05)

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

LED = {n: np.linalg.inv(m.reshape(4, 4).T)[:3, 3] for n, m in zip(NAMN, las(sk['inverseBindMatrices']).astype(float))}
BEN = [('frontLeg.L_01', 'frontLwr.L'), ('frontLeg.R_01', 'frontLwr.R'), ('rearLeg.L_01', 'rearHorselink.L'), ('rearLwr.R', 'rearHorselink.R')]
at = j['meshes'][0]['primitives'][0]['attributes']
P = las(at['POSITION']).astype(float); J = las(at['JOINTS_0']).astype(int); W = las(at['WEIGHTS_0']).astype(float)
full = np.zeros((len(P), len(NAMN))); np.add.at(full, (np.repeat(np.arange(len(P)), 4), J.ravel()), W.ravel())
for ovre, knae in BEN:
    iu, il = NAMN.index(ovre), NAMN.index(knae)
    summa = full[:, iu] + full[:, il]; m = summa > 1e-4
    t = np.clip((LED[knae][1] - P[:, 1] - MITT) / (2 * BAND) + 0.5, 0, 1); s = t * t * (3 - 2 * t)
    full[m, il] = summa[m] * s[m]; full[m, iu] = summa[m] * (1 - s[m])
    print(ovre, knae, 'hörn', int(m.sum()), 'led y', round(LED[knae][1], 3))
topp = np.argsort(-full, axis=1)[:, :4]; nw = np.take_along_axis(full, topp, 1); nw /= nw.sum(1, keepdims=True)
skriv(at['JOINTS_0'], topp); skriv(at['WEIGHTS_0'], nw)
open(UT, 'wb').write(f); print('skrev', UT, 'mitt', MITT, 'band', BAND)
