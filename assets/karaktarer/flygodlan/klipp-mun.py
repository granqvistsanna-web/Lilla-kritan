# Munvrån (leendets uppåtböj) målas bort ur huvud och käke, så att munnen kan ritas i kod (le, ledsen, arg, orolig …).
# Munlinjen längs näbben står kvar; koden ritar vrån från MUNVRA. Läser original/{huvud,kake}-med-mun.png.
#   python3 klipp-mun.py
import numpy as np, cv2
from PIL import Image
from scipy import ndimage
H = W = 1024; Y, X = np.mgrid[:H, :W]
for n in ['huvud', 'kake']:
    A = np.asarray(Image.open(f'original/{n}-med-mun.png')).astype(float); rgb, a = A[..., :3], A[..., 3]
    mork = (rgb.sum(2) < 380) & (a > 200) & (X > 351) & (X < 382) & (Y > 478) & (Y < 509)
    bort = ndimage.binary_dilation(mork, iterations=6).astype(np.uint8) * 255
    lag = cv2.inpaint(rgb.astype(np.uint8), bort, 6, cv2.INPAINT_TELEA).astype(float)
    korn = ndimage.gaussian_filter(np.random.RandomState(2).randn(H, W), 0.8) * 5.0
    rgb = np.where(bort[..., None] > 0, np.clip(lag + korn[..., None], 0, 255), rgb)
    if n == 'huvud':   # huvudlagret har kvar undernäbbens nedre kontur (under en genomskinlig glipa): den hängde kvar mitt i den öppna munnen
        for x in range(185, 431):
            sett = False
            for y in range(500, 580):
                if a[y, x] > 200: sett = True
                elif sett and a[y, x] < 60: a[y:580, x] = 0; break
        a[538:566, 300:403] = 0   # en bit av samma kontur under käkens urtag
        # Urtaget för käkens bakre trekant fylls med huvudets hud ovanför linjen mungipan (347, 507) → strupen (405, 548),
        # så att käken vrids in under kinden och munnen bara öppnar sig framför mungipan (förut syntes kilen genom hålet).
        hal = (a < 128) & (X >= 347) & (X <= 440) & (Y >= 470) & (Y <= 550) & (Y < 507 + (X - 347) * 41 / 58)
        hal = ndimage.binary_dilation(hal, iterations=2) & (X >= 347) & (Y < 509 + (X - 347) * 41 / 58)
        m = (hal * 255).astype(np.uint8)
        lag = cv2.inpaint(rgb.astype(np.uint8), m, 9, cv2.INPAINT_TELEA).astype(float)
        rgb = np.where(hal[..., None], np.clip(lag + korn[..., None], 0, 255), rgb); a = np.where(hal, 255, a)
    Image.fromarray(np.dstack([rgb, a]).astype(np.uint8)).save(n + '.png'); print(n, int(mork.sum()), 'px bort')
