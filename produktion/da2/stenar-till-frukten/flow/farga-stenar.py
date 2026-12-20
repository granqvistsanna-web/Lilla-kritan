# Stenarna i rött, gult och blått (Sanna 20/12, lång version: "En röd sten!", "En gul sten", "En blå sten!"): Flow-stenarnas lila
# byts mot färgen, ljusheten (kritkornet, skuggan, högdagern) behålls. sten1-rod.png, sten2-gul.png, sten3-bla.png
import numpy as np
from PIL import Image
FARG = {1: ('rod', '#EC7B78'), 2: ('gul', '#F3C860'), 3: ('bla', '#7BAEE2')}
for i, (namn, hexf) in FARG.items():
    a = np.array(Image.open(f'sten{i}.png').convert('RGBA')).astype(float) / 255
    rgb = a[..., :3]; v = rgb.max(-1); mask = a[..., 3] > 0.5
    m = np.median(v[mask])   # stenens typiska ljushet: blir målfärgens ljushet
    c = np.array([int(hexf[k:k + 2], 16) / 255 for k in (1, 3, 5)])
    rel = (v / m)[..., None]
    ut = np.where(rel <= 1, c * rel ** 1.1, c + (1 - c) * np.clip((rel - 1) * 2.2, 0, 1))   # skuggor och kontur mörkare, högdagrar mot vitt
    o = np.concatenate([ut, a[..., 3:]], -1)
    Image.fromarray((o * 255).round().astype(np.uint8)).save(f'sten{i}-{namn}.png')
    print(i, namn)
