# 081: kaninens ben med riktiga långa rötter (Sanna 2026-12-13: "polish bunny legs so the roots dont show"). Benbilderna i premium/cut-tunn har en
# remsa av magens kant överst, som stack ut under kroppen när kaninen sträckte på sig. Här byts remsan mot benets egen färg, rakt upp in under kroppen.
#   uv run --with pillow --with numpy python avsnitt/081-lilla-morot-i-boken/scener/ben/gor-ben.py
from PIL import Image
import numpy as np, os
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '../../../../assets/karaktarer/kaninen-kanel/premium/cut-tunn/')
for n, (y0, y1, x0, x1) in {'leg-l': (834, 848, 384, 490), 'leg-r': (830, 842, 548, 652)}.items():   # rena rader av skaftet, mellan remsan och foten
    a = np.array(Image.open(B + f'kanel-{n}.png').convert('RGBA')); rader = list(range(y0, y1)) + list(range(y1 - 2, y0, -1)); ut = a.copy(); ut[:y0] = 0
    for i in range(1, 91): ut[y0 - i] = a[rader[i % len(rader)]]; ut[y0 - i, :x0] = ut[y0 - i, x1:] = 0   # bara skaftet, inte fotens vita kant; bandet speglas uppåt, så skarven syns inte
    Image.fromarray(ut).save(os.path.join(H, f'kanin-{n}.png'))
