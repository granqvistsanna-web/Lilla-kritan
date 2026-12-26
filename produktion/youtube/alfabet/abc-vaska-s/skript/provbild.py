#!/usr/bin/env python3
"""Provbilden av sakerna i ABC väska S (stillbild, ingen rendering): överst i storleken de får i älgens hand (ca 220 px)
på den havsblå filmens vägg, underst siluetterna i fackens storlek (ca 250 px) på golvets färg. Skriver ../saker-prov.jpg.
Mörka linjen tas ur motorn (tonkant i abc-vaska/motor/bygg-media.py), så att provet ser ut som filmen.

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless produktion/youtube/alfabet/abc-vaska-s/skript/provbild.py
"""
import colorsys, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
ROT = HAR.parents[3]
R = ROT / "assets/rekvisita"
kod = (HAR.parent / "abc-vaska/motor/bygg-media.py").read_text()
exec(re.search(r"^def tonkant.*?(?=^\S)", kod, re.S | re.M).group(0))

VAGG, GOLV = (214, 232, 245), (235, 244, 250)
SAKER = [("spade-rod/cut/spade-rod.png", None), ("badring/cut/badring.png", (150, 42, 40)), ("vattenkanna/cut/vattenkanna.png", None),
         ("sandaler-gula/cut/sandaler-gula.png", None), ("smorgas/cut/smorgas-biten-1.png", None), ("smorgas/cut/smorgas-biten-2.png", None), ("sandslott/cut/sandslott.png", None)]
ark = Image.new("RGB", (1920, 640), VAGG); ark.paste(GOLV, (0, 320, 1920, 640))
with tempfile.TemporaryDirectory() as t:
    for i, (fil, ton) in enumerate(SAKER):
        im = Image.open(R / fil).convert("RGBA"); im = im.crop(im.getbbox())
        s = 420 / max(im.size); im = tonkant(im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).crop((-6, -6, round(im.width * s) + 6, round(im.height * s) + 6)), ton)      # luft runt om, annars blir den mörka linjen hackig i bildkanten
        cx = 140 + i * 273
        def lagg(bild, sida, cy):
            b = bild.copy(); b.thumbnail((sida, sida), Image.LANCZOS); ark.paste(b, (cx - b.width // 2, cy - b.height // 2), b)
        lagg(im, 220, 160)
        if i in (0, 1, 3, 4):      # de fyra i väskan
            a, b = Path(t) / "a.png", Path(t) / "b.png"; im.save(a)
            if i == 4: hel = Image.open(R / "smorgas/cut/smorgas.png").convert("RGBA"); hel.thumbnail((420, 420), Image.LANCZOS); hel.save(a)      # siluetten är hel: hålet efter tuggan syns i facket
            subprocess.run([sys.executable, str(ROT / "verktyg/kritsiluett.py"), str(a), str(b), "--kant", "5", *(["--farg", "D9534A"] if i == 1 else [])], check=True)      # simringen: röd, inte medelfärgen
            lagg(Image.open(b).convert("RGBA"), 250, 480)
ark.save(HAR / "saker-prov.jpg", quality=92); print("saker-prov.jpg", ark.size)
