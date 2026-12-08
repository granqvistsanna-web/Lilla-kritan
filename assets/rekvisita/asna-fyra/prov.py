import json, sys, math
from pathlib import Path
from PIL import Image, ImageDraw
A = Path(sys.argv[1]); R = json.load(open(A / 'asna-rigg.json'))
B = {d: Image.open(A / (R['kropp'] if d == 'body' else R['delar'][d]['fil'])).convert('RGBA') for d in R['lager']}
def ansikte():
    c = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); g = ImageDraw.Draw(c)
    for x, y, r in R['kinder']: g.ellipse([x - r, y - r * .78, x + r, y + r * .78], fill=(239, 163, 168, 110))
    for x, y, r in R['oga']:
        g.ellipse([x - r * .8, y - r, x + r * .8, y + r], fill=(42, 33, 28, 255)); g.ellipse([x + r * .15, y - r * .6, x + r * .45, y - r * .3], fill='white')
    mx, my, w = R['mun']; g.arc([mx - w / 2, my - w / 2.4, mx + w / 2, my + w / 3], 20, 160, fill=(42, 33, 28, 255), width=7)
    return c
F = ansikte()
def bygg(st):
    ut = Image.new('RGBA', (1024, 1024), (205, 232, 168, 255))
    for d in R['lager']:
        im = B[d]
        if d == 'huvud': im = im.copy(); im.alpha_composite(F)
        if d.startswith('ben') and st.get(d): im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, st[d]), resample=Image.BICUBIC)
        if d in ('svans', 'huvud') and st.get(d): im = im.rotate(st[d], center=tuple(R['delar'][d]['vridpunkt']), resample=Image.BICUBIC)
        ut.alpha_composite(im)
    return ut
L = [bygg({}), bygg({'ben-1': 28, 'ben-4': 28, 'svans': 14, 'huvud': -5}), bygg({'ben-2': 28, 'ben-3': 28, 'svans': -12, 'huvud': 6})]
ark = Image.new('RGB', (1536, 512)); [ark.paste(l.convert('RGB').resize((512, 512)), (512 * i, 0)) for i, l in enumerate(L)]
ark.save(A / 'prov.jpg', quality=88)
