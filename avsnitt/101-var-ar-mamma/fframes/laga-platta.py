# Lagar ängens breda platta (media/gras-1-bred.jpg, 2880 × 1620) tills en riktig utmålad bred platta finns (Flow, fråga Sanna).
# Målningen (media/gras-1.jpg, 1920 × 1080) ligger mitt i plattan på x 480–2400, y 270–1350; runt den finns bara utsmetade
# kanter med kamtänder (granskningen 20/12: sömmen i bild vid 22, 160 och 205 s, kamränder i marken vid 185 s).
# Marken under målningen (och vid sidorna nedanför ormbunkarna) görs om till en jämn gradient i målningens egna färger
# med målningens eget korn, så att kameran kan titta ner mot marken utan söm. Himlen och ormbunkarna utanför målningen
# är kvar som de var: kameran (kamera() i src/lib.rs) håller bilden inom målningen i sidled och uppåt.
# Kör: python3 laga-platta.py  (läser gras-1-bred-original.jpg, plattan som den var 20/12, och skriver media/gras-1-bred.jpg)
import os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

HAR = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HAR, 'media/gras-1-bred.jpg')
FORE = os.path.join(HAR, 'gras-1-bred-original.jpg')
bred = np.asarray(Image.open(FORE).convert('RGB')).astype(np.float32)
mal = np.asarray(Image.open(os.path.join(HAR, 'media/gras-1.jpg')).convert('RGB')).astype(np.float32)
X0, Y0 = 480, 270            # målningens hörn i plattan
H, W = mal.shape[:2]

def suddig(a, r):
    return gaussian_filter(a, (r, r, 0), mode='nearest')

# marken i målningen: rad 900–1080 (under ormbunkarna). Färgen per kolumn = raderna 1000–1078 i snitt, suddade i sidled;
# hur färgen ändras nedåt = skillnaden mellan raderna 930–970 och 1040–1078, fortsatt mjukt (hälften så fort, mot ett tak)
lag = suddig(mal, 6)
fard = suddig(lag[1000:1078].mean(0, keepdims=True).repeat(40, 0), 60)[20]          # (W, 3)
upp = suddig(lag[930:970].mean(0, keepdims=True).repeat(40, 0), 60)[20]
lut = (fard - upp) / 90.                                                              # per rad
# kornet: målningens högpass i marken (rad 880–1066; de sista raderna har en JPEG-kant som blev en prickrad), speglat så att det kan läggas ut över hela ytan
korn = mal[880:1066] - suddig(mal[880:1066], 4)
korn = np.concatenate([korn, korn[::-1]], 0)
korn = np.concatenate([korn, korn[:, ::-1]], 1)

ut = bred.copy()
ys = np.arange(Y0 + 1000, bred.shape[0])            # plattans rader från målningens rad 1000 och nedåt
xs = np.arange(bred.shape[1])
mx = np.clip(xs - X0, 0, W - 1)                     # kolumnen i målningen (kanterna förlängs)
for y in ys:
    d = y - (Y0 + 1039)                              # rader under markfärgens mitt
    steg = 60. * np.tanh(d / 60.) * 0.5 if d > 0 else d
    c = fard[mx] + lut[mx] * steg
    k = korn[(y - Y0 - 880) % korn.shape[0]][(xs - X0) % korn.shape[1]]
    ny = c + k
    # målningen är kvar ovanför rad 1040 och tonas över till den nya marken på rad 1040–1078
    my = y - Y0
    if my < H:
        a = np.clip((my - 1040) / 38., 0, 1)[None, None] * np.ones((len(xs), 1))
        inne = (xs >= X0) & (xs < X0 + W)
        a[~inne] = 1.
        ny = ut[y] * (1 - a) + ny * a
    ut[y] = ny
# vid sidorna, nedanför ormbunkarna (målningens rad 900–1000): samma mark, utsträckt i sidled, tonad in mot målningens kant
for y in range(Y0 + 900, Y0 + 1000):
    my = y - Y0
    c = suddig(lag[my:my + 1].repeat(9, 0), 60)[4][mx]
    k = korn[(my - 880) % korn.shape[0]][(xs - X0) % korn.shape[1]]
    a = np.clip(np.maximum(X0 - xs, xs - (X0 + W - 1)) / 24., 0, 1)[:, None]
    ut[y] = ut[y] * (1 - a) + (c + k) * a
Image.fromarray(np.clip(ut, 0, 255).astype(np.uint8)).save(UT, quality=93)
print('skrev', UT)
