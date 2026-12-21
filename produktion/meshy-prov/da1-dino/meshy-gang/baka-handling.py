# Bakar en Meshy-handling (sitta, sova, resa sig …) till bild-för-bild-rotationer per ben för dinon i 101 (Sanna 21/12: "look at
# animations from meshy"). Till skillnad från bake.py (gången, en loop) dras ingen medelhållning bort: riggen är dinons egen
# (01a29006, samma skelett och vilopose som dino5-rigg.glb), så rotationerna läggs på som de är. root_y = rotens höjd mot vilan.
# python3 baka-handling.py fox-sit.glb  ->  fox-sit.json
import json, struct, sys
import numpy as np

f = sys.argv[1]
b = open(f, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); B = 20 + n + 8

def acc(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]; o = B + bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    k = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}[a['type']]; r = np.frombuffer(b, dtype='f4', count=a['count'] * k, offset=o)
    return r.reshape(a['count'], k) if k > 1 else r

def slerp(a, c, u):
    d = np.dot(a, c)
    if d < 0: c = -c; d = -d
    if d > 0.9995: r = a + (c - a) * u; return r / np.linalg.norm(r)
    th = np.arccos(d); return (np.sin((1 - u) * th) * a + np.sin(u * th) * c) / np.sin(th)

N = j['nodes']; an = j['animations'][0]; ch = {}
for c in an['channels']:
    s = an['samplers'][c['sampler']]; ch[(N[c['target']['node']].get('name'), c['target']['path'])] = (acc(s['input']), acc(s['output']))
T = max(float(v[0][-1]) for v in ch.values()); FPS = 30; nf = int(round(T * FPS)) + 1

def sample(name, path, t):
    ts, vs = ch[(name, path)]
    if t <= ts[0]: return vs[0].astype(float)
    if t >= ts[-1]: return vs[-1].astype(float)
    i = max(0, min(np.searchsorted(ts, t, side='right') - 1, len(ts) - 2)); u = (t - ts[i]) / (ts[i + 1] - ts[i])
    return slerp(vs[i].astype(float), vs[i + 1].astype(float), u) if path == 'rotation' else vs[i] + (vs[i + 1] - vs[i]) * u

tider = [min(k / FPS, T) for k in range(nf)]
ut = {nm: [[round(float(x), 5) for x in sample(nm, 'rotation', t)] for t in tider] for (nm, p) in ch if p == 'rotation'}
vila = next((nd.get('translation', [0, 0, 0])[1] for nd in N if nd.get('name') == 'root'), 0.)
if ('root', 'translation') in ch: ut['root_y'] = [round(float(sample('root', 'translation', t)[1] - vila), 5) for t in tider]
ut = {k: v for k, v in ut.items() if k != 'purebind_armature'}
json.dump({'langd': T, 'fps': FPS, 'ben': ut}, open(f.replace('.glb', '.json'), 'w'))
print(f, 'längd', round(T, 2), 's, bildrutor', nf, ', ben', len(ut))
