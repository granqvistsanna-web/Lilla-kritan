"""Två renderingar av samma film: vilka bildrutor skiljer sig?

    python3 jamfor.py a.mp4 b.mp4 [gräns 6]

Mäter största 16-pixelsblockets medelskillnad per ruta (i 480x270). Samma källa renderad två gånger ska ge 0 rutor.
Skiljer de sig på olika rutor varje gång är det renderingen som är opålitlig (113: tre GPU-kontexter, se main.rs),
inte scenens kod. Koordinaterna skrivs i 1920-bredd.
"""
import subprocess, sys, numpy as np
B, H = 480, 270
def las(f):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={B}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
    while True:
        d = p.stdout.read(B * H)
        if len(d) < B * H: return
        yield np.frombuffer(d, np.uint8).astype(np.float32).reshape(H, B)
ut = []
for n, (a, b) in enumerate(zip(las(sys.argv[1]), las(sys.argv[2]))):
    d = np.abs(a - b)[:H // 16 * 16].reshape(H // 16, 16, B // 16, 16).mean((1, 3))
    i = d.argmax(); y, x = divmod(i, B // 16)
    if d.max() >= float(sys.argv[3] if len(sys.argv) > 3 else 6): ut.append((n, round(float(d.max()), 1), x * 64, y * 64))
print(len(ut), 'rutor skiljer:', ut[:60])
