"""Varje ruta i två filmer: största skillnaden i en ruta om 24×24 punkter (960×540), så att en liten sak som saknas syns. jfr2.py a.mp4 b.mp4 ut-namn [gräns]"""
import subprocess, sys, json, numpy as np
from PIL import Image
a, b, namn = sys.argv[1:4]; G = float(sys.argv[4]) if len(sys.argv) > 4 else 12; W, H, B = 960, 528, 24
def las(f): return subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', f, '-an', '-vf', 'scale=960:540:flags=bilinear+accurate_rnd+full_chroma_int,format=rgb24,crop=960:528:0:6', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE, bufsize=W * H * 3 * 4)
A, C = las(a), las(b); n = 0; varst = []; medel = []; spar = []
while True:
    x, y = A.stdout.read(W * H * 3), C.stdout.read(W * H * 3)
    if len(x) < W * H * 3 or len(y) < W * H * 3: assert len(x) == len(y), f'olika många rutor vid {n}'; break
    x = np.frombuffer(x, np.uint8).reshape(H, W, 3); y = np.frombuffer(y, np.uint8).reshape(H, W, 3)
    d = np.abs(x.astype(np.int16) - y).max(2); r = d.reshape(H // B, B, W // B, B).mean((1, 3)); i = int(r.argmax()); v = float(r.flat[i])
    varst.append(v); medel.append(float(d.mean()))
    if v > G: spar.append((v, n, i % (W // B) * B, i // (W // B) * B + 6))
    n += 1
va = np.array(varst); print(f'{namn}: {n} rutor, medelfel {np.mean(medel):.2f}, värsta rutan: median {np.median(va):.1f}, 99 % {np.percentile(va, 99):.1f}, högst {va.max():.1f} (ruta {va.argmax()}, {va.argmax() / 30:.2f} s); {len(spar)} rutor över {G:g}')
span = []
for v, k, px, py in sorted(spar, key=lambda s: s[1]):
    if span and k - span[-1][1] <= 5: span[-1][1] = k; span[-1][2:] = max(span[-1][2:], [v, k, px, py])
    else: span.append([k, k, v, k, px, py])
for s in span: print(f'  {s[0] / 30:.2f}–{s[1] / 30:.2f} s: högst {s[2]:.1f} vid {s[3] / 30:.2f} s, plats {s[4]},{s[5]}')
json.dump(span, open(f'{namn}.json', 'w'))
rader = []
for s in sorted(span, key=lambda s: -s[2])[:8]:   # de värsta: gammal, ny, skillnad ×6
    ut = []
    for f in (a, b):
        p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', f'{max(0, s[3] / 30 - 0.001):.4f}', '-i', f, '-frames:v', '1', '-vf', 'scale=640:360', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
        ut.append(np.frombuffer(p, np.uint8).reshape(360, 640, 3))
    rader.append(np.hstack([*ut, np.clip(np.abs(ut[0].astype(int) - ut[1]) * 6, 0, 255).astype(np.uint8)]))
if rader: Image.fromarray(np.vstack(rader)).save(f'{namn}.jpg', quality=88)
