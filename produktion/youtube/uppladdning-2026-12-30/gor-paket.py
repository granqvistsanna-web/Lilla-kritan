"""Bygger serve/ (film, miniatyr, undertext som länkar, text som JSON) ur youtube.md. Läser huvudmappen, ändrar inget där."""
import json, os, re, glob
M = '/Users/sannagranqvist/Documents/Lilla-kritan/'
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'serve')
R = 'produktion/kritans-resa/nalle-flow/film/avsnitt-%s-%s.mp4'
def ep(n): return glob.glob(M + 'avsnitt/%s-*' % n)[0][len(M):]
def film(n, l): return R % (n, l) if n in ('104', '106', '107', '108') else ep(n) + '/film/avsnitt-%s-%s.mp4' % (n, l)
def bild(n, l):
    d = ep(n) + '/thumbnail/'
    for p in ('elevenlabs/miniatyr-strimma-', 'flow/miniatyr-bok-', 'flow/miniatyr-strimma-', 'miniatyr-strimma-'):
        if os.path.isfile(M + d + p + l + '.png'): return d + p + l + '.png'
    raise SystemExit('ingen miniatyr ' + n + l)
AF, BU = 'Alle Folgen', 'Geschichten aus dem Pop-up-Buch'
ZW, KS = 'Bajki o zwierzątkach', 'Bajki w książeczce'
D = 'produktion/da2/stenar-till-frukten/'
def dino(l): return (D + 'kritig/dinoland-stenar-till-frukten-%s.mp4' % l, D + 'thumbnail/miniatyr-dinoland-%s.png' % l, D + l + '/youtube.md')
V = {}
def lagg(k, date, time, pl, fil=None):
    n, l = k.split('-')
    f, b, t = fil or (film(n, l), bild(n, l), ep(n) + '/' + l + '/youtube.md')
    V[k] = (f, b, t, date, time, pl)
for k, d, p in [('078', '2027-02-10', [AF, BU]), ('dino1', '2027-02-12', [AF]), ('108', '2027-02-14', [AF]), ('104', '2027-02-18', [AF]),
                ('106', '2027-02-20', [AF]), ('099', '2027-02-22', [AF, 'Kleine Tiergeschichten']), ('107', '2027-02-24', [AF])]:
    lagg(k + '-de', d, '09:00', p, dino('de') if k == 'dino1' else None)
for k, d, p in [('078', '02-24', [KS]), ('dino1', '02-26', []), ('108', '02-28', []), ('022', '03-02', [ZW]), ('104', '03-04', []), ('059', '03-06', [ZW]),
                ('099', '03-08', [ZW]), ('106', '03-10', []), ('061', '03-12', [ZW]), ('107', '03-14', []), ('068', '03-16', [KS]), ('091', '03-18', [ZW])]:
    lagg(k + '-pl', '2027-' + d, '17:00', p, dino('pl') if k == 'dino1' else None)
def block(s, h):
    m = re.search(r'^## ' + h + r'\s*\n+```[a-z]*\n(.*?)\n```', s, re.S | re.M)
    if not m: raise SystemExit('saknar ' + h)
    return m.group(1).strip()
def lank(src, dst):
    if os.path.lexists(dst): os.remove(dst)
    os.symlink(os.path.realpath(M + src), dst)
for k, (f, b, t, date, time, pl) in V.items():
    s = open(M + t).read()
    j = dict(key=k, title=block(s, 'Titel'), desc=block(s, 'Beskrivning'), tags=block(s, 'Taggar'), pl=pl, date=date, time=time,
             size=os.path.getsize(M + f), thumbsize=os.path.getsize(M + b), fil=f, bild=b)
    n = sum(len(x.strip()) + (2 if ' ' in x.strip() else 0) for x in j['tags'].split(',')) + j['tags'].count(',')
    fel = [x for x, bad in (('titel>100', len(j['title'].encode('utf-16-le')) // 2 > 100), ('taggar>500', n > 500), ('miniatyr>2MB', j['thumbsize'] > 2097152), ('text>5000', len(j['desc']) > 5000), ('<>', '<' in j['desc'] or '>' in j['desc'])) if bad]
    lank(f, f'{S}/{k}.mp4'); lank(b, f'{S}/{k}.png')
    json.dump(j, open(f'{S}/{k}.json', 'w'), ensure_ascii=False, indent=1)
    print(k, date, time, len(j['title']), n, round(j['size'] / 1e6), j['thumbsize'] // 1000, b.split('thumbnail/')[1], fel or 'ok', '|', re.search(r'Spellist\w+: (.*)', s).group(1)[:60])
