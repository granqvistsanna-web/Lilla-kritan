#!/usr/bin/env python3
"""Kontroll att motorn fortfarande ger samma B som facit (../packa-b/fframes). Kör den när du har ändrat något i motor/src.

  uv run --with pillow --with numpy jamfor.py        (från abc-vaska/, cargo i PATH; ca 2 min)

18 bildrutor: alla bildtyper, ett kast i luften, en landning, arket, locket, framme och helbilden. Ska sluta med "18 av 18 lika".
b-facit är B som den var 29/12, före omgörningen till snabbare och mer gissning (b/ är filmen). Den delar bilder med b/.
b/media/vaska-lock-ut.png ska vara facits fil (en genomskinlig kolumn bredare än bygg-media.py gör den), annars skiljer lockets kant.
"""
import subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[3]
MAPP = {"packa_b": HAR.parent / "packa-b/fframes", "abc_vaska_b_facit": HAR / "b-facit"}
SLAG = "a1+2.8 a2+5.1 a3+2 a4+0.4 1c+1.6 1d+1 1e+3 1g+0.8 1g+1.3 1h+0.3 3x+2.6 4x+1.5 5c+3.95 f1+3 f2+2.6 g3+6 g7+0.7 h1+7".split()

prog = lambda n: str(ROT / f"target-rust/release/{n}")
for d in MAPP.values():
    subprocess.run(["cargo", "build", "--release", "-q"], cwd=d, check=True, stderr=subprocess.DEVNULL)
ut = subprocess.run([prog("abc_vaska_b_facit"), "tid", *SLAG], cwd=HAR / "b-facit", check=True, capture_output=True, text=True).stdout.splitlines()
tider = ",".join(f"{round(float(r.split()[1]) * 30) / 30:.4f}s" for r in ut)
tmp = Path(tempfile.mkdtemp(prefix="jamfor-"))
for n, d in MAPP.items():
    subprocess.run(["bash", str(ROT / "verktyg/rendera-plats.sh"), prog(n), "frame", tider, "-o", str(tmp / n)], cwd=d, check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
lika = 0
for f in sorted((tmp / "packa_b").glob("*.png")):
    a, b = (np.asarray(Image.open(tmp / n / f.name).convert("RGB")).astype(int) for n in MAPP)
    skiljer = int((np.abs(a - b).max(2) > 12).sum())
    lika += skiljer == 0
    if skiljer:
        print(f.name, skiljer, "px skiljer")
print(f"{lika} av {len(SLAG)} lika   ({tmp})")
