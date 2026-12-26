#!/usr/bin/env python3
"""Sakerna till ABC väska D ur Flow-bilderna (assets/rekvisita/<sak>/original/). Teckningen hittas på färgen, Flows egen kant tas bort och en
ny vit kant på 1 % av höjden läggs på. Delar som rör sig i filmen blir egna filer:
  duk-rutig      duk
  dominobrickor  bricka (den stående), par (båda ihop), sned (den stående snett från sidan, till raden som faller)
  vindsnurra     hjul (navet mitt i bilden), pinne, vindsnurra (ihop)
  diadem-hjartan bage, hjarta-l, hjarta-r (fjädrarna ritas i kod, bygg i abc-vaska/d/bilder.py)
  dyna-rund      dyna

  uv run --with pillow --with numpy --with scipy produktion/youtube/alfabet/abc-vaska-d/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
ROT = Path(__file__).resolve().parents[5]; R = ROT / "assets/rekvisita"
las = lambda n: np.asarray(Image.open(R / n).convert("RGB")).astype(float)
def farg(a, gra=22):
    """det målade: mättat eller mörkt. Flows vita kant och grå klipplinje är omättade"""
    m = (a.max(2) - a.min(2) > gra) | (a.min(2) < 150)
    m = ndimage.binary_opening(ndimage.binary_closing(m, iterations=2), iterations=2); lab, n = ndimage.label(m); s = ndimage.sum(m, lab, range(1, n + 1))
    return ndimage.gaussian_filter(ndimage.binary_fill_holes(np.isin(lab, 1 + np.nonzero(s > 0.02 * s.max())[0])).astype(float), 1.6) > .5
def storst(m, k=1): lab, n = ndimage.label(m); s = ndimage.sum(m, lab, range(1, n + 1)); return np.isin(lab, 1 + np.argsort(s)[::-1][:k])
def ut(a, m, kant=None):
    """urklippet med vit kant. kant i px, annars 1 % av höjden"""
    ys = np.nonzero(m.any(1))[0]; kant = kant or max(6, 0.01 * (ys.max() - ys.min())); p = int(kant) + 6; m = np.pad(m, p); a = np.pad(a, ((p, p), (p, p), (0, 0)), constant_values=255)
    inre = ndimage.binary_erosion(m, iterations=2); i = ndimage.distance_transform_edt(~inre, return_distances=False, return_indices=True); f = a[i[0], i[1]]; f = np.where(inre[..., None], a, f)
    k = ndimage.gaussian_filter(m.astype(float), .8)[..., None]; d = ndimage.distance_transform_edt(~m); al = np.maximum(np.clip(kant + .5 - d, 0, 1), k[..., 0])
    return Image.fromarray(np.dstack([f * k + 255 * (1 - k), 255 * al]).round().clip(0, 255).astype("uint8")), p
def spara(im, namn): im = im.crop(im.getbbox()); im.save(R / namn); print(namn, im.size); return im

if __name__ == "__main__":
    a = las("duk-rutig/original/duk-rutig-2.jpeg"); spara(ut(a, storst(farg(a)))[0], "duk-rutig/cut/duk-rutig.png")
    a = las("dyna-rund/original/dyna-rund-1.jpeg"); spara(ut(a, storst(farg(a)))[0], "dyna-rund/cut/dyna-rund.png")
    # dominobrickorna
    a = las("dominobrickor/original/dominobrickor-2.jpeg"); m = storst(farg(a), 2); lab, _ = ndimage.label(m); mitt = [np.nonzero(lab == i)[1].mean() for i in (1, 2)]; v, h = np.argsort(mitt) + 1
    st, lu = (spara(ut(a, lab == i)[0], f"dominobrickor/cut/{n}.png") for i, n in ((v, "bricka"), (h, "bricka-lutar")))
    par = Image.new("RGBA", (st.width + lu.width - 14, max(st.height, lu.height + 60)), (0, 0, 0, 0)); par.alpha_composite(st, (0, 0)); par.alpha_composite(lu, (st.width - 14, par.height - lu.height)); spara(par, "dominobrickor/cut/dominobrickor.png")
    ren = np.asarray(st).astype(float); mm = ndimage.binary_erosion((ren[..., 3] > 200) & (ren[..., :3].max(2) - ren[..., :3].min(2) > 22), iterations=1); ys, xs = np.nonzero(storst(ndimage.binary_fill_holes(mm)))
    fram = Image.fromarray(ren[ys.min():ys.max() + 1, xs.min():xs.max() + 1, :3].astype("uint8")); fram = fram.resize((round(fram.width * .52), fram.height), Image.LANCZOS)
    w, hh, t = fram.width, fram.height, 62; duk = np.full((hh + 40, w + t + 40, 3), 255.); g = np.zeros(duk.shape[:2], bool); yy, xx = np.mgrid[:hh + 40, :w + t + 40]
    rund = lambda x0, x1, y0, y1, r: np.hypot(np.maximum(np.maximum(x0 + r - xx, xx - (x1 - r)), 0), np.maximum(np.maximum(y0 + r - yy, yy - (y1 - r)), 0)) <= r
    sida = rund(20, 20 + w + t, 20, 20 + hh, 26); duk[sida] = np.array([62, 122, 58]) + 5 * ndimage.gaussian_filter(np.random.default_rng(3).normal(size=yy.shape), (6, 1))[sida][:, None] * 6; framm = rund(20, 20 + w, 20, 20 + hh, 24)
    f = np.asarray(fram).astype(float); hy, hx = np.mgrid[:hh, :w]; f[(np.minimum(hy, hh - 1 - hy) < 26) & (np.minimum(hx, w - 1 - hx) < 16) & (f[..., 0] > 120)] = (98, 168, 86); hel = duk.copy(); hel[20:20 + hh, 20:20 + w] = f; kant = framm & ~ndimage.binary_erosion(framm, iterations=6); duk = np.where(framm[..., None], hel, duk); duk[kant] = (58, 118, 56)
    spara(ut(duk, sida)[0], "dominobrickor/cut/bricka-sned.png")
    # vindsnurran: hjulet för sig med navet i mitten, och pinnen ända upp till navet
    a = las("vindsnurra/original/vindsnurra-1.jpeg"); m = storst(farg(a)); yy, xx = np.mgrid[:1024, :1024]
    kram = storst(ndimage.binary_opening((a.min(2) > 165) & (a.max(2) - a.min(2) > 14) & (np.hypot(xx - 513, yy - 367) < 60), iterations=3)); ny, nx = [q.mean() for q in np.nonzero(kram)]; print("nav", nx, ny)
    brun = (np.abs(xx - nx) < 34) & (yy > ny + 70) & (np.abs(a[..., 0] - a[..., 1] - 48) < 26) & (a[..., 1] < 160) & (a[..., 0] > 105)      # pinnen mellan vingarna
    start = next(y for y in range(500, 1000) if m[y].sum() < 60); pin = m & (yy >= start + 6); xs = np.nonzero(pin[start + 60])[0]
    b = a.copy(); b[int(ny):start + 40] = a[start + 60]; pinm = pin | ((yy > ny) & (yy <= start + 60) & (xx >= xs.min()) & (xx <= xs.max()))
    hjul = storst(ndimage.binary_opening(m & (yy < start - 4) & ~ndimage.binary_dilation(brun, iterations=3), iterations=2)); hjul = ndimage.gaussian_filter(hjul.astype(float), 2) > .5; r = 420
    H, p = ut(a, hjul, 9); P, q = ut(b, pinm, 9)
    duk_ = lambda im, p: (lambda k: (k.alpha_composite(im, (60 - p, 60 - p)), k)[1])(Image.new("RGBA", (1150, 1150), (0, 0, 0, 0)))      # allt på samma ark, 60 px marginal
    H, P = duk_(H, p), duk_(P, q); cx, cy = round(nx) + 60, round(ny) + 60; hj = H.crop((cx - r, cy - r, cx + r, cy + r)); hj.save(R / "vindsnurra/cut/hjul.png"); box = P.getbbox(); P.crop(box).save(R / "vindsnurra/cut/pinne.png")
    json.dump({"hjul": "navet i mitten", "pinne_nav": [cx - box[0], cy - box[1]]}, open(R / "vindsnurra/cut/vindsnurra.json", "w")); P.alpha_composite(H); spara(P, "vindsnurra/cut/vindsnurra.png")
    # diademet: bågen och hjärtana för sig
    a = las("diadem-hjartan/original/diadem-hjartan-1.jpeg"); r_, g_, b_ = a[..., 0], a[..., 1], a[..., 2]; rod = (r_ - g_ > 75) & (r_ > 120); gul = (r_ - b_ > 70) & (g_ > 105) & ~ndimage.binary_dilation(storst(rod, 2), iterations=6)
    rod = ndimage.gaussian_filter(ndimage.binary_fill_holes(storst(ndimage.binary_closing(rod, iterations=3), 2)).astype(float), 2) > .5; gul = ndimage.gaussian_filter(ndimage.binary_fill_holes(storst(ndimage.binary_closing(gul, iterations=4))).astype(float), 2) > .5
    lab, _ = ndimage.label(rod); info = {}
    for i, n in ((1, 0), (2, 0)):
        ys, xs = np.nonzero(lab == i); n = "hjarta-l" if xs.mean() < 512 else "hjarta-r"; H, p = ut(a, lab == i, 9); box = H.getbbox(); H.crop(box).save(R / f"diadem-hjartan/cut/{n}.png"); spets = xs[ys > ys.max() - 4].mean(); info[n] = {"ruta": [box[0] - p, box[1] - p, box[2] - box[0], box[3] - box[1]], "spets": [float(spets), float(ys.max())]}
    B, p = ut(a, gul, 9); box = B.getbbox(); B.crop(box).save(R / "diadem-hjartan/cut/bage.png"); info["bage"] = {"ruta": [box[0] - p, box[1] - p, box[2] - box[0], box[3] - box[1]]}
    json.dump(info, open(R / "diadem-hjartan/cut/diadem.json", "w"), indent=1); print(info)
