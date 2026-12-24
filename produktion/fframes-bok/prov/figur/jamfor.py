# Figurprovet: jämför JS-riggens bilder (js/<mapp>/) med Rust-riggens (rust/<mapp>/), fall för fall, på vit botten.
# Skriver medelfel (av 255), andel pixlar som skiljer mer än 40 och sida/<mapp>/NNN-namn.png (JS | Rust | skillnad × 4).
# Godkänt: varje fall under 0,5 i medel och under 34 lokalt. Lokalt = värsta rutan om 24 × 24 px, medel med tecken per färgkanal:
# en saknad tår eller tand ger 43–200 där men syns inte i medelfelet, medan en linje som boilen flyttat en pixel tar ut sig själv
# (högst 27; mätt 2026-12-24 på katterna, nyckelpigan, ormen, fjärilen, ödlan, taxen och lejonet).
# Fall som använder något Rust-modulerna utelämnar (utanfor i fall/<mapp>.json) räknas för sig.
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
    A, B = vit(a), vit(b); D = A - B; d = np.abs(D).max(axis=2); m = d.mean()
    ute = ' utanför: ' + ','.join(c['utanfor']) if c['utanfor'] else ''
    R = 24; h, w = d.shape[0] // R * R, d.shape[1] // R * R; lok = np.abs(D[:h, :w].reshape(h // R, R, w // R, R, 3).mean(axis=(1, 3))).max()
    ok = m < 0.5 and lok < 34
    print(f'{i:3d} {c["n"]:22s} medel {m:5.2f}  lokalt {lok:5.1f}  >40: {100 * (d > 40).mean():5.2f} %{"" if ok else "  <-- FEL"}{ute}')
    if not ok and not c['utanfor']: fel.append(c['n'])
    if not c['utanfor']: varst = max(varst, m)
    if not ok or i % 8 == 0:
        s = np.concatenate([A, B, np.repeat(np.clip(d * 4, 0, 255)[..., None], 3, 2)], axis=1).astype(np.uint8)
        Image.fromarray(s).resize((s.shape[1] // 3, s.shape[0] // 3)).save(f'sida/{mapp}/{i:03d}-{c["n"]}.png')
print(f'{mapp}: {len(fall)} fall, värst {varst:.2f} (utan de utelämnade), inte godkända: {fel or "inga"}')
sys.exit(1 if fel else 0)
