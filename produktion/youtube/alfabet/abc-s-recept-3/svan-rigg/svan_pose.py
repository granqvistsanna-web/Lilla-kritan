import json, sys
from PIL import Image, ImageDraw, ImageFont
R = json.load(open('svan-rigg.json'))
P = {k: Image.open(v['fil']).convert('RGBA') for k, v in R['delar'].items()}
B = Image.open(R['kropp']).convert('RGBA')
def pose(v):
    c = Image.new('RGBA', (1024, 1024), '#B9D3E4')
    def lag(k):
        im = P[k]; px, py = R['delar'][k]['vridpunkt']
        # SVG rotate(+a) is clockwise on screen; PIL rotate(+a) is counter-clockwise
        c.alpha_composite(im.rotate(-v.get(k, 0), resample=Image.BICUBIC, center=(px, py)))
    for k in ('ben-b', 'ben-a', 'hals'): lag(k)
    c.alpha_composite(B)
    lag('vinge')
    return c
poser = [('vila', {}), ('hals fram', {'hals': -10}), ('hals bak', {'hals': 8}), ('steg', {'ben-a': 14, 'ben-b': -14}),
         ('steg 2', {'ben-a': -14, 'ben-b': 14}), ('vinge upp', {'vinge': -18}), ('solar', {'hals': 6, 'vinge': -12})]
ark = Image.new('RGB', (512 * 4, 560 * 2), 'white'); d = ImageDraw.Draw(ark)
f = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 30)
for i, (n, v) in enumerate(poser):
    x, y = (i % 4) * 512, (i // 4) * 560
    ark.paste(pose(v).convert('RGB').resize((512, 512)), (x, y + 44)); d.text((x + 12, y + 6), n, fill='black', font=f)
ark.save(sys.argv[1])
