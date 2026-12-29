# Bilderna till B (picknick). Körs av ../motor/bygg-media.py b
import numpy as np
from PIL import Image

VASKA = ""
PLAGG = "stratthatt/cut/stratthatt-2.png"
SAKER = {"banan": "banan/cut/banan-v2.png", "bulle": "kanelbulle/cut/kanelbulle-v3.png", "filt": "picknickfilt/cut/tunn/picknickfilt-v2.png",
         "blabar": "blabar-klunga/cut/blabar-klunga.png", "bok": "bilderbok/cut/bilderbok-snett-tunn.png"}
BREDD = {"filt": 700}
TON = {"filt": (150, 42, 40)}      # mörkrött: medelfärgen av rött och vitt blir grå
RITAD = ("bank", "bank/cut/bank.png", 1200)
DETALJER = {"bank": ["M251 264 L949 264", "M251 315 L949 315"]}      # springorna mellan plankorna, i bilden 1200 px bred

for src, namn, b in [("strumpor/cut/strumpa-bla-1-tunn.png", "strumpa.png", 9999), ("strumpor/cut/strumpa-rosa-1.png", "strumpa-rosa.png", 9999),      # flyger förbi när älgen letar
                     ("picknickfilt/cut/picknickfilt-over-algen-tunn.png", "filt-alg.png", 712), ("ek/cut/ek-stor.png", "ek.png", 1400),
                     ("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300),
                     ("blomgrupper/cut/lag-gul.png", "blom-gul.png", 330), ("blomgrupper/cut/flack-rosa.png", "blom-rosa.png", 420), ("blomgrupper/cut/hog-bla.png", "blom-bla.png", 290),
                     ("moln/cut/moln-mellan.png", "moln-mellan.png", 420), ("moln/cut/moln-liten.png", "moln-liten.png", 300)]:
    krymp(R / src, namn, b)

def efter():
    """ett ensamt blåbär (det som rullar iväg i slinga 4): det främre bäret ur klungan, med mörkblå linje och vit kant"""
    kl = np.asarray(Image.open(M / "blabar.png").convert("RGBA")).astype(float)
    cx, cy, r, k = 306, 256, 100, 11
    yy, xx = np.mgrid[cy - r - k:cy + r + k, cx - r - k:cx + r + k]
    d = np.hypot(xx - cx + 0.5, yy - cy + 0.5)
    bar = kl[cy - r - k:cy + r + k, cx - r - k:cx + r + k].copy()
    inne, linje = np.clip(r - d + 0.5, 0, 1)[..., None], np.clip(r + 5 - d + 0.5, 0, 1)[..., None]
    bar[..., :3] = bar[..., :3] * inne + np.array([39., 53., 127.]) * (1 - inne)
    bar[..., :3] = bar[..., :3] * linje + 255 * (1 - linje)
    bar[..., 3] = 255 * np.clip(r + k - 1 - d + 0.5, 0, 1)
    spara(Image.fromarray(bar.round().astype(np.uint8)), "bar.png")

# tippbilen som kommer med blåbären (slinga 4). Delarna beskurna, i halv storlek; platserna i 2048-rutan står i TIPPBIL i src/film.rs
for del_ in ["kaross", "flak", "hjul-1"]:
    im = Image.open(R / f"tippbil/cut/{del_}.png").convert("RGBA"); im = im.crop(im.getbbox())
    spara(im.resize((round(im.width / 2), round(im.height / 2)), Image.LANCZOS), f"tippbil-{del_.split('-')[0]}.png")
