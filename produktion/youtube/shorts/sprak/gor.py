#!/usr/bin/env python3
"""Shorts på engelska, tyska och polska ur avsnittens språkversioner (2026-12-26). Kör från repots rot.

  python3 produktion/youtube/shorts/sprak/gor.py plan [ID …]          räknar tiderna, en i taget, mäter rösten mot filmen, skriver klipp.json (inget renderas)
  python3 produktion/youtube/shorts/sprak/gor.py stills ID SPRÅK      sex stillbilder i ett ark (kolla siktet)
  python3 produktion/youtube/shorts/sprak/gor.py rendera ID SPRÅK     film + .srt + kontaktark (tar en plats i renderkön)

Klippen ligger i KLIPP nedan, i källspråkets scentid. De flyttas rad för rad till språkets rader (tider.mjs, samma rad-id i alla språk),
så att de börjar och slutar på samma ställen i berättelsen. Ljudet är språkfilmens eget. Böckerna (three.js) renderas ur en spegling av scenmappen
i sprak/scen/ där bara SIKTE:s tider är flyttade; avsnittets boken.js rörs aldrig. 2D-scenerna går genom verktyg/render-staende.mjs."""
import ast, glob, json, os, re, shutil, subprocess, sys
from pathlib import Path
import numpy as np
from concurrent.futures import ThreadPoolExecutor
ROT = Path(__file__).resolve().parents[4]; os.chdir(ROT)
HAR = Path('produktion/youtube/shorts/sprak'); TIDER = HAR / 'tider'; SH = Path('produktion/youtube/shorts')
PLAN = HAR / 'klipp.json'

def las_klipp():
    """{id: {avs, namn, fran (källspråk), a, b (källans scentid), fast, motiv, kam, typ, ut}}"""
    K = {}
    src = (ROT / 'avsnitt/gor-shorts-ur-srt.py').read_text()
    S = ast.literal_eval(re.search(r'^SHORTS = (\{.*?^\})', src, re.S | re.M)[1])
    for avs, val in {'064': [2], '066': [1], '073': [3], '075': [1, 2, 3], '076': [1, 2], '077': [1, 2], '078': [1, 2], '080': [1, 2], '090': [1]}.items():
        for nr, namn, a, b in S[avs]:
            if nr in val: K[f'{avs}-{nr}'] = dict(avs=avs, namn=f'{nr:02}-{namn}-staende', kalla='sv', a=a, b=b, typ='bok')
    def ur(sh, avs, sprak='sv', valda=None, nr0=1):   # klipp.sh (staende.sh-format)
        t = (SH / sh / ('klipp.sh' if sprak == 'sv' else f'{sprak}/klipp.sh')).read_text()
        off = float(re.search(r'"avsnitt/\S+/scener/\S+ ([\d.]+)"', t)[1])
        for i, rad in enumerate(t.split('<<L\n', 1)[1].split('\nL', 1)[0].splitlines()):
            n, a, b, *r = rad.split('|'); r += [''] * (3 - len(r)); n = re.sub(f'-{sprak}$', '', n)
            if valda and i + 1 not in valda: continue
            K[f'{avs}-{(valda and valda[i + 1]) or i + 1}'] = dict(avs=avs, mapp=sh, namn=n, kalla=sprak, a=float(a) - off, b=float(b) - off, fast=r[0], motiv=r[1], kam=r[2], typ='2d', utan_in='UTAN_IN=1' in t)
    ur('raven-tander', '055'); ur('katten-hander', '057'); ur('raven-blabar', '059'); ur('kaninen-pottan', '060'); ur('kaninen-doktorn', '046', 'en')
    ur('zebran', '026'); ur('zebran-plockar', '027'); ur('leoparden-sanden', '028'); ur('leoparden-applen', '029')
    # 020–023: de engelska stående klippen är källan där de finns (nr = det svenska klippets nummer), resten ur de svenska klippens filmtid
    ur('grisen-badar', '020', 'en', {1: 1, 2: 2}); ur('hunden-leker', '021', 'en', {1: 2, 2: 1})
    ur('kaninen-frukost', '022', 'en', {1: 1, 2: 4}); ur('bjornen-hander', '023', 'en', {1: 1, 2: 3})
    for avs, mapp, off, L in SV2D:
        for nr, namn, a, b, *r in L: K[f'{avs}-{nr}'] = dict(avs=avs, mapp=mapp, namn=namn, kalla='sv', a=a - off, b=b - off, fast=(r + ['', ''])[0], motiv='', kam=(r + ['', ''])[1], typ='2d', utan_in=False)
    return K
# svenska klipp i filmtid (avsnitt/NNN/shorts/texter.md och gor-shorts-ur-srt.py) som inte har en stående förlaga
SV2D = json.loads((HAR / 'sv2d.json').read_text()) if (HAR / 'sv2d.json').exists() else []

def scen(avs): return next(Path(p).parent for p in sorted(glob.glob(f'avsnitt/{avs}-*/scener/*/index.html')) if 'prov' not in p)
def tider(avs):
    f = TIDER / f'{avs}.json'
    if not f.exists():
        TIDER.mkdir(exist_ok=True); subprocess.run(['node', HAR / 'tider.mjs', scen(avs), f, 'sv', 'en', *([] if avs == '078' else ['de', 'pl'])], check=True)
    return json.loads(f.read_text())
def film(avs, l): return next(iter(glob.glob(f'avsnitt/{avs}-*/film/avsnitt-{avs}{"" if l == "sv" else "-" + l}.mp4')), None)
def flytta(T, fr, till):
    A, B = T[fr]['rad'], T[till]['rad']; assert [r[0] for r in A] == [r[0] for r in B], 'raderna skiljer sig'
    def f(t):
        for (_, s, d), (_, s2, d2) in zip(A, B):
            if t < s + d - 1e-3: return round(s2 + max(0, t - s) / d * d2, 2)
        return round(B[-1][1] + B[-1][2] + t - A[-1][1] - A[-1][2], 2)
    return f
def ints(f, s): return re.sub(r'(?:(?<=^)|(?<=[,;]))([\d.]+)-([\d.]+)(?=!?:)', lambda m: f'{f(float(m[1]))}-{f(float(m[2]))}', s)
_LF = HAR / 'langder.json'; _L = json.loads(_LF.read_text()) if _LF.exists() else {}
def langd(p):   # sparas mellan körningarna, nyckeln har filens ändringstid
    n = f'{p}@{os.stat(p).st_mtime:.0f}'
    if n not in _L: _L[n] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
    return _L[n]
def roster(T, l): return [(Path(f).stem, t, f) for f, t in sorted(T[l]['ljud'], key=lambda x: x[1]) if '/roster/' in f]
def pcm(p, a=0, d=None):
    r = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-ss', str(max(0, a)), *(['-t', str(d)] if d else []), '-i', p, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], capture_output=True).stdout
    return np.frombuffer(r, 'f4')
def lage(p, rost, vantat, marg=8):
    """Var i filmen p röstfilen börjar (s) och hur säkert (0–1), sökt ±marg s kring vantat."""
    r = pcm(rost); a = max(0, vantat - marg); x = pcm(p, a, 2 * marg + len(r) / 8000)
    if len(x) <= len(r): return None, 0
    n = 1 << int(np.ceil(np.log2(len(x) + len(r)))); c = np.fft.irfft(np.fft.rfft(x, n) * np.conj(np.fft.rfft(r, n)), n)[:len(x) - len(r)]
    e = np.sqrt(np.convolve(x ** 2, np.ones(len(r)), 'valid')[:len(c)] * (r ** 2).sum() + 1e-9); k = int(np.argmax(c / e))
    return round(a + k / 8000, 3), round(float((c / e)[k]), 2)

def plan_en(kid, k, l):
    T = tider(k['avs']); F = film(k['avs'], l)
    if l not in T or not F: return dict(fel='film saknas')
    m = flytta(T, k['kalla'], l); a, b = m(k['a']), m(k['b']); R, R0 = roster(T, l), roster(T, k['kalla'])
    # samma repliker som i källan: gränsen får aldrig skära i en röst
    inne = [n for n, t, _ in R0 if k['a'] - 0.05 <= t < k['b'] - 0.05]
    rost = [(n, t, langd(f), f) for n, t, f in R]
    forst = next((i for i, r in enumerate(R0) if r[1] >= k['a'] - 0.05), None)   # raden börjar inte exakt på klippet: behåll luften före första repliken
    if forst is not None and len(R) == len(R0) and R[forst][0] == R0[forst][0] and R[forst][1] < a: a = round(R[forst][1] - min(0.4, max(0.1, R0[forst][1] - k['a'])), 2)
    # skär starten i en röst: nästa rad som börjar efter den (scenen ändrades efter att det svenska klippet gjordes)
    fore = [r for r in rost if r[1] < a - 0.05 and r[1] + r[2] > a]
    if fore:
        slut = fore[-1][1] + fore[-1][2]; nasta = next((r[1] for r in rost if r[1] >= slut), b)
        a = next((round(q[1], 2) for q in T[l]['rad'] if slut + 0.05 <= q[1] <= nasta - 0.1), round(min(slut + 0.2, nasta - 0.1), 2))
    # slutet: efter sista repliken, före nästa
    sista = [r for r in rost if a - 0.05 <= r[1] < b - 0.05][-1:] ; ett = [r for r in rost if sista and r[1] > sista[0][1]][:1]
    if len(R) == len(R0) and sista and inne and rost.index(sista[0]) != max(i for i, r in enumerate(R0) if r[1] < k['b'] - 0.05):
        j = max(i for i, r in enumerate(R0) if r[1] < k['b'] - 0.05); sista = [rost[j]]; ett = rost[j + 1:j + 2]
    if sista: b = max(b, round(sista[0][1] + sista[0][2] + 0.5, 2))
    if ett: b = min(b, round(ett[0][1] - 0.15, 2))
    i0 = next(i for i, r in enumerate(rost) if r[1] >= a - 0.05) if rost else 0; med = [r for r in rost if a - 0.05 <= r[1] < b - 0.05]
    varn = []
    if [r[0] for r in med] != inne: varn.append(f'repliker skiljer: {[r[0] for r in med]} mot {inne}')
    if i0 and rost[i0 - 1][1] + rost[i0 - 1][2] > a: varn.append(f'start skär i {rost[i0 - 1][0]}')
    if med and med[-1][1] + med[-1][2] > b - 0.25: varn.append(f'slut {med[-1][1] + med[-1][2] - b:+.2f} s mot sista repliken')
    off, sak = [], []
    guess = 0 if k['typ'] == 'bok' else max((lage(F, med[0][3], med[0][1] + g, 1.5)[::-1] + (g,) for g in (5.2, 0, 3.3)), default=(0, 0, 5.2))[2]   # 5,2 s intro, inget intro (de första polska), 3,3 s
    for r in med: p, s = lage(F, r[3], r[1] + guess, 1.5); off.append(round((p or 0) - r[1], 3)); sak.append(s)
    if not off or max(off) - min(off) > 0.08 or min(sak) < 0.4: varn.append(f'rösten mot filmen: {off} säkerhet {sak}')
    bt = {}
    for rad in open(glob.glob(f"avsnitt/{k['avs']}-*/{l}/rost.txt")[0]):
        x = re.match(r'(\S+)\s+(.*)', rad)
        if x: bt[x[1].split('/')[-1]] = re.sub(r'\[[^\]]*\]\s*', '', x[2]).strip()
    saknad = [r[0] for r in med if r[0] not in bt]
    if saknad: varn.append(f'text saknas: {saknad}')
    return dict(a=a, b=b, off=round(float(np.median(off)), 3) if off else guess, fast=ints(m, k.get('fast', '')), motiv=ints(m, k.get('motiv', '')), kam=ints(m, k.get('kam', '')),
                srt=[(round(t - a, 2), round(min(t + d, b) - a, 2), bt.get(n, '')) for n, t, d, _ in med], varn=varn)
def utfil(k, l):
    d = Path(glob.glob(f"avsnitt/{k['avs']}-*")[0]) / 'shorts' / l if k['typ'] == 'bok' else SH / k['mapp'] / l
    return d / f"{k['namn']}-{l}.mp4"

def spegel(k, l):
    """Scenmappen speglad i sprak/scen/, SIKTE:s tider flyttade till språket."""
    S = scen(k['avs']); D = HAR / 'scen' / f"{k['avs']}-{k['namn'][:2]}-{l}" / 'boken'; shutil.rmtree(D, ignore_errors=True); D.mkdir(parents=True)
    for f in S.iterdir():
        if f.is_file() and f.suffix in ('.json', '.js', '.png', '.html') and f.name != 'boken.js': shutil.copy(f, D / f.name)
    bas = '/' + str(S.parent.parent) + '/'; m = flytta(tider(k['avs']), 'sv', l)
    for f in D.glob('*.js'): f.write_text(f.read_text().replace("'../../", f"'{bas}"))
    j = (S / 'boken.js').read_text().replace("'../../", f"'{bas}")
    extra = SIKTE_NYTT.get(k['avs'])
    if extra: j = j.replace(*extra) if extra[0] in j else sys.exit('SIKTE_NYTT passar inte')
    for g, n in KOD_NYTT.get(k['avs'], ()): j = j.replace(g, n) if j.count(g) == 1 else sys.exit('KOD_NYTT passar inte')
    x = re.search(r'const SIKTE = (\[\[.*?\]\]);', j, re.S)
    if x: j = j.replace(x[0], 'const SIKTE = ' + json.dumps([[m(r[0]), *r[1:]] for r in ast.literal_eval(re.sub(r'//[^\n]*', '', x[1]))]) + ';')
    (D / 'boken.js').write_text(j); return D
# sikte för böckerna som saknar ett (den svenska shorten är ännu inte gjord i helskärm): [scentid sv, x, bak, upp], läst ur filmens bilder 2026-12-26
# mark: (bredd, djup, färger) – marken fortsätter över bokens kant som i 075–078 (markUt)
def _s(kod, rader, mark=None):
    ut = f"(await import('/produktion/three-rum/popupbok/uppslag.js')).markUt(scen, {mark[0]}, {mark[1]}, {mark[2]});\n" if mark else ''
    return (kod, f'const SIKTE = {rader};\n{ut}' + kod + ' sikte: SIKTE,')
SIKTE_NYTT = {
    '064': _s('const KAM = kamera(cam, VY, {', [[105, .67, 1.4, -.05], [111.5, .67, 1.4, -.05], [112.9, .517, 2.25, -.13], [139, .517, 2.25, -.13]], (2.26, 1.42, ['#F7F9FC', '#FFFFFF', '#DCE6F2'])),
    '066': _s('const KAM=kamera(cam,VY,{', [[21, .43, 1.3], [28.7, .43, 1.3], [30.1, .3, 1.7], [31.6, .46, 2.6], [44.6, .46, 2.6], [46.2, .34, 2.2]]),
    # 073: snöplattans kant syns nertill (33 px) i utsnittet 139,4–147. Bortbeskuret i efterhand 26/12 i en/de/pl (2 %); renderas de om måste utsnittet sänkas
    '073': _s('const KAM = kamera(cam, U.VY, {', [[116, .48, 2.6], [123.4, .48, 2.6], [123.6, .72, 1.6], [126.8, .72, 1.6], [128.2, .6, 2], [135.5, .56, 2], [135.7, .3, 1.6], [138, .3, 1.6],
        [139.4, .37, 2], [147, .38, 2], [147.2, .63, 2], [157.5, .61, 2]], ('MW', 'MD', ['#CBDAF5', '#EEF4FE', '#9DB4E3'])),
    # 080 (2026-12-27): hela figurer i den stående bilden (kärran och leoparden, vattningen, fåglarna, leoparden som sjasar), ovanpå scenens egna kort- och jaga-vyer.
    '080': _s('const KAM = kamera(cam, { ...O.VY, ...FALT, ...JAGA }, {', [[23.69, 0.5, 1], [29.24, 0.5, 1], [30.42, 0.45, 1.9], [33.59, 0.47, 1.1], [38.2, 0.49, 1.72], [43.12, 0.49, 1.72], [43.98, 0.47, 1.4], [49.09, 0.47, 1.4], [50.07, 0.44, 1.4], [53.56, 0.52, 1.4], [54.67, 0.46, 1.4], [57.76, 0.66, 1.4], [58.08, 0.5, 2.9], [63.26, 0.5, 1], [69.56, 0.58, 1.1], [75.61, 0.31, 2.75], [80.34, 0.47, 1.1], [84.65, 0.47, 1.1], [85.65, 0.45, 1.15], [89.45, 0.5, 1.25], [91.04, 0.5, 1.5], [94.56, 0.5, 1.25], [95.45, 0.5, 1.25], [95.98, 0.46, 1.25], [98.56, 0.31, 2.85]], ("(await import('/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js')).MW", "(await import('/avsnitt/075-leoparden-matar-djuren-i-boken/storyboard/uppslaget.js')).MD", ['#7CCB4E', '#A2DE72', '#5DB040'])),
}

# 080 (2026-12-27): kannan går ner till magen innan den far åt höger, annars sveper strilen över leopardens öga i 0,1 s (syns i den nära stående bilden)
KOD_NYTT = {'080': [('lerp(a.x, r.x, c ** 1.5), lerp(a.y, r.y, mjuk(c * 1.35))', 'lerp(a.x, r.x, c ** 1.75), lerp(a.y, r.y, mjuk(c * 1.6))'), ('KANHEM.y + 0.07 * u', 'KANHEM.y + 0.057 * u')],
    # 090 (2026-12-28): vidare och längre åt höger när höet kastas, så att det landar i släpvagnen i bild
    '090': [('[[70,0.345,1.4,0.02], [77.8,0.345,1.4,0.02], [78,0.425,2.35,0.042], [79.4,0.425,2.35,0.042], [79.5,0.54,1.65,0.02], [83.1,0.54,1.65,0.02], [83.3,0.345,1.4,0.02], [92.4,0.36,1.45,0.02]]', '[[70,0.41,1.85,0.02], [73.4,0.41,1.85,0.02], [74.8,0.345,1.4,0.02], [77.8,0.345,1.4,0.02], [78,0.425,2.35,0.042], [79.4,0.425,2.35,0.042], [79.5,0.54,1.65,0.02], [83.1,0.54,1.65,0.02], [83.3,0.345,1.4,0.02], [86.6,0.35,1.4,0.02], [88,0.41,1.85,0.02], [92.4,0.41,1.85,0.02]]')]}

def srt_tid(t): return f'{int(t // 3600):02}:{int(t % 3600 // 60):02}:{int(t % 60):02},{int(round(t % 1 * 1000)) % 1000:03}'
def antal(f): return int(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'default=nk=1:nw=1', str(f)], capture_output=True, text=True).stdout.strip() or 0) if f.exists() else 0
def rendera_bok(D, l, a, b, bild, fps=30, samtidigt=2):
    """Två halvor samtidigt i samma renderplats (som render-delat.mjs): figurens filter ritas på en enda kärna, så en short tog 14 min.
    Kraschar webbläsaren (render-bok.mjs, kod 9) fortsätter halvan där den slutade."""
    n0, n1 = round(a * fps), round(b * fps); gr = [n0 + (n1 - n0) * i // samtidigt for i in range(samtidigt + 1)]
    def halva(h):
        n, slut, bitar = gr[h], gr[h + 1], []
        for forsok in range(8):
            bit = bild.with_name(f'{bild.stem}-{h}{forsok}.mp4'); bit.unlink(missing_ok=True)
            p = subprocess.run(['node', str(HAR / 'render-bok.mjs'), str(D), *([] if l == 'sv' else [f'--{l}']), '--fraga', 'short', '--fran', repr(n / fps), '--till', repr(slut / fps), '--ut', str(bit)], capture_output=True, text=True)
            k = antal(bit)
            if p.returncode not in (0, 9): raise RuntimeError(p.stderr[-600:])
            if k: bitar.append(bit); n += k
            if n >= slut: return bitar
            print(f'krasch: halva {h}, ruta {n - gr[h]}/{slut - gr[h]}, fortsätter', flush=True)
        raise RuntimeError(f'{slut - n} rutor saknas i halva {h}')
    try:
        with ThreadPoolExecutor(samtidigt) as x: bitar = sum(x.map(halva, range(samtidigt)), [])
    except RuntimeError as e: sys.exit(f'RENDERINGEN FÖLL: {e}')
    lista = bild.with_suffix('.txt'); lista.write_text(''.join(f"file '{f.resolve()}'\nduration {antal(f) / fps:.6f}\n" for f in bitar))   # duration: en kraschad bits stumma ljud är längre än bilden
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lista), '-map', '0:v', '-c', 'copy', str(bild)], check=True)
    if antal(bild) != n1 - n0: sys.exit(f'RENDERINGEN FÖLL: {antal(bild)} rutor efter hopsättningen, väntade {n1 - n0}')
    langd = float(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=duration', '-of', 'default=nk=1:nw=1', str(bild)], capture_output=True, text=True).stdout or 0)
    if abs(langd - (n1 - n0) / fps) > 0.05: sys.exit(f'RENDERINGEN FÖLL: {langd} s efter hopsättningen, väntade {(n1 - n0) / fps}')
    for f in bitar + [lista]: f.unlink()
def main():
    K = las_klipp(); lage_, *arg = sys.argv[1:] or sys.exit(__doc__); P = json.loads(PLAN.read_text()) if PLAN.exists() else {}
    if lage_ == 'plan':
        jobb = [(i, l) for i in K if not arg or i in arg or i[:3] in arg for l in ('en', 'de', 'pl')]
        e = ThreadPoolExecutor(1); ny = {}
        for (i, l), r in zip(jobb, e.map(lambda j: plan_en(j[0], K[j[0]], j[1]), jobb)):
            ny[f'{i}-{l}'] = r
            print(i, l, r.get('fel') or f"{r['a']}–{r['b']} ({r['b'] - r['a']:.1f} s) film +{r['off']}  {len(r['srt'])} repliker", '| ' + ' ; '.join(r['varn']) if r.get('varn') else '', flush=True)
        _LF.write_text(json.dumps(_L)); import fcntl
        with open(HAR / '.las', 'w') as las: fcntl.flock(las, fcntl.LOCK_EX); P = json.loads(PLAN.read_text()) if PLAN.exists() else {}; P.update(ny); PLAN.write_text(json.dumps(P, ensure_ascii=False, indent=1)); return
    if lage_ == 'bok': rendera_bok(Path(arg[0]), arg[1], float(arg[2]), float(arg[3]), Path(arg[4])); return   # anropas av rendera, inne i renderplatsen
    kid, l = arg[:2]; k, r = K[kid], P[f'{kid}-{l}']; ut = utfil(k, l); ut.parent.mkdir(parents=True, exist_ok=True); a, b = r['a'], r['b']; d = round(b - a, 2)
    if lage_ == 'stills':
        ts = [str(round(a + d * (i + 0.5) / 8, 2)) for i in range(8)] if len(arg) < 3 else arg[2:]; ark = HAR / 'stills' / f'{kid}-{l}.jpg'; ark.parent.mkdir(exist_ok=True)
        if k['typ'] == 'bok':
            D = spegel(k, l); subprocess.run(['node', 'produktion/three-rum/render.mjs', D, f'--{l}', '--fraga', 'short', *ts], check=True, stdout=subprocess.DEVNULL)
            fs = [D / f'stills-{l}' / f'{float(t):g}.jpg' for t in ts]
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', *sum((['-i', str(f)] for f in fs), []), '-filter_complex', ''.join(f'[{i}]scale=270:480[v{i}];' for i in range(len(fs))) + ''.join(f'[v{i}]' for i in range(len(fs))) + f'hstack={len(fs)}', '-frames:v', '1', ark], check=True)
        else: subprocess.run(['node', 'verktyg/render-staende.mjs', scen(k['avs']), *sum(([f'--{n}', r[n]] for n in ('fast', 'motiv', 'kam') if r[n]), []), '--sida', f'?{l}', '--ut', ark, '--stills', *ts], check=True)
        print(ark); return
    fa = a + r['off']; bild = ut.with_name(f'.{ut.stem}-bild.mp4'); T = tider(k['avs'])
    ut.with_suffix('.srt').write_text(''.join(f'{i}\n{srt_tid(s)} --> {srt_tid(e)}\n{t}\n\n' for i, (s, e, t) in enumerate(r['srt'], 1)))
    delar = k['typ'] == 'bok' and os.environ.get('LK_KODA') == '1'
    kom = (['python3', str(HAR / 'gor.py'), 'bok', spegel(k, l), l, str(a), str(b), str(bild)] if delar else ['node', 'produktion/three-rum/render.mjs', spegel(k, l), f'--{l}', '--fraga', 'short'] if k['typ'] == 'bok'
           else ['node', 'verktyg/render-staende.mjs', scen(k['avs']), *sum(([f'--{n}', r[n]] for n in ('fast', 'motiv', 'kam') if r[n]), []), '--sida', f'?{l}'])
    p = subprocess.run(['bash', 'verktyg/rendera-plats.sh', *map(str, kom), *([] if delar else ['--fran', str(a), '--till', str(b), '--ut', str(bild)])], capture_output=True, text=True)
    if p.returncode or not bild.exists(): [f.unlink() for f in ut.parent.glob(f'.{ut.stem}-bild*')]; ut.with_suffix('.srt').unlink(missing_ok=True); sys.exit(f'{kid}-{l} RENDERINGEN FÖLL: {p.stderr[-600:]}')
    F = film(k['avs'], l); an = ''
    if k['typ'] == 'bok':
        x = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-ss', str(fa), '-t', str(d), '-i', F, '-af', 'loudnorm=I=-14:TP=-2:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr)[0])
        an = f"loudnorm=I=-14:TP=-2:LRA=11:linear=true:measured_I={x['input_i']}:measured_TP={x['input_tp']}:measured_LRA={x['input_lra']}:measured_thresh={x['input_thresh']}:offset={x['target_offset']},aresample=48000,"
    halv = ut.with_name(f'.{ut.stem}-halv.mp4')   # namnet byts först när filmen är hel
    ui = bool(k.get('utan_in')); u = round(d - 0.3, 2)
    subprocess.run(['nice', '-n', '10', 'ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', bild, '-ss', str(fa), '-t', str(d), '-i', F, '-filter_complex',
        f"[0:v]{'' if ui else 'fade=in:st=0:d=0.3,'}fade=out:st={u}:d=0.3,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v];[1:a]{an}afade=in:d={0.1 if ui else 0.3},afade=out:st={u}:d=0.3[a]",
        '-map', '[v]', '-map', '[a]', '-t', str(d), '-threads', '3', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-f', 'mp4', halv], check=True)
    halv.replace(ut); bild.unlink(); print(kid, l, ut, d, 's')
if __name__ == '__main__': main()
