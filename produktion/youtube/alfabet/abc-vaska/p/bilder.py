# Bilderna till P (snön). Körs av ../motor/bygg-media.py p. Källorna ligger i assets/ och ändras inte.
import numpy as np
from PIL import Image
from scipy import ndimage

VASKA = "rod"
PLAGG = "pannband/cut/pannband-1.png"
SAKER = {"paron": "paron/cut/paron.png", "popcorn": "popcorn/cut/popcorn-bagare.png", "skridsko": "skridskor/cut/skridsko-lila.png",
         "potta": "potta/cut/potta-turkos.png", "pepparkaka": "pepparkaksgubbe/cut/pepparkaksgubbe.png"}
BREDD = {"popcorn": 560, "skridsko": 440, "potta": 640, "pepparkaka": 640}
UTAN_TON = {"paron", "skridsko", "potta", "pepparkaka"}      # har redan en mörkare linje i sin egen färg
TON = {"popcorn": (176, 112, 40)}                    # medelfärgen av rött, vitt och gult blir grumlig
SILUETT = {"popcorn": "D9534A"}
RITAD = ("pulka", "pulka/cut/pulka-bla.png", 1200)

K = ROT / "assets/karaktarer/algen-ella/klader/full-av-sno/cut"
im = Image.open(K / "algen-full-av-sno.png").convert("RGBA"); spara(im, "alg-sno.png")
for n in (1, 2, 3):
    p = Image.open(R / f"popcorn/cut/popcorn-{n}.png").convert("RGBA"); p = p.resize((240, round(p.height * 240 / p.width)), Image.LANCZOS)
    spara(tonkant(p, (196, 138, 52)), f"popcorn-{n}.png")

def gront(im):
    """höstlövet i grönt: kulören vrids, ljuset och kritan är kvar"""
    a = np.asarray(im).astype(float) / 255; h = np.array(Image.fromarray((a[..., :3] * 255).astype("uint8")).convert("HSV")); farg = h[..., 1] > 40
    h[..., 0] = np.where(farg, 62, h[..., 0]); h[..., 2] = np.where(farg, h[..., 2] * 0.82, h[..., 2])
    return Image.fromarray(np.dstack([np.asarray(Image.fromarray(h, "HSV").convert("RGB")), (a[..., 3] * 255).round().astype("uint8")]))
l = Image.open(R / "lov/cut/lov-gult.png").convert("RGBA"); l = l.crop(l.getbbox()); spara(gront(l.resize((240, round(l.height * 240 / l.width)), Image.LANCZOS)), "lov.png")

def vit_kant(im, px):
    """en vit kant runt en bild som saknar den (som K:s)"""
    ny = Image.new("RGBA", (im.width + 2 * px + 4, im.height + 2 * px + 4), (255, 255, 255, 0)); ny.paste(im, (px + 2, px + 2))
    a = np.asarray(ny).astype(float); al = a[..., 3:] / 255
    ut = np.clip(px + 0.5 - ndimage.distance_transform_edt(a[..., 3] <= 128), 0, 1)
    a[..., :3] = a[..., :3] * al + 255 * (1 - al); a[..., 3] = np.maximum(a[..., 3], 255 * ut); return Image.fromarray(a.round().astype(np.uint8))
gran = Image.open(ROT / "produktion/kritans-resa/stopp/media/skog-gran.png").convert("RGBA"); gran = gran.crop(gran.getbbox())
spara(vit_kant(gran.resize((640, round(gran.height * 640 / gran.width)), Image.LANCZOS), 11), "gran.png")

def efter():
    """pottan som hatt: bara skålen och kanten, på samma duk. Ryggstödet ritas bakom huvudet ur den hela bilden.
    Snittet följer kantens framkant och får kantens mörka linje och den vita kanten"""
    a = np.asarray(Image.open(M / "potta.png").convert("RGBA")).copy()[:564, :640]; h, w = a.shape[:2]
    yy, xx = np.mgrid[:h, :w]; d = yy - (308 + 30 * (1 - ((xx - 330) / 300) ** 2))
    inne = (a[..., 3] > 128) & ~(a[..., :3].min(-1) > 236)
    linje = (d >= -5) & (d < 1) & ndimage.binary_dilation(inne, iterations=3); a[linje, :3] = (58, 138, 140)
    a[d < -5, 3] = 0; vit = (d < -5) & (d >= -14) & (a[np.clip(yy + 14, 0, h - 1), xx, 3] > 128); a[vit] = 255
    spara(Image.fromarray(a), "potta-hatt.png")
