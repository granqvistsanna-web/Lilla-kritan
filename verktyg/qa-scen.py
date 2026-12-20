#!/usr/bin/env python3
"""QA för line boil och avklippt röst. Anropas av qa-film.sh, går också att köra själv.
  python3 verktyg/qa-scen.py avsnitt/NNN-namn/film/avsnitt-NNN.mp4   film + avsnittets kod och rader.json
  python3 verktyg/qa-scen.py avsnitt/NNN-namn                          bara kod och rader.json
  python3 verktyg/qa-scen.py --alla                                    koden i alla avsnitt, verktyg/*.js och produktion/youtube
  python3 verktyg/qa-scen.py --pussel [filmnamn ...]                   Malins tider i pussel-prov.py (alla filmer om inga namn)
Raderna (tomt efter kolon = inget fel):
 boil kod: #boil-skala som är fast, större än 2,5 eller inte delad med kamerazoomen (regeln i CLAUDE.md).
 boil film: boilstegets storlek i px/s (se boil_film): bara hoppet när brusbilden byts 6 gånger/s räknas, i samma fas
   hela filmen, minus det rörelsens brus ger i de andra faserna. Hela filmens median över BOIL_FILM = för stark boil överallt;
   delar där 5 s-medianen går över BOIL_SPANN listas (introts 5 första s räknas inte). Värdet beror på hur stor del av kanterna
   som kokar: bilder utan kokande kanter (ABC:s träklossar, plattan) ger 0, ritningar och närbilder läser högre.
   Kalibrerat om 2026-11-26 (förra måttet valde största fasen varje sekund, så rörelse gav boil: ABC E läste 4,3 med boilen
   avstängd och alla ABC-filmer flaggades). Prov ABC E 1:24–1:44, sekunderna med ritningen i bild: av 0–0,3, 2,5/zoom 1,5–3,4,
   5/zoom 4,1–6,6. Hela filmer med 2,5/zoom: 051 median 2,7 (5 s högst 3,7), 035 1,6 (3,1), ABC A–E 0–0,1 (4,0–4,7).
   Boil som byter bild i varje ruta (045 före 22/11) går inte att se i filmen (ingen fas sticker ut): koll på takten hör
   hemma i koden. Måttet är inte px i absoluta tal. Ca 1 min per 4 min film.
 ljus kod: Kritans bok i dagsljus tar ljuset(scen, BONDGARD) och grå vinjett. Flaggar ljuset(scen) utan argument och den bruna
   vinjetten i storyboard/ och scener/, från avsnitt LJUS_FRAN (103, Sanna 2026-12-20: 103 kom ut för varm).
 krita kod: kritan ritas med verktyg/kritan-ritar.js (skillen kritan-ritar) och dess bild krita-rod.png. Flaggar scener och
   intron som visar krit-bilden utan att ladda kritan-ritar.js (egen krita: egna vinklar, egen fart). Beslut 2026-11-25: gäller nya avsnitt från KRITA_FRAN; äldre rättas när de ändå renderas om, så ett
   enskilt avsnitt flaggas alltid, men --alla listar bara nya avsnitt och räknar de äldre.
 röst rader: en replik (längden ur m4a-filen) som går in i nästa replik eller förbi filmens slut; "över raden" är bara info.
 röst tvärt vid klipp: tal (300–3000 Hz) som faller TVART_DB dB på 10 ms från minst −30 dB (utan avklingning) högst 0,2 s från
   ett bildklipp, som när en scen klipps mitt i en replik. Utan kravet på klipp gav ElevenLabs tvära stopp och effekter falsklarm.
   Prov 2026-11-22: repliker klippta mitt i ett ord i 051 hittades; 051 och 045 utan klippta repliker gav 2 falsklarm var utan klippkravet.
 röst filer: röstfilerna själva (felet sitter i filen, inte i filmen, så det syns inte vid klipp). "slutar tvärt" = sista 20 ms nästan
   lika starka som talet (ordets slut klipptes bort). "börjar mitt i ljud" = första 10 ms lika starka som talet: filen börjar inne i ett
   ord, oftast resten av förra repliken (whisper hör inte ett halvt ord, så det här är huvudkollen för det felet). "börjar med … ur" = filen börjar med förra replikens sista ord (enligt rost*.txt),
   "slutar med … ur" = filen slutar med nästa replikens första ord: en tagning delad på fel ställe. Bara grannarnas ord
   jämförs, för whisper hör fel på enstaka ord ("vad fin" blev "vad fan"; att jämföra med hela manus gav bara falsklarm).
   Whisper på varje fil, fyra åt gången (ca 30 s för 50 repliker). Prov 2026-11-25 på alla 3185 röstfiler: 103 börjar mitt i ljud (mest
   tätt klippta i jul/ och en/), 25 slutar tvärt; en konstgjord delning 0,45 s för tidigt i 036 rad 10/11 flaggades på båda.
   Går också att köra på en mapp: --rost assets/ljud/roster/<namn> [avsnittsmapp med rost*.txt].
"""
import difflib, glob, json, os, re, subprocess, sys, tempfile
from fractions import Fraction
import numpy as np

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BOIL_MAX = 2.5      # px i bild, CLAUDE.md
BOIL_FILM = 4.0     # px/s, hela filmens median av boilsteget (se ovan; bra filmer högst 2,7, 5/zoom ca dubbelt)
BOIL_SPANN = 6      # px/s, 5 s-median för en del av filmen (ritningar och närbilder med 2,5/zoom upp till 4,7)
KRITA_FRAN = 52     # första avsnittet där kritan måste gå genom kritan-ritar.js
TVART_DB = 15       # dB fall på 10 ms (en klippt replik över musik föll 19 dB)
START_DB = 10       # röstfil vars första 10 ms ligger högst så här under talets nivå börjar mitt i ett ord (delad för tidigt)
SLUT_DB = 12        # röstfil vars sista 20 ms ligger högst så här under talets nivå (90:e percentilen) slutar mitt i ett ljud
MODELL = os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin')


# ---------- boil i koden ----------
SETTER = re.compile(r"""setAttribute\(\s*['"]scale['"]\s*,\s*([^;\n]+)""")

def boil_kod(fil):
    """Fel i en fil som en lista med korta texter."""
    s = open(fil, encoding='utf-8', errors='ignore').read()
    attr = re.findall(r'<filter[^>]*id="[^"]*boil[^"]*".*?</filter>', s, re.S)     # #boil, #boil-kort … (inte rivkant, trasig)
    attr = [a for a in attr if 'feDisplacementMap' in a]
    if not attr: return []
    fel, satt = [], []
    for rad in s.splitlines():
        m = SETTER.search(rad)
        if not m or not re.search(r'brus|boil', rad, re.I): continue
        satt.append(m.group(1))
        uttr = m.group(1).replace(' ', '')
        d = re.match(r'\(*([\d.]+)/', uttr)
        if not d: fel.append(f'fast skala {uttr[:30]}')
        elif float(d.group(1)) > BOIL_MAX: fel.append(f'{d.group(1)}/zoom > {BOIL_MAX}')
    if not satt:
        sk = [x for a in attr for x in re.findall(r'<feDisplacementMap[^>]*scale="([^"]+)"', a)]
        tal = [float(x) for x in sk if re.fullmatch(r'[\d.]+', x)]
        sk = f'{max(tal):g}' if len(tal) == len(sk) else ' '.join(sk)      # ${BOIL.skala} o.d. visas som det står
        if not tal or max(tal) > BOIL_MAX or 'zoom' in s.lower():        # utan kamerazoom räcker en fast skala på högst 2,5
            fel.append(f'fast skala {sk} (inte delad med zoom)')
    return sorted(set(fel))

def kodfiler(avsnitt=None):
    if avsnitt: m = [f'{avsnitt}/scener/**/index.html']
    else: m = ['avsnitt/*/scener/**/index.html', 'verktyg/*.js', 'produktion/youtube/**/*.html', 'produktion/youtube/**/*.js']
    filer = {f for p in m for f in glob.glob(os.path.join(REPO, p), recursive=True)}
    return sorted(f for f in filer if not re.search(r'/(aldre|gamla[^/]*|node_modules)/', f))


# ---------- kritan ----------
def krita_kod(fil):
    s = open(fil, encoding='utf-8', errors='ignore').read()
    if 'krita-rod' not in s: return []
    return [] if 'kritan-ritar.js' in s else ['egen krita (ladda kritan-ritar.js)']

def kritfiler(avsnitt=None):
    m = [f'{avsnitt or "avsnitt/*"}/{d}/**/index.html' for d in ('scener', 'intro')]
    filer = {f for p in m for f in glob.glob(os.path.join(REPO, p), recursive=True)}
    return sorted(f for f in filer if not re.search(r'/(aldre|gamla[^/]*|node_modules)/', f))


# ---------- ljuset i bokscenerna ----------
LJUS_FRAN = 103   # Sanna 2026-12-20 (103 kom ut för varm, kopierad från 096): från 103 flaggas det varma standardljuset
def ljus_kod(fil):
    """Kritans bok i dagsljus tar ljuset(scen, BONDGARD) och grå vinjett (format/kritans-bok.md). ljuset(scen) utan argument är
    det varma standardljuset, och den bruna vinjetten rgba(60, 35, 20 …) hör till det. Natt, vinter och regn skickar eget ljus."""
    s = open(fil, encoding='utf-8', errors='ignore').read(); e = []
    if re.search(r'\bljuset\(scen\)', s): e.append('varmt standardljus: ljuset(scen, BONDGARD) i dagsljus')
    if 'rgba(60, 35, 20' in s: e.append('brun vinjett: rgba(30, 32, 40, 0.10) i dagsljus')
    return e

def ljusfiler(avsnitt=None):
    filer = [f for m in ('storyboard/*.js', 'scener/**/*.js', 'scener/**/index.html')
             for f in glob.glob(os.path.join(REPO, f'{avsnitt or "avsnitt/*"}/{m}'), recursive=True)]
    return sorted(f for f in filer if not re.search(r'/(aldre|gamla[^/]*|node_modules|_mall[^/]*)/', f))


# ---------- boil i filmen ----------
def boil_film(film, w=640, h=360):
    """Boilstegets storlek i px/s per sekund film. Boil byter brusbild 6 gånger/s (var 5:e ruta i 30 fps), då hoppar alla
    kanter på en gång; rörelse (snö, andning, svans, kamera) flyttar kanterna jämnt i varje ruta. Per pixel och sekund:
    kantens flytt (skillnaden delad med lutningen, bara kantpunkter under ca 4 px) som medel per fas (ruta mod 5).
    Bytesfasen väljs EN gång för hela filmen (fasen med störst flytt totalt), inte per sekund: att välja den största fasen
    varje sekund gav rörelsen ett överskott även utan boil (ABC E 2026-11-26: 4,3 px/s med boilen avstängd).
    Per sekund: 90:e percentilen av bytesfasens överskott mot de andra fasernas median, minus samma tal för de andra
    faserna (deras median), alltså det rörelsens brus ger ändå. Gånger 6 byten/s. Boil som byter bild i varje ruta syns
    inte här (ingen fas sticker ut): det fångar koden."""
    import cv2
    fps = round(Fraction(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate',
                                        '-of', 'csv=p=0', film], capture_output=True, text=True).stdout.split(',')[0].strip() or '30'))
    if fps % 6: return np.array([])                     # --snabb (15 fps): bytet faller mellan rutorna, går inte att mäta
    P = fps // 6
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', film, '-vf', f'scale={w}:{h}', '-pix_fmt', 'gray', '-f', 'rawvideo', '-'],
                         stdout=subprocess.PIPE)
    forra, buf, Q, M = None, [], [], []                 # Q: per sekund och fas, p90 av fasens överskott; M: medelflytt per fas
    while len(b := p.stdout.read(w * h)) == w * h:
        a = cv2.GaussianBlur(np.frombuffer(b, np.uint8).reshape(h, w).astype(np.float32), (0, 0), 1.0)
        if forra is not None:
            g = np.hypot(cv2.Sobel(forra, cv2.CV_32F, 1, 0), cv2.Sobel(forra, cv2.CV_32F, 0, 1)) / 8
            r = np.minimum(np.abs(a - forra) / np.maximum(g, 1e-3), 1.3); r[g <= 6] = np.nan
            buf.append(r)
        forra = a
        if len(buf) == fps:                             # buf[0] är flytten in i sekundens andra ruta: fas k = samma k hela filmen
            with np.errstate(all='ignore'), __import__('warnings').catch_warnings():
                __import__('warnings').simplefilter('ignore')
                c = np.stack([np.nanmean(np.stack(buf[k::P]), 0) for k in range(P)])   # medelflytt per fas och pixel
                q = []
                for k in range(P):
                    v = c[k] - np.nanmedian(np.delete(c, k, 0), 0); v = v[np.isfinite(v)]
                    q.append(np.percentile(v, 90) if v.size > 300 else np.nan)
                Q.append(q); M.append(np.nanmean(c.reshape(P, -1), 1))
            buf = []
    p.wait()
    if not Q: return np.array([])
    Q, M = np.array(Q), np.array(M)
    with np.errstate(all='ignore'), __import__('warnings').catch_warnings():
        __import__('warnings').simplefilter('ignore')
        k = int(np.nanargmax(np.nansum(M, 0)))          # bytesfasen, en gång för hela filmen
        ut = (Q[:, k] - np.nanmedian(np.delete(Q, k, 1), 1)) * 1080 / h * 6
    return np.nan_to_num(np.maximum(ut, 0))


def boil_spann(s, grans=BOIL_SPANN, intro=5):
    """[(från, till, max)]: sekunder efter introt där 5 s-medianen ligger över gränsen."""
    med = [np.median(s[max(0, i - 2):i + 3]) for i in range(len(s))]
    ut = []
    for i in (i for i, v in enumerate(med) if v > grans and i >= intro):
        if ut and i == ut[-1][1] + 1: ut[-1] = (ut[-1][0], i, max(ut[-1][2], med[i]))
        else: ut.append((i, i, med[i]))
    return ut


# ---------- röst ----------
_langd = {}
def langd(f):
    if f not in _langd:
        r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True)
        _langd[f] = float(r.stdout.strip() or 0)
    return _langd[f]

def rostmapp(rj):
    """Röstmappen som scenkoden bredvid rader.json läser (assets/ljud/roster/<namn>/). Bokscenerna har sökvägen i boken.js, inte i index.html."""
    d = os.path.dirname(rj)
    for f in glob.glob(os.path.join(d, '**/index.html'), recursive=True) + glob.glob(os.path.join(d, '**/*.js'), recursive=True):
        m = re.search(r'assets/ljud/roster/([^/`\'"$]+)[/`\'"]', open(f, encoding='utf-8', errors='ignore').read())
        if m: return os.path.join(REPO, 'assets/ljud/roster', m.group(1))

def rost_rader(rj):
    d = json.load(open(rj)); RADER, ROST = d['RADER'], d.get('ROST') or []
    mapp = rostmapp(rj)
    rep, t = [], 0.0
    for r in RADER:
        for nr, o, *del_ in r.get('malin') or []:
            if nr - 1 >= len(ROST): rep.append((t + o, 0, f'#{nr}?', r['id'], r['d'], o)); continue
            rid, dur = ROST[nr - 1][0], ROST[nr - 1][1]
            f = mapp and os.path.join(mapp, rid + '.m4a')
            if f and os.path.exists(f): dur = langd(f)
            if del_ and isinstance(del_[0], dict):               # [nr, tid, {"ss": …, "langd": …}] (040 rad 38)
                del_ = [del_[0].get('ss', 0), del_[0].get('langd')]
            ss = del_[0] if del_ else 0                          # [nr, tid, ss, längd]: en del av repliken (045 rad 16 och 29)
            dur = del_[1] if len(del_) > 1 and del_[1] else dur - ss
            rep.append((t + o, dur, rid, r['id'], r['d'], o))
        t += r['d']
    fel = [f'{a[2]} (rad {a[3]}, {a[0]:.1f}s) slutar {a[0] + a[1] - b[0]:.2f}s inne i {b[2]}'
           for a, b in zip(sorted(rep), sorted(rep)[1:]) if a[0] + a[1] > b[0] + 0.02]
    fel += [f'{rid} (rad {rad}) går förbi filmens slut' for s, dur, rid, rad, d, o in rep if s + dur > t + 0.02]
    over = [f'{rid}({rad} +{o + dur - d:.1f}s)' for s, dur, rid, rad, d, o in rep if o + dur > d + 0.05]
    return fel, over

ord_ = lambda s: re.findall(r'[a-zåäöé]+', re.sub(r'\[[^\]]*\]', '', s.lower()))
lika = lambda a, b: difflib.SequenceMatcher(None, a, b).ratio() >= 0.7

def manus_texter(avs):
    """namn -> alla texter repliken har i avsnittets rost*.txt (omtagningar kan ändra texten)."""
    t = {}
    for f in sorted(glob.glob(f'{avs}/rost*.txt')):
        for r in open(f, encoding='utf-8'):
            m = re.match(r'\s*(\S+)\s+([^\d\s].*)', r)
            if m and ord_(m[2]): t.setdefault(m[1], []).append(m[2])
    return t

def ljud16(f, sr=16000):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'],
                                        capture_output=True).stdout, np.float32)

LATEN = {'hm', 'hmm', 'mm', 'mmm', 'åh', 'ah', 'aha', 'oh', 'haha', 'hihi', 'ha', 'hi', 'oj', 'sniff'}   # läten först räknas inte
utan_laten = lambda w: w[next((i for i, x in enumerate(w) if x not in LATEN), len(w) - 1):]

def hor(f, sr=16000):
    wav = tempfile.mktemp(suffix='.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ac', '1', '-ar', str(sr), wav], check=True)
    ut = subprocess.run(['whisper-cli', '-m', MODELL, '-l', os.environ.get('SPRAK', 'sv'), '-nt', '-t', '2', '-f', wav], capture_output=True, text=True).stdout
    os.remove(wav)
    return ord_(ut)

def rost_filer(filer, texter, sr=16000):
    """filer: [(namn, sökväg)]. Fel i själva röstfilerna, se 'röst filer' överst."""
    fel = []
    for namn, f in filer:
        x = ljud16(f); v = sr // 200
        db = 10 * np.log10((x[:len(x) // v * v].reshape(-1, v) ** 2).mean(1) + 1e-12)
        if len(db) <= 20: continue
        if db[:2].max() > np.percentile(db, 90) - START_DB: fel.append(f'{namn} börjar mitt i ljud')
        if db[-4:].max() > np.percentile(db, 90) - SLUT_DB: fel.append(f'{namn} slutar tvärt')
    filer = [(n, f) for n, f in filer if n in texter]
    if not (filer and os.path.exists(MODELL)): return fel
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(4) as ex: hort = list(ex.map(hor, [f for _, f in filer]))
    m = [[utan_laten(ord_(t)) for t in texter[n]] for n, _ in filer]   # manus, alla varianter
    h = [utan_laten(x) for x in hort]
    i_ = lambda w, ms, k: any(lika(w, x) for v in ms for x in (v[:k] if k > 0 else v[k:]))
    for i in range(len(filer) - 1):
        a, b = filer[i][0], filer[i + 1][0]
        # B börjar med A:s sista ord: tagningen delad före A:s sista ord, A:s slut spelas i början av B
        if h[i + 1] and i_(h[i + 1][0], m[i], -2) and not i_(h[i + 1][0], m[i + 1], 2):
            fel.append(f'{b} börjar med "{h[i + 1][0]}" ur {a} (hörs: {" ".join(h[i + 1])})')
        # A slutar med B:s första ord: delad efter B:s första ord
        if h[i] and i_(h[i][-1], m[i + 1], 2) and not i_(h[i][-1], m[i], -2):
            fel.append(f'{a} slutar med "{h[i][-1]}" ur {b} (hörs: {" ".join(h[i])})')
    return fel

def tvara_slut(film, sr=16000):
    """Tider där talet faller tvärt utan avklingning."""
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', film, '-af', 'highpass=f=300,lowpass=f=3000', '-ac', '1', '-ar', str(sr),
                        '-f', 'f32le', '-'], capture_output=True)
    x = np.frombuffer(r.stdout, np.float32)
    v = sr // 200                                                # 5 ms
    x = x[:len(x) // v * v].reshape(-1, v)
    db = 10 * np.log10((x ** 2).mean(1) + 1e-12)
    ut, sist = [], -1
    for i in range(3, len(db) - 3):
        fore = db[i - 3:i].min()                                 # 15 ms jämnt tal före
        efter = db[i + 1:i + 3].max()                            # 5–15 ms efter
        if fore > -30 and fore - efter > TVART_DB and i * 0.005 - sist > 0.5:
            ut.append(i * 0.005); sist = i * 0.005
    return ut

def klipp(film, grans=0.3):
    """Tider för bildklipp (scenbyten)."""
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', film, '-vf', f"select='gt(scene,{grans})',showinfo", '-an', '-f', 'null', '-'],
                       capture_output=True, text=True)
    return [float(t) for t in re.findall(r'pts_time:([\d.]+)', r.stderr)]


# ---------- pussel ----------
def pussel(namn):
    pp = os.path.join(REPO, 'produktion/youtube/pussel/pussel-prov.py')
    if not namn:
        r = subprocess.run([sys.executable, '-c', 'import importlib.util as u,sys;s=u.spec_from_file_location("p",sys.argv[1]);'
                            'm=u.module_from_spec(s);s.loader.exec_module(m);print(*m.FILMER)', pp], capture_output=True, text=True, cwd=REPO)
        namn = r.stdout.split()
    for n in namn:
        r = subprocess.run([sys.executable, pp, n, '--tider'], capture_output=True, text=True, cwd=REPO)
        print(f' pussel {n}: {(r.stdout.strip() or r.stderr.strip()[-200:])}')


def main(a):
    if a and a[0] == '--pussel': return pussel(a[1:])
    if a and a[0] == '--rost':
        filer = [(os.path.basename(f)[:-4], f) for f in sorted(glob.glob(f'{a[1]}/*.m4a'))]
        return print(f' röst filer {a[1]}: ' + '; '.join(rost_filer(filer, manus_texter(a[2]) if len(a) > 2 else {})))
    if not a: return print(__doc__)
    film = a[0] if a[0].endswith('.mp4') else None
    m = re.search(r'(.*/avsnitt/[^/]+)', os.path.abspath(a[0]))
    avs = m and m.group(1)
    if avs or a[0] == '--alla':                                   # en film utanför avsnitt/ (mixar, shorts): bara filmkollen
        filer = kodfiler(avs)
        fel = [f'{os.path.relpath(f, REPO)}: {", ".join(e)}' for f in filer if (e := boil_kod(f))]
        print(f' boil kod ({len(filer)} filer): ' + ('\n   ' + '\n   '.join(fel) if fel else ''))
        nr = lambda f: int(re.search(r'avsnitt/(\d+)', f).group(1))
        kf = [(f, e) for f in kritfiler(avs) if (e := krita_kod(f))]
        aldre = 0 if avs else len({nr(f) for f, e in kf if nr(f) < KRITA_FRAN})
        kf = [(f, e) for f, e in kf if avs or nr(f) >= KRITA_FRAN]
        print(f' krita kod: ' + ('\n   ' + '\n   '.join(f'{os.path.relpath(f, REPO)}: {", ".join(e)}' for f, e in kf) if kf else '')
              + (f'  (info: {aldre} äldre avsnitt med egen krita, rättas när de renderas om)' if aldre else ''))
        lf = [(f, e) for f in ljusfiler(avs) if (m2 := re.search(r'avsnitt/(\d+)', f)) and int(m2.group(1)) >= LJUS_FRAN and (e := ljus_kod(f))]
        print(f' ljus kod: ' + ('\n   ' + '\n   '.join(f'{os.path.relpath(f, REPO)}: {", ".join(e)}' for f, e in lf) if lf else ''))
    if avs:
        for rj in sorted(glob.glob(f'{avs}/scener/**/rader.json', recursive=True)):
            f2, over = rost_rader(rj)
            print(f' röst rader {os.path.relpath(rj, avs)}: ' + '; '.join(f2) + (f'  (över raden, info: {" ".join(over)})' if over else ''))
            mapp = rostmapp(rj)
            filer = [(r[0], f) for r in json.load(open(rj)).get('ROST') or [] if mapp and os.path.exists(f := os.path.join(mapp, r[0] + '.m4a'))]
            print(f' röst filer {os.path.relpath(rj, avs)}: ' + '; '.join(rost_filer(filer, manus_texter(avs))))
    if film:
        b = boil_film(film); med = float(np.median(b)) if b.size else 0
        if not b.size: print(' boil film: (mäts bara i 30 fps, inte --snabb)')
        else: print(f' boil film (median {med:.1f} px/s, gräns {BOIL_FILM}): ' + ('FÖR STARK I HELA FILMEN ' if med > BOIL_FILM else '')
              + ' '.join(f'{s}-{e + 1}s({m:.0f})' for s, e, m in boil_spann(b)))
        kl = klipp(film)
        print(f' röst tvärt vid klipp ({len(kl)} klipp): ' + ' '.join(f'{t:.2f}s' for t in tvara_slut(film) if any(abs(t - k) < 0.2 for k in kl)))


if __name__ == '__main__':
    main(sys.argv[1:])
