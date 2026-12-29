#!/usr/bin/env python3
"""Sjön i återblicken (131, 4:38) som en yta i markens perspektiv, i stället för fikapausens bild på högkant (Sanna 29/12: "better integrate sjön").
Samma delar och färger som fikapausens sjö: grön strand bakom, sand och två stenar framför. Vassen och gräset ställs ut i slut_brasilia.rs.
python3 avsnitt/131-bussen-till-brasilia/lager/sjo-mark.py → produktion/kritans-resa/stopp/media-b/brasilia-sjo-mark.png (ingen ny Flow-bild)
Rutan är bildens px när kameran står mitt för sjön: x 500–1420, y 690–815 (SJO_RUTA i slut_brasilia.rs), målad i S gånger storleken."""
import numpy as np, scipy.ndimage as nd
from pathlib import Path
from PIL import Image
S = 1.6; X0, Y0, B, H = 500, 690, 920, 125
rng = np.random.default_rng(131); w, h = round(B * S), round(H * S)
yy, xx = np.mgrid[:h, :w]; x, y = xx / S + X0, yy / S + Y0
def brus(sx, sy): n = nd.gaussian_filter(rng.standard_normal((h, w)), (sy * S, sx * S), mode='wrap'); return n / n.std()
korn = brus(.5, .5); mjukt = brus(22, 5); drag = brus(60, 1.6)
def form(cx, cy, rx, up, ner, vag, n=2.5):
    """rundad sjöform: flackare bakom än framför, med mjuka vikar. 1 vid kanten, mindre inåt"""
    u = (x - cx) / rx; fram = cy + 3.0 * np.sin(x / 83 + vag) + 2.0 * np.sin(x / 41 + 2 * vag)
    return (np.abs(u) ** n + np.abs((y - fram) / np.where(y < fram, up, ner)) ** 2.1) ** (1 / 2.2)
F = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
def mix(a, b, m): return a + (b - a) * np.clip(m, 0, 1)[..., None]
def tack(r, bredd, ojamn=.012): return np.clip((1 - r + ojamn * mjukt + .5 * ojamn * korn) / bredd, 0, 1)
strand, vatten = form(960, 742, 424, 39, 62, .6), form(968, 738, 366, 24, 38, 1.5)
# stranden: grön bakom och på sidorna, sand framför; sanden löses upp i den röda jorden
gras = mix(F('#7FA04A'), F('#A3BC63'), .5 + .3 * mjukt + .12 * korn); gras = mix(gras, F('#5F8740'), (712 - y) / 14)
sand = mix(F('#EBCB97'), F('#F4DDB2'), .5 + .3 * mjukt + .14 * korn); sand = mix(sand, F('#D99A6C'), (strand - .84) / .2 + .12 * korn)
fram = np.clip((y - 737 - 5 * np.sin(x / 60) - 3 * mjukt - 2 * korn) / 9, 0, 1); rgb = mix(gras, sand, fram)
bredd = .035 + .115 * np.clip((y - 732) / 26, 0, 1); a = tack(strand, bredd, .02)
a = np.clip(a + .22 * korn * (a < .96) * (a > .02) * np.clip((y - 738) / 20, 0, 1), 0, 1)
# blöt sand och strandens skugga mot vattnet
rgb = mix(rgb, F('#C49A66'), np.exp(-((vatten - 1.03) / .05) ** 2) * .55 * fram); rgb = mix(rgb, F('#4F7638'), np.exp(-((vatten - 1.03) / .07) ** 2) * .7 * (1 - fram))
# vattnet: djupare blått bort, ljusare turkos vid sanden som i fikapausen, himlen och de vita husen speglas svagt
v = np.clip((y - 712) / 66, 0, 1); vat = mix(F('#4E98CC'), F('#66B7DE'), v * 1.7); vat = mix(vat, F('#8AD3DB'), (v - .55) * 1.9)
hus = np.zeros_like(x)
for i, (c, b, st) in enumerate([(700, 62, .75), (800, 50, 1), (905, 66, .8), (1015, 52, 1), (1120, 64, .8), (1220, 44, .7)]): hus += st * np.exp(-((x - c + 2.5 * drag) / b * 1.35) ** 6)
vat = mix(vat, F('#DCE9EC'), hus * np.clip((752 - y + 2 * drag) / 34, 0, 1) * .42)
vat = mix(vat, F('#C6EAF3'), np.clip(drag - 1.0, 0, 1) * .55); vat = mix(vat, F('#3F86BE'), np.clip(-drag - 1.1, 0, 1) * .4)
vat = mix(vat, F('#3C7E9A'), np.clip((vatten - .86) / .14, 0, 1) * (y < 738) * .55); vat = mix(vat, F('#EAF8F6'), np.exp(-((vatten - .965) / .022) ** 2) * (y > 750) * .75)
vat += (4 * korn)[..., None]; rgb = mix(rgb, vat, tack(vatten, .03, .008))
# två stenar i sanden till vänster
for cx, cy, rx, ry in ((690, 771, 21, 9), (718, 777, 13, 6)):
    d = np.hypot((x - cx) / rx, (y - cy) / np.where(y < cy, ry * 1.25, ry * .8)); rgb = mix(rgb, F('#A97A50'), np.exp(-(np.hypot((x - cx - 5) / rx / 1.15, (y - cy - 5) / ry) ** 4)) * .5)
    rgb = mix(rgb, mix(F('#CFCBC4'), F('#9C9A98'), (y - cy) / ry * .6 + .4 + .1 * korn), np.clip((1 - d) * 9, 0, 1))
ut = Path(__file__).resolve().parents[3] / 'produktion/kritans-resa/stopp/media-b/brasilia-sjo-mark.png'
Image.fromarray(np.dstack([np.clip(rgb, 0, 255), 255 * a]).astype('uint8')).save(ut); print(ut, w, h)
