# Fågel- och klistermärkesprovet: jämför JS-bilderna (js/<typ>-NN-namn.png) med Rusts (rust/<typ>/N.png), fall för fall, på vit botten.
# Skriver medelfel (0–255), andel pixlar som skiljer mer än 40 och sida-vid-sida/<typ>-NN.png (JS | Rust | skillnad × 4).
#   python3 jamfor.py [fagel|klister]
import glob, os, sys, numpy as np
from PIL import Image
os.makedirs('sida', exist_ok=True)
def vit(p):
    im = Image.open(p).convert('RGBA'); b = Image.new('RGBA', im.size, (255, 255, 255, 255)); b.alpha_composite(im)
    return np.asarray(b.convert('RGB'), dtype=np.int16)
for typ in sys.argv[1:] or ['fagel', 'klister']:
    alla = []
    for a in sorted(glob.glob(f'js/{typ}-*.png')):
        i = int(os.path.basename(a).split('-')[1]); r = f'rust/{typ}/{i}.png'
        if not os.path.exists(r): continue
        A, B = vit(a), vit(r)
        d = np.abs(A - B).max(axis=2); alla.append(d.mean())
        print(f'{os.path.basename(a):28s} medel {d.mean():5.2f}  >40: {100 * (d > 40).mean():5.2f} %')
        s = np.concatenate([A, B, np.repeat(np.clip(d * 4, 0, 255)[..., None], 3, 2)], axis=1).astype(np.uint8)
        k = 2 if typ == 'fagel' else 3
        Image.fromarray(s).resize((s.shape[1] // k, s.shape[0] // k)).save(f'sida/{typ}-{i:02d}.png')
    if alla: print(f'{typ}: medel {np.mean(alla):.2f}, värst {max(alla):.2f}')
