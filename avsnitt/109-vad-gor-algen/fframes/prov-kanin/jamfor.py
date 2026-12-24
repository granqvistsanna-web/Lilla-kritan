# Kaninprovet: jämför riggsidans bilder (js/) med Rust (rust/), fall för fall, på vit botten.
# Skriver medelfel (hela rutan), medelfel på figurens egna pixlar, andel pixlar som skiljer mer än 40, och sida/NN.png (JS | Rust | skillnad × 4).
#   python3 jamfor.py   (efter facit.mjs och cargo run, se facit.mjs)
import glob, os, numpy as np
from PIL import Image
os.makedirs('sida', exist_ok=True)
js = sorted(glob.glob('js/*.png')); rust = sorted(glob.glob('rust/*.png'), key=lambda p: int(os.path.basename(p)[:-4]))
assert len(js) == len(rust), (len(js), len(rust))
def vit(p):
    im = Image.open(p).convert('RGBA'); b = Image.new('RGBA', im.size, (255, 255, 255, 255)); b.alpha_composite(im)
    return np.asarray(b.convert('RGB'), dtype=np.int16)
for i, (a, b) in enumerate(zip(js, rust)):
    A, B = vit(a), vit(b)
    d = np.abs(A - B).max(axis=2); fig = (A < 250).any(axis=2) | (B < 250).any(axis=2)
    print(f'{os.path.basename(a)[:-4]:20s} medel {d.mean():5.2f}  figuren {d[fig].mean():5.2f}  >40: {100 * (d > 40).mean():5.2f} %')
    s = np.concatenate([A, B, np.repeat(np.clip(d * 4, 0, 255)[..., None], 3, 2)], axis=1).astype(np.uint8)
    Image.fromarray(s).resize((s.shape[1] // 2, s.shape[0] // 2)).save(f'sida/{i:02d}.png')
