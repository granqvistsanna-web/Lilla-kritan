#!/usr/bin/env python3
"""Mellanplanets landformer (skogsvägg, klippa, slänter, fräkenvägg, stenar): Flow-bilder på vit botten -> namn.png (foten tonar ut i ängen) och namn-vind.png (var växterna rör sig).
Kör: python3 kullar.py [namn ...]   (källorna i kalla/). De gamla kullgrupperna (kulle-*) går fortfarande att bygga: python3 kullar.py kulle-skog"""
import sys
from pathlib import Path
import numpy as np
from scipy import ndimage
from PIL import Image, ImageEnhance, ImageFilter
from saker import klipp
P = Path(__file__).parent
# kronorna: (vänster, höger, fot, topp) i andelar av den beskurna bilden, y uppifrån. Under foten står allt still
VIND = {'kulle-skog': [(.10, .43, .55, .28)], 'kulle-grotta': [(.72, .86, .88, .70)], 'kulle-damm': [(.74, .81, .97, .25)], 'kulle-sten': [(.59, .76, .32, .05)]}
# landformerna (Sanna 24/12: "it just looks like bumps in land not varied landscapes"): fotens övertoning i andel av höjden, bredd i px. Ändarna tonas inte ut: formen slutar själv
FORM = {'skog-vagg': (.02, 3000), 'klippa': (.012, 3000), 'slanter': (.03, 3000), 'fraken-vagg': (.02, 2400), 'stenar': (.02, 2200)}
# fortsättningarna (Sanna 24/12: "they need so be a bit longer than shown here so scene can move arond"): samma landform vidare åt ena hållet. Den avskurna kanten göms bakom originalet
FORM.update({'slanter-0': (.03, 2600), 'skog-vagg-2': (.02, 3000), 'klippa-2': (.012, 3000), 'slanter-2': (.03, 2600), 'stenar-2': (.02, 2400)})
# fjärrlagret (22–30 m bort): tredje talet är hur mycket färgen dämpas mot horisontbandets dova gröna. Mot vitt dis skulle bandet bakom bli starkare än skogen framför
FORM.update({'fjarr-skog': (.03, 2000, .5)}); BAND = (124, 137, 105); KALLA = {'fjarr-skog': 'skog-vagg'}   # samma skog en gång till: en egen, enklare bild blev en skogklädd kulle
MJUK = {'klippa': (.55, .76, .045)}   # grottans sandgolv tonar ut i gräset med ojämn kant (Sanna 24/12: "for cave face the sand in entrance more with grass")
UTAN_STRECK = {'stenar', 'stenar-2'}
FARG = {'slanter-2': (.913, .932, .887), 'slanter-0': (1.13, 1.11, 1.08)}   # fortsättningens färg dras mot originalets, mätt i skarven
START = {'slanter': (.05, .115)}   # den mörka släntens branta vänsterkant tonar ut i fortsättningen slanter-0 (Sanna 24/12: "the hill with palm trees ends to abrupt to the left")
SLUT = {'slanter': (.87, .93)}   # högra änden tonar ut mellan de här andelarna, in i fortsättningen som står bakom (annars blir slänten en spetsig kulle framför den)   # ritad utan rakt streck under: beskärs vid sin egen nederkant
VIND.update({'fjarr-skog': [], 'slanter-0': [], 'skog-vagg-2': [(0, 1, .62, 0)], 'klippa-2': [], 'slanter-2': [(.22, .5, .5, 0)], 'stenar-2': [], 'skog-vagg': [(0, 1, .62, 0)], 'klippa': [], 'slanter': [(.10, .42, .46, .04)], 'fraken-vagg': [(0, 1, .92, 0)], 'stenar': []})
if __name__ == '__main__':
    for namn in sys.argv[1:] or FORM:
        TON, BRED, *DIS = FORM.get(namn, (.055, 2200))
        kalla = KALLA.get(namn, namn) + '.jpg'; m, al = klipp(kalla, True); q = np.asarray(Image.open(P / 'kalla' / kalla).convert('RGB'), float).min(-1) > 243
        lab, _ = ndimage.label(q); stor = np.bincount(lab.ravel()) > 250; stor[0] = False; hal = ndimage.gaussian_filter(ndimage.binary_dilation(stor[lab], iterations=2).astype(float), 1)   # vitt mellan kronorna är himmel, inte kulle
        m = Image.merge('RGBA', (*ImageEnhance.Color(m.convert('RGB')).enhance(1.14).split(), Image.fromarray((np.asarray(m.getchannel('A')) * (1 - hal)).astype(np.uint8))))
        y, x = np.where(al > .3); bas = y.max() + 1 if namn in UTAN_STRECK else np.flatnonzero((al > .3).mean(1) > .6).max() - 14   # strax ovanför det raka strecket under gruppen
        m = m.crop((x.min(), y.min(), x.max() + 1, bas)); m = m.resize((BRED, round(m.height * BRED / m.width)), Image.LANCZOS); a = np.array(m).astype(float); h, w = a.shape[:2]
        # foten: ojämn, mjuk övertoning i gräset, och ändarna löper ut i ängen
        u = np.arange(w); hack = 7 * np.sin(u * .031) + 5 * np.sin(u * .083 + 1) + 3 * np.sin(u * .21); ton = np.full(w, h * TON); ton[int(.27 * w):int(.61 * w)] = h * .012 if namn == 'kulle-grotta' else h * TON
        if namn in MJUK: x0, x1, tn = MJUK[namn]; ton[int(x0 * w):int(x1 * w)] = h * tn; hack = hack * (1 + 2 * ndimage.gaussian_filter1d((ton > h * TON * 1.5).astype(float), 30))
        ton = ndimage.gaussian_filter1d(ton, 12)   # stenen och grottans golv har en tydlig kant mot gräset
        t = np.clip((h - 4 - hack[None] * ton / (h * .055) - np.arange(h)[:, None]) / ton, 0, 1); a[..., 3] *= t * t * (3 - 2 * t)
        if namn in START: s0, s1 = START[namn]; a[..., 3] *= np.clip((u - s0 * w) / ((s1 - s0) * w), 0, 1)[None]
        if namn in SLUT: s0, s1 = SLUT[namn]; a[..., 3] *= np.clip((s1 * w - u) / ((s1 - s0) * w), 0, 1)[None]
        if namn in FARG: a[..., :3] = np.clip(a[..., :3] * FARG[namn], 0, 255)
        if DIS: a[..., :3] += (np.array(BAND) - a[..., :3]) * DIS[0]
        if namn not in FORM: a[..., 3] *= np.clip(np.minimum(u, w - 1 - u) / (w * .05), 0, 1)[None]
        Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(P / f'{namn}.png')
        v = np.zeros((h, w)); yy = np.arange(h)[:, None] / h
        for x0, x1, fot, topp in VIND[namn]: k = np.clip((fot - yy) / (fot - topp), 0, 1); r = np.zeros(w); r[int(x0 * w):int(x1 * w)] = 1; v = np.maximum(v, k * k * r[None])
        Image.fromarray((v * 255).astype(np.uint8)).resize((w // 4, h // 4), Image.BOX).filter(ImageFilter.GaussianBlur(7)).save(P / f'{namn}-vind.png'); print(namn, m.size, 'meter bred vid höjd 1:', round(w / h, 2))
