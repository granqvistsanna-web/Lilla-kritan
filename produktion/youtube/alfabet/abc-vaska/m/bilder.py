# Bilderna till M (på tur med mellis). Körs av ../motor/bygg-media.py m. Källorna ligger i assets/ och ändras inte.
import json, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage

def vit_kant(fil, px):
    """en vit kant runt en bild som nästan saknar den (moroten och muggen), sparad vid sidan av: källan i assets/ ändras inte"""
    im = Image.open(R / fil).convert("RGBA"); im = im.crop(im.getbbox())
    ny = Image.new("RGBA", (im.width + 2 * px + 4, im.height + 2 * px + 4), (255, 255, 255, 0)); ny.paste(im, (px + 2, px + 2))
    a = np.asarray(ny).astype(float); al = a[..., 3:] / 255
    ut = np.clip(px + 0.5 - ndimage.distance_transform_edt(a[..., 3] <= 128), 0, 1)
    a[..., :3] = a[..., :3] * al + 255 * (1 - al); a[..., 3] = np.maximum(a[..., 3], 255 * ut)
    ut = Path(tempfile.gettempdir()) / ("abc-m-" + Path(fil).name); Image.fromarray(a.round().astype(np.uint8)).save(ut); return ut
from pathlib import Path

VASKA = "grasgron"
PLAGG = "hjalm/cut/hjalm.png"
SAKER = {"macka": "macka/cut/macka.png", "morot": vit_kant("morot/cut/morot.png", 8), "cykel": "cykel-v2/cut/cykel-v2.png",
         "melon": "melon-halv/cut/melon-halv.png", "mugg": vit_kant("muggen/cut/muggen.png", 7)}
BREDD = {"macka": 560, "morot": 620, "cykel": 760, "melon": 700, "mugg": 520}
VITKANT = {"morot": 13, "mugg": 12}
UTAN_TON = {"macka", "cykel", "melon"}      # har redan en mörkare linje i sin egen färg
RITAD = ("moped", "moped/cut/moped-bla.png", 833)
_k = json.load(open(R / "moped/cut/moped-bla-kontur.json"))
DETALJER = {"moped": _k["detaljer"]}

for n in ("brod", "ost-hal", "sallad", "brod-topp"): krymp(R / f"macka/cut/{n}.png", f"{n}.png", 300)
for src, namn, b in [("ek/cut/ek-stor.png", "ek.png", 1400), ("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300),
                     ("blomgrupper/cut/lag-gul.png", "blom-gul.png", 330), ("blomgrupper/cut/flack-rosa.png", "blom-rosa.png", 420), ("blomgrupper/cut/hog-bla.png", "blom-bla.png", 290),
                     ("moln/cut/moln-mellan.png", "moln-mellan.png", 420), ("moln/cut/moln-liten.png", "moln-liten.png", 300)]:
    krymp(R / src, namn, b)

# cykeln: hjulen ligger bakom ramen och kan snurra. Ramen och hjulet är 1024-rutor
ram = Image.open(R / "cykel-v2/cut/cykel-v2.png").convert("RGBA"); hjul = Image.open(R / "cykel-v2/cut/cykel-v2-hjul.png").convert("RGBA")
spara(ram, "cykel-ram.png"); spara(hjul, "cykel-hjul.png")

def efter():
    # tornet: muggen i fem färger. Kulören vrids, ljuset och kritan är kvar
    im = Image.open(M / "mugg.png").convert("RGBA"); a = np.asarray(im).astype(float) / 255
    h = np.asarray(Image.fromarray((a[..., :3] * 255).astype("uint8")).convert("HSV")).astype(float); farg = h[..., 1] > 50
    for n, (kulor, sat, ljus) in {"mugg-bla": (150, .95, .86), "mugg-gul": (30, 1.05, 1.0), "mugg-lila": (195, .7, .84), "mugg-teal": (125, .95, .80)}.items():
        q = h.copy(); q[..., 0] = np.where(farg, kulor, h[..., 0]); q[..., 1] = np.where(farg, np.clip(h[..., 1] * sat, 0, 255), h[..., 1]); q[..., 2] = np.where(farg, h[..., 2] * ljus, h[..., 2])
        rgb = np.asarray(Image.fromarray(q.astype("uint8"), "HSV").convert("RGB"))
        spara(Image.fromarray(np.dstack([rgb, (a[..., 3] * 255).round().astype("uint8")])), f"{n}.png")
    # muggen full av mjölk: den ljusa öppningen fylls med vitt, med en mörkare kant
    from PIL import ImageDraw, ImageFilter
    W = im.convert("RGBA").resize((im.width * 4, im.height * 4), Image.LANCZOS); d = ImageDraw.Draw(W)
    d.ellipse([4 * 26, 4 * 17, 4 * 364, 4 * 71], fill=(255, 253, 246, 255), outline=(176, 74, 52, 255), width=4 * 5)
    d.arc([4 * 52, 4 * 26, 4 * 300, 4 * 62], 185, 262, fill=(232, 226, 210, 255), width=4 * 4)
    spara(W.resize(im.size, Image.LANCZOS), "mugg-mjolk.png")
    # armen som håller moroten och muggen vid munnen (som T:s tuta): hela armen med sin vita kant, och bara roten tonar in i kroppen
    a = np.asarray(Image.open(M / "ella-arm-l.png").convert("RGBA")).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    a[..., 3] *= np.clip((((x - 300) * -103 + (y - 515) * 118) / 157 - 4) / 46, 0, 1); spara(Image.fromarray(a.round().astype(np.uint8)), "arm-mun.png")
