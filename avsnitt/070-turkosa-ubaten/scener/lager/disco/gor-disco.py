# Discot i 070 (Sanna 2026-12-02): 013:s röda disco och kula, nyansen flyttad som i 012 (storyboard-v2/lager/farg.py).
# Plommon är standard (samma plommon som inne i ubåten, så att den turkosa bubblan syns); turkos finns som jämförelse.
#   python3 gor-disco.py          -> disco-plommon.png, discokula-plommon.png, disco-turkos.png, discokula-turkos.png
import numpy as np
from PIL import Image
V = '/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/'
# namn: (nyans 0-255, mättnad ×, ljushet ×)
FARG = {'plommon': (232, .62, .72), 'turkos': (123, .85, .92)}
for farg, (nyans, sm, vm) in FARG.items():
    for n in ('disco', 'discokula'):
        im = Image.open(V + f'013-rod-brandbil/storyboard-v2/{n}-rod.png')
        h = np.asarray(im.convert('RGB').convert('HSV')).astype(float)
        farga = h[..., 1] > 40                       # vita gnistor och papper (låg mättnad) lämnas orörda
        h[..., 0] = np.where(farga, nyans + ((h[..., 0] + 128) % 256 - 128) * .15, h[..., 0])
        h[..., 1] = np.where(farga, h[..., 1] * sm, h[..., 1])
        h[..., 2] = np.where(farga, h[..., 2] * vm, h[..., 2])
        o = Image.fromarray(h.clip(0, 255).astype('uint8'), 'HSV').convert('RGB')
        if im.mode == 'RGBA': o.putalpha(im.getchannel('A'))
        o.save(f'{n}-{farg}.png'); print(n, farg, im.size, o.convert('RGB').getpixel((300, 300)))
