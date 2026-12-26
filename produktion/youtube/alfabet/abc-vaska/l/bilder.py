# Bilderna till L (Älgen ska ut och flyga). Körs av ../motor/bygg-media.py l. Källorna ligger i assets/ och ändras inte.
import tempfile
import numpy as np
from PIL import Image, ImageDraw
from pathlib import Path
TMP = Path(tempfile.gettempdir())
def tmp(im, namn): f = TMP / f"abc-l-{namn}.png"; im.save(f); return f
def ritat(storlek, rita, s=3):
    """former i PIL med mjuka kanter: ritas s gånger större och krymps"""
    im = Image.new("RGBA", (storlek[0] * s, storlek[1] * s), (0, 0, 0, 0)); rita(ImageDraw.Draw(im), s); return im.resize(storlek, Image.LANCZOS)

# lyktan i fem steg, släckt till tänd: glaset blir varmt och lågan växer (k 0–1). Bytet mellan stegen är toningen
_l = Image.open(R / "lykta/cut/lykta.png").convert("RGBA"); LAGA = (522, 1170)      # vekens topp
def lykta(k):
    a = np.asarray(_l).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    glas = (a[..., 0] > 205) & (a[..., 2] > 150) & (x > 150) & (x < 900) & (y > 722) & (y < 1545)
    glas &= (np.abs(x - 527) < 352 - 60 * np.clip((800 - y) / 80, 0, 1) - 150 * np.clip((y - 1380) / 165, 0, 1) ** 2)
    ljus = np.exp(-(((x - LAGA[0]) / 330) ** 2 + ((y - 1080) / 400) ** 2))[..., None]
    tand = a[..., :3] * (1 - 0.85 * ljus) + np.array([255, 214, 96]) * a[..., :3] / 255 * 0.85 * ljus
    slackt = a[..., :3] * np.array([0.80, 0.82, 0.90])
    m = glas[..., None].astype(float); a[..., :3] = a[..., :3] * (1 - m) + (slackt * (1 - k) + tand * k) * m
    im = Image.fromarray(a.round().clip(0, 255).astype(np.uint8))
    if k > 0:
        def droppe(d, s, h, b, f):
            t = np.linspace(0, 2 * np.pi, 60); px = LAGA[0] + b * k ** .5 * np.sin(t) * np.where(np.cos(t) > 0, (1 - np.cos(t)) ** .75, 1); py = LAGA[1] + 8 - h * k * (0.32 + np.where(np.cos(t) > 0, 0.68, 0.32) * np.cos(t))
            d.polygon([(p * s, q * s) for p, q in zip(px, py)], fill=f)
        im.alpha_composite(ritat(im.size, lambda d, s: (droppe(d, s, 250, 74, "#F0922B"), droppe(d, s, 160, 46, "#FFE488")), 2))
    return im
LYKTOR = [lykta(i / 4) for i in range(5)]

# flygplanet: kroppen med en propeller som är så här lång (cos av vinkeln). Källans propeller är avkapad i en egen fil, så den ritas ny i samma form
_f = Image.open(R / "flygplan-rod/cut/flygplan-rod-v2.png").convert("RGBA")
def flygplan(k):
    """k: bladens längd 0–1, None utan blad"""
    a = np.asarray(_f).copy(); y, x = np.mgrid[:1024, :1024]; a[(x > 895) & ((y < 462) | (y > 520))] = 0      # resterna av den gamla propellerns kant
    im = Image.fromarray(a)
    if k is None: return im.crop((30, 215, 1000, 829))
    def blad(d, s, ut, f, ram=None):
        for sg in (-1, 1):
            l = 150 * k; y0, y1 = sorted((490 + sg * 6, 490 + sg * (l + 24)))
            if y1 - y0 > 8: d.rounded_rectangle([(934 - 20 - ut) * s, (y0 - ut) * s, (934 + 20 + ut) * s, (y1 + ut) * s], radius=(20 + ut) * s, fill=f)
    bak = ritat(im.size, lambda d, s: blad(d, s, 11, "#FFFFFF")); bak.alpha_composite(ritat(im.size, lambda d, s: (blad(d, s, 0, "#8D8683"), blad(d, s, -5, "#B7B1AE"))))
    nos = im.crop((0, 0, 1024, 1024)); m = np.asarray(nos).copy(); m[(x < 905)] = 0; m[:, :, 3] = np.where((x > 905) & (np.abs(y - 490) < 24) & (x < 968), m[:, :, 3], 0)
    im.alpha_composite(bak); im.alpha_composite(Image.fromarray(m)); return im.crop((30, 215, 1000, 829))

# lejonet är ett gosedjur utan ansikte: ögon, nos och mun ritas här. titt: blicken i px, raah: öppen mun
_j = Image.open(R / "gosedjur-lejon/cut/gosedjur-lejon.png").convert("RGBA")
def lejon(titt=0, raah=False):
    def rita(d, s):
        O = "#2B1D1A"; e = lambda x, y, rx, ry, f: d.ellipse([(x - rx) * s, (y - ry) * s, (x + rx) * s, (y + ry) * s], fill=f)
        for x in (262, 418): e(x + titt, 318, 21, 28, O); e(x + titt - 6, 307, 7, 7, "#FFFDF5")
        for x in (210, 470): e(x, 392, 33, 21, "#F2A23A")
        if raah: e(340, 442, 48, 44, "#7A2A1C"); e(340, 466, 30, 18, "#E98078")
        else:
            for sg in (-1, 1): d.arc([(340 + sg * 26 - 26) * s, 392 * s, (340 + sg * 26 + 26) * s, 436 * s], 10, 170, fill=O, width=8 * s)
            d.line([340 * s, 392 * s, 340 * s, 416 * s], fill=O, width=8 * s)
        d.rounded_rectangle([312 * s, 364 * s, 368 * s, 398 * s], radius=17 * s, fill="#8A4A24")
    im = _j.copy(); im.alpha_composite(ritat(im.size, rita)); return im

# lastbilen
_b = Image.open(R / "lastbil-brun/cut/lastbil-brun-v5.png").convert("RGBA"); _b = _b.crop(_b.getbbox()); NAV = [(252, 634), (794, 636)]
def lastbil(v):
    """v: hjulens vinkel. Fyra bultar runt navet visar att de snurrar"""
    def rita(d, s):
        for cx, cy in NAV:
            for j in range(4): w = np.radians(v + 90 * j); x, y = cx + 62 * np.cos(w), cy + 62 * np.sin(w); d.ellipse([(x - 13) * s, (y - 13) * s, (x + 13) * s, (y + 13) * s], fill="#C9C5BF")
    im = _b.copy(); im.alpha_composite(ritat(im.size, rita, 2)); return im

# luftballongen med längre linor, så att älgen får plats mellan ballongen och korgen: bandet med bara linor (DRA[0]–DRA[1]) dras ut
DRA, LANG = (596, 664), 250
def dra(namn):
    im = Image.open(R / f"luftballong-korg/cut/{namn}.png").convert("RGBA"); w, h = im.size; ny = Image.new("RGBA", (w, h + LANG - (DRA[1] - DRA[0])), (0, 0, 0, 0))
    ny.paste(im.crop((0, 0, w, DRA[0])), (0, 0)); ny.paste(im.crop((0, DRA[0], w, DRA[1])).resize((w, LANG), Image.BICUBIC), (0, DRA[0])); ny.paste(im.crop((0, DRA[1], w, h)), (0, DRA[0] + LANG)); return ny

VASKA = "morkbla"
PLAGG = "flygarmossa/cut/flygarmossa.png"
SAKER = {"lykta": tmp(LYKTOR[4], "lykta"), "lok": "lok/cut/lok.png", "flygplan": tmp(flygplan(1), "flygplan"), "lejon": tmp(lejon(), "lejon"), "lastbil": tmp(lastbil(45), "lastbil")}
BREDD = {"lykta": 700, "lok": 700, "flygplan": 800, "lejon": 700, "lastbil": 600}
UTAN_TON = {"lykta", "lok", "flygplan", "lejon", "lastbil"}
SILUETT = {"lykta": "C8503F"}
RITAD = ("ballong", tmp(dra("luftballong-korg"), "ballong"), 700)

def storlek(sak): return Image.open(M / f"{sak}.png").size
def efter():
    # sakernas andra lägen, i samma mått som saken själv
    def som(im, sak, namn): im = im.crop(im.getbbox()); spara(im.resize(storlek(sak), Image.LANCZOS), f"{namn}.png")
    for i in range(4): som(LYKTOR[i], "lykta", f"lykta-{i}")
    hel = flygplan(1).getbbox(); w, h = storlek("flygplan")
    for i, k in enumerate([0.75, 0.4, None]): spara(flygplan(k).crop(hel).resize((w, h), Image.LANCZOS), f"flygplan-{i}.png")
    som(lejon(-13), "lejon", "lejon-v"); som(lejon(13), "lejon", "lejon-h"); som(lejon(0, True), "lejon", "lejon-raah")
    for i, v in enumerate((67.5, 0, 22.5)): som(lastbil(v), "lastbil", f"lastbil-{i}")
    spara(dra("luftballong-korg-fram"), "ballong-fram.png")
    spara(Image.open(R / "luftballong-korg/cut/luftballong-korg.png").convert("RGBA"), "ballong-kort.png")      # utan de längre linorna: större i samlingen
    for n in ("l", "r"): spara(Image.open(ROT / f"assets/karaktarer/algen-ella/klader/flygarmossa/cut/lapp-{n}.png").convert("RGBA"), f"lapp-{n}.png")
    # armen som ligger på korgens kant (som i M, R och T)
    a = np.asarray(Image.open(M / "ella-arm-l.png").convert("RGBA")).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    a[..., 3] *= np.clip((((x - 300) * -103 + (y - 515) * 118) / 157 - 4) / 46, 0, 1); spara(Image.fromarray(a.round().astype(np.uint8)), "arm-mun.png")

for src, namn, b in [("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300), ("moln/cut/moln-mellan.png", "moln-mellan.png", 700), ("moln/cut/moln-liten.png", "moln-liten.png", 500), ("moln/cut/moln-stor.png", "moln-stor.png", 1100)]: krymp(R / src, namn, b)
