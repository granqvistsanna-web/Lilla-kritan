# Bilderna till H (Älgen ska ut och rida). Körs av ../motor/bygg-media.py h. Källorna ligger i assets/ och ändras inte.
import numpy as np
from PIL import Image

VASKA = "lime"
PLAGG = "cowboyhatt/cut/cowboyhatt.png"
SAKER = {"hopprep": "hopprep/cut/hopprep.png", "ho": "ho-bal/cut/ho-bal.png", "sadel": "sadel/cut/sadel.png", "hink": "hink-oppen/cut/hink-oppen.png", "harborste": "harborste/cut/harborste-2.png"}      # sadeln stannar hemma
BREDD = {"hopprep": 700, "ho": 700, "sadel": 680, "hink": 690, "harborste": 710}
UTAN_TON = {"hopprep", "sadel", "hink", "harborste"}      # de har redan en mörkare linje i egen färg; höet är ljust
SILUETT = {}
def hasten():
    """gunghästen i 1200 px bredd: teckningen, ansiktet i kod och tyglarna räknas i de måtten"""
    im = Image.open(R / "gunghast/cut/gunghast.png").convert("RGBA"); f = M / "hast-kalla.png"; im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS).save(f); return f
RITAD = ("hast", hasten(), 1200)
def _bez(*p):
    """en mjuk linje genom en kvadratisk kurva (tre punkter) eller en rak (två)"""
    p = np.array(p, float); u = np.linspace(0, 1, 9)[:, None]; q = p[0] * (1 - u) + p[1] * u if len(p) == 2 else p[0] * (1 - u) ** 2 + 2 * p[1] * u * (1 - u) + p[2] * u ** 2
    return "M" + " L".join(f"{x:.0f} {y:.0f}" for x, y in q)
_oga = "M" + " L".join(f"{225 + 17 * np.sin(v):.0f} {168 - 25 * np.cos(v):.0f}" for v in np.linspace(0, 2 * np.pi, 15)) + " Z"
DETALJER = {"hast": [_bez((318, 60), (390, 180), (440, 364)), _bez((280, 262), (266, 300), (228, 312)), _oga, _bez((52, 272), (92, 300), (134, 276)), _bez((324, 590), (318, 778)), _bez((846, 590), (912, 760)), _bez((205, 772), (600, 920), (1010, 766)), _bez((932, 372), (985, 395), (986, 428))]}

krymp(R / "hartofs/cut/hartofs.png", "tofs.png", 420)
krymp(R / "sadelbock/cut/sadelbock.png", "bock.png", 620)
spara(Image.open(R / "staket-v2/cut/staket-v2.png").convert("RGBA").crop((14, 0, 611, 334)), "staket.png")      # fem ribbor
for src, namn, b in [("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300), ("moln/cut/moln-mellan.png", "moln-mellan.png", 700), ("moln/cut/moln-liten.png", "moln-liten.png", 500)]: krymp(R / src, namn, b)

def efter():
    (M / "hast-kalla.png").unlink()
    b = Image.open(M / "hink.png"); [spara(Image.open(R / f"hink-oppen/cut/{n}.png").convert("RGBA").resize(b.size, Image.LANCZOS), f"{n}.png") for n in ("hink-ner", "hink-svang-1", "hink-svang-2")]
