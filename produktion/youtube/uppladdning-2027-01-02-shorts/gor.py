"""Paket för de 77 klara shortsen 2/1 (sv 9, pl 43, de 25), efter Sannas "Upload the shorts".
python3 gor.py <videos.json> <mapp med studio/*.json>. Läser huvudmappen, ändrar inget där. Datumen är Claudes förslag:
en short om dagen per kanal på lediga dagar, alltid efter sitt avsnitt, helst inte samma avsnitt två dagar i rad."""
import json, os, re, sys, collections, datetime as dt
M = '/Users/sannagranqvist/Documents/Lilla-kritan/'
H = os.path.dirname(os.path.abspath(__file__)); S = H + '/serve/'
V = json.load(open(sys.argv[1])); ST = sys.argv[2]
RAD = {'sv': 'Prenumerera gärna på lilla kritan, så hittar ni nya sånger och små berättelser för de minsta.',
       'de': 'Abonniere Kleine Kreide und entdecke neue kleine Geschichten für die Kleinsten.',
       'pl': 'Zasubskrybuj kanał Mała Kredka, żeby nie przegapić nowych bajek dla najmłodszych.'}
PL = {'sv': ['Korta klipp – Lilla Kritan'], 'de': [], 'pl': []}
LANK = {'sv': 'Hela avsnittet: ', 'pl': 'Cała bajka: '}
TID = {'sv': '17:00', 'pl': '12:00', 'de': '12:00'}
AVSN = {'sv': '069 093 098', 'pl': '021 022 023 024 026 027 028 029 046 055 057 059 060 090', 'de': '022 026 027 028 029 059 060 090'}
MAN = dict(zip('jan. feb. mars april maj juni'.split(), range(1, 7)))
def datum(t):
    m = re.match(r'(\d+) (\S+) (\d{4})', t); return dt.date(int(m[3]), MAN[m[2]], int(m[1])) if m and m[2] in MAN else None
def avsnitt(ep, l):  # (datum, länk) för avsnittet på samma kanal
    for k in ((f'{ep}-ny', ep) if l == 'sv' else (f'{ep}-{l}-ny', f'{ep}-{l}')):
        v = V.get(k) or {}
        if v.get('status') in ('schemalagd', 'live') and v.get('youtube'): return dt.date.fromisoformat(v['publish'][:10]), v['youtube']
    raise SystemExit(f'inget avsnitt {ep} {l}')
ALLA, FORSTA = [], {}
for l in ('sv', 'pl', 'de'):
    upptaget = {datum(r[1]) for r in json.load(open(f'{ST}/{l}-short.json'))['rows'] if r[2] == 'Schemalagd'}
    if l == 'sv': upptaget |= {dt.date(2027, 1, x) for x in (19, 21, 23)}   # lämnade åt Gissa teckningen kudde, pyjamas, säng
    ko = {}
    for ep in AVSN[l].split():
        kort = [k for k, v in sorted(V.items()) if v.get('status') == 'klar' and re.match(rf'^(JP-)?short-{ep}-\d{"-staende" if l == "sv" else "-" + l}$', k)]
        assert kort, (ep, l); ko[ep] = collections.deque(kort)
    A = {ep: avsnitt(ep, l) for ep in ko}; sist, dag, plan = {}, dt.date(2027, 1, 3), []
    while any(ko.values()):
        if dag not in upptaget:
            kan = [e for e in ko if ko[e] and A[e][0] < dag]
            if kan:
                e = min(kan, key=lambda e: (sist.get(e) == dag - dt.timedelta(1), sist.get(e, dt.date.min), A[e][0]))
                plan.append((ko[e].popleft(), e, dag)); sist[e] = dag
        dag += dt.timedelta(1)
    for c, ep, d in plan:
        f = M + V[c]['file']; b = os.path.basename(f)[:-4]; s = open(os.path.dirname(f) + '/texter.md').read(); m = None
        for h in (b, b.replace('-staende', '')):
            m = m or re.search(r'^## ' + re.escape(h) + r'[ \n].*?```\n(.*?)\n```\n+```\n(.*?)\n```', s, re.S | re.M)
        t, x = m.groups(); u = A[ep][1]; x = x.replace('LÄNK', u)
        p = x.split('\n\n')
        if 'youtu.be/' not in x: p.insert(1, LANK[l] + u)
        assert p[-1].startswith('#') and u in '\n'.join(p) and '<' not in x and '>' not in x and len(t) <= 100, c
        if RAD[l] not in x: p.insert(-1, RAD[l])
        srt = [q for q in (f[:-3] + 'srt', f.replace('-staende.mp4', '.srt')) if os.path.isfile(q)][0]
        k = ep + re.search(r'\d{3}-(\d)', c)[1] + '-' + l
        FORSTA[k] = '\n'.join(open(srt, encoding='utf-8-sig').read().strip().replace('\r', '').split('\n\n')[0].split('\n')[2:])
        json.dump(dict(key=k, kort=c, title=t, desc='\n\n'.join(p), tags='', pl=PL[l], date=d.isoformat(), time=TID[l], size=os.path.getsize(f), thumbsize=0, srt=True, fil=V[c]['file']),
                  open(S + k + '.json', 'w'), ensure_ascii=False, indent=1)
        for e, src in (('mp4', f), ('srt', srt)):
            if os.path.lexists(S + k + '.' + e): os.remove(S + k + '.' + e)
            os.symlink(os.path.realpath(src), S + k + '.' + e)
        ALLA.append(k); print(k, d, TID[l], '| avsnitt', A[ep][0], '|', t[:60])
json.dump(FORSTA, open(S + 'forsta.json', 'w'), ensure_ascii=False, indent=1)
json.dump(ALLA, open(H + '/ordning.json', 'w')); print(len(ALLA), 'paket')
