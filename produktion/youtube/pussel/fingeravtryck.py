"""Fingeravtryck av gamla pussel: snitten (alla pussel), tider + ljudlista och rutor vid 2 bilder/s för fyra filmer.
Kör från repots rot före och efter en ändring i motorn och jämför: python3 produktion/youtube/pussel/fingeravtryck.py ny.json
fingeravtryck-2026-12-25.json är läget före de svårare pusslen (nya pussel i snitt-listan är väntat, allt annat ska vara lika)."""
import sys, os, json, hashlib, importlib.util, shutil, tempfile
ut = sys.argv[1]; sys.argv = ['x']
def ladda():
    spec = importlib.util.spec_from_file_location('pp', 'produktion/youtube/pussel/pussel-prov.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
h = lambda b: hashlib.md5(b).hexdigest()
res = {}
m = ladda()
res['snitt'] = {p['namn']: h(m.etiketter(m.BRADA_W * m.SS, m.BRADA_H * m.SS, p['snitt']).astype('int32').tobytes()) for p in m.PUSSEL}
for film, antal in (('pussel-mix-9b', 2), ('pussel-mix-9', 1), ('pussel-jul', 1), ('pussel-vanliga', 1)):
    m = ladda()                                   # ny modul per film: main ändrar globalerna
    val = [next(p for p in m.PUSSEL if p['namn'] == n) for n in m.FILMER[film]][:antal]
    if film in m.UTAN_DEN_PASSAR: m.TAKTER['dar'] = [0]
    m.FORSTA_TYST = film in m.TYST_FORSTA
    m.NAMN = film; m.LIGG_KOMMENTAR = film in m.TYSTA_BITAR or film in m.LIGG_ALLA
    m.OPPNA_LISTA = m.OPPNA.get(film)
    K = m.K = m.TEMPO.get(film, 1.0); m.IN, m.VISA, m.LAGG, m.MELLAN = m.IN * K, m.VISA * K, m.LAGG * K, m.MELLAN * K
    if m.LIGG_KOMMENTAR or film in m.UTAN_DAR: m.TAKTER['dar'] = []
    m.VISA_TEXT = False
    m.BARA_TID = True; ljud, f0, tagn = [], 0, m.Tagningar(); rutor = []
    for k, p in enumerate(val): n = m.rendera(p, None, f0, ljud, tagn, k == 0, k == len(val) - 1); rutor.append(n); f0 += n
    res[film + ' tider'] = dict(rutor=rutor, ljud=h(json.dumps(ljud).encode()), tider=h(json.dumps(m.TIDER).encode()))
    m.BARA_TID = False; m.FPS = 2; m.TIDER.clear()
    rd = tempfile.mkdtemp()
    ljud, f0, tagn = [], 0, m.Tagningar()
    for k, p in enumerate(val): f0 += m.rendera(p, rd, f0, ljud, tagn, k == 0, k == len(val) - 1)
    res[film + ' rutor'] = [h(open(os.path.join(rd, x), 'rb').read()) for x in sorted(os.listdir(rd))]
    shutil.rmtree(rd)
json.dump(res, open(ut, 'w'), indent=1)
print({k: (len(v) if isinstance(v, (list, dict)) else v) for k, v in res.items()})
