# Bilderna till D (Älgen ska ut i blåsten). Körs av ../motor/bygg-media.py d. Källorna ligger i assets/ och ändras inte.
import json as js, subprocess, sys, tempfile
import numpy as np
import cv2
from PIL import Image, ImageDraw
from pathlib import Path
TMP = Path(tempfile.gettempdir())
def tmp(im, namn): f = TMP / f"abc-d-{namn}.png"; im.save(f); return f
las = lambda f: Image.open(R / f).convert("RGBA")

# diademet: bågen, två fjädrar och hjärtana, i Flow-bildens ruta (1024). Fjädern ritas likadant i film.rs (fjader)
_d = js.load(open(R / "diadem-hjartan/cut/diadem.json")); BAS = [(338, 474), (686, 474)]
def fjader(im, a, b, s=3):
    u = np.linspace(0, 1, 160); a, b = np.array(a, float), np.array(b, float); l = b - a; n = np.array([-l[1], l[0]]) / np.hypot(*l)
    p = a + np.outer(u, l) + np.outer(np.sin(2 * np.pi * 4.5 * u) * 25, n) + np.outer(np.cos(2 * np.pi * 4.5 * u) * 9 - 9, l / np.hypot(*l)); L = Image.new("RGBA", (1024 * s, 1024 * s), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    for bredd, f in ((34, "#FFFFFF"), (15, "#87929E"), (9, "#D5DBE2")): d.line([tuple(q * s) for q in p], fill=f, width=bredd * s, joint="curve")
    im.alpha_composite(L.resize((1024, 1024), Image.LANCZOS))
def diadem():
    im = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    for i, n in enumerate(("l", "r")): fjader(im, BAS[i], [_d[f"hjarta-{n}"]["spets"][0], _d[f"hjarta-{n}"]["spets"][1] - 14])
    for n in ("bage", "hjarta-l", "hjarta-r"): im.alpha_composite(las(f"diadem-hjartan/cut/{n}.png"), tuple(int(v) for v in _d[n]["ruta"][:2]))
    return im

VASKA = "cerise"
PLAGG = "halsduk-lang/cut/halsduk.png"
SAKER = {"duk": "duk-rutig/cut/duk-rutig.png", "domino": "dominobrickor/cut/dominobrickor.png", "vindsnurra": "vindsnurra/cut/vindsnurra.png", "diadem": tmp(diadem(), "diadem"), "dyna": "dyna-rund/cut/dyna-rund.png"}
BREDD = {"duk": 640, "domino": 640, "vindsnurra": 760, "diadem": 660, "dyna": 700}
SILUETT = {"diadem": "CC4B3E", "dyna": "B8432F"}      # hjärtanas röda mot det beiga facket
UTAN_TON = {"duk", "domino", "vindsnurra", "diadem", "dyna"}      # de har redan en mörkare linje i egen färg
RITAD = ("drake", "drake-rod/cut/drake-abc.png", 489)
DETALJER = {"drake": ["M240 42 L243 596", "M40 268 L454 265", "M180 636 L180 706 L232 670 L286 712 L288 640 L232 666 Z", "M222 838 L230 898 L274 858 L324 878 L318 812 L272 848 Z"]}

def duk_rader(n=18, over=5):
    """duken i vågräta remsor uppifrån och ner: läggs längs en kurva när den fladdrar (manteln och duken i luften)"""
    im = Image.open(M / "duk.png").convert("RGBA"); im = im.resize((480, round(480 * im.height / im.width)), Image.LANCZOS); h = im.height / n
    for i in range(n): spara(im.crop((0, max(0, round(i * h) - over), 480, min(im.height, round((i + 1) * h) + over))), f"duk-{i:02d}.png")
    return im.height
def klump():
    """duken över D-märket: rutorna buktar över en rund bricka (radie 118 i 440 px bred bild, 2x) och hänger i veck nedanför"""
    k = np.asarray(Image.open(M / "duk.png").convert("RGBA")).astype(np.float32); H, W = k.shape[:2]; w, h = 700, 640; yy, xx = np.mgrid[:h, :w].astype(np.float32); cx, cy, r = 350., 290., 236.
    u = (xx - cx) / r; inne = np.abs(u) < 1.18; bred = 1.18 + 0.12 * np.clip((yy - cy) / 260, 0, 1)
    topp = cy - r * np.sqrt(np.clip(1 - (u / 1.2) ** 2, 0, 1)) - 8; bott = 560 + 20 * np.sin(u * 7.2) - 30 * u * u
    sx = np.sign(u) * (np.arcsin(np.clip(np.abs(u) / 1.36, 0, 1)) / np.arcsin(np.clip(bred / 1.36, 0, 1))); v = np.clip((yy - topp) / (bott - topp), -1, 2); mapx = (0.5 + 0.5 * sx) * W; mapy = np.sign(v) * np.abs(v) ** 0.92 * H
    pm = k.copy(); pm[..., :3] *= pm[..., 3:] / 255; ut = cv2.remap(pm, mapx.astype(np.float32), mapy.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT); al = ut[..., 3:]; rgb = np.where(al > 0, ut[..., :3] / np.maximum(al, 1) * 255, 255)
    # skuggning: brickans kula, vecken nedanför, och D:et som syns svagt som en kulle under tyget
    rr = np.hypot((xx - cx) / r, (yy - cy) / r); veck = np.sin(u * 14.) * np.clip((yy - cy - 60) / 220, 0, 1); B = np.asarray(Image.open(M / "bokstav.png").convert("RGBA").resize((330, 330), Image.LANCZOS))[..., 3].astype(np.float32) / 255
    d = np.zeros((h, w), np.float32); d[int(cy) - 165:int(cy) + 165, int(cx) - 165:int(cx) + 165] = B; d = cv2.GaussianBlur(d, (0, 0), 7); relief = np.clip((np.roll(d, 7, (0, 1)).astype(np.float32) - np.roll(d, -7, (0, 1))), -1, 1)
    vit = np.clip((rgb.min(-1) - 238) / 12, 0, 1) * (cv2.erode((al[..., 0] > 200).astype(np.uint8), np.ones((23, 23))) == 0)
    ljus = 1 - 0.17 * np.clip(rr - 0.55, 0, 1) * np.clip((cy + 230 - yy) / 160, 0, 1) + 0.10 * veck - 0.30 * relief - 0.10 * np.exp(-((rr - 1.02) / 0.07) ** 2) * np.clip((yy - cy) / 120, 0, 1); ljus = 1 + (ljus - 1) * (1 - vit)
    im = Image.fromarray(np.dstack([(rgb * ljus[..., None]).clip(0, 255), al]).round().astype(np.uint8)); spara(im.crop(im.getbbox()), "duk-klump.png"); print("klumpens ruta", im.getbbox())
def marken():
    """duken utbredd på gräset, sedd lite uppifrån: en trapets"""
    k = np.asarray(Image.open(M / "duk.png").convert("RGBA")).astype(np.float32); H, W = k.shape[:2]; k[..., :3] *= k[..., 3:] / 255; w, h = 1240, 300
    P = cv2.getPerspectiveTransform(np.float32([[0, 0], [W, 0], [W, H], [0, H]]), np.float32([[190, 4], [w - 190, 4], [w - 4, h - 4], [4, h - 4]])); ut = cv2.warpPerspective(k, P, (w, h), flags=cv2.INTER_AREA); al = ut[..., 3:]
    spara(Image.fromarray(np.dstack([np.where(al > 0, ut[..., :3] / np.maximum(al, 1) * 255, 255), al]).round().clip(0, 255).astype(np.uint8)), "duk-mark.png")
def hornet():
    """ett hörn av duken som sticker ut ur den stängda väskan: hörnet pekar rakt ner, överkanten är rak"""
    k = Image.open(M / "duk.png").convert("RGBA"); H = k.height; b = k.crop((0, H - 300, 300, H)).rotate(45, expand=True, resample=Image.BICUBIC)
    b = b.crop((0, b.height // 2, b.width, b.height)); spara(b.crop(b.getbbox()), "duk-horn.png")
def dynans_siluett():
    """knappen och vecken som papperslinjer i siluetten, annars blir dynan en slät oval. Kritsiluettens egna mått är orörda"""
    a = np.asarray(Image.open(M / "dyna.png").convert("RGBA")).copy(); h, w = a.shape[:2]; f = a[..., :3].astype(int); L = cv2.GaussianBlur(f.mean(-1).astype(np.float32), (0, 0), 1.5)
    yy, xx = np.mgrid[:h, :w]; mitt = np.hypot((xx - w / 2) / 95, (yy - h * 0.4) / 80) < 1; gul = (mitt & (f[..., 1] > 120) & (f[..., 0] > 180)).astype(np.uint8); gul = cv2.morphologyEx(gul, cv2.MORPH_CLOSE, np.ones((25, 25), np.uint8))
    k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)); ring = cv2.dilate(gul, k(19)) - cv2.dilate(gul, k(5))
    inne = np.hypot((xx - w / 2) / (w * 0.36), (yy - h * 0.45) / (h * 0.36)) < 1; veck = ((L - cv2.GaussianBlur(L, (0, 0), 14) < -9) & inne & (yy < h * 0.68) & (cv2.dilate(gul, k(19)) == 0)).astype(np.uint8)
    n, m, st, _ = cv2.connectedComponentsWithStats(veck); veck = np.isin(m, [i for i in range(1, n) if st[i, 4] > 120]).astype(np.uint8); a[(ring | cv2.dilate(veck, k(5))) > 0, 3] = 0
    fil = tmp(Image.fromarray(a), "dyna-linjer"); subprocess.run([sys.executable, str(ROT / "verktyg/kritsiluett.py"), str(fil), str(M / "dyna-siluett.png"), "--kant", "0", "--farg", SILUETT["dyna"]], check=True)
def efter():
    marken(); hornet(); dynans_siluett()
    spara(Image.open(M / "drake.png").convert("RGBA").crop((0, 0, 489, 752)), "drake-kort.png")      # större i samlingen: svansen till första rosetten
    print("dukens höjd", duk_rader()); klump()
    # vindsnurran i 24 lägen, 15 grader emellan, i samma mått som saken
    J = js.load(open(R / "vindsnurra/cut/vindsnurra.json")); hj, pi = las("vindsnurra/cut/hjul.png"), las("vindsnurra/cut/pinne.png"); nx, ny = J["pinne_nav"]
    s = Image.open(M / "vindsnurra.png").height / las("vindsnurra/cut/vindsnurra.png").height; nh = 420 - ny + pi.height + 4
    for i in range(24):
        k = Image.new("RGBA", (840, nh), (0, 0, 0, 0)); k.alpha_composite(pi, (420 - nx, 420 - ny)); k.alpha_composite(hj.rotate(-15 * i, resample=Image.BICUBIC).crop((0, 0, 840, min(840, nh))))
        k = k.crop((20, 20, 820, nh)); spara(k.resize((round(k.width * s), round(k.height * s)), Image.LANCZOS), f"vind-{i:02d}.png")
    print("vind-NN: navet", 400 * s, 400 * s)
    for n in ("bage", "hjarta-l", "hjarta-r"): krymp(R / f"diadem-hjartan/cut/{n}.png", f"{n}.png", 500)
    spara(las("dominobrickor/cut/bricka-sned.png").resize((132, round(132 * 725 / 264)), Image.LANCZOS), "bricka-sned.png")
    k = js.load(open(ROT / "assets/karaktarer/algen-ella/klader/halsduk-lang/cut/halsduk.json"))
    for i in range(len(k["skivor"])): spara(Image.open(ROT / f"assets/karaktarer/algen-ella/klader/halsduk-lang/cut/ande-{i:02d}.png").convert("RGBA"), f"ande-{i:02d}.png")

for src, namn, b in [("grastuvor/cut/tuva-bred.png", "tuva-bred.png", 460), ("grastuvor/cut/tuva-klover.png", "tuva-klover.png", 300), ("moln/cut/moln-mellan.png", "moln-mellan.png", 700), ("moln/cut/moln-liten.png", "moln-liten.png", 500), ("moln/cut/moln-stor.png", "moln-stor.png", 1100), ("ek/cut/ek.png", "ek.png", 731), ("lov/cut/lov-orange.png", "lov-a.png", 120), ("lov/cut/lov-gult.png", "lov-b.png", 118), ("lov/cut/lov-rott.png", "lov-c.png", 116)]: krymp(R / src, namn, b)
