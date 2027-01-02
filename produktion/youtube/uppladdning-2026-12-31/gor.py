"""Paket för 31/12: shorts på fyra språk ur korten på feedbacksidan (fil ur videos.json, text ur texter.md) och 068/091 på polska (JSON från 30/12).
python3 gor.py <videos.json>. Läser huvudmappen, ändrar inget där."""
import json, os, re, sys, shutil
M = '/Users/sannagranqvist/Documents/Lilla-kritan/'
H = os.path.dirname(os.path.abspath(__file__)); S = H + '/serve/'
V = json.load(open(sys.argv[1]))
RAD = {'sv': 'Prenumerera gärna på lilla kritan, så hittar ni nya sånger och små berättelser för de minsta.',
       'en': 'Subscribe to tiny crayon tv to find new songs and little stories for the youngest ones.',
       'de': 'Abonniere Kleine Kreide und entdecke neue kleine Geschichten für die Kleinsten.',
       'pl': 'Zasubskrybuj kanał Mała Kredka, żeby nie przegapić nowych bajek dla najmłodszych.'}
PL = {'sv': ['Korta klipp – Lilla Kritan'], 'en': ['Short clips'], 'de': [], 'pl': []}
def d(start, n, skip=()):
    import datetime as dt
    x = dt.date.fromisoformat(start); out = []
    while len(out) < n:
        if x.isoformat() not in skip: out.append(x.isoformat())
        x += dt.timedelta(days=1)
    return out
PLAN = {  # kort-id i ordning, datum, tid
 'pl': (['JP-short-020-1-pl', 'JP-short-075-3-pl', 'JP-short-080-1-pl', 'JP-short-020-2-pl', 'JP-short-080-2-pl', 'JP-short-020-3-pl'],
        ['2027-01-02', '2027-01-03', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08'], '12:00'),
 'en': ([f'JP-short-{a}-en' for a in ('026-1', '028-1', '029-1', '026-3', '028-2', '029-2', '026-4', '028-3', '029-3', '028-4', '029-4')],
        [f'2027-01-{x:02d}' for x in range(1, 22, 2)], '12:00'),
 'sv': ([f'short-{a}-staende' for a in ('062-1', '063-1', '065-1', '067-1', '068-1', '072-1', '062-2', '063-2', '065-2', '067-2', '068-2', '072-2', '067-3', '068-3', '072-3')],
        ['2027-01-20', '2027-01-22'] + d('2027-01-24', 13), '17:00'),
 'de': ([f'JP-short-021-{i}-de' for i in (1, 2, 3)], ['2027-02-10', '2027-02-12', '2027-02-14'], '12:00'),
}
def lank(src, dst):
    if os.path.lexists(dst): os.remove(dst)
    os.symlink(os.path.realpath(src), dst)
for l, (kort, datum, tid) in PLAN.items():
    assert len(kort) == len(datum), l
    for c, date in zip(kort, datum):
        v = V[c]; assert v['status'] == 'klar', c
        f = M + v['file']; b = os.path.basename(f)[:-4]; s = open(os.path.dirname(f) + '/texter.md').read()
        m = None
        for h in (b, b.replace('-staende', '')):
            m = m or re.search(r'^## ' + re.escape(h) + r'[ \n].*?```\n(.*?)\n```\n+```\n(.*?)\n```', s, re.S | re.M)
        t, x = m.groups(); p = x.split('\n\n')
        assert p[-1].startswith('#') and 'youtu.be/' in x and '(link)' not in x and '<' not in x and '>' not in x and len(t) <= 100, c
        if RAD[l] not in x: p.insert(-1, RAD[l])
        srt = [q for q in (f[:-3] + 'srt', f.replace('-staende.mp4', '.srt')) if os.path.isfile(q)][0]
        n = re.search(r'(\d{3})-(\d)', c); k = n.group(1) + n.group(2) + '-' + l
        json.dump(dict(key=k, kort=c, title=t, desc='\n\n'.join(p), tags='', pl=PL[l], date=date, time=tid, size=os.path.getsize(f), thumbsize=0, srt=True, fil=v['file']),
                  open(S + k + '.json', 'w'), ensure_ascii=False, indent=1)
        lank(f, S + k + '.mp4'); lank(srt, S + k + '.srt')
        print(k, date, tid, os.path.getsize(f) // 1000000, 'MB |', t, '|', re.search(r'youtu\.be/\S+', x).group(0))
for k in ('068-pl', '091-pl'):  # paketen från 30/12, stoppade av dagsgränsen
    j = json.load(open(H + '/../uppladdning-2026-12-30/serve/' + k + '.json'))
    assert os.path.getsize(M + j['fil']) == j['size'] and os.path.getsize(M + j['bild']) == j['thumbsize'], k
    shutil.copy(H + '/../uppladdning-2026-12-30/serve/' + k + '.json', S + k + '.json')
    lank(M + j['fil'], S + k + '.mp4'); lank(M + j['bild'], S + k + '.png')
    print(k, j['date'], j['time'], j['size'] // 1000000, 'MB |', j['title'], '|', j['pl'])
