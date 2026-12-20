# Förslag (granskningen 20/12, punkt 7): ormbunkskortens fot tonas in i marken, så att den hårda nederkanten försvinner.
# Skriver modeller/ormbunke-N-mjuk.png ur ormbunke-N.png: nedersta 30 % av bladen blandas mot ängens markfärg (upp till 75 %).
# Används bara med FORSLAG=1; standardfilmen är oförändrad.
import numpy as np
from PIL import Image
MARK = np.array([178, 208, 152], float)
for n in range(1, 5):
    a = np.asarray(Image.open(f'modeller/ormbunke-{n}.png').convert('RGBA')).astype(float)
    rader = np.nonzero(a[..., 3].max(1) > 0)[0]
    topp, botten = rader.min(), rader.max()
    y = (np.arange(a.shape[0]) - (botten - 0.30 * (botten - topp))) / (0.30 * (botten - topp))
    u = np.clip(y, 0, 1); w = 0.75 * u * u * (3 - 2 * u)
    a[..., :3] = a[..., :3] * (1 - w[:, None, None]) + MARK * w[:, None, None]
    Image.fromarray(a.round().astype(np.uint8)).save(f'modeller/ormbunke-{n}-mjuk.png')
print('klar')
