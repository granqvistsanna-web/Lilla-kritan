"""Hjälten till resa-mixens miniatyr: djuren ur de fyra resornas godkända hjältebilder (ElevenLabs), hopsatta utan nya bilder.
Kör från repots rot: python3 produktion/youtube/mix/resa-mix/thumbnail/hjalte.py"""
import glob, cv2, numpy as np
from PIL import Image, ImageFilter
W, H = 1280, 720
def bild(n):
    return Image.open(glob.glob(f'avsnitt/{n}-*/thumbnail/elevenlabs/miniatyr-utan-text.png')[0]).convert('RGB').resize((W, H), Image.LANCZOS)
def klipp(n, fron, grans=236, stopp=None):
    """Allt innanför den vita klistermärkeskanten, från fröpunkterna, plus kanten själv."""
    im = bild(n); a = np.asarray(im).astype(int)
    vit = ((a.min(2) > grans) & (a.max(2) - a.min(2) < 20)).astype(np.uint8)
    n_, lab, st, _ = cv2.connectedComponentsWithStats(vit, connectivity=8)
    for i in range(1, n_):
        if st[i, 4] < 150: vit[lab == i] = 0            # ögonglans och små prickar
    fri = (cv2.dilate(vit, np.ones((3, 3), np.uint8)) == 0).astype(np.uint8)
    if stopp: cv2.polylines(fri, [np.array(stopp)], False, 0, 3)   # där kanten är bruten
    _, lab = cv2.connectedComponents(fri, connectivity=4)
    m = np.isin(lab, [lab[y, x] for x, y in fron if lab[y, x]]).astype(np.uint8)
    nara = cv2.dilate(m, np.ones((15, 15), np.uint8))
    m = m | (nara & cv2.dilate(vit, np.ones((3, 3), np.uint8)))
    k, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    ut = np.zeros_like(m); cv2.drawContours(ut, [c for c in k if cv2.contourArea(c) > 400], -1, 255, -1)
    ut = cv2.GaussianBlur(cv2.erode(ut, np.ones((3, 3), np.uint8)), (3, 3), 0)
    im = im.convert('RGBA'); im.putalpha(Image.fromarray(ut)); return im.crop(im.getbbox())
def lagg(duk, d, hojd, x, y):
    """x = mitten, y = överkanten."""
    d = d.resize((round(d.width * hojd / d.height), hojd), Image.LANCZOS); x -= d.width // 2
    sk = Image.new('RGBA', duk.size); sk.paste((40, 40, 60, 80), (x + 5, y + 7), d.getchannel('A'))
    duk.alpha_composite(sk.filter(ImageFilter.GaussianBlur(6))); lager = Image.new('RGBA', duk.size); lager.paste(d, (x, y), d); duk.alpha_composite(lager)

STOPP = [(692, 318), (652, 378), (634, 430), (636, 500), (668, 558), (700, 604), (770, 609), (850, 602), (886, 570)]   # papegojans kropp, utan gren och stjärt
def tom_savann():
    """104:s bild utan lejonet: hålet fylls med samma himmel och mark till vänster, speglat."""
    a = np.asarray(bild(104)).copy()
    k = a.copy(); k[:, 530:925] = a[:, 530:135:-1]      # speglat, så att kullen fortsätter utan skarv; resten täcks av lejonet
    a[:, 530:925] = k[:, 530:925]
    return Image.fromarray(a)
LEJON = [(765, 450), (760, 650), (620, 400)]
def main():
    duk = tom_savann().convert('RGBA')                   # savannens himmel, mark och buss med nallen
    ko = klipp(108, [(720, 350), (735, 460), (720, 660), (545, 335), (915, 335)])
    pap = klipp(107, [(780, 150), (700, 450), (850, 400), (620, 230), (645, 280), (710, 575), (810, 575)], 215, STOPP)
    bjorn = klipp(106, [(770, 330), (790, 620)])
    lagg(duk, pap, 150, 1195, 2)
    lagg(duk, ko, 345, 625, 375)
    lagg(duk, bjorn, 370, 1115, 350)
    lagg(duk, klipp(104, LEJON), 480, 850, 240)
    duk.convert('RGB').save('produktion/youtube/mix/resa-mix/thumbnail/miniatyr-utan-text.png')
if __name__ == '__main__': main()
