# Fruktprovet: jämför JS-riggen (js/) med Rust-riggen (rust/) på vit botten, medelfel (0–255) inom figurens ruta.
# Skriver ark-N.png (JS | Rust | skillnad × 4 per fall) och sitter.png (golvlinjen = fötternas y).
import glob, json, numpy as np
from PIL import Image, ImageDraw
namn = [c['n'] for c in json.load(open('fall.json'))['fall']]
js = sorted(glob.glob('js/*.png'))
def vit(p):
    im = Image.open(p).convert('RGBA'); b = Image.new('RGBA', im.size, (255, 255, 255, 255)); b.alpha_composite(im)
    return np.asarray(b.convert('RGB'), dtype=np.int16)
rader, fel = [], []
for i, n in enumerate(namn):
    A, B = vit(js[i]), vit(f'rust/{i}.png')
    fig = (np.minimum(A, B) < 250).any(axis=2); y, x = np.where(fig); r = np.s_[y.min():y.max() + 1, x.min():x.max() + 1]
    d = np.abs(A - B)[r]
    fel.append(d.mean())
    print(f'{n:16s} medel {d.mean():5.2f}  >40: {100 * (d.max(axis=2) > 40).mean():5.2f} %')
    full = np.clip(np.abs(A - B).max(axis=2) * 4, 0, 255)
    s = Image.fromarray(np.concatenate([A, B, np.repeat(255 - full[..., None], 3, 2)], axis=1).astype(np.uint8)).resize((993, 325))
    ImageDraw.Draw(s).text((6, 6), f'{n}  {d.mean():.2f}', fill=(0, 0, 0))
    rader.append(s)
print(f'{len(fel)} fall: medel {np.mean(fel):.2f}, värst {max(fel):.2f}')
def ark(bilder, kol, fil):
    w, h = bilder[0].size; a = Image.new('RGB', (w * kol, h * ((len(bilder) + kol - 1) // kol)), 'white')
    for i, b in enumerate(bilder): a.paste(b, (w * (i % kol), h * (i // kol)))
    a.save(fil)
for k in range(0, len(rader), 20): ark(rader[k:k + 20], 2, f'ark-{k // 20 + 1}.png')
ark([Image.fromarray(vit(f'rust/{len(namn) + i}.png').astype(np.uint8)).resize((662, 650)) for i in range(6)], 3, 'sitter.png')
