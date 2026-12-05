# 073 (Sanna 2026-12-04 "animals need eyes", "moon have face too"): ögon på fågeln och ekorren, ett ansikte på månen,
# ritade i rigg-stilen (lk-figur: mörkt öga med vit glans, rosa kind, leende streck). Originalen lämnas orörda.
#   python3 avsnitt/073-kaninen-och-stjarnorna-i-boken/kod/ansikten.py
import json, numpy as np
from PIL import Image, ImageDraw
RQ = 'assets/rekvisita/'
OGA, KIND, MUN = (42, 29, 26, 255), (236, 143, 150, 150), (58, 42, 34, 255)
def oga(d, cx, cy, rx, ry):
    d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=OGA)
    s = rx * 0.42; d.ellipse([cx - rx * 0.55 - s / 2, cy - ry * 0.55 - s / 2, cx - rx * 0.55 + s / 2, cy - ry * 0.55 + s / 2], fill=(255, 255, 255, 255))
def kind(im, cx, cy, rx, ry):
    l = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(l).ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=KIND)
    a = np.asarray(im)[..., 3]; o = Image.alpha_composite(im, l); o.putalpha(Image.fromarray(a)); return o
def spara(im, ut): im.save(ut); print(ut)

# fågeln: ett öga framför näbben, en liten kind
im = Image.open(RQ + 'smafaglar/cut/fagel-rod-hel.png').convert('RGBA')
im = kind(im, 620, 205, 30, 18); d = ImageDraw.Draw(im); oga(d, 652, 142, 17, 22)
spara(im, RQ + 'smafaglar/cut/fagel-rod-hel-oga.png')
# ekorren: ett öga ovanför nosen, en liten kind
im = Image.open(RQ + 'ekorre-orange/cut/ekorre-orange.png').convert('RGBA')
im = kind(im, 790, 470, 30, 18); d = ImageDraw.Draw(im); oga(d, 815, 398, 17, 22)
spara(im, RQ + 'ekorre-orange/cut/ekorre-orange-oga.png')
# månen: två ögon, kinder och ett leende, mellan kratrarna
im = Image.open(RQ + 'manen/cut/manen.png').convert('RGBA')
im = kind(im, 292, 468, 42, 25); im = kind(im, 548, 468, 42, 25)
d = ImageDraw.Draw(im); oga(d, 330, 392, 26, 34); oga(d, 505, 392, 26, 34)
LE = [(372, 470), (418, 512), (464, 470)]   # leendet: en båge
d.line([(372, 470), (390, 492), (418, 503), (446, 492), (464, 470)], fill=MUN, width=13, joint='curve')
for x, y in [(372, 470), (464, 470)]: d.ellipse([x - 6, y - 6, x + 6, y + 6], fill=MUN)
spara(im, RQ + 'manen/cut/manen-ansikte.png')
# kritans teckning av månen: konturen + ögonen, leendet och den stora kratern (2–6 detaljstreck, kritan-ritar)
j = json.load(open(RQ + 'manen/cut/manen-kontur.json'))
ring = lambda cx, cy, rx, ry: f'M{cx} {cy - ry} A{rx} {ry} 0 1 1 {cx - 0.1} {cy - ry} '
j['detaljer'] = [ring(330, 392, 24, 32), ring(505, 392, 24, 32), 'M372 470 Q418 525 464 470', ring(565, 257, 85, 85)]
json.dump(j, open(RQ + 'manen/cut/manen-ansikte-kontur.json', 'w')); print(RQ + 'manen/cut/manen-ansikte-kontur.json')
# månens reaktion på stjärnfallet (Sanna 2026-12-05 "add reaction from moon"): oj (stora ögon som tittar ner åt höger, rund mun) och glad (glada ögonbågar, stort leende)
def mane_bas():
    im = Image.open(RQ + 'manen/cut/manen.png').convert('RGBA')
    return kind(kind(im, 292, 468, 42, 25), 548, 468, 42, 25)
im = mane_bas(); d = ImageDraw.Draw(im)
for cx in (330, 505):
    d.ellipse([cx - 31, 392 - 40, cx + 31, 392 + 40], fill=OGA)                    # större ögon
    d.ellipse([cx - 2, 392 + 6, cx + 16, 392 + 24], fill=(255, 255, 255, 255))    # glansen nere till höger: tittar ner åt höger
d.ellipse([400, 470, 444, 522], fill=MUN); d.ellipse([410, 486, 434, 514], fill=(196, 92, 92, 255))   # rund mun: oj
spara(im, RQ + 'manen/cut/manen-ansikte-oj.png')
im = mane_bas(); d = ImageDraw.Draw(im)
for cx in (330, 505):
    d.arc([cx - 30, 372, cx + 30, 438], 200, 340, fill=OGA, width=18)              # glada ögonbågar
    for a in (200, 340):
        import math; x, y = cx + 30 * math.cos(math.radians(a)), 405 + 33 * math.sin(math.radians(a)); d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=OGA)
d.chord([360, 440, 476, 530], 0, 180, fill=MUN); d.chord([388, 488, 448, 528], 0, 180, fill=(214, 110, 110, 255))   # stort öppet leende
spara(im, RQ + 'manen/cut/manen-ansikte-glad.png')
# fågeln sover i boet (Sanna 2026-12-05 "fågeln ska sova i sitt fågelbo"): ett slutet öga, en båge nedåt
im = Image.open(RQ + 'smafaglar/cut/fagel-rod-hel.png').convert('RGBA')
im = kind(im, 620, 205, 30, 18); d = ImageDraw.Draw(im)
d.arc([652 - 18, 142 - 16, 652 + 18, 142 + 14], 20, 160, fill=OGA, width=7)
spara(im, RQ + 'smafaglar/cut/fagel-rod-hel-sover.png')
# ekorrens huvud i hålet i trädet (Sanna 2026-12-05 "imporve ekorre so you see face in tree"): huvudet ur ekorre-orange-oga.png,
# vaken och sovande (ögat täcks med päls, ett slutet öga som en båge nedåt). uppslaget.js ritar det i hålet.
from PIL import ImageFilter
im = Image.open(RQ + 'ekorre-orange/cut/ekorre-orange-oga.png').convert('RGBA').crop((630, 225, 915, 560))
spara(im, RQ + 'ekorre-orange/cut/ekorre-orange-huvud.png')
a = np.asarray(im).astype(float); cx, cy = 815 - 630, 398 - 225
m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse([cx - 24, cy - 29, cx + 24, cy + 29], fill=255)
m = np.asarray(m.filter(ImageFilter.GaussianBlur(4))).astype(float)[..., None] / 255
brus = np.random.default_rng(3).normal(0, 6, a.shape[:2] + (1,)).clip(-14, 14)
a[..., :3] = a[..., :3] * (1 - m) + (np.array([236, 150, 72]) + brus) * m
im = Image.fromarray(a.clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
d.arc([cx - 19, cy - 14, cx + 19, cy + 16], 20, 160, fill=OGA, width=7)
spara(im, RQ + 'ekorre-orange/cut/ekorre-orange-huvud-sover.png')
