# Kortare alpackaöron (Sanna 2026-12-02, 070): örat skalas 0,68 × 0,62 och vrids 14° utåt kring sin vridpunkt i riggen,
# sedan läggs den vita kanten tillbaka till full bredd (skalningen tunnar ut den). Originalen ligger i cut/v1/.
# Kör: ~/.claude/skills/ai-video/.venv/bin/python -I skript/alma_oron_kort.py   (från premium/)
import json, shutil, os
import numpy as np
from PIL import Image
from scipy import ndimage

rigg = json.load(open('alma-rigg.json'))
SX, SY, VRID = 0.68, 0.62, 14
for del_, tecken in (('ear-l', -1), ('ear-r', 1)):
    fil = f'cut/alma-{del_}.png'
    v1 = f'cut/v1/alma-{del_}.png'
    if not os.path.exists(v1):
        shutil.copy(fil, v1)
    im = Image.open(v1).convert('RGBA')
    px, py = rigg['delar'][del_]['vridpunkt']
    a = np.radians(tecken * VRID)
    # bild -> källa: inverterad (translate(p) rotate(a) scale(s) translate(-p))
    c, s = np.cos(a), np.sin(a)
    M = np.array([[c * SX, -s * SY], [s * SX, c * SY]])
    Mi = np.linalg.inv(M)
    off = np.array([px, py]) - Mi @ np.array([px, py])
    ut = im.transform(im.size, Image.AFFINE, (Mi[0, 0], Mi[0, 1], off[0], Mi[1, 0], Mi[1, 1], off[1]), resample=Image.BICUBIC)
    alfa = np.array(ut)[..., 3] > 128
    kant = ndimage.binary_dilation(alfa, iterations=4)
    vit = Image.fromarray((kant * 255).astype(np.uint8)).filter(__import__('PIL.ImageFilter', fromlist=['x']).GaussianBlur(0.8))
    under = Image.new('RGBA', im.size, (255, 255, 255, 0)); under.putalpha(vit)
    Image.alpha_composite(under, ut).save(fil)
    print(fil, ut.getbbox())
