# Frilägger Flow-bilderna (vit bakgrund, ingen vit kant: platt 2D-look) och skriver måtten till matt.json, som index.html läser.
#   python3 flow/matt.py   (från scenmappen)
# palm.png: beskuren palm; klase = vänstra klasens underkant (mitt), fot = stammens fot (mitt, nedersta raden)
# sten1–3.png: varje sten för sig, tätt beskuren (vänster till höger = låg, mellan, hög)
import json, os, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__))
def las(f):
    w, h = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout.strip().split(','))
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(h, w, 4).copy()
def spara(img, f):
    h, w = img.shape[:2]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{w}x{h}', '-i', '-', f], input=img.tobytes(), check=True)
def frilagg(img):
    ink = img[..., :3].min(axis=2) < 232
    ink = ndimage.binary_opening(ink, iterations=2)
    lab, n = ndimage.label(ink); storlek = ndimage.sum(ink, lab, range(1, n + 1))
    ink = np.isin(lab, 1 + np.flatnonzero(storlek > 400))   # bort med prickar och brus
    # bara små hål fylls (pappersprickar); vita glipor mellan bladen blir genomskinliga. Kanten dras in 1 px, så ingen vit rand syns.
    holes, n = ndimage.label(ndimage.binary_fill_holes(ink) & ~ink); sizes = ndimage.sum(np.ones_like(holes), holes, range(1, n + 1))
    mask = ink | np.isin(holes, 1 + np.flatnonzero(sizes < 300))
    mask = ndimage.binary_erosion(mask, iterations=1)
    img[..., 3] = (ndimage.gaussian_filter(mask.astype(float), 0.8) * 255).astype(np.uint8)
    return img, mask
def beskar(img, mask, m=6):
    ys, xs = np.nonzero(mask); y0, y1, x0, x1 = max(0, ys.min() - m), ys.max() + 1, max(0, xs.min() - m), min(mask.shape[1], xs.max() + 1 + m)
    return img[y0:y1, x0:x1], mask[y0:y1, x0:x1]
ut = {}
PALM = sys.argv[1] if len(sys.argv) > 1 else 'palm-flow-v1.jpg'
img, mask = beskar(*frilagg(las(os.path.join(HAR, PALM))))
spara(img, os.path.join(HAR, 'palm.png'))
h, w = mask.shape
rod = (img[..., 0].astype(int) > 150) & (img[..., 1] < 110) & (img[..., 2] < 110) & mask   # frukterna
rad = np.nonzero(mask[h - 3])[0]; fx = float(rad.mean())
# den vänstra klasen: bären slås ihop till klasar (stängning), stora klasar räknas, den med mitten längst till vänster väljs
lab, n = ndimage.label(ndimage.binary_closing(rod, iterations=10))
st = ndimage.sum(rod, lab, range(1, n + 1)); stora = [i + 1 for i in range(n) if st[i] > 0.25 * st.max()]
vk = min(stora, key=lambda i: np.nonzero(lab == i)[1].mean())
ys, xs = np.nonzero((lab == vk) & rod)
kx, ky = float(xs.mean()), int(ys.max())
ut['palm'] = {'fil': 'palm.png', 'w': w, 'h': h, 'klase': [round(kx, 1), ky], 'fot': [round(fx, 1), h]}
# stenarna
SF = os.path.join(HAR, 'stenar-flow.jpg')
if os.path.exists(SF):
    img, mask = frilagg(las(SF)); lab, n = ndimage.label(mask)
    delar = sorted(ndimage.find_objects(lab), key=lambda s: s[1].start)
    delar = sorted(delar, key=lambda s: (s[0].stop - s[0].start) * (s[1].stop - s[1].start), reverse=True)[:3]
    delar = sorted(delar, key=lambda s: s[0].stop - s[0].start)   # låg, mellan, hög
    ut['stenar'] = []
    for i, s in enumerate(delar, 1):
        bit = img[s].copy(); bit[..., 3] = np.where(lab[s] == lab[s][lab[s] > 0][0], bit[..., 3], 0)
        spara(bit, os.path.join(HAR, f'sten{i}.png')); ut['stenar'].append({'fil': f'sten{i}.png', 'w': bit.shape[1], 'h': bit.shape[0]})
if os.path.exists(os.path.join(HAR, 'bakgrund.jpg')):   # Flow-bakgrunden; horisonten = första raden där nästan hela raden är ängens färg (himlen och kullarna ovanför blir fonden)
    ut['bakgrund'] = 'bakgrund.jpg'
    b = np.asarray(Image.open(os.path.join(HAR, 'bakgrund.jpg')).convert('RGB')).astype(int); ang = np.median(b[-b.shape[0] // 5:].reshape(-1, 3), axis=0)
    ut['horisont'] = int(np.argmax((np.abs(b - ang).sum(-1) < 30).mean(1) > 0.9))
json.dump(ut, open(os.path.join(HAR, 'matt.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(ut))
