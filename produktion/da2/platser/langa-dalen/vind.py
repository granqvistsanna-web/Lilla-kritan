#!/usr/bin/env python3
"""vind.png: var vinden rör den långa dalen (ljust = rör sig mest). En mjuk fläck per trädkrona, svart vid stammens fot.
Kör: python3 vind.py [--visa ut.jpg]   Kronorna i KRONOR: (x, y, bredd, höjd, styrka), mitten och måtten i andel av bildens höjd."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
P = Path(__file__).parent; im = Image.open(P / 'hela.jpg'); w, h = im.width // 8, im.height // 8
KRONOR = json.loads((P / 'kronor.json').read_text()); y, x = np.mgrid[0:h, 0:w] / h; v = np.zeros((h, w))
for cx, cy, b, hh, s in KRONOR: r2 = ((x - cx) / (b / 2)) ** 2 + ((y - cy) / (hh / 2)) ** 2; v = np.maximum(v, s * np.clip(1.35 - r2 * 0.95, 0, 1) ** 1.2)
Image.fromarray((np.clip(v, 0, 1) * 255).astype(np.uint8)).save(P / 'vind.png'); print(w, h, len(KRONOR), 'kronor')
if '--visa' in sys.argv: b = np.asarray(im.resize((w * 3, h * 3)), float); m = np.asarray(Image.open(P / 'vind.png').resize((w * 3, h * 3)), float)[..., None] / 255; Image.fromarray((b * (1 - m * 0.6) + np.array([255, 0, 0]) * m * 0.6).astype(np.uint8)).save(sys.argv[-1])
