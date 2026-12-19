# Lyfter Sannas lager (vit bakgrund) till genomskinliga PNG i samma 1344×756-ruta: kropp, huvud, svans, ben-bort-fram, ben-nara-bak
import numpy as np
from PIL import Image
from scipy import ndimage
def lyft(fil):
    a = np.asarray(Image.open(fil).convert('RGB'))
    ai = a.astype(int); m = ndimage.binary_fill_holes((ai.max(2) - ai.min(2)) > 30)
    m = ndimage.binary_opening(m, iterations=2); m = ndimage.binary_dilation(m, iterations=1)
    return a, m
def spara(namn, a, m):
    # ren kant utan vit bård: i ett band längs kanten räknas alfa ur hur långt färgen är från papperets vita
    # (konturen är mörk, så den blir hel och bården halvgenomskinlig), och vitt räknas bort ur färgen (avblandning).
    m = ndimage.binary_dilation(m, iterations=1)
    band = m & ~ndimage.binary_erosion(m, iterations=4)
    af = a.astype(float); vit = np.median(af[~ndimage.binary_dilation(m, iterations=6)], axis=0)
    al = np.where(m, 1.0, 0.0)
    nyck = np.clip((vit.min() - af.min(2)) / 95.0, 0, 1)
    al[band] = nyck[band]
    al = ndimage.gaussian_filter(al, 0.35) * m
    ut = af.copy(); k = np.maximum(al, 1e-3)[..., None]
    ut[band] = np.clip((af[band] - (1 - k[band]) * vit) / k[band], 0, 255)
    Image.fromarray(np.dstack([ut.astype(np.uint8), (al * 255).astype(np.uint8)])).save(namn + '.png')
for fil, namn in [('kropp-hals-sanna.jpg', 'kropp'), ('huvud-sanna.jpg', 'huvud'), ('svans-sanna.jpg', 'svans'), ('ben-nara-fram-sanna.jpg', 'ben-nara-fram')]:
    a, m = lyft(fil); l, n = ndimage.label(m); s = ndimage.sum(m, l, range(1, n + 1)); spara(namn, a, l == np.argmax(s) + 1)
a, m = lyft('ben-sanna.jpg'); X = np.arange(m.shape[1])[None, :]
spara('ben-bort-fram', a, m & (X < 650)); spara('ben-nara-bak', a, m & (X >= 650))
# halsens gömda topp bort (den ligger bakom huvudet och syns annars när huvudet vrids)
kp = np.array(Image.open('kropp.png')); Yk, Xk = np.mgrid[:kp.shape[0], :kp.shape[1]]
kp[..., 3][(Yk < 250) & (Xk < 660)] = 0; Image.fromarray(kp).save('kropp.png')
# svansen har ryggens taggar med sig: inne vid kroppen behåller vi bara det som ligger bakom kroppen (dubbla taggar annars)
k = np.asarray(Image.open('kropp.png'))[..., 3] > 128
s = np.array(Image.open('svans.png')); Yt, X = np.mgrid[:s.shape[0], :s.shape[1]]
# bara ryggtaggarna (övre delen) tas bort; svansens undersida får fortsätta in under kroppen
behall = (X >= 850) | ndimage.binary_erosion(k, iterations=24)
s[..., 3] = (s[..., 3] * ndimage.gaussian_filter(behall.astype(float), 4)).astype(np.uint8)
Image.fromarray(s).save('svans.png')
