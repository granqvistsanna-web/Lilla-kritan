# hur länge står en stam bakom ett huvud? läser /tmp/koll-glid.json (15 prov/s)
import json, math, sys
J = json.load(open('/tmp/koll-glid.json'))['ut']; Z0 = -8.5; TA = math.tan(math.radians(15)) * 16 / 9
def sx(k, x, z): return (z - k[2]) / (x - k[0]) / TA
# kontroll av tecknet
o = J[300]; print('tecken', round(sx(o['kam'], o['rh'][0][0], o['rh'][0][2]), 3), round(o['rh'][0][3], 3))
def koll(x, z, halv=0.16):
    r = l = 0; tr = []
    for o in J:
        k = o['kam']; s = sx(k, x, Z0 + z)
        if abs(s) > 1.05: continue
        for nm, key, vis in (('r', 'rh', 'rv'), ('l', 'lh', 'lv')):
            if not o[vis]: continue
            h = o[key][0]
            if abs(h[3]) > 1 or abs(h[4]) > 1: continue
            # stammens halva bredd i bild + huvudets (0,22 m rosa, 0,15 m lilla) vid huvudets djup
            d = h[0] - k[0]; g = (halv * d / (x - k[0]) + (0.24 if nm == 'r' else 0.16)) / d / TA
            if abs(s - h[3]) < g:
                if nm == 'r': r += 1
                else: l += 1
                tr.append(round(o['t']))
    return r / 15, l / 15, sorted(set(tr))
if len(sys.argv) > 1:
    for a in sys.argv[1:]:
        x, z = map(float, a.split(',')); r, l, tr = koll(x, z); print(f'x {x} z {z}: rosa {r:.1f} s, lilla {l:.1f} s', tr[:30])
else:
    for x in (4.2, 5.5, 7.5):
        print('x', x); print('  ' + '  '.join(f'{z/2:+.1f}:{sum(koll(x, z/2)[:2]):.0f}' for z in range(-18, 16)))
