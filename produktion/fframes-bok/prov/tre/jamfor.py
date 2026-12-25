# Jämför två renderingar av samma film bildruta för bildruta och listar de bildrutor där något skiljer i en hel ruta
# (en del som saknas eller är en annan figurs). Mått: största medelskillnaden i en ruta om 32 × 32 px (av 255).
#   python3 jamfor.py ut/max.mp4 ut/en.mp4 [gräns 12]     (slutar med 1 om någon bildruta är över gränsen)
import subprocess, sys, numpy as np
B, H = 480, 270   # en fjärdedel av 1920 × 1080; rutan om 8 px är 32 px i filmen
def rutor(fil):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', fil, '-vf', f'scale={B}:{H}', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    while len(b := p.stdout.read(B * H)) == B * H: yield np.frombuffer(b, np.uint8).astype(np.int16).reshape(H, B)
a, b = sys.argv[1], sys.argv[2]; grans = float(sys.argv[3]) if len(sys.argv) > 3 else 12
varst = [np.abs(x - y)[:H // 8 * 8].reshape(H // 8, 8, B // 8, 8).mean((1, 3)).max() for x, y in zip(rutor(a), rutor(b))]
over = [(i, v) for i, v in enumerate(varst) if v > grans]
print(f'{a} mot {b}: {len(varst)} bildrutor, median {np.median(varst):.1f}, störst {max(varst):.1f}, över {grans:g}: {len(over)}')
for i, v in over[:60]: print(f'  bildruta {i} ({i / 30:.2f} s): {v:.1f}')
sys.exit(1 if over else 0)
