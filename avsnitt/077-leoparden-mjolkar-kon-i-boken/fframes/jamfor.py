#!/usr/bin/env python3
"""three.js (prov/facit/<ruta>.png, exportera-lagen.mjs --rutor) bredvid Rust (prov/rust/<ruta>.png): ett ark och medelfel per ruta. python3 jamfor.py [mapp]"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
P = Path(__file__).parent / (sys.argv[1] if len(sys.argv) > 1 else "prov"); rader = []
for f in sorted((P / "facit").glob("*.png"), key=lambda p: int(p.stem)):
    r = P / "rust" / f.name
    if not r.exists(): continue
    a, b = (np.asarray(Image.open(q).convert("RGB")).astype(float) for q in (f, r))
    print(f"{int(f.stem) / 30:7.2f} s  fel {np.abs(a - b).mean():5.2f}/255  färg {np.round((b - a).mean((0, 1)), 1)}  över 40: {100 * (np.abs(a - b).max(2) > 40).mean():.1f} %")
    rader.append([Image.open(q).convert("RGB").resize((768, 432)) for q in (f, r)] + [Image.fromarray(np.clip(np.abs(a - b) * 3, 0, 255).astype("uint8")).resize((768, 432))])
for n in range(0, len(rader), 4):
    ark = Image.new("RGB", (768 * 3, 432 * len(rader[n:n + 4])))
    for i, rad in enumerate(rader[n:n + 4]):
        for j, im in enumerate(rad): ark.paste(im, (768 * j, 432 * i))
    ark.save(P / f"ark-{n // 4 + 1}.jpg", quality=88)
