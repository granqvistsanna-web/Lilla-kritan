# Bilderna till V (Älgen ska plocka äpplen). Körs av ../motor/bygg-media.py v. Källorna ligger i assets/ och ändras inte.
import tempfile
import numpy as np
from PIL import Image
from pathlib import Path
TMP = Path(tempfile.gettempdir())
def tmp(im, namn): f = TMP / f"abc-v-{namn}.png"; im.save(f); return f

# korgen utan det vita i handtaget, och framsidan för sig (älgens klöv står i korgen): allt nedanför öppningens främre kant
_k = Image.open(R / "korg/cut/korg-v3-hal.png").convert("RGBA"); _k = _k.crop(_k.getbbox())
def korg_fram(im):
    a = np.asarray(im).copy(); y, x = np.mgrid[:im.height, :im.width]; w, h = im.size
    kant = h * (0.50 + 0.065 * np.sqrt(np.clip(1 - ((x - w / 2) / (0.47 * w)) ** 2, 0, 1)))      # öppningens främre båge
    a[..., 3] = (a[..., 3] * np.clip(y - kant, 0, 1)).astype(np.uint8); return Image.fromarray(a)

# dragvagnen med hjulen på plats och ett kortare handtag, så att den inte blir en smal remsa när kritan ritar den
_v = Image.open(R / "bokstavsvagn/cut/vagn.png").convert("RGBA"); KORT = 520
def vagn(hjul):
    im = _v.copy()
    if hjul:
        for n in ("hjul-bak", "hjul-fram"): im.alpha_composite(Image.open(R / f"bokstavsvagn/cut/{n}.png").convert("RGBA"))
    ny = Image.new("RGBA", (im.width - 1365 + KORT, im.height)); ny.paste(im.crop((0, 0, 1744 + KORT - 54, im.height)), (0, 0)); ny.paste(im.crop((im.width - 54, 0, im.width, im.height)), (ny.width - 54, 0)); return ny
print("vagnen", vagn(True).size)

VASKA = "orange"
PLAGG = "bollmossa/cut/bollmossa.png"
SAKER = {"vantar": "tumvantar-rosa/cut/tumvantar-rosa.png", "vast": "reflexvast/cut/reflexvast-utan-knapp.png", "korg": tmp(_k, "korg"), "vaffla": "vaffla/cut/vaffla.png", "druvor": "druvor/cut/druvor.png"}
BREDD = {"vantar": 700, "vast": 640, "korg": 640, "vaffla": 640, "druvor": 700}
UTAN_TON = {"vantar", "vast", "druvor"}
RITAD = ("vagn", tmp(vagn(True), "vagn"), 1000)
DETALJER = {"vagn": ["M36 64 C250 58 500 58 728 62", "M191 216 C240 216 279 255 279 304 C279 353 240 392 191 392 C142 392 103 353 103 304 C103 255 142 216 191 216", "M191 273 C208 273 222 287 222 304 C222 321 208 335 191 335 C174 335 160 321 160 304 C160 287 174 273 191 273", "M605 216 C654 216 693 255 693 304 C693 353 654 392 605 392 C556 392 517 353 517 304 C517 255 556 216 605 216", "M605 273 C622 273 636 287 636 304 C636 321 622 335 605 335 C588 335 574 321 574 304 C574 287 588 273 605 273"]}      # lådans kant, och hjulen sist

for src, namn, b in [("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300), ("moln/cut/moln-mellan.png", "moln-mellan.png", 700), ("moln/cut/moln-liten.png", "moln-liten.png", 500),
                     ("applet-rott/cut/applet-rott-v3.png", "apple.png", 300), ("tumvantar-rosa/cut/tumvante-rosa-1.png", "vante-1.png", 333), ("tumvantar-rosa/cut/tumvante-rosa-2.png", "vante-2.png", 333), ("reflexvast/cut/reflexvast-knapp.png", "knapp.png", 160)]: krymp(R / src, namn, b)
def efter():
    t = Image.open(ROT / "assets/bakgrunder/lekplatsen-saker/appeltrad.png").convert("RGBA"); spara(t.crop(t.getbbox()), "trad.png")
    spara(korg_fram(Image.open(M / "korg.png").convert("RGBA")), "korg-fram.png")
    boll = Image.open(ROT / "assets/karaktarer/algen-ella/klader/bollmossa/cut/bollmossa-boll.png").convert("RGBA"); spara(boll, "boll.png")
    # västen på älgen: varje rad följer kroppens kant, och nederkanten rundas (riggens ruta i dubbel upplösning, y 536–800)
    kr = np.asarray(Image.open(M / "ella-body.png").convert("RGBA")); sk = kr.shape[0] / 1024; v = np.asarray(Image.open(R / "reflexvast/cut/reflexvast-utan-knapp.png").convert("RGBA")).astype(np.float32); H, W = v.shape[:2]
    Y0, Y1, BOJ = 536, 770, 44; ut = np.zeros(((Y1 + BOJ - Y0) * 2, 1200, 4), np.float32); yy, xx = np.mgrid[:ut.shape[0], :1200]; rx, ry = 210 + xx / 2, Y0 + yy / 2
    al = kr[..., 3] > 128; kv, kh = [], []
    for r in ry[:, 0]:
        p = np.nonzero(al[min(round(r * sk), al.shape[0] - 1)])[0]; kv.append(p.min() / sk); kh.append(p.max() / sk)
    kv, kh = np.array(kv)[:, None], np.array(kh)[:, None]; u = (rx - kv + 7) / (kh - kv + 14); q = 2 * u - 1
    vy = (ry - Y0 - BOJ * np.sqrt(np.clip(1 - q * q, 0, 1))) / (Y1 - Y0) ; topp = np.clip(vy, 0, 1)
    from scipy.ndimage import map_coordinates
    # axlarna: bilden är smalare upptill (ärmhålen), och det ska den vara på älgen också
    pm = v.copy(); pm[..., :3] *= pm[..., 3:] / 255
    for c in range(4): ut[..., c] = map_coordinates(pm[..., c], [vy * (H - 1), u * (W - 1)], order=1, cval=0)
    ut[..., :3] /= np.maximum(ut[..., 3:], 1) / 255; spara(Image.fromarray(ut.clip(0, 255).round().astype(np.uint8)), "vast-pa.png")
