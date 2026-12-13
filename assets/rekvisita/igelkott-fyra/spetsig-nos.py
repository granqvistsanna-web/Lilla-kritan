# Igelkotten utan öron och med spetsig nos (Sanna 2026-12-13). Körs efter djur_rund.py (som skriver om huvudet och riggen):
#   python3 verktyg/djur_rund.py assets/rekvisita/igelkott-fyra igelkott && python3 assets/rekvisita/igelkott-fyra/spetsig-nos.py
import json, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)) + '/'; f = H + 'cut/igelkott-huvud.png'; r = json.load(open(H + 'igelkott-rigg.json'))
assert 'ora-1' in r['delar'], 'kör djur_rund.py först'
S = 4; im = Image.open(f).convert('RGBA')
def bez(a, b, c, d): u = np.linspace(0, 1, 50)[:, None]; return (1-u)**3*np.array(a) + 3*u*(1-u)**2*np.array(b) + 3*u*u*(1-u)*np.array(c) + u**3*np.array(d)
NER = 38   # huvudet sitter lägre mot kroppen
over = bez((127, 611), (121, 632), (108, 649), (86, 662)); tipp = bez((86, 662), (64, 677), (68, 708), (100, 713)); under = bez((100, 713), (145, 724), (185, 752), (262, 766))   # 2026-12-13: spetsen 38 px kortare
ut = np.vstack([over, tipp, under]); form = np.vstack([ut, [(330, 700), (300, 560), (152, 562), (142, 588), (133, 606)]])
def mask(rita): m = Image.new('L', (1024*S, 1024*S)); rita(ImageDraw.Draw(m)); return m.resize((1024, 1024), Image.LANCZOS)
P = lambda q: [tuple(x) for x in (q*S)]
def linje(d, q, w):
    d.line(P(q), fill=255, width=int(w*S), joint='curve')
    for x, y in P(q): d.ellipse([x-w*S/2, y-w*S/2, x+w*S/2, y+w*S/2], fill=255)
fyll = mask(lambda d: d.polygon(P(form), fill=255)); kant = Image.fromarray(np.minimum(np.array(mask(lambda d: linje(d, ut, 22))), np.array(fyll)))
rim = mask(lambda d: (d.polygon(P(form), fill=255), linje(d, ut, 22)))
ny = Image.new('RGBA', im.size); ny.paste((255, 255, 255, 255), (0, 0), rim); ny.alpha_composite(im)
yta = im.crop((230, 560, 480, 740)).resize((500, 360)).rotate(0); tx = Image.new('RGBA', im.size); tx.paste(yta, (0, 500)); tx.putalpha(fyll); ny.alpha_composite(tx)
br = Image.new('RGBA', im.size, (203, 163, 118, 255)); br.putalpha(kant.filter(ImageFilter.GaussianBlur(0.8))); ny.alpha_composite(br)
sankt = Image.new('RGBA', im.size); sankt.paste(ny, (0, NER)); sankt.save(f)
for o in ('ora-1', 'ora-2'): del r['delar'][o]; r['lager'].remove(o)
r['oga'] = [[214, 590, 22], [358, 586, 22]]; r['nos'] = [90, 679, 31]; r['mun'] = [196, 706, 62]; r['kinder'] = [[414, 668, 36]]
for q in (*r['oga'], r['nos'], r['mun'], *r['kinder'], r['delar']['huvud']['vridpunkt']): q[1] += NER
json.dump(r, open(H + 'igelkott-rigg.json', 'w'), indent=1)
