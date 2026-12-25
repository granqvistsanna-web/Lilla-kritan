#!/usr/bin/env python3
"""Klistermärkenas nio bilder: LAGE=marke ritar ordets ögonblick på plattans färg (MARKEN i src/video.rs), rund utskärning → media/marke-<ord>.png.
Kör efter cargo build --release, sedan python3 ../../../verktyg/egna-matt.py media --forst vagg-lila.png streck-lila.png och bygg om."""
import os, re, subprocess, tempfile
from PIL import Image, ImageDraw
HAR = os.path.dirname(os.path.abspath(__file__)); ORD = ['tvattar', 'dricker', 'badar', 'plaskar', 'torkar', 'borstar', 'kramar', 'laser', 'blundar']
with tempfile.TemporaryDirectory() as D:
    subprocess.run([HAR + '/../../../target-rust/release/ord112', 'frame', ','.join(f'{i / 30 + .001:.4f}s' for i in range(9)), '-o', D], check=True, cwd=HAR, env={**os.environ, 'LAGE': 'marke'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    F = sorted(os.listdir(D), key=lambda f: [float(n) for n in re.findall(r'\d+', f)]); assert len(F) == 9, F
    ark = Image.new('RGB', (256 * 9, 256), '#9A86BE')
    for i, (f, o) in enumerate(zip(F, ORD)):
        im = Image.open(f'{D}/{f}').convert('RGB').crop((420, 0, 1500, 1080)).resize((512, 512), Image.LANCZOS)
        m = Image.new('L', (2048, 2048)); ImageDraw.Draw(m).ellipse((0, 0, 2047, 2047), fill=255); im.putalpha(m.resize((512, 512), Image.LANCZOS)); im.save(f'{HAR}/media/marke-{o}.png')
        l = im.resize((256, 256)); ark.paste(l, (256 * i, 0), l)
    ark.save(HAR + '/../rorelser/marken-ark-film.jpg', quality=90)
