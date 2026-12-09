"""Ögon (och hönans ben, enhörningens näsborre och mun) på pusselbilderna i ABC Mix 2 (Sanna 2026-12-09: "add eyes", "need legs and eyes").
Ritar ögon som delfin-ogon.png: mörk oval med vit glans. Fåret har svart ansikte, så det får ett vitt öga runt pupillen."""
import os
from PIL import Image, ImageDraw

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
K = 4  # översampling för mjuka kanter


def oga(im, x, y, r, vitt=0):
    lager = Image.new('RGBA', (im.width * K, im.height * K))
    d = ImageDraw.Draw(lager)
    def oval(cx, cy, rx, ry, f):
        d.ellipse([(cx - rx) * K, (cy - ry) * K, (cx + rx) * K, (cy + ry) * K], fill=f)
    if vitt:
        oval(x, y, vitt, vitt * 1.12, (250, 248, 240, 255))
    oval(x, y, r * 0.88, r, (38, 30, 28, 255))
    oval(x - r * 0.3, y - r * 0.38, r * 0.3, r * 0.3, (255, 255, 255, 255))
    return Image.alpha_composite(im, lager.resize(im.size, Image.LANCZOS))


def nos_mun(im, nasborre, mun, linje=(120, 110, 104, 255)):
    """Näsborre (liten mörk oval) och ett litet leende (båge) i samma gråbruna som konturen."""
    lager = Image.new('RGBA', (im.width * K, im.height * K))
    d = ImageDraw.Draw(lager)
    x, y, rx, ry = nasborre
    d.ellipse([(x - rx) * K, (y - ry) * K, (x + rx) * K, (y + ry) * K], fill=linje)
    cx, cy, r, bredd = mun
    d.arc([(cx - r) * K, (cy - r) * K, (cx + r) * K, (cy + r) * K], 25, 115, fill=linje, width=int(bredd * K))
    return Image.alpha_composite(im, lager.resize(im.size, Image.LANCZOS))


def kind(im, x, y, rx, ry, f=(244, 150, 172, 190)):
    lager = Image.new('RGBA', (im.width * K, im.height * K))
    ImageDraw.Draw(lager).ellipse([(x - rx) * K, (y - ry) * K, (x + rx) * K, (y + ry) * K], fill=f)
    return Image.alpha_composite(im, lager.resize(im.size, Image.LANCZOS))


def gor(fran, till, ogon, ansikte=None, kinder=()):
    im = Image.open(os.path.join(REPO, fran)).convert('RGBA')
    for k in kinder:
        im = kind(im, *k)
    for o in ogon:
        im = oga(im, *o)
    if ansikte:
        im = nos_mun(im, *ansikte)
    im.save(os.path.join(REPO, till))
    print(till)


gor('assets/rekvisita/hona-brun/cut/hona-brun-hel.png', 'assets/rekvisita/hona-brun/cut/hona-brun-pussel.png',
    [(850, 199, 17)])                      # ögat ur hona-brun-rigg.json, benen finns i -hel
gor('assets/rekvisita/far-vitt/cut/far-vitt.png', 'assets/rekvisita/far-vitt/cut/far-vitt-ogon.png',
    [(811, 457, 12, 21), (866, 452, 11, 19)])   # över den grå pricken, och ett öga till (Sanna 9/12 mix-abc-e-h 19:57: "2 eyes needed")
gor('assets/rekvisita/enhorning/cut/enhorning.png', 'assets/rekvisita/enhorning/cut/enhorning-ansikte.png',
    [(728, 222, 15)], ((806, 252, 5, 7), (785, 282, 22, 5)))   # öga under luggen, näsborre och leende på mulen (Sanna 9/12: "add eyes and mouth and nostrils")


# ABC Mix 1 (Sanna 2026-12-09, mix-abc-a-d 19:51: "add eyes to delfin"): delfinens öga var för litet i pusslet; ett större öga med vit ring över det gamla
# 19:58 "polish eye placement": den vita ringen över det gamla ögat såg påklistrad ut. Nu på delfin.png utan öga: lite lägre och bakåt,
# närmare munvikens slut, smalare vit ring, och kinden ritad på nytt
gor('assets/rekvisita/delfin/cut/delfin.png', 'assets/rekvisita/delfin/cut/delfin-ogon-stor.png',
    [(728, 289, 18, 21)], kinder=[(750, 320, 18, 9)])
