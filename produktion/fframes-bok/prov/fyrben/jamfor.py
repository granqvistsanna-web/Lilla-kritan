# Fyrbensprovet: jämför smadjur.js-dukarna (js/) med kritan::fyrben (rust/), fall för fall, på mörkgrön botten (BOTTEN i main.rs),
# så att den vita kanten räknas. Skriver medelfel per 255, andel pixlar som skiljer mer än 40 och sida/NN.png (JS | Rust | skillnad × 4).
#   node produktion/fframes-bok/prov/fyrben/facit.mjs (från repots rot), cargo run --release -- frame 0,1,…,19 -o rust, python3 jamfor.py
import glob, os, numpy as np
from PIL import Image
BOTTEN = (0x1E, 0x46, 0x32, 255)
os.makedirs('sida', exist_ok=True)
js = sorted(glob.glob('js/*.png')); rust = sorted(glob.glob('rust/*.png'), key=lambda p: int(os.path.basename(p)[:-4]))   # fframes skriver 0.png, 1.png … 10.png
def pa_botten(p):
    im = Image.open(p).convert('RGBA'); b = Image.new('RGBA', im.size, BOTTEN); b.alpha_composite(im)
    return np.asarray(b.convert('RGB'), dtype=np.int16)
varst = 0
for i, (a, b) in enumerate(zip(js, rust)):
    A = pa_botten(a); B = pa_botten(b)[:A.shape[0], :A.shape[1]]   # sovbilden är 1024 × 1024 i hörnet
    d = np.abs(A - B).max(axis=2); varst = max(varst, d.mean())
    print(f'{os.path.basename(a):20s} medel {d.mean():5.3f}  >40: {100 * (d > 40).mean():5.3f} %  {"OK" if d.mean() < 0.5 else "FEL"}')
    s = np.concatenate([A, B, np.repeat(np.clip(d * 4, 0, 255)[..., None], 3, 2)], axis=1).astype(np.uint8)
    Image.fromarray(s).resize((s.shape[1] // 3, s.shape[0] // 3)).save(f'sida/{i:02d}.png')
print(f'värst {varst:.3f}')
