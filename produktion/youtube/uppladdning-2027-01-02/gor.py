"""Paket för 2/1: 091 på svenska (Lilla Kritan) och 107 på engelska (Tiny Crayon TV), efter Sannas "Upload both".
python3 gor.py. Läser huvudmappen, ändrar inget där. Datumen är Claudes förslag på lediga dagar."""
import json, os, re, glob
M = '/Users/sannagranqvist/Documents/Lilla-kritan/'
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'serve/')
A = glob.glob(M + 'avsnitt/091-*')[0] + '/'; B = glob.glob(M + 'avsnitt/107-*')[0] + '/'
def b(f, h): return re.search(r'^## ' + h + r'\s*\n+```\n(.*?)\n```', open(f).read(), re.S | re.M).group(1).strip()
V = {'091-sv': (A + 'youtube.md', A + 'film/avsnitt-091.mp4', A + 'thumbnail/miniatyr-strimma.png', ['Lilla Kritan – alla avsnitt'], '2027-01-05', '12:00'),
     '107-en': (B + 'en/youtube.md', M + 'produktion/kritans-resa/nalle-flow/film/avsnitt-107-en.mp4', B + 'thumbnail/elevenlabs/miniatyr-strimma-en.png', ['All episodes', 'Cars, buses and boats'], '2027-02-05', '09:00')}
# Omgång 2 samma dag, efter Sannas "Upload ABC T, X and Ä": nästa lediga dagar kl. 12 efter Ö (21/1), varannan dag.
C = M + 'produktion/youtube/alfabet/'; PL = ['Lilla Kritan – alla avsnitt', 'Kritans ABC – lär dig alfabetet']
for l, d in (('t', '2027-01-25'), ('x', '2027-01-27'), ('ae', '2027-01-29')):
    n = f'abc-{l}-recept-3'; V[f'abc-{l}-sv'] = (f'{C}{n}/youtube.md', f'{C}{n}/{n}.mp4', f'{C}{n}/thumbnail/flow/miniatyr-strimma.png', PL, d, '12:00')
for k, (y, f, m, pl, date, time) in V.items():
    t, x, tg = b(y, 'Titel'), b(y, 'Beskrivning'), b(y, 'Taggar')
    n = sum(len(q.strip()) + (2 if ' ' in q.strip() else 0) for q in tg.split(',')) + tg.count(',')
    assert len(t) <= 100 and n <= 500 and os.path.getsize(m) < 2097152 and '<' not in x and '>' not in x and len(x) < 5000, (k, len(t), n)
    json.dump(dict(key=k, title=t, desc=x, tags=tg, pl=pl, date=date, time=time, size=os.path.getsize(f), thumbsize=os.path.getsize(m), srt=False, fil=f[len(M):], bild=m[len(M):]), open(S + k + '.json', 'w'), ensure_ascii=False, indent=1)
    for e, src in (('mp4', f), ('png', m)):
        if os.path.lexists(S + k + '.' + e): os.remove(S + k + '.' + e)
        os.symlink(os.path.realpath(src), S + k + '.' + e)
    print(k, '| titel', len(t), '| taggar', n, '|', date, time, pl, '|', os.path.getsize(f) // 1000000, 'MB | bild', os.path.getsize(m) // 1000, 'kB')
