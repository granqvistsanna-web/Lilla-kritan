# Meshys "Sitting Clap" (action 354, task 01a299f0-041b-7445-9236-7a3c63151899) till fframes: ledernas lokala rotationer per bild.
#   python3 nalle-sitt.py nalle-sitt-klapp.glb ../../kritans-resa/savann-prov/fframes/data/nalle-sitt.json
import json, struct, sys, numpy as np
b = open(sys.argv[1], 'rb').read(); L = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + L]); B0 = 20 + L + 8
def acc(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; n = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}[a['type']]
    return np.frombuffer(b, np.float32, a['count'] * n, B0 + v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, n)
an = j['animations'][0]; rot = {}; tid = None
for c in an['channels']:
    if c['target']['path'] != 'rotation': continue
    s = an['samplers'][c['sampler']]; tid = acc(s['input'])[:, 0]
    rot[j['nodes'][c['target']['node']]['name'].replace(':', '')] = acc(s['output']).round(5).tolist()
json.dump(dict(om='Sitting Clap (Meshy 354), lokala rotationer [x,y,z,w] per bild', fps=round(1 / (tid[1] - tid[0])), ben=rot), open(sys.argv[2], 'w'))
print(len(tid), 'bilder', len(rot), 'ben')
