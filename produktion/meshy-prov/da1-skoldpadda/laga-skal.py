# Lagar sköldpaddans vikter (20/12): skölden är hård och ska bara följa kroppen (chest/hips).
# Meshy gav skölden till nyckelbenen, höfterna, halsroten och svansroten, så den böjdes med varje steg och nick.
# 1. Skölden hittas på färgen i texturen: orange (hue < 0,09) och den gräddvita kanten (mättnad < 0,3). Mjuk övergång ut över huden
#    (medelvärde över grannhörnen, ?varv), så halsen och benen inte rycks loss vid kanten.
# 2. Magen som laga-mage.py (stegosaurusen): benens vikt utanför benens pelare går till kroppen, mjukt över 5 cm.
# python3 laga-skal.py skoldpadda3-rigg.glb skoldpadda4-rigg.glb [--varv 6] [--marg 0.05]
import json, struct, sys, io, colorsys, numpy as np
from PIL import Image

arg = [a for a in sys.argv[1:] if not a.startswith('--') and not a.replace('.', '').isdigit()]
IN, UT = arg[0], arg[1]
VARV = int(sys.argv[sys.argv.index('--varv') + 1]) if '--varv' in sys.argv else 6
MARG = float(sys.argv[sys.argv.index('--marg') + 1]) if '--marg' in sys.argv else 0.05

f = bytearray(open(IN, 'rb').read()); L = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + L]); BIN = 20 + L + 8
def vy(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    dt = {5126: np.float32, 5125: np.uint32, 5123: np.uint16, 5121: np.uint8}[a['componentType']]
    n = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[a['type']]
    assert bv.get('byteStride', 0) in (0, n * np.dtype(dt).itemsize)
    return BIN + bv.get('byteOffset', 0) + a.get('byteOffset', 0), dt, n, a['count']
def las(i):
    o, dt, n, c = vy(i); return np.frombuffer(bytes(f[o:o + c * n * np.dtype(dt).itemsize]), dtype=dt).reshape(c, n).copy()
def skriv(i, arr):
    o, dt, n, c = vy(i); by = np.ascontiguousarray(arr.astype(dt)).tobytes(); f[o:o + len(by)] = by

sk = j['skins'][0]; NAMN = [j['nodes'][i]['name'] for i in sk['joints']]
KROPP = NAMN.index('chest'); STEL = {NAMN.index('chest'), NAMN.index('hips')}
BEN = [k for k, n in enumerate(NAMN) if n.startswith(('clavicle', 'front', 'rear'))]
pr = j['meshes'][0]['primitives'][0]; at = pr['attributes']
P = las(at['POSITION']).astype(float); UV = las(at['TEXCOORD_0']).astype(float)
J = las(at['JOINTS_0']).astype(int); W = las(at['WEIGHTS_0']).astype(float); I = las(pr['indices']).ravel()

# 1. skölden på färgen
tex = j['textures'][j['materials'][pr['material']]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']
bv = j['bufferViews'][j['images'][tex]['bufferView']]; o = BIN + bv.get('byteOffset', 0)
A = np.asarray(Image.open(io.BytesIO(bytes(f[o:o + bv['byteLength']]))).convert('RGB')).astype(float) / 255
h, w = A.shape[:2]; C = A[np.clip((UV[:, 1] % 1) * h, 0, h - 1).astype(int), np.clip((UV[:, 0] % 1) * w, 0, w - 1).astype(int)]
hsv = np.array([colorsys.rgb_to_hsv(*c) for c in C])
skal = ((hsv[:, 0] < 0.09) | (hsv[:, 1] < 0.3)).astype(float)
# hörn på samma plats (UV-sömmar) ska få samma värde: slå ihop på position
nyckel = np.round(P * 1e5).astype(np.int64); _, grupp = np.unique(nyckel, axis=0, return_inverse=True); grupp = grupp.ravel()
def per_plats(v):
    s = np.zeros(grupp.max() + 1); c = np.zeros_like(s); np.add.at(s, grupp, v); np.add.at(c, grupp, 1); return (s / c)[grupp]
skal = per_plats(skal)
kant = I.reshape(-1, 3); a = np.concatenate([kant[:, 0], kant[:, 1], kant[:, 2]]); b = np.concatenate([kant[:, 1], kant[:, 2], kant[:, 0]])
a, b = grupp[a], grupp[b]
for _ in range(VARV):   # mjuk kant: medel över grannarna, skölden själv står kvar på 1
    g = np.zeros(grupp.max() + 1); np.add.at(g, grupp, skal); g /= np.bincount(grupp)
    s = g.copy(); c = np.ones_like(g); np.add.at(s, a, g[b]); np.add.at(c, a, 1); np.add.at(s, b, g[a]); np.add.at(c, b, 1)
    skal = np.maximum(skal, (s / c)[grupp] * (skal < 1) + (skal >= 1))
print('sköldhörn', int((skal >= 0.999).sum()), 'övergång', int(((skal > 0.01) & (skal < 0.999)).sum()), 'av', len(P))

# 2. magen: utanför benens pelare (räknade ur fötterna)
y0 = P[:, 1].min(); fot = P[:, 1] < y0 + 0.08; ut = np.full(len(P), np.inf)
for sx in (1, -1):
    for sz in (1, -1):
        s = fot & (np.sign(P[:, 0]) == sx) & (np.sign(P[:, 2]) == sz)
        c = P[s][:, [0, 2]].mean(0); r = np.percentile(np.linalg.norm(P[s][:, [0, 2]] - c, axis=1), 95)
        print('pelare', c.round(3), 'r', round(r, 3)); ut = np.minimum(ut, np.linalg.norm(P[:, [0, 2]] - c, axis=1) - r)
mage = np.clip(ut / MARG, 0, 1); mage[fot] = 0

full = np.zeros((len(P), len(NAMN))); np.add.at(full, (np.repeat(np.arange(len(P)), 4), J.ravel()), W.ravel())
flytt = np.zeros((len(P), len(NAMN)))
rorlig = [k for k in range(len(NAMN)) if k not in STEL]
flytt[:, rorlig] = full[:, rorlig] * skal[:, None]                       # skölden: allt rörligt till kroppen
rest = full - flytt
flytt[:, BEN] += rest[:, BEN] * mage[:, None]                            # magen: benens vikt utanför pelarna
full -= flytt; full[:, KROPP] += flytt.sum(1)
# 3. fel ände: Meshy gav 315 hörn på höger bakben upp till 0,18 av höger nyckelben, så bakbenet ryckte med frambenet.
#    Frambenens vikt bakom mitten går till samma sidas bakbensrot och tvärtom, mjukt över ±5 cm kring z = 0
bak = np.clip((-P[:, 2] - 0.0) / 0.05, 0, 1); fram = np.clip(P[:, 2] / 0.05, 0, 1)
for sida in ('L', 'R'):
    fb = [k for k in BEN if NAMN[k].startswith('front') or NAMN[k] == 'clavicle.' + sida]
    fb = [k for k in fb if NAMN[k].endswith(sida)]; rb = [k for k in BEN if NAMN[k].startswith('rear') and NAMN[k].split('.')[1].startswith(sida)]
    for kalla, mal, m in ((fb, NAMN.index('rearLeg.%s_01' % sida), bak), (rb, NAMN.index('clavicle.' + sida), fram)):
        v = full[:, kalla] * m[:, None]; full[:, kalla] -= v; full[:, mal] += v.sum(1)
        print('fel ände', sida, NAMN[mal], int((v.sum(1) > 1e-4).sum()))
# 4. huvudet är en hård kula (20/12): Meshy gav ansiktets hud 0,7–0,8 till neck1 och bara 0,1–0,3 till head, så ett ansikte på
#    head gled när huvudet vreds. Hela kulan (z > 0,64) får head, mjukt från halsens smalaste ställe (z 0,54), och head-leden
#    flyttas från kulans framkant (z 0,80) till där halsen möter kulan (z 0,60), så att huvudet nickar och vrids kring halsen.
nod = {nd['name']: i for i, nd in enumerate(j['nodes'])}; par = {c: i for i, nd in enumerate(j['nodes']) for c in nd.get('children', [])}
def vpos(i):
    t = np.zeros(3)
    while i is not None: t += j['nodes'][i].get('translation', [0, 0, 0]); i = par.get(i)
    return t
HI = nod['head']; gam = vpos(HI); ny = np.array([gam[0], 0.12, 0.60]); j['nodes'][HI]['translation'] = list(np.array(j['nodes'][HI]['translation']) + ny - gam)
IBM = las(sk['inverseBindMatrices']).astype(np.float32); k = NAMN.index('head'); IBM[k, 12:15] = -ny; skriv(sk['inverseBindMatrices'], IBM)
kula = np.clip((P[:, 2] - 0.54) / 0.10, 0, 1); kula = kula * kula * (3 - 2 * kula)
hals = [NAMN.index(n) for n in ('neck_01', 'neck1')]
v = full[:, hals] * kula[:, None]; full[:, hals] -= v; full[:, k] += v.sum(1)
print('huvudled', gam.round(3), '->', ny.round(3), 'kulans hörn', int((kula > 0.99).sum()))
topp = np.argsort(-full, axis=1)[:, :4]; nw = np.take_along_axis(full, topp, 1); nw /= nw.sum(1, keepdims=True)
print('hörn ändrade', int((flytt.sum(1) > 1e-4).sum()))
skriv(at['JOINTS_0'], topp); skriv(at['WEIGHTS_0'], nw)
js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4); rest = bytes(f[20 + L:])   # nya head-leden står i JSON-delen
open(UT, 'wb').write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + len(rest)) + struct.pack('<II', len(js), 0x4E4F534A) + js + rest); print('skrev', UT)
