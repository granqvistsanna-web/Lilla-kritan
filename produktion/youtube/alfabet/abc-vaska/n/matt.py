#!/usr/bin/env python3
"""Bildernas mått (data/matt.json) in i src/film.rs, efter bygg-media.py. python3 n/matt.py"""
import json, re
from pathlib import Path
H = Path(__file__).parent; m = json.load(open(H / "data/matt.json")); p = H / "src/film.rs"; s = p.read_text()
F = {"napp": ("NAPP", .80, .55), "nasduk": ("DUK", .74, .34), "ficklampa": ("LAMPA", .78, .65), "noshorning": ("NOSH", .80, .62), "nudlar": ("SKAL", .84, .78)}      # greppet, som del av bilden
for n, (k, gx, gy) in F.items():
    w, h = m[f"{n}.png"]; g = f"({w * gx:.0f}., {h * gy:.0f}.)"
    s = re.sub(rf'(const {k}: SakTal = sak\("{n}.png", ).*?\), ([\d.]+, None)', rf"\g<1>{w}., {h}., {g}, {g}, \2", s); s = re.sub(rf'(bild: "{n}", wh: )\[.*?\]', rf"\g<1>[{w}., {h}.]", s)
def konst(namn, fil): global s; w, h = m[fil]; s = re.sub(rf"(const {namn}: \[f64; 2\] = )\[.*?\]", rf"\g<1>[{w}., {h}.]", s)
konst("NAPP_FRAM", "napp-fram.png"); konst("BORD_WH", "sangbord.png"); konst("LAMPA_WH", "ficklampa.png")
w, h = m["nattlampa.png"]; s = re.sub(r'(bild: "nattlampa.png", wh: )\[.*?\]', rf"\g<1>[{w}., {h}.]", s)
s = re.sub(r"(    plagg: )\[.*?\]", rf"\g<1>{[float(v) for v in m['plagg']]}", s)
j = json.load(open(H.parents[4] / "assets/karaktarer/algen-ella/klader/nattmossa/cut/nattmossa.json"))
for k, n in (("KANT", "kant"), ("SPETS", "spets"), ("TOFS", "tofs"), ("SPETS_FASTE", "spets_faste"), ("TOFS_FASTE", "tofs_faste")): s = re.sub(rf"(const {k}: \[f64; \d\] = )\[.*?\]", rf"\g<1>{[float(v) for v in j[n]]}", s)
p.write_text(s)
