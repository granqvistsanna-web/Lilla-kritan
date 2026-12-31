#!/usr/bin/env python3
"""Bilden av den lilla älgen, som kritan ritar i g3 och som fylls i i g4: en bildruta av riggen, i samma pose som den levande
lilla älgen har när den tar över (g4 + 0,8 s). Med AE_STILL ritar filmen bara den lilla älgen, med kameran på den, först på svart botten och sedan på vit, och genomskinligheten räknas ur skillnaden.

  uv run --with pillow --with numpy produktion/youtube/alfabet/abc-vaska-ae/skript/liten-alg.py [mapp med de två bildrutorna]

Skriver assets/karaktarer/algen-ella/liten/alg-liten.png och talen LITEN_B, LITEN_DX och LITEN_DF till ae/src/film.rs.
Kör sedan motor/bygg-media.py ae och sätt ritad.wh efter data/matt.json. Körs om när den lilla älgens pose i g4 ändras.
"""
import os, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image

ROT = Path(__file__).resolve().parents[5]; AE = ROT / "produktion/youtube/alfabet/abc-vaska/ae"
Z, MITT = 1.6, (960, 486)      # kamerans zoom och var älgens mitt hamnar i bild, som i film.rs (AE_STILL)
subprocess.run(["cargo", "build", "--release", "-q"], cwd=AE, check=True)
prog = str(ROT / "target-rust/release/abc_vaska_ae")
# ett ögonblick utan krita, ark och textremsa. Två bildrutor i följd (samma darr i kanten): den första på svart, den andra på vitt
tid = float(subprocess.run([prog, "tid", "g6+3.4"], cwd=AE, check=True, capture_output=True, text=True).stdout.split()[1])
tider = [f"{tid:.4f}s", f"{tid + 1 / 30:.4f}s"]
if len(sys.argv) > 1: d = Path(sys.argv[1])      # bildrutorna finns redan (renderingskön är lång)
else:
    d = Path(tempfile.mkdtemp(prefix="liten-"))
    subprocess.run(["bash", str(ROT / "verktyg/rendera-plats.sh"), prog, "frame", ",".join(tider), "-o", str(d)], cwd=AE, check=True, env={**os.environ, "AE_STILL": "1"}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
bilder = {ton: np.asarray(Image.open(d / f"{t}.png").convert("RGB")).astype(float) for ton, t in zip(("svart", "vit"), tider)}
s, v = bilder["svart"], bilder["vit"]
a = np.clip(1 - (v - s).mean(2) / 255, 0, 1)
a[:, :600] = 0; a[:, 1320:] = 0; a[:60] = 0; a[870:] = 0; a[a < 0.2] = 0      # märket i hörnet, vinjetten i kanterna och textremsan är inte älgen
rgb = np.clip(s / np.maximum(a, 1e-3)[..., None], 0, 255)
im = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), "RGBA")
x0, y0, x1, y1 = im.getbbox(); im = im.crop((x0, y0, x1, y1))
ut = ROT / "assets/karaktarer/algen-ella/liten/alg-liten.png"; im.save(ut)
# rutan i världen: bredden, mitten mot LX och foten mot LF (kameran står med älgens mitt i MITT)
kod = (AE / "src/film.rs").read_text()
tal = {"LITEN_B": (x1 - x0) / Z, "LITEN_DX": ((x0 + x1) / 2 - MITT[0]) / Z}
print(f"{ut.relative_to(ROT)}  {im.size[0]} × {im.size[1]}  rutan i bild: {x0}, {y0}, {x1}, {y1}")
tal["LITEN_DF"] = (y1 - 540) / Z - 0.5 * 834 * 0.6 * 0.85 + 54 / Z      # kamerans y är LF − halva älgen + 54/Z (film.rs)
import re
for n, v in tal.items(): kod, k = re.subn(rf"const {n}: f64 = -?[\d.]+;", f"const {n}: f64 = {v:.1f};", kod); assert k == 1, n
(AE / "src/film.rs").write_text(kod); print("skrev i film.rs:", {n: round(v, 1) for n, v in tal.items()})
