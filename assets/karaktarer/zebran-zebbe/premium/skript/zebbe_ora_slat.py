# Släta öron till den engelska 052 (Sanna 2026-12-04, 052-en 2:25 "polish zebra ears, looks a bit odd and jagged"):
# roten ur zebbe_rot.py fick en hård grå kontur, ett hack där den möter det målade örat och en svart prick. Här blir roten
# jämnt krämfärgad utan kontur, siluetten rundas av (stängning) så att hacket försvinner, mörka pixlar fylls, och den vita
# kanten ritas om 6 px runt (som cut-tunn). tunn_kant.py används inte: den läser örats ljusa kräm som vit och gör fläckar.
# Läser cut-tunn/, skriver cut-slat/ (originalen orörda: de svenska avsnitten använder dem).   python3 skript/zebbe_ora_slat.py
import numpy as np
from PIL import Image
from scipy import ndimage
skiva = lambda r: (lambda y, x: x * x + y * y <= r * r)(*np.mgrid[-r:r + 1, -r:r + 1])
KANT = 6
for s in 'lr':
    a = np.asarray(Image.open(f'cut-tunn/zebbe-ear-{s}.png').convert('RGBA')).copy()
    rgb = a[..., :3].astype(int)
    alfa = a[..., 3] > 128
    vit = (rgb.min(-1) > 240) & (np.ptp(rgb, -1) < 14)
    fyll = ndimage.binary_erosion(alfa, structure=skiva(KANT + 1)) | (alfa & ~vit)   # allt innanför den vita kanten
    fyll = ndimage.binary_opening(fyll, structure=skiva(1))
    ys, xs = np.nonzero(fyll)
    topp, botten = np.array([xs[ys.argmin()], ys.min()]), np.array([xs[ys.argmax()], ys.max()])
    u = botten - topp; L = np.hypot(*u); u = u / L
    Y, X = np.mgrid[:1024, :1024]
    t = ((X - topp[0]) * u[0] + (Y - topp[1]) * u[1]) / L                 # 0 vid spetsen, 1 längst ner i roten
    kantavst = ndimage.distance_transform_edt(fyll)
    ljus = rgb.sum(-1)
    gra = fyll & (t > 0.33) & (kantavst <= 11) & (ljus < 675)               # rotens grå kontur (innerörat ligger längre in)
    mork = fyll & (rgb.max(-1) < 90)                                        # svarta prickar
    ny = ndimage.binary_fill_holes(ndimage.binary_closing(fyll, structure=skiva(9)) | fyll)   # hacket där roten möter örat
    # puts 2 (4/12 kväll): kvarvarande puckel i kanten där spetsen möter roten jämnas (utjämnad siluett från en bit under spetsen)
    jamn = ndimage.binary_fill_holes(ndimage.gaussian_filter(ny.astype(float), 4) > 0.5)
    ny = np.where(t < 0.2, ny, jamn | (ny & (t < 0.25)))
    kram = fyll & ~gra & ~mork & (ljus >= 690)
    _, (iy, ix) = ndimage.distance_transform_edt(~kram, return_indices=True)
    byt = ny & (gra | mork | ~fyll | vit)   # vit: kantens hörn som hamnade innanför
    ut = np.zeros_like(a)
    ut[..., :3] = 255
    ut[ny, :3] = a[ny, :3]
    ut[byt, :3] = a[iy[byt], ix[byt], :3]
    rotfarg = np.median(a[kram & (t > 0.45), :3], 0).astype(np.uint8)    # roten i en jämn krämfärg (närmaste pixel gav fläckar)
    ut[byt & (t > 0.36), :3] = rotfarg
    # puts 2: små grå prickar kvar i roten (under innerörat) blir rotens krämfärg; innerörat är en stor bit och står kvar
    m = ny & (t > 0.3) & (ut[..., :3].astype(int).sum(-1) < 690)
    lab, n = ndimage.label(m); stor = ndimage.sum(m, lab, range(1, n + 1))
    prick = np.isin(lab, 1 + np.nonzero(stor < 150)[0])
    ut[ndimage.binary_dilation(prick, iterations=1) & ny, :3] = rotfarg
    yttre = ndimage.distance_transform_edt(~ny)                             # vit kant KANT px, mjuk ytterkant
    ut[..., 3] = (np.clip(KANT + 0.5 - yttre, 0, 1) * 255).astype(np.uint8)
    Image.fromarray(ut).save(f'cut-slat/zebbe-ear-{s}.png')
    print(s, 'grå', gra.sum(), 'mörka', mork.sum(), 'nya', (ny & ~fyll).sum(), 'prickar', prick.sum())
