#!/usr/bin/env python3
"""Provbilden för ABC väska M, R och L (stillbild, ingen rendering): älgen i sitt plagg med ansiktet på, väskan på filmens vägg och golv,
sakerna i handens storlek (ca 220 px), siluetterna i fackens storlek (ca 250 px) och det kritan ritar (konturen, sedan bilden).
Mörka linjen är motorns tonkant. Skriver ../../abc-vaska-<bokstav>/<bokstav>-prov.jpg.

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless produktion/youtube/alfabet/abc-vaska-m/skript/provbild.py m
"""
import colorsys, json, re, subprocess, sys, tempfile
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ABC = Path(__file__).resolve().parents[2]
ROT = ABC.parents[2]
R, KL = ROT / "assets/rekvisita", ROT / "assets/karaktarer/algen-ella/klader"
exec(re.search(r"^def tonkant.*?(?=^\S)", (ABC / "abc-vaska/motor/bygg-media.py").read_text(), re.S | re.M).group(0))
# sakerna i filmens ordning; den tredje stannar hemma och får ingen siluett. ton: True = mörkare linje av sakens egen färg
F = {
    "m": dict(vagg="E1F0D2", golv="F1F8EA", vaska="grasgron", plagg="hjalm/cut/hjalm", ritad="moped/cut/moped-bla",
              saker=[("macka/cut/macka", 0), ("morot/cut/morot", 1), ("cykel-v2/cut/cykel-v2", 0), ("melon-halv/cut/melon-halv", 0), ("muggen/cut/muggen", 1)],
              extra=["macka/cut/brod", "macka/cut/ost-hal", "macka/cut/sallad", "macka/cut/brod-topp"]),
    "r": dict(vagg="F6CBDD", golv="FCE9F1", vaska="rosa", plagg="rymdhjalm/cut/rymdhjalm", ritad="silverraketen/cut/raket",
              saker=[("radio/cut/radio", 1), ("robot/cut/robot", 0), ("../bakgrunder/lekplatsen-saker/stege", 0), ("ros/cut/ros", 0), ("ryggsack/cut/ryggsack", 0)], extra=[]),
    "l": dict(vagg="D8DFF1", golv="ECF0F9", vaska="morkbla", plagg="flygarmossa/cut/flygarmossa-hel", ritad="luftballong-korg/cut/luftballong-korg",
              saker=[("lykta/cut/lykta", 0), ("lok/cut/lok", 0), ("flygplan-rod/cut/flygplan-rod-v2", 0), ("gosedjur-lejon/cut/gosedjur-lejon", 0), ("lastbil-brun/cut/lastbil-brun-v5", 0)], extra=[]),
}
b = sys.argv[1]; f = F[b]; h = lambda s: tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
S = 2; alg = Image.open(KL / "algen-utan-ansikte.png").convert("RGB").resize((2048, 2048), Image.LANCZOS)
vit = np.asarray(alg).min(-1) > 246; lab, _ = ndimage.label(vit); alg.putalpha(Image.fromarray(np.where(lab == lab[3, 3], 0, 255).astype("uint8")))
def lagg(bild, xy, sida, fot=False):
    c = bild.crop(bild.getbbox()); s = sida / max(c.size); c = c.resize((max(1, round(c.width * s)), max(1, round(c.height * s))), Image.LANCZOS)
    ark.paste(c, (round(xy[0] - c.width / 2), round(xy[1] - (c.height if fot else c.height / 2))), c)
def las(n):
    im = Image.open(R / f"{n}.png").convert("RGBA")
    if "cykel" in n:      # hjulen på plats bakom ramen
        ny = Image.new("RGBA", im.size); hj = Image.open(R / "cykel-v2/cut/cykel-v2-hjul.png").convert("RGBA"); hj = hj.crop(hj.getbbox())
        for x, y in NAV: ny.paste(hj, (round(x - hj.width / 2), round(y - hj.height / 2)), hj)
        ny.alpha_composite(im); im = ny
    return im
NAV = json.load(open(ABC / "abc-vaska-m/skript/cykel-nav.json"))
ark = Image.new("RGB", (1920, 1500), h(f["vagg"])); ark.paste(h(f["golv"]), (0, 620, 1920, 1500))
g = Image.open(KL / (f["plagg"] + ".png")); x, y, w, hh = json.load(open(KL / (f["plagg"] + ".json")))["rigg_ruta"]
g = g.resize((round(w * S), round(hh * S)), Image.LANCZOS); alg.alpha_composite(g, (round(S * x), round(S * y))); d = ImageDraw.Draw(alg); sv = (43, 29, 26)
for x, y in ((404, 360), (614, 360)):
    d.ellipse([S * (x - 17), S * (y - 26), S * (x + 17), S * (y + 26)], fill=sv); d.arc([S * (x - 16), S * (y - 58), S * (x + 16), S * (y - 38)], 200, 340, fill=sv, width=8)
d.arc([S * 470, S * 455, S * 548, S * 505], 20, 160, fill=sv, width=9)
lagg(alg, (1000, 700), 660, True)
lagg(Image.open(R / f"resvaska/cut/{f['vaska']}/resvaska-stangd.png").convert("RGBA"), (420, 700), 460, True)
for i, n in enumerate(f["extra"]): lagg(Image.open(R / f"{n}.png").convert("RGBA"), (150 + 180 * i, 130), 150)
# det kritan ritar: konturen med detaljstrecken, och bilden
rit = Image.open(R / (f["ritad"] + ".png")).convert("RGBA"); k = json.load(open(R / (f["ritad"] + "-kontur.json"))); ko = Image.new("RGBA", rit.size)
for bana in [k["d"], *k.get("detaljer", [])]:
    tal = [(q[0], [float(v) for v in re.findall(r"-?[\d.]+", q)]) for q in re.findall(r"[MLCQZ][^MLCQZ]*", bana)]; pk = []
    for typ, v in tal:
        if typ in "ML": pk.append(v[:2])
        elif typ in "CQ":
            n_ = 6 if typ == "C" else 4
            for j in range(0, len(v), n_):
                q = [pk[-1]] + [v[j + m:j + m + 2] for m in range(0, n_, 2)]
                for u in np.linspace(0.05, 1, 12):
                    pp = [np.array(z, float) for z in q]
                    while len(pp) > 1: pp = [z * (1 - u) + zz * u for z, zz in zip(pp, pp[1:])]
                    pk.append(list(pp[0]))
        elif typ == "Z": pk.append(pk[0])
    ImageDraw.Draw(ko).line([tuple(z) for z in pk], fill=(70, 60, 80, 255), width=max(5, round(max(rit.size) * 0.011)), joint="curve")
lagg(ko, (1420, 220), 330); lagg(rit, (1740, 220), 330)
with tempfile.TemporaryDirectory() as t:
    for i, (n, ton) in enumerate(f["saker"]):
        im = las(n); im = im.crop(im.getbbox()); s = 420 / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).crop((-6, -6, round(im.width * s) + 6, round(im.height * s) + 6))
        if ton: im = tonkant(im)
        cx = 200 + i * 380; lagg(im, (cx, 940), 250)
        if i == 2: continue
        a, u = Path(t) / "a.png", Path(t) / "u.png"; im.save(a)
        subprocess.run([sys.executable, str(ROT / "verktyg/kritsiluett.py"), str(a), str(u), "--kant", "5"], check=True); lagg(Image.open(u).convert("RGBA"), (cx, 1290), 280)
ark.save(ABC / f"abc-vaska-{b}/{b}-prov.jpg", quality=90)
