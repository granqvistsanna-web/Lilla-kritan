# Hjältebilden till 092: kaninen håller det röda äpplet i en tass ut åt sidan (armarna bakom kroppen), framför regnbågen. Rummet ur slutfilmen (väggen, golvet), kaninen ur figur-klipp.mjs
# (hjalte-klipp.png, jatteglad hurra), äpplet ur filmens media, regnbågen ritad i filmens färger och mått.
#   python3 avsnitt/092-kritan-overraskar-med-farger/thumbnail/hjalte.py   → miniatyr-utan-text.png (1280×720)
import os
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); K = 2; W, HO = 1280 * K, 720 * K
bg = Image.new('RGBA', (W, HO), '#A9D0EE')
for y in range(HO): ImageDraw.Draw(bg).line((0, y, W, y), fill=tuple(round(a + (c - a) * y / HO) for a, c in zip((178, 214, 240), (160, 203, 236))) + (255,))
r = Image.new('RGBA', (W, HO)); d = ImageDraw.Draw(r); cx, cy = 915 * K, 640 * K
for i, f in enumerate(['#FFFFFF', '#DE452A', '#F08C2B', '#F2C230', '#61A035', '#4683CE', '#8A53B5', '#FFFFFF']):
    R = [452, 444, 408, 372, 336, 300, 264, 228][i] * K; d.ellipse((cx - R, cy - R, cx + R, cy + R), fill=f)
R = 220 * K; d.ellipse((cx - R, cy - R, cx + R, cy + R), fill=(0, 0, 0, 0)); bg = Image.alpha_composite(bg, r)
def skugga(im, x, y, dy=8, a=70):
    global bg
    s = Image.new('RGBA', (W, HO)); s.paste(Image.new('RGBA', im.size, (70, 45, 30, a)), (round(x), round(y + dy * K)), im.split()[3].point(lambda v: v * a // 255)); bg = Image.alpha_composite(bg, s.filter(ImageFilter.GaussianBlur(9 * K)))
def lagg(im, x, y):
    global bg
    l = Image.new('RGBA', (W, HO)); l.paste(im, (round(x), round(y)), im); bg = Image.alpha_composite(bg, l)
kan = Image.open(H + '/hjalte-klipp.png').convert('RGBA'); s = .72 * K; X, Y = 915 * K - 515 * s, 24 * K   # klippets mitt vid x 915
kan = kan.resize((round(kan.width * s), round(kan.height * s)), Image.LANCZOS)
apl = Image.open(H + '/../fframes/media/applet-rott-v3-tunn.png').convert('RGBA'); h = 205 * K; apl = apl.resize((round(apl.width * h / apl.height), h), Image.LANCZOS)
ax, ay = X + 48 * s - apl.width / 2, Y + 640 * s - h   # äpplet bakom tassen: tassen (klippets 55, 620) ligger på äpplets nederkant
skugga(apl, ax, ay, 4, 60); lagg(apl, ax, ay)
skugga(kan, X, Y, 4, 60); lagg(kan, X, Y)
bg.convert('RGB').resize((1280, 720), Image.LANCZOS).save(H + '/miniatyr-utan-text.png')
