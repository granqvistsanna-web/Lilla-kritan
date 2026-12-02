"""Delar grodan i kropp (groda-body), framben (groda-fram), lår (groda-lar) och fot (groda-fot), så att den kan hoppa
med benen (Sanna 2026-12-02, ABC-g3 2:20: "improve frog rig for better jump animation"). Kör i repots rot.
Frambenen ligger bakom kroppen med lång rot uppåt (langre_rot-regeln). Foten ligger framför kroppen och bakom låret och har ett
smalnande skenben som syns under låret när benet sträcks. Hålet under låret fylls med kroppens grönt."""
import numpy as np, cv2
from PIL import Image
D = 'assets/rekvisita/groda-abc/cut/'
a = np.array(Image.open(D + 'groda-abc.png').convert('RGBA')); h, w = a.shape[:2]
Y, X = np.mgrid[:h, :w]; synlig = a[..., 3] > 10
FRAM_SNITT, FOT_SNITT = 548, 596   # under de här raderna hör pixlarna till frambenen och foten

# frambenen: allt under snittet till vänster, med 45 px rot uppåt (döljs bakom kroppen)
fram_omr = (X >= 95) & (X <= 362)   # till och med närmaste benets kontur, magen till höger stannar
fram = a.copy(); fram[~(synlig & fram_omr & (Y >= FRAM_SNITT - 45))] = 0

# låret: den mörkare gröna ovalen (med sin mörka kontur), större sammanhängande delen
rgb = a[..., :3].astype(int); lum = rgb @ [0.3, 0.59, 0.11]
mork = synlig & (lum < 140) & (rgb[..., 1] > rgb[..., 0] + 20) & (X > 420) & (X < 728) & (Y > 325) & (Y < FOT_SNITT)
mork = cv2.morphologyEx(mork.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
n, lab, st, _ = cv2.connectedComponentsWithStats(mork); lar_m = lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])
kont, _ = cv2.findContours(lar_m.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
lar_m = cv2.drawContours(np.zeros((h, w), np.uint8), kont, -1, 1, -1)   # fyll hålen (knälinjen)
lar_m = cv2.dilate(lar_m, np.ones((5, 5), np.uint8)).astype(bool) & synlig & (Y < FOT_SNITT)
lar = a.copy(); lar[~lar_m] = 0

# foten: från fotens egen överkant (den mörka konturen) och nedåt, så att magen behåller sin vita kant ovanför.
# Spetsen (x < 396) börjar på rad 612. Plus ett skenben uppåt från hälen, bakom låret, som syns när foten sträcks ner.
mgron = synlig & (lum < 140) & (rgb[..., 1] > rgb[..., 0] + 20)
topp = np.full(w, h)
for x in range(373, 751):
    ys = np.where(mgron[585:, x])[0]
    topp[x] = 612 if x < 396 else 585 + ys[0] if len(ys) else FOT_SNITT   # hälens vita kant till höger följer med foten
fot_m = synlig & (X >= 373) & (X <= 750) & (Y >= topp[None, :])
skenben = synlig & (Y >= 500) & (Y < FOT_SNITT) & (X >= 540 + (FOT_SNITT - Y) * 1.15) & (X <= 750)
fot = a.copy(); fot[~(fot_m | skenben)] = 0
kant_v = skenben & (np.abs(X - (540 + (FOT_SNITT - Y) * 1.15)) < 5)
morkgron = np.median(a[lar_m & (lum < 125) & (lum > 95)][:, :3], axis=0).astype(int)
fot[kant_v] = [*np.clip(morkgron - 35, 0, 255), 255]   # skenbenets vänsterkant: lårets mörka kontur

# kroppen: utan framben och fot, hålet under låret fyllt med kroppens grönt och lite kritkorn
kropp = a.copy()
kropp[synlig & fram_omr & (Y >= FRAM_SNITT)] = 0
kropp[fot_m] = 0
hal = cv2.dilate(lar_m.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool) & (Y < FOT_SNITT) & (lum < 200)   # hela lårets kontur, inte den vita kanten
ljus = synlig & (lum > 140) & (lum < 175) & (rgb[..., 1] > rgb[..., 0] + 30) & (X > 380) & (Y > 250) & (Y < 420)
gron = np.median(rgb[ljus], axis=0)
korn = np.random.default_rng(7).normal(0, 5, (h, w, 1))
kropp[hal, :3] = np.clip(gron + korn[hal], 0, 255); kropp[hal, 3] = 255
# magen får en vit kant under sig där foten satt (syns när foten sträcks ner; i vila ligger foten framför den)
for x in range(396, 600):
    y0 = topp[x]
    if y0 < h: kropp[y0:y0 + 10, x] = [255, 255, 255, 255]

for namn, b in [('body', kropp), ('fram', fram), ('lar', lar), ('fot', fot)]:
    Image.fromarray(b.astype('uint8')).save(D + f'groda-{namn}.png')
# kontroll: delarna i ordning (fram bakom kroppen, sedan foten och låret) ska bli originalet
k = Image.new('RGBA', (w, h), (40, 50, 100, 255))
for n in ['fram', 'body', 'fot', 'lar']: k.alpha_composite(Image.open(D + f'groda-{n}.png'))
k.convert('RGB').save('/tmp/groda-delar-ihop.png'); print('lårets ruta', cv2.boundingRect(lar_m.astype(np.uint8)))
