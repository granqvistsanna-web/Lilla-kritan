#!/usr/bin/env python3
"""097 v6 (feedback Sanna 2026-12-18 sent på v5): raderna, ljuden och kritans teckningar ur v4 (data/v4/).

  python3 avsnitt/097-motsatser-i-boken-2/fframes/rader-v6.py   → data/rader.json, data/ljud.json, data/mal.json

- Rad 02 utan replik ("dont say lekplatsen igen"), 25 och snabeln (28–30) borta.
- Nya rader 27b–27g: kritan ritar en stor rutschkana (frågan "stor eller liten?"), elefanten säger tack (13 återanvänd som 27t),
  de två rutschkanorna studsar på sina ord, elefanten åker långsamt och fnissar, sedan åker de tillsammans (kycklingen snabbt, elefanten långsamt).
- Nya 32 och 36 (solen är varm; hej då stora och lilla rutschkanan). Elefanten fnissar (elefant-fniss) i 03, 19, 27e, 27f, 31 och 38.
v6: 03 och 04 säger stor och liten ("Oj, elefanten är stor. Ett stort djur!"), 23 med mer sammanhang, 24c → 24d (kycklingen hämtar elefanten,
springer snabbt dit och tillbaka) + 25 (elefanten kommer långsamt), 27f "Var det kul, elefanten?" och kycklingen klappar händerna,
rutschkanorna mer i mitten (STOR x 0,30). Tiderna i raderna stämmer med tider.rs.
"""
import json, subprocess
from pathlib import Path

HAR = Path(__file__).parent
ROT = HAR.parents[2]
V4 = HAR / 'data/v4'
rj = json.loads((V4 / 'rader.json').read_text())
LJ = json.loads((V4 / 'ljud.json').read_text())
MAL = json.loads((V4 / 'mal.json').read_text())
RM = 'assets/ljud/roster/motsatser-i-boken-2/'
FX = lambda n, i=1: f'assets/ljud/effekter/{n}/{n}-{i}.m4a'

def langd(f): return round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(ROT / f)], capture_output=True, text=True).stdout), 2)
def topp(f):
    ut = subprocess.run(['ffmpeg', '-i', str(ROT / f), '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(ut.split('max_volume:')[1].split('dB')[0])
jamn = lambda f, v: round(v * 2.5 * 10 ** ((-6 - topp(f)) / 20), 4)   # som v2:s ljud.json: vol × 2,5, filen till −6 dBFS topp

ROST = [list(r) for r in rj['ROST']]
N = {r[0].split('-')[0]: i + 1 for i, r in enumerate(ROST)}
for namn in ['32-varm-dag', '36-hej-da-sakerna', '03-har-kommer-elefanten', '04-har-kommer-kycklingen', '23-snabbt-eller-langsamt']: ROST[N[namn.split('-')[0]] - 1][1] = langd(RM + namn + '.m4a')
NY = ['27b-stor-eller-liten-rutschkana', '27c-en-stor-rutschkana', '27d-stor-och-liten-rutschkana', '27e-elefanten-aker', '27f-var-det-kul', '27g-tillsammans', '24d-hamtar-elefanten']
for namn in NY:
    ROST.append([namn, langd(RM + namn + '.m4a'), '']); N[namn.split('-')[0]] = len(ROST)
N['27t'] = N['13']
L = lambda nr: ROST[N[nr] - 1][1]
GLES, GISS = 1.1, 3.0
gamla = {r['id']: r for r in rj['RAD']}

ORDNING = ['01', '02', '03', '04', '05', '06', '21', '22b', '23', '24', '24b', '24d', '25', '26', '27', '27b', '27c', '27t', '27d', '27e', '27f', '27g', '31', '32',
           '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '18b', '18c', '18d', '19', '20', '33', '34', '34b', '34c', '35', '36', '37', '38', '39']
TRUT = 'elefant-trut/elefant-trut-4'
FNISS = lambda i: f'elefant-fniss/elefant-fniss-{i}'
NYA = {
    '02': dict(d=3.6, malin=[], bild='Pärmen slås upp, lekplatsen fälls upp (ingen replik, Sanna 18/12)'),
    '03': dict(d=0.9 + L('03') + 1.6, ljud=gamla['03']['ljud'] + [[FNISS(1), 0.9 + L('03') + 0.2, 0.4]], bild='Elefanten kommer in och vinkar, sträcker på sig på "stor" och fnissar'),
    '04': dict(d=0.9 + L('04') + 1.0, bild='Kycklingen poppar upp och vinkar, hukar på "liten"'),
    '23': dict(d=0.6 + L('23') + GISS),
    # 24d (Sanna 18/12 "why does chick run fast?"): kycklingen springer snabbt till elefanten, piper, och snabbt tillbaka (tider.rs HAMTA)
    '24d': dict(d=0.4 + L('24d') + 0.8, malin=[[N['24d'], 0.4]], ljud=[['fagelunge-pip/fagelunge-pip-1', 1.75, 0.45], ['elefant-trut/elefant-trut-4', 2.15, 0.4]], plats='Helbild',
                bild='Kycklingen springer snabbt till elefanten, piper, och snabbt tillbaka till rutschkanan'),
    '25': dict(bild='Elefanten kommer långsamt efter, fyra stora kliv, fram till den lilla rutschkanan'),
    '19': dict(ljud=[l for l in gamla['19']['ljud'] if 'trut' not in l[0]] + [[FNISS(1), 3.1, 0.4]]),
    '26': dict(bild='Elefanten vid den lilla rutschkanan, Malin frågar, trut och nick'),
    '27b': dict(d=0.8 + L('27b') + GISS, malin=[[N['27b'], 0.8]], ljud=[['krita-ritar/krita-ritar-4', 0, 0.45]], plats='Bakom elefanten, kritan ritar',
                bild='Kritan ritar en stor rutschkana bakom dem. **Gisspaus 3 s**'),
    '27c': dict(d=0.6 + L('27c') + 1.0, malin=[[N['27c'], 0.6]], ljud=[['pop/pop-2', 0.1, 0.4], ['glitter/glitter-1', 0.2, 0.45], [TRUT, 0.6 + L('27c') + 0.1, 0.45]],
                plats='Den stora rutschkanan', bild='Den stora rutschkanan fylls i och poppar upp, elefanten blir jätteglad'),
    '27t': dict(d=0.3 + L('27t') + 1.3, malin=[[N['27t'], 0.3]], ljud=[[TRUT, 0.3 + L('27t') + 0.2, 0.45]], plats='Elefanten', bild='Elefanten nickar och tutar: tack'),
    '27d': dict(d=0.5 + L('27d') + 1.2, malin=[[N['27d'], 0.5]], ljud=[['glimt/glimt-1', 0.5 + 0.2, 0.35], ['glimt/glimt-2', 0.5 + 1.62, 0.35]],
                plats='Båda rutschkanorna', bild='Den stora studsar på "stor", den lilla vickar på "liten"'),
    '27e': dict(d=9.0, malin=[[N['27e'], 3.6]], ljud=[['glid/glid-1', 3.8, 0.35], ['glid/glid-1', 5.3, 0.35], ['landa-mjuk/landa-mjuk-1', 7.55, 0.35], [FNISS(2), 7.8, 0.4]],
                plats='Den stora rutschkanan', bild='Elefanten går till stegen, klättrar upp, åker långsamt ner, landar och fnissar'),
    '27f': dict(d=0.6 + L('27f') + 2.0, malin=[[N['27f'], 0.6]], ljud=[[FNISS(3), 0.0, 0.4], [TRUT, 0.6 + L('27f') + 0.3, 0.45], [FNISS(1), 0.6 + L('27f') + 1.2, 0.4]],
                plats='Elefanten', bild='✱ Elefanten fnissar, kycklingen klappar händerna. *Pausen:* trut, nick och fniss'),
    '27g': dict(d=9.6, malin=[[N['27g'], 0.4]], ljud=[['wiii/wiii-1', 2.95, 0.5], ['sand/sand-1', 4.0, 0.4], ['glid/glid-1', 4.4, 0.35], ['glid/glid-1', 6.0, 0.35],
                                                    ['landa-mjuk/landa-mjuk-1', 7.85, 0.35], [FNISS(2), 8.15, 0.4]],
                plats='Båda rutschkanorna', bild='De klättrar upp samtidigt. Kycklingen åker snabbt på den lilla, elefanten långsamt på den stora'),
    '31': dict(d=1.6 + L('31') + 1.6, malin=[[N['31'], 1.6]], ljud=[[FNISS(3), 1.6 + L('31') + 0.1, 0.4], ['jippi/jippi-4', 1.6 + L('31') + 0.5, 0.4]],
               bild='Elefanten kliver fram, kycklingen springer till den, de står bredvid varandra'),
    '32': dict(d=0.6 + L('32') + 1.0, malin=[[N['32'], 0.6]], bild='Helbild: de går tillbaka till mitten. Värmen flimrar'),
    '36': dict(d=0.3 + L('36') + 0.9),
    '38': dict(ljud=gamla['38']['ljud'] + [[FNISS(1), 4.4, 0.4]]),
}
RAD, s = [], 0.
for id in ORDNING:
    r = {**gamla.get(id, {'id': id, 'malin': [], 'ljud': []}), **NYA.get(id, {})}
    r['id'], r['s'] = id, round(s, 3)
    RAD.append(r); s += r['d']
S = {r['id']: r['s'] for r in RAD}
RUST_SLUT = S['39'] + 3.05

# ---- ljuden: varje v4-händelse med sin rad; nya rader och ändrade rader ur sina listor ----
gs = sorted(((r['s'], r['id']) for r in rj['RAD']))
def gammal_rad(t): return [i for s0, i in gs if s0 <= t + 1e-6][-1]
EGNA = set(NY + ['27t', '31', '03', '19', '38', '24c'])   # rader vars effekter skrivs om ur radens lista
EGNA = {x.split('-')[0] for x in EGNA}
ljud = []
for e in LJ:
    e = dict(e)
    if e.get('loop') and 'lekplatsljud' in e['fil']: e['langd'] = round(RUST_SLUT - e['t'], 2); ljud.append(e); continue
    id = gammal_rad(e['t'])
    if id in ('02', '24c', '28', '29', '30') and 'roster' in e['fil']: continue
    if id in ('24c', '28', '29', '30'): continue
    if id in EGNA and 'roster' not in e['fil'] and 'smasteg' not in e['fil'] and 'steg' not in e['fil']: continue
    if id == '31' and 'roster' in e['fil']: continue
    if id == '32' and 'roster' in e['fil']: continue
    if id == '32' and 'steg' in e['fil']: continue   # stegen på 32 skrivs om nedan
    if id == '26' and 'steg/' in e['fil']: continue
    e['t'] = round(S[id] + e['t'] - gamla[id]['s'], 3)
    ljud.append(e)
mal = lambda id, d: {'t': round(S[id] + d, 3), 'fil': RM + ROST[N[id] - 1][0] + '.m4a', 'vol': 2.5}
for id in ['27b', '27c', '27t', '27d', '27e', '27f', '27g', '31', '32', '24d']: ljud.append(mal(id, NYA[id]['malin'][0][1]))
for id in ['27b', '27c', '27t', '27d', '27e', '27f', '27g', '31', '03', '19', '38', '24d']:
    for f, t0, v in NYA[id]['ljud']: ljud.append({'t': round(S[id] + t0, 3), 'fil': f'assets/ljud/effekter/{f}.m4a', 'vol': jamn(f'assets/ljud/effekter/{f}.m4a', v)})
b = S['27b']
ljud.append({'t': round(b + 0.75, 3), 'fil': FX('krita-ritar', 2), 'vol': 1.2, 'langd': 4.25, 'loop': True, 'fade': 0.4})
sv = lambda n: jamn(FX('smasteg', n), 0.45)
# stegen (tider.rs): 26 fyra långsamma kliv, 27e och 27g elefanten till stegen, 27g kycklingen, 31 och 32 tillbaka
# 24d: kycklingens fötter i de två rusningarna (tider.rs HAMTA)
for a in [0.3, 3.3]:
    for i in range(6): ljud.append({'t': round(S['24d'] + a + 0.08 + i * 0.15, 3), 'fil': FX('smasteg', 1 + i % 2), 'vol': sv(1 + i % 2)})
for t0 in [0.5, 0.95, 1.4, 1.85]: ljud.append({'t': round(S['27e'] + t0, 3), 'fil': FX('steg', 1 + int(t0 * 2) % 2), 'vol': 15.0})
for t0 in [0.4, 0.85, 1.3]: ljud.append({'t': round(S['27g'] + t0, 3), 'fil': FX('steg', 1 + int(t0 * 2) % 2), 'vol': 15.0})
for t0, n in [(0.3, 1), (0.6, 2), (0.9, 1), (1.2, 2)]: ljud.append({'t': round(S['27g'] + t0, 3), 'fil': FX('smasteg', n), 'vol': sv(n)})
for t0 in [0.3, 0.75, 1.2]: ljud.append({'t': round(S['31'] + t0, 3), 'fil': FX('steg', 1 + int(t0 * 2) % 2), 'vol': 15.0})
for t0, n in [(0.5, 1), (0.8, 2), (1.1, 1), (1.4, 2)]: ljud.append({'t': round(S['31'] + t0, 3), 'fil': FX('smasteg', n), 'vol': sv(n)})
for t0, n in [(0.7, 1), (1.4, 2), (2.1, 1), (2.8, 2)]: ljud.append({'t': round(S['32'] + t0, 3), 'fil': FX('steg', n), 'vol': 15.0})
for t0, n in [(0.6, 1), (1.0, 2), (1.5, 1), (2.0, 2)]: ljud.append({'t': round(S['32'] + t0, 3), 'fil': FX('smasteg', n), 'vol': sv(n)})
ljud.sort(key=lambda e: e['t'])

# ---- kritans teckningar: glassarna och parasollet flyttade, den stora rutschkanan ny ----
def flytta(t): id = gammal_rad(t); return round(S[id] + t - gamla[id]['s'], 3)
RIT = []
for d in MAL['RIT']:
    d = dict(d); d['T'] = {k: [flytta(a), flytta(b)] for k, (a, b) in d['T'].items()}; d['fyll'] = [flytta(x) for x in d['fyll']]
    if d['namn'] == 'parasoll': d['vanta'] = [190, -150]
    RIT.append(d)
RK = json.loads((ROT / 'assets/rekvisita/rutschkana-gul-v2/cut/rutschkana-gul-v2-kontur.json').read_text())
STOR = [0.30, -0.05, 1.6]   # tider.rs STOR: x, z, skala mot den lilla (0,26 hög)
SIDA, RH = 0.075, 0.26
sh, sw = RH * STOR[2], RH * STOR[2] * 1863 / 1158
ms27c = S['27c'] + 0.6
sf = [round(ms27c - 1.05, 3), round(ms27c - 0.45, 3)]   # tider.rs sf
DETALJER = ['M130 1010 C420 1000 600 860 720 660 C840 450 950 250 1300 205',   # rännans mittlinje
            'M1430 260 L1430 1100', 'M1770 250 L1770 1100', 'M1460 590 L1700 590', 'M1460 960 L1700 960']
RIT.append({'namn': 'rutsch', 'T': {'in': [b + 0.3, b + 0.7], 'rit': [b + 0.75, b + 5.0], 'vanta': [b + 5.15, sf[0] - 0.05], 'ut': [ms27c + 0.3, ms27c + 1.1]},
            'fyll': sf, 'vanta': [190, -150], 'r': {'ox': 0, 'oy': 0, 'w': 1863, 'h': 1158, 'W': 1863, 'H': 1158}, 'bb': [-sw / 2, 0, sw / 2, sh],
            'matris': [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, STOR[0], SIDA, STOR[1], 1],
            'farg': 'hsl(2 62% 30%)', 'drag': [RK['d']] + DETALJER, 'gnista': 44, 'tona': 0.2})
MAL['RIT'] = RIT

ut = {**rj, 'RAD': RAD, 'ROST': ROST, 'DURATION': round(S['39'] + 7.75, 3)}
(HAR / 'data/rader.json').write_text(json.dumps(ut, ensure_ascii=False, indent=1))
(HAR / 'data/ljud.json').write_text(json.dumps(ljud, ensure_ascii=False, separators=(',', ':')))
(HAR / 'data/mal.json').write_text(json.dumps(MAL, ensure_ascii=False))
print(f"{len(RAD)} rader, {len(ljud)} ljud, längd {RUST_SLUT:.2f} s (v4 {gamla['39']['s'] + 3.05:.2f})")
for r in RAD: print(f"{r['id']:>4} {int(r['s'] // 60)}:{r['s'] % 60:05.2f}  {r['d']:.2f}")
