# Bilderna till A (Älgen ska till simhallen). Körs av ../motor/bygg-media.py a. Källorna ligger i assets/ och ändras inte.
from PIL import Image

VASKA = "turkos"
PLAGG = "badmossa/cut/badmossa.png"
SAKER = {"armpuffar": "armpuffar/cut/armpuffar.png", "avokado": "avokado/cut/avokado.png", "luftmadrass": "luftmadrass/cut/luftmadrass.png", "armband": "armband/cut/armband.png", "alligator": "alligator-gummi/cut/alligator-gummi.png"}
BREDD = {"armpuffar": 640, "avokado": 560, "luftmadrass": 1200, "armband": 460, "alligator": 640}
UTAN_TON = {"armpuffar", "luftmadrass", "armband", "alligator"}      # de har redan en tydlig färg
RITAD = ("anka", "anka-uppblasbar/cut/anka-uppblasbar.png", 1000)

def efter():
    krymp(R / "armpuffar/cut/puff.png", "puff.png", 300)
    # madrassen i tre skivor: bara mitten av framkanten sträcks när älgen stampar luft i den
    m = Image.open(M / "luftmadrass.png"); w, h = m.size
    for n, a, b in (("topp", 0, .80), ("mitt", .80, .86), ("botten", .86, 1)): spara(m.crop((0, round(a * h), w, round(b * h))), f"madrass-{n}.png")
