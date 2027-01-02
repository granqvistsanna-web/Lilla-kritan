# Bilderna till N (Älgen ska sova borta). Körs av ../motor/bygg-media.py n. Källorna ligger i assets/ och ändras inte.
import tempfile
import numpy as np
from PIL import Image, ImageDraw
from pathlib import Path
_napp = Image.open(R / "napp/cut/napp-fram.png").convert("RGBA")

# noshörningen är ett gosedjur utan ansikte: ögon, näsborrar och mun ritas här
_n = Image.open(R / "gosedjur-noshorning/cut/gosedjur-noshorning.png").convert("RGBA"); MITT, OGON, MUN = 356, 296, 462
def nosh(titt=0, mun="glad", blundar=False, napp=False):
    im, s = _n.copy(), 3; lager = Image.new("RGBA", (im.width * s, im.height * s), (0, 0, 0, 0)); d = ImageDraw.Draw(lager); O = "#2A2230"
    e = lambda x, y, rx, ry, f: d.ellipse([(x - rx) * s, (y - ry) * s, (x + rx) * s, (y + ry) * s], fill=f)
    for sg in (-1, 1):
        x = MITT + sg * 112
        if blundar: d.arc([(x - 32) * s, (OGON - 26) * s, (x + 32) * s, (OGON + 22) * s], 15, 165, fill=O, width=10 * s)
        else: e(x + titt, OGON, 25, 32, O); e(x + titt - 7, OGON - 12, 8, 8, "#FFFDF5")
        e(MITT + sg * 158, OGON + 88, 34, 21, "#EE9FA9"); e(MITT + sg * 74, 418, 10, 7, "#4A5F80")      # kinden och näsborren
    if mun == "o": e(MITT, MUN, 25, 23, O); e(MITT, MUN + 4, 13, 11, "#8E3B4A")
    elif not napp: d.arc([(MITT - 46) * s, (MUN - 42) * s, (MITT + 46) * s, (MUN + 20) * s], 20, 160, fill=O, width=9 * s)
    im.alpha_composite(lager.resize(im.size, Image.LANCZOS))
    if napp: n = _napp.resize((260, round(260 * _napp.height / _napp.width)), Image.LANCZOS); im.alpha_composite(n, (MITT - 130, MUN - 92))
    return im
_glad = Path(tempfile.gettempdir()) / "abc-n-nosh.png"; nosh().save(_glad)

VASKA = "indigo"
PLAGG = "nattmossa/cut/nattmossa.png"
SAKER = {"napp": "napp/cut/napp.png", "nasduk": "nasduk/cut/nasduk.png", "ficklampa": "ficklampa/cut/ficklampa.png", "noshorning": _glad, "nudlar": "nudlar-skal/cut/nudlar-skal.png"}
BREDD = {"napp": 460, "nasduk": 560, "ficklampa": 640, "noshorning": 700, "nudlar": 700}
UTAN_TON = {"napp", "ficklampa", "noshorning", "nudlar"}
RITAD = ("nattlampa", "nattlampa/cut/nattlampa.png", 700)
DETALJER = {"nattlampa": ["M128 50 Q280 38 434 50", "M22 326 Q280 374 538 326", "M118 734 Q280 806 442 734"]}      # skärmens band och foten

def efter():
    w, h = Image.open(M / "noshorning.png").size
    for namn, k in {"h": dict(titt=12), "o": dict(titt=8, mun="o"), "napp": dict(napp=True), "sover": dict(blundar=True, napp=True)}.items():
        im = nosh(**k); spara(im.resize((w, h), Image.LANCZOS), f"noshorning-{namn}.png")
    # hornen i siluetten: utan dem ser den ut som en björn
    from scipy import ndimage
    f, q = np.asarray(Image.open(M / "noshorning.png")).astype(int), np.asarray(Image.open(M / "noshorning-siluett.png").convert("RGBA")).astype(float); yy, xx = np.mgrid[:h, :w]
    horn = ndimage.binary_fill_holes(ndimage.binary_opening((f[..., 0] > f[..., 2] + 14) & (yy < 0.49 * h) & (yy > 0.17 * h) & (abs(xx - MITT / _n.width * w) < 0.1 * w), iterations=2)); ram = ndimage.binary_dilation(horn, iterations=5) & ~ndimage.binary_erosion(horn, iterations=2)
    for m, till, k in ((horn, (247, 233, 203), 0.62), (ram, (60, 78, 112), 0.6)): k = ndimage.gaussian_filter(m.astype(float), 1)[..., None] * k; q[..., :3] = q[..., :3] * (1 - k) + np.array(till) * k
    Image.fromarray(q.round().astype(np.uint8)).save(M / "noshorning-siluett.png")
    # näsdukens röda kant och skålen med nudlarna i siluetterna: annars bara en fyrkant och en klump
    for namn, mal, k in (("nasduk", (150, 70, 48), 0.55), ("nudlar", (176, 62, 44), 0.5)):
        q = np.asarray(Image.open(M / f"{namn}-siluett.png").convert("RGBA")).astype(float); f = np.asarray(Image.open(M / f"{namn}.png").convert("RGBA").resize((q.shape[1], q.shape[0]), Image.LANCZOS)).astype(int)
        rod = ndimage.binary_opening((f[..., 0] - f[..., 1] > 75) & (f[..., 0] - f[..., 2] > 75) & (f[..., 1] < 140) & (f[..., 3] > 200), iterations=2); m = ndimage.gaussian_filter(rod.astype(float), 1)[..., None] * k
        q[..., :3] = q[..., :3] * (1 - m) + np.array(mal) * m; Image.fromarray(q.round().astype(np.uint8)).save(M / f"{namn}-siluett.png")
    # sängen med kortare ben: en låg barnsäng, som älgen kan hoppa upp i
    s = Image.open(R / "sangen/cut/sangen.png").convert("RGBA"); Y, BORT = 532, 62; ny = Image.new("RGBA", (s.width, s.height - BORT), (0, 0, 0, 0))
    ny.paste(s.crop((0, 0, s.width, Y)), (0, 0)); ny.paste(s.crop((0, Y + BORT, s.width, s.height)), (0, Y)); spara(ny, "sangen.png")
    for n in ("kant", "spets", "tofs"): spara(Image.open(ROT / f"assets/karaktarer/algen-ella/klader/nattmossa/cut/{n}.png").convert("RGBA"), f"mossa-{n}.png")
for src, namn, b in [("napp/cut/napp-fram.png", "napp-fram.png", 404), ("sangbord/cut/sangbord.png", "sangbord.png", 700), ("tacket/cut/tacket.png", "tacke.png", 1200), ("kudde/cut/kudde-v2.png", "kudde.png", 600), ("gardiner/cut/gardiner.png", "gardiner.png", 1314), ("manen/cut/manen.png", "mane.png", 400)]: krymp(R / src, namn, b)
# täcket över den sovande älgen (media/tacke-over.png) görs av n/filt.py
