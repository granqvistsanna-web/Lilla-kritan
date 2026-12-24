# Figurprovet: jämför JS-riggens bilder (js/<mapp>/) med Rust-riggens (rust/<mapp>/), fall för fall, på vit botten.
# Skriver medelfel (av 255), andel pixlar som skiljer mer än 40 och sida/<mapp>/NNN-namn.png (JS | Rust | skillnad × 4).
# Godkänt: varje fall under 0,5. Fall som använder något Rust-modulerna utelämnar (utanfor i fall/<mapp>.json) räknas för sig.
#   python3 jamfor.py <mapp>     (slutar med 1 om något fall inte är godkänt)
import glob, json, os, sys, numpy as np
from PIL import Image
mapp = sys.argv[1]; fall = json.load(open(f'fall/{mapp}.json'))['fall']
os.makedirs(f'sida/{mapp}', exist_ok=True)
def vit(p):
    im = Image.open(p).convert('RGBA'); b = Image.new('RGBA', im.size, (255, 255, 255, 255)); b.alpha_composite(im)
    return np.asarray(b.convert('RGB'), dtype=np.int16)
fel, varst = [], 0
for i, c in enumerate(fall):
    a, b = f'js/{mapp}/{i:03d}-{c["n"]}.png', f'rust/{mapp}/{i}.png'   # fframes skriver 0.png, 1.png …
    if not os.path.exists(b): print(f'{c["n"]:22s} saknas i rust/'); fel.append(c['n']); continue
    A, B = vit(a), vit(b); d = np.abs(A - B).max(axis=2); m = d.mean()
    ute = ' utanför: ' + ','.join(c['utanfor']) if c['utanfor'] else ''
    ok = m < 0.5
    print(f'{i:3d} {c["n"]:22s} medel {m:5.2f}  >40: {100 * (d > 40).mean():5.2f} %{"" if ok else "  <-- FEL"}{ute}')
    if not ok and not c['utanfor']: fel.append(c['n'])
    if not c['utanfor']: varst = max(varst, m)
    if not ok or i % 8 == 0:
        s = np.concatenate([A, B, np.repeat(np.clip(d * 4, 0, 255)[..., None], 3, 2)], axis=1).astype(np.uint8)
        Image.fromarray(s).resize((s.shape[1] // 3, s.shape[0] // 3)).save(f'sida/{mapp}/{i:03d}-{c["n"]}.png')
print(f'{mapp}: {len(fall)} fall, värst {varst:.2f} (utan de utelämnade), inte godkända: {fel or "inga"}')
sys.exit(1 if fel else 0)
