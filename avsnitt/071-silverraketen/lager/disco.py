# 071 Silversången: silverdiscots rum (08a–08l). 013:s disco-rod.png (Röda sångens disco) färgas om till silver, så att rummet har
# samma komposition: platt vägg med små stjärnor och prickar, golvkanten på y 688, rutigt golv i svagt perspektiv (Sanna 2026-12-02:
# "more similar to red disco style composition and styling"). Mörkt koboltblått rum (granskning-dramatik D4: discot var filmens blekaste plats;
# mörkt mot mörkt i matchklippet), golvet rutigt i silver och djup kobolt, listen mörk kobolt. Kulan och de vita käglorna lyser mot mörkret.
# Kornet och stjärnorna tas ur 013:s bild (grönkanalen bär detaljerna, rött är nästan konstant). Ut: lager/disco-silver.jpg
#   python3 avsnitt/071-silverraketen/lager/disco.py
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[2]
src = np.asarray(Image.open(ROT / 'avsnitt/013-rod-brandbil/storyboard-v2/disco-rod.png').convert('RGB'), float)
H, W = src.shape[:2]
VK = 688                                        # golvkanten (samma som 013)
G = src[..., 1]
img = np.zeros((H, W, 3))

VAGG = np.array([30, 47, 110])                  # mörk kobolt (#1E2F6E)
VIT = np.array([250, 252, 255])
v = np.clip((G[:VK] - 100) / 120, -0.3, 1)[..., None]           # 0 = väggen, 1 = stjärna, < 0 = mörkt korn
img[:VK] = np.where(v >= 0, VAGG + (VIT - VAGG) * v, VAGG * (1 + 0.5 * v))
yy = np.arange(VK)[:, None, None] / VK
img[:VK] *= 0.92 + 0.16 * yy                                      # en aning ljusare nedtill mot golvet

LJUS, KOB = np.array([201, 210, 226]), np.array([34, 53, 126])    # golvets rutor: silver och djup kobolt (#C9D2E2 / #22357E)
g = G[VK:]
mjuk = np.asarray(Image.fromarray(np.clip(G * 6, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(9)), float)[VK:] / 6
f = np.clip((mjuk - 6) / 16, 0, 1)[..., None]                     # rutornas form ur 013 (ljusa G ~ 25, mörka ~ 0), utan kornet
golv = KOB + (LJUS - KOB) * f + np.clip(g - mjuk, -12, 12)[..., None] * 0.9   # kritkornet svagt ovanpå
st = np.clip((g - 45) / 120, 0, 1)[..., None]                      # stjärnorna och prickarna på golvet
img[VK:] = golv + (VIT - golv) * st
img[VK - 2:VK + 4] = np.array([16, 26, 69])                      # listen i mörkaste kobolt (#101A45)
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(HAR / 'disco-silver.jpg', quality=92)
print(HAR / 'disco-silver.jpg')
