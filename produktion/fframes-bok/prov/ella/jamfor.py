# Ellaprovet: jämför JS-riggens bilder (js/) med Rust-riggens (rust/), fall för fall, på vit botten.
# Skriver medelfel (hela bilden), medelfel inom figuren (pixlar som inte är vita), andel pixlar som skiljer mer än 40, och
# sida-vid-sida i sida/NNN.png (JS | Rust | skillnad × 4).
#   node produktion/fframes-bok/prov/ella/facit.mjs (från repots rot), cargo run --release -- frame 0,1,2,… -o rust, python3 jamfor.py
import glob, os, numpy as np
from PIL import Image
os.makedirs('sida', exist_ok=True)
def vit(p):
    im = Image.open(p).convert('RGBA'); b = Image.new('RGBA', im.size, (255, 255, 255, 255)); b.alpha_composite(im)
    return np.asarray(b.convert('RGB'), dtype=np.int16)
alla = []
for i, a in enumerate(sorted(glob.glob('js/*.png'))):
    A, B = vit(a), vit(f'rust/{i}.png')   # fframes skriver 0.png, 1.png …
    d = np.abs(A - B).max(axis=2); fig = (A.min(axis=2) < 250) | (B.min(axis=2) < 250)
    alla.append(d.mean())
    print(f'{os.path.basename(a):20s} medel {d.mean():5.2f}  figuren {d[fig].mean():5.2f}  >40: {100 * (d > 40).mean():5.2f} %')
    s = np.concatenate([A, B, np.repeat(np.clip(d * 4, 0, 255)[..., None], 3, 2)], axis=1).astype(np.uint8)
    Image.fromarray(s).resize((s.shape[1] // 2, s.shape[0] // 2)).save(f'sida/{i:03d}.png')
print(f'{len(alla)} fall, medel {np.mean(alla):.2f}, störst {max(alla):.2f}')
