"""Paket för tyska shorts ur texter.md: 0201-de osv. Datum sätts på kommandoraden: gor-shorts.py 0201=2027-03-01 …"""
import json, os, re, sys, glob
M = '/Users/sannagranqvist/Documents/Lilla-kritan/produktion/youtube/shorts/'
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'serve/')
SERIE = {'020': 'grisen-badar', '055': 'raven-tander', '057': 'katten-hander', '023': 'bjornen-hander', '024': 'lammet-klar'}
RAD = 'Abonniere Kleine Kreide und entdecke neue kleine Geschichten für die Kleinsten.'
for a in sys.argv[1:]:
    n, date = a.split('='); s = SERIE.get(n[:3])
    f = glob.glob(f'{M}{s}/de/{s}-{n[3]}-*-de.mp4' if s else f'{M}../../../avsnitt/{n[:3]}-*/shorts/de/0{n[3]}-*-staende-de.mp4')[0]; b = os.path.basename(f)[:-4]
    t, x = re.search(r'## ' + b + r'.*?```\n(.*?)\n```\n+```\n(.*?)\n```', open(os.path.dirname(f) + '/texter.md').read(), re.S).groups()
    p = x.split('\n\n'); assert p[-1].startswith('#') and 'youtu.be' in x
    if RAD not in x: p.insert(-1, RAD)
    k = n + '-de'
    json.dump(dict(key=k, title=t, desc='\n\n'.join(p), tags='', pl=[], date=date, time='12:00', size=os.path.getsize(f), thumbsize=0, srt=True, fil=b + '.mp4'), open(S + k + '.json', 'w'), ensure_ascii=False, indent=1)
    for e in ('mp4', 'srt'):
        if os.path.lexists(S + k + '.' + e): os.remove(S + k + '.' + e)
        os.symlink(os.path.realpath(f[:-3] + e), S + k + '.' + e)
    print(k, date, len(t), t, '|', os.path.getsize(f) // 1000000, 'MB', os.path.getsize(f[:-3] + 'srt'), [q for q in p if 'youtu.be' in q or 'Sound' in q or 'CC' in q])
