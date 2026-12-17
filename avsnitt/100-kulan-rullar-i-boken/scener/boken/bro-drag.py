# 100: brons kritteckning ur bro-tra.png (Sanna 2026-12-17 om 0:40: "better drawing of bro", två gånger). Linjerna mäts på den bruna
# bron, inte på alfat: urklippet har en vit kant runt om, och alfat gav en knölig kontur en bit utanför bron. Kritan ritar
# ytterkonturen (stolparna, räcket, fötterna, bågen under) och sex detaljstreck: de tre öppningarna under räcket, däckets framkant
# och de främre stolparnas innersidor. (Plankfogar provades: i bildens storlek blev mittfogen ett T under öppningen, rörigt.)
#   python3 avsnitt/100-kulan-rullar-i-boken/scener/boken/bro-drag.py  → bro-drag.json (bildens px)
import json, cv2, numpy as np
from PIL import Image
from pathlib import Path
im = np.array(Image.open('assets/rekvisita/bro-tra/cut/bro-tra.png').convert('RGBA')).astype(int)
brun = ((im[..., 3] > 128) & (im[..., :3].sum(2) < 690)).astype(np.uint8)
K = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
brun = cv2.morphologyEx(cv2.morphologyEx(brun, cv2.MORPH_CLOSE, K(9)), cv2.MORPH_OPEN, K(9))
brun = (cv2.GaussianBlur(brun * 255.0, (0, 0), 4) > 127).astype(np.uint8)

def jamn(p, steg=12, n=5):   # jämnt fördelade punkter var steg px, utjämnade (slutna banor)
  p = np.asarray(p, float); d = np.r_[0, np.cumsum(np.hypot(*np.diff(np.r_[p, p[:1]], axis=0).T))]
  s = np.arange(0, d[-1], steg); q = np.c_[np.interp(s, d, np.r_[p[:, 0], p[0, 0]]), np.interp(s, d, np.r_[p[:, 1], p[0, 1]])]
  k = np.ones(n) / n; return np.c_[[np.convolve(np.r_[c[-n:], c, c[:n]], k, 'same')[n:-n] for c in q.T]].T
P = lambda pts, slut=False: 'M' + ' L'.join(f'{x:.0f} {y:.0f}' for x, y in pts) + (f' L{pts[0][0]:.0f} {pts[0][1]:.0f}' if slut else '')

cs, hier = cv2.findContours(brun, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
ytter = max((c for c, h in zip(cs, hier[0]) if h[3] < 0), key=cv2.contourArea)
hal = sorted((c for c, h in zip(cs, hier[0]) if h[3] >= 0 and cv2.contourArea(c) > 4000), key=lambda c: c[:, 0, 0].min())
yt = jamn(ytter[:, 0]); yt = np.roll(yt, -int(np.argmax(yt[:, 1] - 0.01 * yt[:, 0])), axis=0)   # börjar vid vänstra foten
drag = [P(yt, True)] + [P(jamn(h[:, 0]), True) for h in hal]
# däckets framkant: brädornas nedre ände, avläst i bilden med rutnät (bildens mörka linjer där är mest ådring)
f = np.polyfit([250, 350, 500, 840, 1180, 1330, 1430], [600, 575, 535, 482, 535, 568, 600], 2)
drag.append(P([(x, np.polyval(f, x)) for x in np.linspace(240, 1434, 40)]))
# de främre stolparnas innersidor (bildens mörka linje x 234 och 1438), från toppen ner till marken: stolparna står framför räcket och däcket
for x in [234, 1438]: kol = np.nonzero(brun[:, x])[0]; drag.append(P([(x, kol.min() + 22), (x, kol.max() - 2)]))
Path(__file__).with_name('bro-drag.json').write_text(json.dumps(drag, indent=1))
print(len(drag), 'drag,', len(hal), 'öppningar')
