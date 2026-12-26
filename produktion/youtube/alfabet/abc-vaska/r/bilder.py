# Bilderna till R (Älgen ska till månen). Körs av ../motor/bygg-media.py r. Källorna ligger i assets/ och ändras inte.
import tempfile
import numpy as np
from PIL import Image
from scipy import ndimage
from pathlib import Path
TMP = Path(tempfile.gettempdir())

def vit_kant(fil, px):
    """en vit kant runt en bild som nästan saknar den (ryggsäcken), sparad vid sidan av: källan i assets/ ändras inte"""
    im = Image.open(R / fil).convert("RGBA"); im = im.crop(im.getbbox())
    ny = Image.new("RGBA", (im.width + 2 * px + 4, im.height + 2 * px + 4), (255, 255, 255, 0)); ny.paste(im, (px + 2, px + 2))
    a = np.asarray(ny).astype(float); al = a[..., 3:] / 255
    ut = np.clip(px + 0.5 - ndimage.distance_transform_edt(~(a[..., 3] > 128)), 0, 1)
    a[..., :3] = a[..., :3] * al + 255 * (1 - al); a[..., 3] = np.maximum(a[..., 3], 255 * ut)
    f = TMP / ("abc-r-" + Path(fil).name); Image.fromarray(a.round().astype(np.uint8)).save(f); return f

# stegen ligger ner på tvären. Den långa byggs av tre bitar: början, tre pinnar som upprepas, slutet (skarvarna mitt i en pinne)
_s = Image.open(ROT / "assets/bakgrunder/lekplatsen-saker/stege.png").convert("RGBA"); _s = _s.crop(_s.getbbox()).rotate(90, expand=True)
_s.save(TMP / "abc-r-stege.png"); _a = np.asarray(_s); _m = _a[_s.height // 2, :, 3] > 128
_l, _n = ndimage.label(_m); PINNAR = [round(x[1]) for x in ndimage.center_of_mass(np.tile(_m, (2, 1)), np.tile(_l, (2, 1)), range(1, _n + 1))]
print("stegen", _s.size, "pinnar", PINNAR)
def _bit(a, b, namn): i = _s.crop((a, 0, b, _s.height)); spara(i.resize((round(i.width * .6), round(i.height * .6)), Image.LANCZOS), namn)
_bit(0, PINNAR[0], "stege-a.png"); _bit(PINNAR[0], PINNAR[-1], "stege-b.png"); _bit(PINNAR[-1], _s.width, "stege-c.png")

VASKA = "rosa"
PLAGG = "rymdhjalm/cut/rymdhjalm.png"
SAKER = {"radio": "radio/cut/radio.png", "robot": "robot/cut/robot.png", "stege": TMP / "abc-r-stege.png", "ros": "ros/cut/ros.png", "ryggsack": vit_kant("ryggsack/cut/ryggsack.png", 6)}
BREDD = {"radio": 620, "robot": 700, "stege": 640, "ros": 760, "ryggsack": 640}
UTAN_TON = {"robot", "stege", "ros", "ryggsack"}
VITKANT = {"radio": 7}
RITAD = ("raket", "silverraketen/cut/raket.png", 609)
DETALJER = {"raket": ["M165 150 C230 186 380 186 446 150", "M303 276 C368 276 420 332 420 400 C420 468 368 524 303 524 C238 524 187 468 187 400 C187 332 238 276 303 276",
                      "M62 560 C70 620 100 690 142 700", "M545 560 C535 620 505 690 466 700", "M276 735 C270 650 285 595 302 592 C320 595 334 650 330 735"]}

for n in ("huvud", "kropp", "arm-l", "arm-r", "ben-l", "ben-r"): krymp(R / f"robot/cut/{n}.png", f"rob-{n}.png", 520)
krymp(KLADER / "rymdhjalm/cut/rymdhjalm-glas.png" if "KLADER" in globals() else ROT / "assets/karaktarer/algen-ella/klader/rymdhjalm/cut/rymdhjalm-glas.png", "glas.png", 1200)
for src, namn, b in [("manen/cut/manen.png", "manen.png", 420), ("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300)]: krymp(R / src, namn, b)

def efter():
    # armen som håller rosen vid nosen (som i M och T)
    a = np.asarray(Image.open(M / "ella-arm-l.png").convert("RGBA")).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    a[..., 3] *= np.clip((((x - 300) * -103 + (y - 515) * 118) / 157 - 4) / 46, 0, 1); spara(Image.fromarray(a.round().astype(np.uint8)), "arm-mun.png")
