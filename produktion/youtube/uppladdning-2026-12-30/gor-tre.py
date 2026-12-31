"""Paket för 098-en och Gissa ljudet: hemma (sv, en), efter Sannas ja till miniatyrerna 30/12."""
import json, os, re, glob
M = '/Users/sannagranqvist/Documents/Lilla-kritan/'
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'serve/')
E = glob.glob(M + 'avsnitt/098-*')[0]; G = M + 'produktion/youtube/mix/gissa-ljudet-hemma/'
def b(h): return re.search(r'^## ' + h + r'\s*\n+```\n(.*?)\n```', open(E + '/en/youtube.md').read(), re.S | re.M).group(1).strip()
g = open(G + 'youtube.md').read(); sv, en = g.split('## English')
def d(s, t, x, k):
    return [re.search(r'\*\*' + t + r':\*\* (.*)', s).group(1).strip(), re.search(r'\*\*' + x + r':\*\*\s*\n+(.*?)\n+\*\*' + k, s, re.S).group(1).strip(), re.search(r'\*\*' + k + r':\*\* (.*)', s).group(1).strip()]
P = json.load(open(os.path.dirname(S[:-1]) + '/spellistor-tre.json'))
V = {'098-en': ([b('Titel'), b('Beskrivning'), b('Taggar')], E + '/film/avsnitt-098-en.mp4', E + '/thumbnail/miniatyr-strimma-en.png', None, '2027-02-01', '09:00'),
     'hemma-en': (d(en, 'Title', 'Description', 'Tags'), G + 'gissa-ljudet-hemma-en.mp4', G + 'thumbnail/miniatyr-strimma-en.png', G + 'gissa-ljudet-hemma-en.srt', '2027-02-03', '09:00'),
     'hemma-sv': (d(sv, 'Titel', 'Beskrivning', 'Taggar'), G + 'gissa-ljudet-hemma.mp4', G + 'thumbnail/miniatyr-strimma.png', G + 'gissa-ljudet-hemma.srt', '2027-01-23', '12:00')}
for k, ((t, x, tg), f, m, srt, date, time) in V.items():
    n = sum(len(q.strip()) + (2 if ' ' in q.strip() else 0) for q in tg.split(',')) + tg.count(',')
    assert len(t) <= 100 and n <= 500 and os.path.getsize(m) < 2097152 and '<' not in x and '>' not in x, k
    json.dump(dict(key=k, title=t, desc=x, tags=tg, pl=P[k], date=date, time=time, size=os.path.getsize(f), thumbsize=os.path.getsize(m), srt=bool(srt), fil=os.path.basename(f)), open(S + k + '.json', 'w'), ensure_ascii=False, indent=1)
    for e, src in (('mp4', f), ('png', m), ('srt', srt)):
        if src:
            if os.path.lexists(S + k + '.' + e): os.remove(S + k + '.' + e)
            os.symlink(os.path.realpath(src), S + k + '.' + e)
    print(k, len(t), n, date, time, P[k], x.count('\n'))
