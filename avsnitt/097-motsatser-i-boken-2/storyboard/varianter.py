# 097 (Sanna 2026-12-17, animatiken 0:12): två varianter av lekplatsens saker, bara för 097.
#   staket-v2-vit.png      staketet vitt och enklare: träådringen bort, plankornas kanter kvar som en mjuk grå linje
#   gungstallning-plan.png gungställningen med alla fyra benen på samma marklinje (de bakre benen slutade 95 px högre, så den såg ut att sväva)
# Kör från repots rot: python3 avsnitt/097-motsatser-i-boken-2/storyboard/varianter.py
from PIL import Image, ImageFilter, ImageChops
import numpy as np

R = 'assets/rekvisita/'

# --- staketet ---
im = Image.open(R + 'staket-v2/cut/staket-v2.png').convert('RGBA')
a = np.asarray(im)[..., 3].astype(np.float32) / 255
L = np.asarray(im.convert('L').filter(ImageFilter.MedianFilter(5))).astype(np.float32)
rim = (L > 215) & (a > 0.5)                                   # den vita klistermärkskanten runt allt, behålls
# plankornas konturer: de mörkaste strecken (under 130). Ådringen är ljusare, prickarna som blir kvar tas bort med ett medianfilter
L0 = np.asarray(im.convert('L')).astype(np.float32)
m = Image.fromarray(((L0 < 130) & (a > 0.5) & ~rim).astype(np.uint8) * 255).filter(ImageFilter.MedianFilter(5))
linje = np.asarray(m.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255
# mjuk skuggning ur originalet, kraftigt utsuddad så att bara ljus och skugga blir kvar
mjuk = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(14))).astype(np.float32)
mjuk = (mjuk - mjuk[a > 0.5].mean()) / 255
vit = np.array([250, 248, 242], np.float32)
ut = vit[None, None] * (1 + 0.35 * mjuk[..., None])
gra = np.array([184, 176, 166], np.float32)
ut = ut * (1 - linje[..., None]) + gra * linje[..., None]
ut[rim] = np.asarray(im)[..., :3][rim]
ut = np.clip(ut, 0, 255).astype(np.uint8)
Image.fromarray(np.dstack([ut, np.asarray(im)[..., 3]])).save(R + 'staket-v2/cut/staket-v2-vit.png')

# --- gungställningen ---
g = Image.open(R + 'gungstallning/cut/gungstallning.png').convert('RGBA')
DY = 95
ut = g.copy()
for x0, x1, dx in [(258, 416, 9), (1404, 1562, -9)]:          # de bakre (inre) benen, lutar 1 px per 10 i y
  bit = g.crop((x0, 990 - DY, x1, g.height))                  # benet från 895 och ned, med den rundade foten
  ut.alpha_composite(bit, (x0 + dx, 990))
ut.save(R + 'gungstallning/cut/gungstallning-plan.png')
print('klart')
