# Lagar magen i stegosaurus3-rigg.glb -> stegosaurus4-rigg.glb (Sanna 20/12: "the belly moves a lot at walk looks a bit messy").
# Meshys rigg gav magens undersida nästan bara till underbenen (rearHorselink, frontLwr, rearLwr …), så varje steg drog med magen.
# Hörn som står utanför benens pelare (räknade ur fötterna) får benens vikt flyttad till ryggraden (närmaste ryggben längs kroppen),
# mjukt över 5 cm vid pelarens kant. Benen själva och låren inne i pelaren är orörda.
# python3 laga-mage.py [in.glb] [ut.glb] [--marg 0.05]
import json, struct, sys, numpy as np

arg = [a for a in sys.argv[1:] if not a.startswith('--')]
IN = arg[0] if arg else 'stegosaurus3-rigg.glb'
UT = arg[1] if len(arg) > 1 else 'stegosaurus4-rigg.glb'
MARG = float(sys.argv[sys.argv.index('--marg') + 1]) if '--marg' in sys.argv else 0.05

f = bytearray(open(IN, 'rb').read())
L = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + L]); BIN = 20 + L + 8
sk = j['skins'][0]; NAMN = [j['nodes'][i]['name'] for i in sk['joints']]

def vy(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    dt = {5126: np.float32, 5121: np.uint8, 5123: np.uint16}[a['componentType']]; n = {'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[a['type']]
    size = np.dtype(dt).itemsize * n; st = bv.get('byteStride', 0) or size
    o = BIN + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    return o, st, dt, n, a['count']

def las(i):
    o, st, dt, n, c = vy(i)
    raw = np.frombuffer(bytes(f[o:o + st * c]), dtype=np.uint8).reshape(c, st)
    return raw[:, :np.dtype(dt).itemsize * n].copy().view(dt).reshape(c, n)

def skriv(i, arr):
    o, st, dt, n, c = vy(i)
    b = np.ascontiguousarray(arr.astype(dt)).view(np.uint8).reshape(c, -1)
    for k in range(c): f[o + k * st:o + k * st + b.shape[1]] = b[k].tobytes()

LED = {n: np.linalg.inv(m.reshape(4, 4).T)[:3, 3] for n, m in zip(NAMN, las(sk['inverseBindMatrices']).astype(float))}
BENORD = ('clavicle', 'front', 'rear')
BENIDX = [k for k, n in enumerate(NAMN) if n.startswith(BENORD)]
RYGG = [n for n in ('hips', 'spine_06', 'spine_05', 'spine_02', 'chest') if n in LED]
RYGGZ = np.array([LED[n][2] for n in RYGG]); RYGGI = [NAMN.index(n) for n in RYGG]

for m in j['meshes']:
    for p in m['primitives']:
        at = p['attributes']
        P = las(at['POSITION']).astype(float); J = las(at['JOINTS_0']).astype(int); W = las(at['WEIGHTS_0']).astype(float)
        # benens pelare: fötterna (under magen), en klunga per hörn
        y0 = P[:, 1].min(); fot = P[:, 1] < y0 + 0.08
        pel = []
        for sx in (1, -1):
            for sz in (1, -1):
                s = fot & (np.sign(P[:, 0]) == sx) & (np.sign(P[:, 2] - 0.0) == sz)
                c = P[s][:, [0, 2]].mean(0); r = np.percentile(np.linalg.norm(P[s][:, [0, 2]] - c, axis=1), 95)
                pel.append((c, r)); print('pelare', c.round(3), 'r', round(r, 3))
        xz = P[:, [0, 2]]
        ut = np.min([(np.linalg.norm(xz - c, axis=1) - r) for c, r in pel], axis=0)   # hur långt utanför närmaste pelare
        flytt = np.clip(ut / MARG, 0, 1)
        flytt[P[:, 1] < y0 + 0.08] = 0                       # fötterna rörs aldrig
        full = np.zeros((len(P), len(NAMN)))
        np.add.at(full, (np.repeat(np.arange(len(P)), 4), J.ravel()), W.ravel())
        benv = full[:, BENIDX].sum(1) * flytt
        full[:, BENIDX] *= (1 - flytt)[:, None]
        # till ryggraden: de två närmaste ryggbenen längs z
        z = np.clip(P[:, 2], RYGGZ.min(), RYGGZ.max()); ordn = np.argsort(RYGGZ); zs = RYGGZ[ordn]
        k = np.clip(np.searchsorted(zs, z) - 1, 0, len(zs) - 2); u = (z - zs[k]) / (zs[k + 1] - zs[k])
        ia = np.array(RYGGI)[ordn][k]; ib = np.array(RYGGI)[ordn][k + 1]
        np.add.at(full, (np.arange(len(P)), ia), benv * (1 - u)); np.add.at(full, (np.arange(len(P)), ib), benv * u)
        topp = np.argsort(-full, axis=1)[:, :4]; nw = np.take_along_axis(full, topp, 1); nw /= nw.sum(1, keepdims=True)
        print('hörn ändrade', int((flytt > 0).sum() if False else (benv > 1e-4).sum()), 'av', len(P))
        skriv(at['JOINTS_0'], topp); skriv(at['WEIGHTS_0'], nw)

open(UT, 'wb').write(f); print('skrev', UT)
