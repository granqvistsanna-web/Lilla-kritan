"""Paket för svenska 098 (rättad film), Sannas ja 30/12."""
import json, os, re, glob
E = glob.glob('/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/098-*')[0]
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'serve/098-sv.')
s = open(E + '/youtube.md').read()
b = lambda h: re.search(r'^## ' + h + r'\s*\n+```\n(.*?)\n```', s, re.S | re.M).group(1).strip()
f, m, u = E + '/film/avsnitt-098-qa.mp4', E + '/thumbnail/miniatyr-strimma.png', E + '/film/avsnitt-098.sv.srt'
t, x, g = b('Titel'), b('Beskrivning'), b('Taggar')
n = sum(len(q.strip()) + (2 if ' ' in q.strip() else 0) for q in g.split(',')) + g.count(',')
assert len(t) <= 100 and n <= 500 and os.path.getsize(m) < 2097152 and '<' not in x + t and '>' not in x + t
json.dump(dict(key='098-sv', title=t, desc=x, tags=g, pl=['Lilla Kritan – alla avsnitt'], date='2027-02-01', time='12:00', size=os.path.getsize(f), thumbsize=os.path.getsize(m), srt=True), open(S + 'json', 'w'), ensure_ascii=False, indent=1)
for e, src in (('mp4', f), ('png', m), ('srt', u)):
    if os.path.lexists(S + e): os.remove(S + e)
    os.symlink(os.path.realpath(src), S + e)
print('paket ok', len(t), n)
