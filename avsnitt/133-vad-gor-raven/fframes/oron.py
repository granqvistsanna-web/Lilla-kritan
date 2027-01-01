#!/usr/bin/env python3
"""Rävens öron till 133: hela bladformen ur originalteckningen (Sanna 2027-01-01: "polish räven ears"), samma grepp som zebrans öron fick 2026-12-24.
Riggens rut-ear-*.png tar slut i en kantig orange klump med innerörat avklippt mot huvudet, och det syns så fort öronen fälls ut. Här: konstens öra med
hela innerörat, sidorna fortsätter mjukt ner till en rund rot bakom huvudet, och konturen går obruten runt i konstens egen färg. Vridpunkterna är
oförändrade, och i vila ser örat ut som förut. Bara i den här filmen, riggens egna filer är orörda.
Kör: uv run --with pillow --with numpy --with scipy oron.py   → oron/krita/ (filmen, bygg-media.py) och oron/tunn/ (klistermärkena, ../grepp/bygg.mjs)"""
import json, shutil, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.interpolate import splev, splprep
H = Path(__file__).parent; R = H / "../../.."; P = R / "assets/karaktarer/raven-rut/premium"; sys.path.insert(0, str(R / "verktyg"))
from kritskugga import main as skugga
K, KANT, X0, Y0, B, HJ = 4, 6.5, 250, 90, 230, 290   # överskalning, vit kant (som cut-tunn), rutan i vänster öra
# roten: från konstens högra sida (där örat möter hjässan), runt bakom huvudet, upp till den vänstra sidan
ROT = [(398, 171), (412, 186), (424, 203), (434, 225), (439, 252), (433, 286), (409, 318), (374, 337), (337, 342), (313, 334), (301, 320), (294, 302), (289, 283), (286, 266)]
konst = Image.open(P / "original/rut-faceless.jpg").convert("RGB"); kropp = Image.open(P / "cut-tunn/rut-body-tom.png").getchannel("A")
stor = lambda im, f=Image.BICUBIC: np.asarray(im.crop((X0, Y0, X0 + B, Y0 + HJ)).resize((B * K, HJ * K), f)).astype(float)
mjuk = lambda x: (lambda k: k * k * (3 - 2 * k))(np.clip(x, 0, 1))
Y, X = (np.mgrid[:HJ * K, :B * K] + 0.5) / K; X, Y = X + X0, Y + Y0
def polygon(p):
    m = Image.new("L", (B * K, HJ * K)); ImageDraw.Draw(m).polygon([((x - X0) * K, (y - Y0) * K) for x, y in p], fill=255); return np.asarray(m) > 0
tmp = Path(tempfile.mkdtemp()); shutil.copy(P / "cut-tunn/rut-body-tom.png", tmp)
for sida in "lr":
    vand = (lambda im: im) if sida == "l" else (lambda im: im.transpose(Image.FLIP_LEFT_RIGHT))
    dx = 0 if sida == "l" else -6   # högra örat speglat: konsten är nästan symmetrisk kring x 508,5 (512 - 3,5)
    flytta = lambda im: im.transform(im.size, Image.AFFINE, (1, 0, -dx, 0, 1, 0)) if dx else im
    a = stor(flytta(vand(konst))); huvud = stor(flytta(vand(kropp))) > 128
    krita = ((a.max(2) - a.min(2) > 90) | (a.sum(2) < 400)) & (a.min(2) < 190)
    utanfor = nd.binary_opening(krita & ~nd.binary_erosion(huvud, iterations=7 * K) & (Y < 300) & (X < 419), iterations=K)
    lab, n = nd.label(utanfor); ora = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(utanfor, lab, range(1, n + 1))))
    tck, _ = splprep(np.array(ROT, float).T, s=0, k=3); kurva = np.array(splev(np.linspace(0, 1, 400), tck)).T
    form = nd.gaussian_filter((ora | polygon(kurva)).astype(float), 1.5 * K) > 0.5; form = nd.binary_fill_holes(form)
    inne = nd.distance_transform_edt(form) / K
    # konsten gäller överallt utom vid huvudets egen kontur: där tas ren orange krita 34 px längre in
    nara = np.maximum(mjuk((X - 417) / 8) * mjuk((252 - Y) / 12), mjuk((Y - 292) / 12) * mjuk((322 - X) / 10))
    f = a * (1 - nara[..., None]) + np.array([236., 116., 38.]) * nara[..., None] * (1 + 0.03 * nd.gaussian_filter(np.random.default_rng(4).standard_normal(X.shape), K)[..., None] * K)
    # konturen runt roten, i konstens färg och bredd, med lite kritkorn. Tonas in där konstens egen kontur tar slut
    g = np.random.default_rng(6); korn = nd.gaussian_filter(g.standard_normal(X.shape), 1.1 * K); korn /= korn.std()
    kontur = np.median(a[ora & (inne > 1.5) & (inne < 3.5) & (Y > 225)], 0); d = np.min([np.hypot(X - x, Y - y) for x, y in kurva[::6]], axis=0)
    vid = mjuk((14 - d) / 6) * np.clip(np.maximum(mjuk((X - 405) / 10), mjuk((Y - 285) / 12)), 0, 1)
    k = vid * mjuk((5.6 + 0.5 * korn - inne) / 1.6) * (0.9 - 0.12 * (korn > 1.1)); f = f * (1 - k[..., None]) + kontur * k[..., None]
    # den ljusa randen ytterst i konsten (kritan mot vitt papper) får färgen strax innanför
    ljus = form & ((a.min(2) > 150) & (inne < 8) | (inne < 0.9)); iy, ix = nd.distance_transform_edt(ljus | ~form, return_distances=False, return_indices=True); f[ljus] = f[iy[ljus], ix[ljus]]
    ute = nd.distance_transform_edt(~form) / K
    rgba = np.dstack([np.where(form[..., None], f, [255., 253., 246.]), 255 * np.where(form, 1, np.clip((KANT - ute) * K + 0.5, 0, 1))]).clip(0, 255).astype("uint8")
    ut = Image.new("RGBA", (1024, 1024), (255, 253, 246, 0)); ut.paste(Image.fromarray(rgba).resize((B, HJ), Image.BOX), (X0, Y0))
    if sida == "r": ut = vand(ut.transform(ut.size, Image.AFFINE, (1, 0, dx, 0, 1, 0), fillcolor=(255, 253, 246, 0)))
    ut.save(tmp / f"rut-ear-{sida}.png"); print(sida, "örat", ora.sum() // K**2, "form", form.sum() // K**2, "kontur", kontur.round())
skugga(tmp, tmp / "krita", "rut", json.loads((R / "assets/karaktarer/nystil.json").read_text())["raven-rut"]["skugga"])
for namn, kalla in (("tunn", tmp), ("krita", tmp / "krita")):
    (H / "oron" / namn).mkdir(parents=True, exist_ok=True)
    for s in "lr": shutil.copy(kalla / f"rut-ear-{s}.png", H / "oron" / namn)
shutil.rmtree(tmp)
