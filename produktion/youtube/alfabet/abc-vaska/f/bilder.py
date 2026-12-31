# Bilderna till F (Älgen ska till sjön). Körs av ../motor/bygg-media.py f. Källorna ligger i assets/ och ändras inte.
import json as js
import numpy as np
import cv2
from PIL import Image

VASKA = "skogsgron"
PLAGG = "sjomansmossa/cut/mossa.png"
SAKER = {"fiskespo": "fiskespo/cut/fiskespo.png", "flytvast": "flytvast/cut/flytvast.png", "bat": "bat-trabat/cut/bat.png", "ficklampa": "ficklampa/cut/ficklampa.png", "flaska": "flaska-brev/cut/flaska-tom.png"}      # brevet har F:et fått när flaskan läggs i väskan
BREDD = {"fiskespo": 700, "flytvast": 840, "bat": 844, "ficklampa": 640, "flaska": 700}
SILUETT = {"ficklampa": "B07A22"}      # mörkare gult än bilden: ljusgult försvann mot det beiga facket
UTAN_TON = set(SAKER)      # de har redan en mörkare linje i egen färg

def flotten():
    """flotten sedd mer från sidan: däcket trycks ihop och de runda stockändarna behåller sin form"""
    k = np.asarray(Image.open(R / "flotte/cut/flotte.png").convert("RGBA")).astype(np.float32); H, W = k.shape[:2]; k[..., :3] *= k[..., 3:] / 255
    fart = np.where(np.arange(H) < 395, .5, 1.); fart = np.convolve(np.pad(fart, 40, "edge"), np.ones(41) / 41, "same")[40:-40]; ny = np.cumsum(fart); h = int(ny[-1]); kalla = np.interp(np.arange(h), ny, np.arange(H)).astype(np.float32)
    ut = cv2.remap(cv2.GaussianBlur(k, (0, 0), sigmaX=.1, sigmaY=.6), np.tile(np.arange(W, dtype=np.float32), (h, 1)), np.tile(kalla[:, None], (1, W)), cv2.INTER_LINEAR); al = ut[..., 3:]
    im = Image.fromarray(np.dstack([np.where(al > 0, ut[..., :3] / np.maximum(al, 1) * 255, 255), al]).round().clip(0, 255).astype(np.uint8)); f = M / "flotte-kalla.png"; im.save(f); print("flotten", im.size); return f
RITAD = ("flotte", flotten(), 898)
_ring = lambda x, r: "M" + " L".join(f"{x + r * np.cos(v):.0f} {340 + r * np.sin(v):.0f}" for v in np.linspace(-1.6, 4.7, 26)) + " Z"
DETALJER = {"flotte": [f"M{a} 14 L{b} 262" for a, b in ((275, 178), (400, 354), (525, 531), (652, 708))] + [_ring(x, 32) for x in (90, 267, 443, 620, 795)] + ["M140 46 L760 46", "M40 190 L860 190"]}      # stock efter stock, repen sist

def efter():
    (M / "flotte-kalla.png").unlink()
    # spöet i tvärgående skivor från rullen till spetsen: läggs längs en kurva när det nappar. Resten (handtaget och rullen) är skiva 0
    s = Image.open(R / "fiskespo/cut/spo.png").convert("RGBA"); W, H = s.size; Y0, ST, OV = 440, 26, 5; spara(s.crop((0, Y0 - OV, W, H)), "spo-00.png"); n = 0; y = Y0
    while y > 0: n += 1; spara(s.crop((0, max(0, y - ST - (OV if y > ST else 0)), W, y)), f"spo-{n:02d}.png"); y -= ST
    spara(Image.open(ROT / "assets/karaktarer/algen-ella/klader/flytvast/cut/vast-pa.png").convert("RGBA"), "vast-pa.png")      # västen på älgen, i riggens ruta (abc-vaska-f/skript/vast.py)
    print("spöet", W, H, "skivor", n)
    krymp(R / "fiskespo/cut/flottor.png", "flottor.png", 240); krymp(R / "stovlar-gula/cut/stovel-gul-1.png", "stovel-1.png", 420); krymp(R / "stovlar-gula/cut/stovel-gul-2.png", "stovel-2.png", 422)
    # båtens framsida, flaskans delar och banden på mössan, i sakernas mått
    b = Image.open(M / "bat.png"); spara(Image.open(R / "bat-trabat/cut/bat-fram.png").convert("RGBA").resize(b.size, Image.LANCZOS), "bat-fram.png")
    J = js.load(open(R / "flaska-brev/cut/flaska.json")); b = Image.open(M / "flaska.png"); k = b.height / J["flaska"][1]
    for n in ("flaska", "flaska-utan-kork"):
        im = Image.open(R / f"flaska-brev/cut/{n}.png").convert("RGBA"); spara(im.resize(b.size, Image.LANCZOS), {"flaska": "flaska-brev.png"}.get(n, f"{n}.png"))
    x, y, w, h = [round(v * k) for v in J["kork"]]; spara(Image.open(R / "flaska-brev/cut/kork.png").convert("RGBA").resize((w, h), Image.LANCZOS), "kork.png"); print("korken i flaskan", x, y, w, h)
    spara(Image.open(ROT / "assets/karaktarer/algen-ella/klader/sjomansmossa/cut/band.png").convert("RGBA"), "band.png")
for src, namn, b in [("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300), ("grastuvor/cut/tuva-hog.png", "tuva-hog.png", 300), ("moln/cut/moln-mellan.png", "moln-mellan.png", 700), ("moln/cut/moln-liten.png", "moln-liten.png", 500)]: krymp(R / src, namn, b)
