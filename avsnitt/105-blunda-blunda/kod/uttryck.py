# 105: kaninens uttryck i sängen på Flow-bilden kanin-tacke-nalle.png (samma recept som 073:s ogon_vaken.py och kanin_uttryck.py; bågarna mätta 2026-12-22).
# Förlagan rörs inte. Nallen blundar tydligt i alla (Sanna 2026-12-22: "closed eyes on teddy", förlagans streck var för små för att synas).
#   sov: blundar · vaken: öppna ögon · upp: öppna ögon som tittar upp på stjärnorna · glad: glada bågar
#   python3 avsnitt/105-blunda-blunda/kod/uttryck.py
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = 'assets/karaktarer/kaninen-kanel/tacke/kanin-tacke-nalle'; OGON = [(172, 862), (519, 896)]; NALLE = [(857, 921), (942, 878)]; OGA = (42, 29, 26, 255); VIT = (255, 255, 255, 255)
im = Image.open(D + '.png')
def fyll(a, cx, cy, prov, rx, y0, y1, oskarpa):   # målar över ett öga med pälsens egen färg, mjuk kant
    farg = np.median(a[prov[1]:prov[3], prov[0]:prov[2], :3].reshape(-1, 3), 0)
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse([cx - rx, cy - y0, cx + rx, cy + y1], fill=255)
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(oskarpa))).astype(float)[..., None] / 255
    a[..., :3] = a[..., :3] * (1 - m) + (farg + np.random.default_rng(cx).normal(0, 6, a.shape[:2] + (1,)).clip(-14, 14)) * m
a = np.asarray(im).astype(float).copy()
for cx, cy in NALLE: fyll(a, cx, cy, (cx - 10, cy - 34, cx + 10, cy - 18), 19, 13, 13, 3)
nalle = Image.fromarray(a.clip(0, 255).astype('uint8')); G = 4   # nallens bågar ritas 4 gånger större och skalas ner: mjuka kanter, lutade som huvudet
for cx, cy in NALLE:
    b = Image.new('RGBA', (80 * G, 80 * G), OGA[:3] + (0,)); ImageDraw.Draw(b).arc([17 * G, 11 * G, 63 * G, 53 * G], 18, 162, fill=OGA, width=10 * G)
    b = b.rotate(27, Image.BICUBIC).resize((80, 80), Image.LANCZOS); nalle.alpha_composite(b, (cx - 40, cy - 40))
nalle.save(D + '-sov.png')
a = np.asarray(nalle).astype(float).copy()
for cx, cy in OGON: fyll(a, cx, cy, (cx - 14, cy - 110, cx + 14, cy - 80), 84, 56, 58, 5)
bas = a.clip(0, 255).astype('uint8')
Image.fromarray(bas).save('avsnitt/105-blunda-blunda/fframes/media/kanin-sov-utan-ogon.png')   # fframes-filmen ritar ögonen i kod, så att de sluts mjukt (Sanna 2026-12-23)
for namn in ('vaken', 'upp', 'glad'):
    ut = Image.fromarray(bas.copy()); d = ImageDraw.Draw(ut)
    for cx, cy in OGON:
        if namn == 'glad': d.arc([cx - 46, cy - 26, cx + 46, cy + 54], 195, 345, fill=OGA, width=16); continue
        if namn == 'upp': cx, cy = cx + 9, cy - 20
        d.ellipse([cx - 31, cy - 40, cx + 31, cy + 48], fill=OGA)
        d.ellipse([cx - 4, cy - 34, cx + 20, cy - 10] if namn == 'upp' else [cx - 22, cy - 30, cx, cy - 8], fill=VIT)
    ut.save(f'{D}-{namn}.png')
print('sov, vaken, upp, glad')
