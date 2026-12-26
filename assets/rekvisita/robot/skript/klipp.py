#!/usr/bin/env python3
"""Robotens delar ur cut/robot-hel.png (ABC väska R). Alla delar ligger i samma ruta (765 x 842), så att de kan läggas ovanpå varandra:
ben-l, ben-r, arm-l, arm-r (bakom), kropp, huvud. Vridpunkter: arm (158|607, 400), ben (280|485, 690), huvud (383, 300). Pupillerna ritas i kod
på ögonens mitt (289|474, 163), radie 53. robot.png är hela roboten med pupiller.

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless assets/rekvisita/robot/skript/klipp.py
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
C = Path(__file__).resolve().parents[1] / "cut"
im = Image.open(C / "robot-hel.png").convert("RGBA"); a = np.asarray(im).copy(); H, W = a.shape[:2]; yy, xx = np.mgrid[:H, :W]
vit = (a[..., :3].min(2) > 225) & (a[..., :3].max(2).astype(int) - a[..., :3].min(2) < 24)
ute = ndimage.binary_dilation(a[..., 3] < 128, iterations=1); lab, _ = ndimage.label(vit | ute); u = np.unique(lab[ute]); u = u[u > 0]
farg = ndimage.binary_opening(~np.isin(lab, u), iterations=2)     # allt målat, utan den vita kanten
TON, MORK = np.array([66, 184, 175]), np.array([42, 141, 138])
def del_(namn, mask, bild=None):
    m = ndimage.gaussian_filter(mask.astype(float), .8); k = np.clip(9.5 - ndimage.distance_transform_edt(~mask), 0, 1)
    b = (a if bild is None else bild)[..., :3].astype(float); idx = ndimage.distance_transform_edt(~mask, return_distances=False, return_indices=True); b = b[idx[0], idx[1]]
    rgb = b * m[..., None] + 255 * (1 - m[..., None]); Image.fromarray(np.dstack([rgb, 255 * np.maximum(k, m)]).round().clip(0, 255).astype("uint8")).save(C / f"{namn}.png")
del_("huvud", farg & (yy < 301) & ~((yy > 292) & (np.abs(xx - 383) > 170)))
hals = (yy >= 262) & (yy < 330) & (np.abs(xx - 383) < 105); b = a.copy(); b[hals & (yy < 303), :3] = a[308, 383, :3]
kropp = (farg & (yy > 300) & (yy < 684) & (xx > 137) & (xx < 629)) | hals; del_("kropp", ndimage.binary_opening(kropp, iterations=3), b)
for sida, x0 in (("l", 158), ("r", 607)):
    v = sida == "l"; arm = farg & (yy > 340) & (yy < 720) & ((xx < 141 - 14 * (yy > 440)) if v else (xx > 625 + 14 * (yy > 440))); lab, _ = ndimage.label(arm); s = ndimage.sum(arm, lab, range(1, lab.max() + 1)); arm = lab == 1 + int(np.argmax(s))
    rot = (np.hypot(xx - x0, yy - 400) < 40) & ((xx >= 138) if v else (xx <= 628)); b = a.copy(); b[rot, :3] = TON; b[rot & (np.hypot(xx - x0, yy - 400) > 33), :3] = MORK; del_("arm-" + sida, arm | rot, b)
    ben = farg & (yy >= 684) & ((np.abs(xx - 280) < 125) if v else (np.abs(xx - 485) < 125)) & ~((yy < 725) & (np.abs(xx - 383) > 178)); lo, hi = np.nonzero(ben[700])[0][[0, -1]]
    upp = (yy >= 640) & (yy < 700) & (xx >= lo) & (xx <= hi); b = a.copy(); b[640:700] = a[700]; del_("ben-" + sida, ben | upp, b)
hel = im.copy(); d = ImageDraw.Draw(hel)
for x in (289, 474): d.ellipse([x - 25, 138, x + 25, 188], fill=(43, 29, 26, 255)); d.ellipse([x + 2, 145, x + 16, 159], fill=(255, 253, 245, 255))
hel.save(C / "robot.png")
