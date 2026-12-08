#!/usr/bin/env python3
"""Mät delarnas konturer i bokstävernas bilder (F–I, ABC-mixen A–J 2026-12-08) och skriv konturer.js,
som frukt-och-gronsaker/teckning.js läser (forbered(namn, hojd, bilder)). Bilderna ändras inte."""
from pathlib import Path
import json, cv2, numpy as np

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[5]
gammal = ROT / 'produktion/youtube/shorts/gissa/frukt-och-gronsaker/bilder/nya-2026-12-02/spara-konturer.py'
ns = {'__file__': str(gammal)}
exec(gammal.read_text().split('resultat = {}')[0], ns)
kontur = ns['kontur']

def fylld(mask):
    cs, _ = cv2.findContours(mask.astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    ut = np.zeros(mask.shape, np.uint8); cv2.drawContours(ut, [max(cs, key=cv2.contourArea)], -1, 1, -1)
    return ut > 0

def bitar(mask, min_yta=400):   # sammanhängande bitar, största först
    n, lab, st, _ = cv2.connectedComponentsWithStats(mask.astype('uint8'))
    return [lab == i for i in sorted(range(1, n), key=lambda i: -st[i, 4]) if st[i, 4] >= min_yta]

BILDER = {
    'fisk': 'assets/rekvisita/fisk-orange-v2/cut/fisk-orange-v2.png',
    'helikopter': 'assets/rekvisita/helikopter-gul/cut/helikopter-gul.png',
    'giraff': 'assets/rekvisita/giraff-gul/cut/giraff-gul-hel.png',
    'isbjorn': 'assets/rekvisita/isbjorn-vit/cut/isbjorn-vit-hel.png',
}
GIRAFF_KANT, GIRAFF_BEN = 1345, [(695, 842), (842, 1005), (1115, 1264), (1264, 1410)]
ISBJORN_KANT, ISBJORN_BEN = 1225, [(400, 968), (1035, 1590)]   # isbjörnens bortre och närmre ben går i ett: två benbitar
ben_kolumner = lambda x, ben: np.any([(x >= a0) & (x < a1) for a0, a1 in ben], axis=0)
resultat = {}
for namn, fil in BILDER.items():
    if not (ROT / fil).exists(): continue
    a = cv2.imread(str(ROT / fil), cv2.IMREAD_UNCHANGED); h, w = a.shape[:2]
    H, S, V = cv2.split(cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV))
    alfa = a[:, :, 3] > 128; y, x = np.indices((h, w))
    farg = alfa & ((S > 40) | (V < 200))   # utan den vita kanten
    extra = {}
    if namn == 'fisk':
        kropp = fylld(farg & ((H >= 16) | (S < 140)))
        fenor = bitar(farg & ~cv2.dilate(kropp.astype('uint8'), np.ones((9, 9), np.uint8)).astype(bool))
        fenor = {('stjart' if m[:, :150].any() else 'fena' if np.nonzero(m)[0].mean() < h / 2 else 'fena2'): m for m in fenor[:3]}
        masker = {'kropp': kropp, **fenor}
        extra['ranker'] = kontur(alfa & (S < 120) & cv2.erode(kropp.astype('uint8'), np.ones((15, 15), np.uint8)).astype(bool))
    elif namn == 'helikopter':
        gra = alfa & (S < 50)
        masker = {'kropp': alfa & (S > 100), 'fot': gra & (V < 130) & (y < 320), 'propeller': gra & (x < 150), 'medar': gra & (y > 740)}
    elif namn == 'giraff':   # benen och kroppen delas vid KANT (benriggen i benrigg.py använder samma tal)
        sil = alfa & ((S > 40) | (V < 200)); KANT = GIRAFF_KANT
        hals = sil & (x > 1100) & (y < 860 + (x - 1100) * 0.55)   # snett över halsens rot, så att den möter kroppen mjukt
        masker = {'kropp': sil & (x >= 650) & ~hals, 'svans': sil & (x < 650) & (y > 1000), 'hals': hals}
        orange = sil & (H < 16) & (S > 120) & (V > 150)
        for grupp, m in (('flack', orange & (y > 500) & (y < 1500)), ('hov', orange & (y >= 1500)), ('horn', orange & (y < 300))):
            for i, bit in enumerate(sorted(bitar(m, 1500), key=lambda b: np.nonzero(b)[1].mean())): masker[f'{grupp}{i + 1}'] = bit
    else:   # isbjörnen
        sil = alfa & ((S > 12) | (V < 245)); KANT = ISBJORN_KANT
        huvud = sil & (((x - 1770) / 260) ** 2 + ((y - 790) / 330) ** 2 < 1)   # en båge runt huvudet
        masker = {'kropp': sil & ~huvud, 'huvud': huvud}
        masker['nos'] = alfa & (V < 90)
    delar = {id: kontur(m) for id, m in masker.items() if m.any()}
    hel = kontur(farg)
    resultat[namn] = {'w': w, 'h': h, 'bbox': hel['bbox'], 'siluett': hel['d'], 'delar': delar, 'fil': fil, **extra}
    print(namn, {d: v['bbox'] for d, v in delar.items()})
(HAR / 'konturer.js').write_text('// Mätt med spara-konturer.py. Bilderna är oförändrade.\nexport default ' + json.dumps(resultat, ensure_ascii=False, indent=1) + ';\n')
