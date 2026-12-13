"""Pusselbilderna till Mix 9 (kycklingen och fågelskrämman) ur bilder som redan finns, med ansiktena inritade. Kör från repots rot."""
from PIL import Image, ImageDraw, ImageFilter
O = 'produktion/youtube/pussel/bilder/cut/'; K = 3


def rita(im, f):
    l = Image.new('RGBA', (im.width * K, im.height * K)); f(ImageDraw.Draw(l))
    return Image.alpha_composite(im, l.resize(im.size, Image.LANCZOS))


def ov(d, x, y, rx, ry, c): d.ellipse([(x - rx) * K, (y - ry) * K, (x + rx) * K, (y + ry) * K], fill=c)


def oga(d, x, y, rx, ry):
    ov(d, x, y, rx, ry, (38, 30, 28, 255)); ov(d, x - rx * .3, y - ry * .38, rx * .32, rx * .32, (255, 255, 255, 255))


def spara(im, n): im.crop(im.getchannel('A').getbbox()).save(O + n); print(n)


# kycklingen ur 075, kanten tunnad; ögonen mitt över näbben (x 153) och lika högt, strax ovanför den (Sanna 2026-12-13: "polish eye placement")
k = Image.open('assets/rekvisita/kyckling-tre/cut/kyckling-tre.png').convert('RGBA')
k = rita(k, lambda d: [oga(d, x, 192, 14, 16) for x in (110, 196)])
k.putalpha(k.getchannel('A').filter(ImageFilter.MinFilter(15)).filter(ImageFilter.GaussianBlur(.8)))
spara(k, 'kyckling.png')


# fågelskrämman ur 080, ansiktet med samma mått som skramma() i 080:s grind2/boken.js
def ansikte(d):
    for x in (598, 794): oga(d, x, 488, 27, 34)
    for x in (530, 862): ov(d, x, 566, 42, 30, (242, 156, 133, 153))
    d.polygon([(a * K, b * K) for a, b in ((670, 535), (724, 535), (697, 578))], fill=(242, 153, 74, 255))
    p = [((1 - t) ** 2 * 618 + 2 * t * (1 - t) * 696 + t * t * 774, (1 - t) ** 2 * 604 + 2 * t * (1 - t) * 676 + t * t * 604) for t in (i / 60 for i in range(61))]
    for x, y in p: ov(d, x, y, 7, 7, (90, 46, 20, 255))


spara(rita(Image.open('assets/rekvisita/fagelskramma/cut/fagelskramma.png').convert('RGBA'), ansikte), 'fagelskramma.png')


# hönan ur 075 (Sanna 2026-12-13: hönan från boken i stället för den sidovända), riggens delar i viloläge, ögonen ur hona-rigg.json
h = Image.new('RGBA', (1024, 1024))
for n in ('svans', 'ben-1', 'ben-2', 'body', 'vinge', 'huvud'):
    h.alpha_composite(Image.open(f'assets/rekvisita/hona-fyra/cut/hona-{n}.png').convert('RGBA'))
spara(rita(h, lambda d: [oga(d, x, 300, 15, 17) for x in (228, 362)]), 'hona-bok.png')
