# Bilderna till T (på kalas). Körs av ../motor/bygg-media.py t. Källorna ligger i assets/ och ändras inte.
import cv2, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

VASKA = "lila"
PLAGG = "kalashatt/cut/kalashatt-1.png"
SAKER = {"tulpan": "tulpan-gul/cut/tulpan-gul-v2.png", "troja": "troja/cut/troja.png", "kaka": "kaka-abc/cut/kaka-abc.png", "tag": "tag-rott-abc/cut/tag-rott.png", "tuta": "tuta/cut/tuta-rullad.png"}
BREDD = {n: 560 for n in SAKER}
UTAN_TON = {"troja", "kaka", "tag", "tuta"}      # har redan en mörkare linje i sin egen färg
SILUETT = {"tag": "C8503F"}      # röd som loket, den automatiska blev grön
RITAD = ("tarta", "tarta/cut/tarta.png", 800)

def tartans_delar():
    """detaljstrecken ur bilden, i den ordning ett barn känner igen den: fyllningen, grädden och jordgubbarna sist"""
    im = Image.open(R / "tarta/cut/tarta.png").convert("RGBA"); im = im.resize((800, round(im.height * 800 / im.width)), Image.LANCZOS)
    a = np.asarray(im).astype(int); h, w = a.shape[:2]; y = np.arange(h)[:, None] / h; al = a[..., 3] > 200
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    rod = al & (r > 150) & (r - g > 85) & (r - b > 60)
    inre = ndimage.binary_erosion(ndimage.binary_fill_holes(al), iterations=14)
    gradde = inre & (r > 225) & (g > 205) & (b > 165) & (y > 0.2) & (y < 0.66)
    def bitar(m, n):
        m = ndimage.binary_opening(ndimage.binary_closing(m, iterations=5), iterations=4); lab, k = ndimage.label(m)
        stora = sorted(range(1, k + 1), key=lambda i: -(lab == i).sum())[:n]
        ut = []
        for i in stora:
            c = max(cv2.findContours(ndimage.binary_fill_holes(lab == i).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0, :].astype(float)
            c = np.stack([ndimage.gaussian_filter1d(c[:, j], 5, mode="wrap") for j in (0, 1)], 1)[::7]
            ut.append((c[:, 0].mean(), "M" + " L".join(f"{x:.0f} {v:.0f}" for x, v in c) + " Z"))
        return [d for _, d in sorted(ut)]
    return bitar(rod & (y > 0.42), 1) + bitar(gradde, 1) + bitar(rod & (y < 0.4), 3)
DETALJER = {"tarta": tartans_delar()}

krymp(ROT / "assets/karaktarer/algen-ella/klader/kalashatt/cut/kalashatt-hel-1.png", "hatt.png", 600)
krymp(R / "bordet/cut/bordet.png", "bord.png", 998)

# tröjan i delar: ärmarna är egna lager i en bit, med roten bakom kroppen, så att de kan vinka
tr = Image.open(R / "troja/cut/troja.png").convert("RGBA"); tr = tr.crop(tr.getbbox()); tr = tr.resize((900, round(tr.height * 900 / tr.width)), Image.LANCZOS)
W, H = tr.size
SOM = [(.262, .0), (.262, .165), (.297, .27), (.294, .36), (.282, .49), (.252, .62), (.2, .9)]      # sömmen och glipan, vänster sida
def mask(rot, sida):
    x = lambda u: (u if sida == 0 else 1 - u) * W
    m = Image.new("L", (W * 2, H * 2), 0)
    ImageDraw.Draw(m).polygon([(2 * x(-.02), 0)] + [(2 * x(u + (rot if .1 < v < .3 else 0)), 2 * v * H) for u, v in SOM] + [(2 * x(-.02), 2 * .9 * H)], fill=255)
    return np.asarray(m.resize((W, H), Image.LANCZOS)).astype(float) / 255
t = np.asarray(tr).astype(float)
def lager(m): u = t.copy(); u[..., 3] *= m; return Image.fromarray(u.round().astype(np.uint8))
spara(lager((1 - mask(0, 0)) * (1 - mask(0, 1))), "troja-kropp.png")
for i, n in enumerate(["v", "h"]): spara(lager(mask(.05, i)), f"troja-arm-{n}.png")

# tutan utrullad i tre delar: munstycket, remsan (klipps av koden när den rullar ut sig) och den rullade spetsen
ut = Image.open(R / "tuta/cut/tuta-utrullad.png").convert("RGBA"); ut = ut.crop(ut.getbbox()); ut = ut.resize((1400, round(ut.height * 1400 / ut.width)), Image.LANCZOS)
b, h = ut.size
def bit(x0, x1): u = Image.new("RGBA", ut.size, (0, 0, 0, 0)); u.paste(ut.crop((round(x0 * b), 0, round(x1 * b), h)), (round(x0 * b), 0)); return u
spara(bit(.742, 1), "tuta-mun.png"); spara(bit(.10, .77), "tuta-remsa.png"); spara(bit(0, .13).crop((0, 0, round(.13 * b), h)), "tuta-spets.png")

def efter():
    # armen som håller tutan vid munnen: hela armen med sin vita kant, och bara roten tonar in i kroppen
    a = np.asarray(Image.open(M / "ella-arm-l.png").convert("RGBA")).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    a[..., 3] *= np.clip((((x - 300) * -103 + (y - 515) * 118) / 157 - 4) / 46, 0, 1); spara(Image.fromarray(a.round().astype(np.uint8)), "arm-tut.png")
    im = Image.open(M / "tuta.png"); spara(im.transpose(Image.FLIP_LEFT_RIGHT), "tuta-bak.png")      # bak och fram: rullen mot mulen
