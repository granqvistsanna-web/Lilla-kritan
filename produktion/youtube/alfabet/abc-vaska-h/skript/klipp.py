#!/usr/bin/env python3
"""Sakerna till ABC väska H ur Flow-bilderna (assets/rekvisita/<sak>/original/). Teckningen hittas på färgen, Flows egen kant tas bort och en
ny vit kant på 1 % av höjden läggs på. Hål (repets ögla, hinkens och gunghästens mellanrum) blir genomskinliga.

  uv run --with pillow --with numpy --with scipy produktion/youtube/alfabet/abc-vaska-h/skript/klipp.py [sak …]
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "abc-vaska-d/skript"))
from klipp import R, las, storst, ut, spara

TAGNING = {"hopprep": 2, "hink-oppen": 2, "ho-bal": 1, "harborste": 1, "sadel": 2, "gunghast": 1, "hartofs": 1, "sadelbock": 2}
HAL = {"hopprep": 3000, "hink-oppen": 2500, "gunghast": 1500, "sadelbock": 1500, "sadel": 1500}      # minsta hålet i px som ska vara tomt

def malat(a, gra=22):
    """det målade: mättat eller mörkt, med hålen kvar"""
    m = (a.max(2) - a.min(2) > gra) | (a.min(2) < 150)
    return ndimage.binary_opening(ndimage.binary_closing(m, iterations=2), iterations=2)
def klipp(sak):
    a = las(f"{sak}/original/{sak}-{TAGNING[sak]}.jpeg"); m = storst(malat(a)); fylld = ndimage.binary_fill_holes(m); hal, n = ndimage.label(fylld & ~m)
    if sak in HAL: fylld &= ~np.isin(hal, 1 + np.nonzero(ndimage.sum(hal > 0, hal, range(1, n + 1)) > HAL[sak])[0])
    m = ndimage.gaussian_filter(fylld.astype(float), 1.6) > .5
    (R / sak / "cut").mkdir(exist_ok=True); return spara(ut(a, m)[0], f"{sak}/cut/{sak}.png")
def hinken():
    """hinken med handtaget nerfällt framför: munnen syns när älgen ropar i den. Samma mått och plats som hink-oppen.png, med luft nedtill"""
    im = Image.open(R / "hink-oppen/cut/hink-oppen.png"); a = np.asarray(im).astype(float); r, g, b, al = np.moveaxis(a, 2, 0); H, W = al.shape
    gul = storst((al > 200) & (r - b > 40)); yy = np.mgrid[:H, :W][0]; fot = np.nonzero(gul.any(1))[0].max(); gul = ndimage.binary_dilation(gul, iterations=2) & (yy <= fot + 2)
    kropp = a[..., :3].copy(); kropp_m = (al > 200) & (b > r + 14) & ~gul; kropp_m = storst(ndimage.binary_fill_holes(ndimage.binary_closing(kropp_m, iterations=4)))
    kropp_m = ndimage.gaussian_filter(ndimage.binary_opening(kropp_m, iterations=6).astype(float), 3) > .5
    i = ndimage.distance_transform_edt(~((al > 200) & (b > r + 14) & ~ndimage.binary_dilation(gul, iterations=4)), return_distances=False, return_indices=True); hal = kropp_m & (ndimage.binary_dilation(gul, iterations=5) | (b <= r + 14)); kropp[hal] = kropp[i[0], i[1]][hal]
    gul = ndimage.binary_opening(gul, iterations=14)      # rundade ändar
    k, p = ut(kropp, kropp_m); duk = Image.new("RGBA", (W, H), (0, 0, 0, 0)); y0 = np.nonzero(kropp_m.any(1))[0].min(); x0 = np.nonzero(kropp_m.any(0))[0].min(); duk.alpha_composite(k.crop((0, 0, min(k.width, W + p), H + p)), (0, 0)) if p == 0 else duk.alpha_composite(k.crop((p, p, p + W, p + H)))
    ys, xs = np.nonzero(gul); h0 = Image.fromarray(np.dstack([a[..., :3], 255. * gul])[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype("uint8"))
    for namn, k in (("hink-ner", -.62), ("hink-svang-1", -.24), ("hink-svang-2", .42)):      # nerfällt, och två lägen på väg upp i kastet
        h = h0.transpose(Image.FLIP_TOP_BOTTOM) if k < 0 else h0; h = h.resize((h.width, round(h.height * abs(k))), Image.LANCZOS); d = duk.copy()
        ha = np.asarray(h).astype(float); hk, q = ut(ha[..., :3], ndimage.gaussian_filter((ha[..., 3] > 128).astype(float), 1.5) > .5, 6); d.alpha_composite(hk, (xs.min() - q, ys.max() - q - 8 if k < 0 else ys.max() - h.height - q + 1))
        d.save(R / f"hink-oppen/cut/{namn}.png")
def tofsen():
    """tofsen växer ur pälsen: ingen vit kant nertill, den tonas in från nedre tredjedelen, och roten är rundad"""
    a = las(f"hartofs/original/hartofs-{TAGNING['hartofs']}.jpeg"); m = ndimage.gaussian_filter(ndimage.binary_fill_holes(storst(malat(a))).astype(float), 1.6) > .5
    im, p = ut(a, m); b = np.asarray(im).astype(float); mp = np.pad(m, p); yy, xx = np.mgrid[:b.shape[0], :b.shape[1]]; ys = np.nonzero(mp.any(1))[0]; h = ys.max() - ys.min(); u = np.clip((ys.max() - 0.12 * h - yy) / (0.25 * h), 0, 1)
    farg = ndimage.gaussian_filter(mp.astype(float), 1.); b[..., 3] = np.maximum(b[..., 3] * u, 255 * np.minimum(farg, np.clip((ys.max() - yy) / (0.05 * h), 0, 1))); i = ndimage.distance_transform_edt(~ndimage.binary_erosion(mp, iterations=3), return_distances=False, return_indices=True); under = (u < 1)[..., None]
    b[..., :3] = np.where(under & ~mp[..., None], b[..., :3] * u[..., None] + b[i[0], i[1], :3] * (1 - u[..., None]), b[..., :3])
    (R / "hartofs/cut").mkdir(exist_ok=True); spara(Image.fromarray(b.clip(0, 255).astype("uint8")), "hartofs/cut/hartofs.png")
def borsten():
    """piggarna är gräddvita på bilden och försvann mot den ljusa väggen: de blir lila som knopparna"""
    f = R / "harborste/cut/harborste.png"; b = np.asarray(Image.open(f)).astype(float); c = b[..., :3]; r, g, bl = c[..., 0], c[..., 1], c[..., 2]
    m = (r > 150) & (r - bl > 16) & (r - g < 75) & (g - bl > 4) & (b[..., 3] > 128); m[int(0.42 * b.shape[0]):] = False; m = ndimage.binary_opening(m, iterations=1); k = ndimage.gaussian_filter(ndimage.binary_dilation(m, iterations=2).astype(float), 1.)[..., None]
    ljus = (c.mean(2) / c[m].mean()).clip(0.6, 1.12)[..., None]; b[..., :3] = c * (1 - k) + (np.array([172., 138., 214.]) * ljus) * k; Image.fromarray(b.clip(0, 255).astype("uint8")).save(f)
if __name__ == "__main__":
    for s in sys.argv[1:] or TAGNING:
        tofsen() if s == "hartofs" else klipp(s)
        if s == "hink-oppen": hinken()
        if s == "harborste": borsten()
