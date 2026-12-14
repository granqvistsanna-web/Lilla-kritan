#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10,<3.13"
# dependencies = ["torch", "torchaudio", "transformers", "phonemizer", "espeakng-loader", "numpy", "scipy", "huggingface_hub", "praat-parselmouth"]
# ///
"""Granskar tyskt tal (och polskt, --sprak pl): fel uttal, fel betoning och klippta ord. Det som whisper missar, för den gissar hela ord.

  uv run verktyg/qa-uttal.py avsnitt/064-vintern-i-boken                 alla repliker i de/rost.txt
  uv run verktyg/qa-uttal.py avsnitt/064-vintern-i-boken film/NNN-de.mp4  samma, och att varje replik hörs hel i filmen
  uv run verktyg/qa-uttal.py lista.tsv                                    "ljudfil<tab>text" per rad (prov, enstaka filer)
  --sprak pl: polska, pl/rost.txt och <mapp>-pl/. Uttal och betoning ur espeak, ingen ordbok (betoningen ligger nästan alltid på näst sista stavelsen)
  --ut FIL.html (annars <avsnitt>/de/granskning.html)   --json FIL (råvärden)

 uttal    wav2vec2 som skriver ljud (fonem), inte ord. Varje väntat ljud får ett värde: hur mycket sämre det passar än det ljud som hördes.
 betoning ljudstyrka och tonhöjd i den vokal som ska vara betonad, mot ordets andra fulla vokaler.
 klipp    filen börjar eller slutar mitt i ett ljud, hack i vågen, tystnad inne i ett ord, ord som fattas i filmen.
 ord      whisper mot manus.
Rätt uttal och betoning: tyska Wiktionary, sparat i verktyg/uttal-de.json (går att rätta för hand). Ord som saknas där kollas
bara med espeak, utan betoning, och listas i rapporten. Gränser och prov: .claude/skills/tysk-ljudkoll/SKILL.md.
"""
import difflib, html, json, os, re, subprocess, sys, tempfile, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np

REPO = Path(__file__).resolve().parent.parent
ORDBOK = REPO / 'verktyg/uttal-de.json'
MODELL = 'facebook/wav2vec2-xlsr-53-espeak-cv-ft'
UTTAL_FEL, UTTAL_KOLLA = -5.0, -2.5     # ljudets värde (0 = hördes som väntat)
BET_KOLLA = -2.2                        # betonad vokal minus starkaste andra, dB + 0,35 · halvtoner. Under det jämförs repliken med Macens tyska röster
BET_MARG, BET_FEL = 1.0, 3.0            # så mycket under den lägsta av dem: lyssna, troligt fel
START, SLUT = -35, -45                  # dB under talet: rena filer börjar under −40 och slutar under −60
HACK = 14                               # hack i vågen: gånger över det vanliga
HAL = 0.10                              # s tystnad inne i ett ord (en vanlig p/t/k-paus är kortare)
SR = 16000
SPRAK = sys.argv[sys.argv.index('--sprak') + 1] if '--sprak' in sys.argv else 'de'

def ljud(f, sr=SR):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True)
    if r.returncode or not r.stdout: sys.exit(f'Går inte att läsa {f}: {r.stderr.decode()[:200]}')
    return np.frombuffer(r.stdout, np.float32)

# ---------- rätt uttal ----------
# IPA i Wiktionary -> modellens ljud. Första är målet, resten är också rätt (dialektfria varianter och det modellen brukar skriva).
LJUD = {
    'aɪ̯': 'aɪ', 'aʊ̯': 'aʊ', 'ɔɪ̯': 'ɔø oɪ', 'ɔʏ̯': 'ɔø oɪ', 't͡s': 'ts', 't͡ʃ': 'tʃ ʃ', 'p͡f': 'p f', 'd͡ʒ': 'dʒ',
    'aː': 'ɑː a aː ɑ', 'a': 'a ɑː ɑ ɐ', 'ɛː': 'ɛː eː ɛ e', 'ɛ': 'ɛ æ', 'eː': 'eː e', 'e': 'eː e ɛ', 'iː': 'iː i', 'i': 'iː i ɪ', 'ɪ': 'ɪ i',
    'oː': 'oː o', 'o': 'oː o ɔ', 'ɔ': 'ɔ o', 'uː': 'uː u', 'u': 'uː u ʊ', 'ʊ': 'ʊ u', 'yː': 'yː y', 'y': 'y yː', 'ʏ': 'y yː', 'øː': 'øː ø', 'ø': 'ø øː',
    'œ': 'œ ø øː', 'ə': 'ə ɛ ɜ ɪ e n m l ŋ', 'ɐ̯': 'ɾ ɜ ɐ r a ɑː ə', 'ɐ': 'ɜ ɐ a ə ɾ', 'l̩': 'l ə', 'n̩': 'n m ŋ ə', 'm̩': 'm n', 'ŋ̍': 'ŋ n', 'ʁ': 'ɾ r ɐ ɜ x', 'ʀ': 'ɾ r', 'r': 'ɾ r ɐ ɜ',
    'ç': 'ç ʃ', 'x': 'x χ', 'χ': 'x', 'ʃ': 'ʃ', 'ʒ': 'ʒ ʃ', 'z': 'z s', 's': 's z', 'ŋ': 'ŋ n', 'ɡ': 'ɡ k', 'g': 'ɡ k', 'k': 'k ɡ', 'b': 'b p', 'p': 'p b', 'd': 'd t', 't': 't d',
    'v': 'v', 'f': 'f', 'h': 'h', 'j': 'j', 'l': 'l', 'm': 'm n', 'n': 'n m ŋ'}
FULL = set('a ɑ ɑː aː aɪ aʊ ɔø ɔ oː o ɛ ɛː eː e ɪ iː i ʊ uː u yː y øː œ ø'.split())
# polska: espeaks ljud -> det som också är rätt (det modellen brukar skriva). Övriga ljud ur LJUD
PL = {k: set(v.split()) for k, v in {'ɨ': 'ɨ ɪ i y ə e', 'ɛ': 'ɛ e æ', 'ɔ': 'ɔ o', 'a': 'a ɑ ɐ ʌ', 'i': 'i iː ɪ j', 'u': 'u uː ʊ', 'r': 'r ɾ', 'v': 'v f', 'ʂ': 'ʂ ʃ s', 'ʐ': 'ʐ ʒ z ʃ ʂ',
    'ɕ': 'ɕ ʃ s', 'ʑ': 'ʑ ʒ z', 'tɕ': 'tɕ tʃ ts ɕ', 'ts.': 'ts. tʃ ts', 'x': 'x h χ', 'ɲ': 'ɲ n j', 'w': 'w ʊ u', 'l': 'l', 'dʑ': 'dʑ dʒ dz ʑ', 'tʃ': 'tʃ ts tɕ ʃ', 'ɔ̃': 'ɔ̃ ɔ o oʊ', 'ɛ̃': 'ɛ̃ ɛ e', 'c': 'c k', 'ɟ': 'ɟ ɡ'}.items()}
if SPRAK == 'pl': FULL |= set('ɨ i u'.split())
DEL = re.compile('|'.join(sorted(map(re.escape, LJUD), key=len, reverse=True)))

def ipa_ljud(ipa):
    """[(mål, {också rätt}, betonad vokal)]"""
    ut, bet = [], False
    for bit in re.split('(ˈ)', ipa):
        if bit == 'ˈ': bet = True; continue
        for m in DEL.finditer(bit):
            if m[0] == 'p͡f': ut += [('p', {'p', 'b', 'pf'}, False), ('f', {'f', 'pf'}, False)]; continue   # modellen skriver p och f var för sig
            alla = LJUD[m[0]].split(); full = alla[0] in FULL and m[0] not in ('ɐ̯', 'ɐ', 'ə')
            ut.append((alla[0], set(alla), full and bet))
            if full: bet = False
    return ut

def ordbok(ord_):
    """Slår upp nya ord i tyska Wiktionary (50 per fråga) och sparar dem. Ett ord utan träff sparas som tomt, så att det inte frågas igen."""
    bok = json.loads(ORDBOK.read_text()) if ORDBOK.exists() else {}
    nya = sorted({v for w in ord_ if w not in bok for v in (w, w.lower())})
    sidor = {}
    for i in range(0, len(nya), 50):
        u = 'https://de.wiktionary.org/w/api.php?' + urllib.parse.urlencode(dict(action='query', prop='revisions', rvprop='content', rvslots='main', format='json', titles='|'.join(nya[i:i + 50])))
        try: d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'pronunciation-check/1.0'}), timeout=30))
        except OSError as e: print(f'Wiktionary svarar inte ({e}): nya ord kollas utan betoning', file=sys.stderr); return bok
        for p in d['query']['pages'].values():
            t = p['revisions'][0]['slots']['main']['*'] if 'revisions' in p else ''
            t = re.split(r'\(\{\{Sprache\|', t[t.find('{{Sprache|Deutsch}}') + 5:])[0] if '{{Sprache|Deutsch}}' in t else ''
            rad = re.search(r'\{\{IPA\}\}(.*)', t); fil = re.search(r'\{\{Audio\|([^}|]+)', t)
            ipa = [x.strip() for x in re.findall(r'\{\{Lautschrift\|([^}|]+)', rad[1])] if rad else []
            ipa = [x for x in ipa if not re.search(r'^-|-$|…', x) and difflib.SequenceMatcher(None, x, ipa[0]).ratio() >= .5]   # raden kan också ha böjningar (du: dein, dir)
            sidor[p['title']] = (ipa, fil[1].strip() if fil else '')
        time.sleep(1)
    tom = ([], '')
    for w in ord_:
        if w in bok: continue
        # ponytail: först i en mening kan "Die" vara "die", så båda sidornas uttal gäller. "Weg" godtar då också "weg".
        (ipa, fil), (i2, f2) = sidor.get(w, tom), sidor.get(w.lower(), tom); ipa = list(dict.fromkeys(ipa + i2)); fil = (f2 or fil) if i2 else fil
        bok[w] = {'ipa': ipa, 'ljud': fil}
    ORDBOK.write_text(json.dumps(dict(sorted(bok.items())), ensure_ascii=False, indent=0) + '\n')
    return bok

ORD = re.compile(r'[^\W\d_]+')
LATE = re.compile(r'^(h+m+|m+h?|b+r+|o+h+|p?sch+t?|grr+|uaa+h|a+h+|mjam)$', re.I)   # läten, inga ord

class Lyssnare:
    def __init__(s):
        import espeakng_loader, torch, torchaudio
        from huggingface_hub import hf_hub_download
        from phonemizer.backend import EspeakBackend
        from phonemizer.backend.espeak.wrapper import EspeakWrapper
        from transformers import Wav2Vec2FeatureExtractor, Wav2Vec2ForCTC
        EspeakWrapper.set_library(espeakng_loader.get_library_path()); os.environ['ESPEAK_DATA_PATH'] = espeakng_loader.get_data_path()
        s.t, s.ta = torch, torchaudio
        s.voc = json.load(open(hf_hub_download(MODELL, 'vocab.json'))); s.inv = {v: k for k, v in s.voc.items()}; s.tom = s.voc['<pad>']
        s.fe = Wav2Vec2FeatureExtractor.from_pretrained(MODELL); s.m = Wav2Vec2ForCTC.from_pretrained(MODELL).eval()
        s.esp = EspeakBackend(SPRAK, with_stress=SPRAK == 'pl')

    def espeak(s, w):
        from phonemizer.separator import Separator
        ut = []
        for p in s.esp.phonemize([w], separator=Separator(phone=' ', word='|'))[0].replace('|', ' ').split():
            if SPRAK == 'pl':
                bet = 'ˈ' in p; p = p.strip('ˈˌ')
                if p in s.voc: ut.append((p, PL.get(p) or PL.get(p.strip('ʲ')) or {z for v in LJUD.values() if v.split()[0] == p.strip('ʲ') for z in v.split()} | {p}, bet))
                else: print(f'okänt ljud {p} i {w}', file=sys.stderr)
                continue
            if p in s.voc: ut.append((p, {p} | {z for v in LJUD.values() if p in v.split()[:3] for z in v.split()}, False))
        return ut

    def linje(s, x, ordlista):
        """ordlista: [(ord, [(mål, rätt, bet)])] -> ett dict per ljud med tid och värde."""
        ids, meta = [], []
        for i, (_, p) in enumerate(ordlista):
            for mal, ratt, bet in p: ids.append(s.voc[mal]); meta.append((i, mal, ratt, bet))
        with s.t.no_grad(): lp = s.m(**s.fe(x, sampling_rate=SR, return_tensors='pt')).logits.log_softmax(-1)
        if not ids or lp.shape[1] < 2 * len(ids): return []
        a, _ = s.ta.functional.forced_align(lp, s.t.tensor([ids]), blank=s.tom)
        sp = s.ta.functional.merge_tokens(a[0], s.t.zeros(a.shape[1]), blank=s.tom); lp = lp[0]; ut = []
        for k, (seg, (i, mal, ratt, bet)) in enumerate(zip(sp, meta)):
            # en ruta extra åt båda håll, men inte in i grannljudet
            a0 = max(seg.start - 1, sp[k - 1].end if k else 0); b0 = min(seg.end + 1, sp[k + 1].start if k + 1 < len(sp) else lp.shape[0])
            q = lp[min(a0, seg.start):max(b0, seg.end)].clone(); r = q[:, [s.voc[z] for z in ratt if z in s.voc]].max()
            q[:, [s.tom] + [v for z, v in s.voc.items() if z.startswith('<')]] = -99
            ut.append(dict(ord=i, f=mal, bet=bet, a=seg.start * .02, b=seg.end * .02, v=min(0., float(r - q.max())), hort=s.inv[int(q.max(0).values.argmax())]))
        return ut

# ---------- betoning ----------
def betoning(x, U, i, slut):
    """Betonad vokal minus starkaste andra fulla vokal i ord i. None om ordet inte har något att jämföra."""
    import parselmouth
    I = [k for k, u in enumerate(U) if u['ord'] == i and u['f'] in FULL]
    if len(I) < 2 or sum(U[k]['bet'] for k in I) != 1: return None
    snd = parselmouth.Sound(x.astype(float), SR); it = snd.to_intensity(100, .005); p = snd.to_pitch(.005, 120, 700); v = []
    for k in I:
        a = U[k]['a']; b = min(U[k + 1]['a'] if k + 1 < len(U) else U[k]['b'] + .15, a + .4, slut); ts = np.arange(a, b, .005)
        e = [z for z in (it.get_value(t) for t in ts) if z == z]; f = [z for z in (p.get_value_at_time(t) for t in ts) if z == z]
        if not e: return None
        v.append((U[k]['bet'], max(e), 12 * np.log2(np.median(f) / 200) if f else None))
    st = [z[2] for z in v if z[2] is not None]; mitt = np.mean(st) if st else 0
    P = [(b, e + .35 * ((h if h is not None else mitt) - mitt)) for b, e, h in v]
    return float(next(q for b, q in P if b) - max(q for b, q in P if not b))

def facit(L, text, W, val, i):
    """Samma mått för ord i när Macens tyska röster läser samma replik. Tonen faller i slutet av en mening, så ord med sen betoning
    (Leopard, Marienkäfer) mäter lågt även när de är rätt (2026-12-13: nio av nio rätta röster låg på -7 till +1 för Marienkäfer)."""
    ut = []
    for v in re.findall(rf'^(.+?) +{SPRAK}_', subprocess.run(['say', '-v', '?'], capture_output=True, text=True).stdout, re.M):
        with tempfile.NamedTemporaryFile(suffix='.wav') as w:
            subprocess.run(['say', '-v', v, '-o', w.name, '--data-format=LEI16@24000', text], check=True); x = ljud(w.name)
        b = betoning(x, L.linje(x, [(o, q[0]) for o, q in zip(W, val)]), i, len(x) / SR)
        if b is not None: ut.append(b)
    return ut

# ---------- klipp ----------
def hack(x):
    """Ställen där vågen hoppar: ett klipp utan övergång. Skillnaden i andra derivatan mot omgivningen (44,1 kHz)."""
    d = np.abs(np.diff(x, 2)); n = 441; ut = []
    if len(d) < 5 * n: return ut
    for i in range(0, len(d) - n, n // 2):
        j = i + int(d[i:i + n].argmax()); om = np.r_[d[max(0, j - n):max(0, j - 12)], d[j + 12:j + n]]
        if len(om) < n: continue
        k = d[j] / (np.percentile(om, 95) + 1e-4)
        if d[j] < .01 * abs(x).max(): continue               # brus i tystnaden före och efter talet
        if k > HACK / 2 and (not ut or j / 44100 - ut[-1][0] > .02): ut.append((j / 44100, float(k)))
    return ut

def tysta(x, v=80):
    """Tysta partier (> 40 dB under talet) som [(a, b)] i sekunder."""
    db = 10 * np.log10((x[:len(x) // v * v].reshape(-1, v) ** 2).mean(1) + 1e-12); lag = db < np.percentile(db, 90) - 40; ut = []; a = None
    for i, t in enumerate(np.r_[lag, False]):
        if t and a is None: a = i
        if not t and a is not None: ut.append((a * v / SR, i * v / SR)); a = None
    return ut

def i_filmen(film, filer):
    """Letar upp varje replik i filmens ljud. {namn: (tid, [tider i repliken som fattas])}"""
    from scipy.signal import fftconvolve
    F = ljud(film); ut = {}; kv = np.cumsum(np.r_[0, F.astype(float) ** 2])
    for namn, x in filer:
        if len(x) > len(F): continue
        c = fftconvolve(F, x[::-1], 'valid') / np.sqrt((kv[len(x):] - kv[:-len(x)] + 1e-9) * (x.astype(float) ** 2).sum()); p = int(c.argmax())
        if c[p] < .25: ut[namn] = None; continue
        v = SR // 20; y = F[p:p + len(x)]; niva = np.percentile([(x[k:k + v] ** 2).mean() for k in range(0, len(x) - v, v)], 80); g = float((x * y).sum() / (x * x).sum()); bort = []
        for k in range(0, len(x) - v + 1, v):                  # 50 ms åt gången: hur stor del av repliken finns kvar i filmen
            q = x[k:k + v]; e = (q * q).sum()
            if e / v > niva * .05 and (q * y[k:k + v]).sum() / e < .35 * g: bort.append(round(k / SR, 2))
        ut[namn] = (p / SR, bort)
    return ut

# ---------- whisper ----------
def whisper(f):
    with tempfile.NamedTemporaryFile(suffix='.wav') as w:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-ac', '1', '-ar', str(SR), w.name], check=True)
        r = subprocess.run(['whisper-cli', '-m', os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin'), '-l', SPRAK, '-nt', '-np', '-t', '2', '-f', w.name], capture_output=True, text=True)
    if r.returncode: sys.exit('whisper-cli: ' + r.stderr[-200:])
    return ' '.join(r.stdout.split())

def granska(rader, film=None):
    """rader: [(namn, fil, text)]. Ger en lista med dict(namn, fil, text, fynd=[(grad, art, ord, beskrivning)])."""
    bok = ordbok(sorted({w for *_, t in rader for w in ORD.findall(t) if not LATE.match(w)})) if SPRAK == 'de' else {}; L = Lyssnare(); ut = []
    with ThreadPoolExecutor(4) as ex: hort = list(ex.map(whisper, [f for _, f, _ in rader]))
    ljuden = [ljud(f) for _, f, _ in rader]; plats = i_filmen(film, [(r[0], x) for r, x in zip(rader, ljuden)]) if film else {}
    for (namn, fil, text), x, h in zip(rader, ljuden, hort):
        fynd, ra = [], []; W = [w for w in ORD.findall(text) if not LATE.match(w)]; slut = len(x) / SR
        val = [[ipa_ljud(i) for i in bok.get(w, {}).get('ipa', [])] or [L.espeak(w)] for w in W]
        U = L.linje(x, [(w, v[0]) for w, v in zip(W, val)])
        if any(len(v) > 1 for v in val) and U:                 # flera rätta uttal: ta det som passar bäst, ord för ord
            for i, v in enumerate(val):
                if len(v) < 2: continue
                def varde(p):
                    Z = L.linje(x, [(w, p if k == i else q[0]) for k, (w, q) in enumerate(zip(W, val))]); b = betoning(x, Z, i, slut)
                    return min([z['v'] for z in Z if z['ord'] == i] or [-99]) + min(0, b or 0)
                val[i] = [max(v, key=varde)]
            U = L.linje(x, [(w, v[0]) for w, v in zip(W, val)])
        if not U and W: fynd.append(('fel', 'klipp', '', 'för kort för texten: något fattas'))
        for i, w in enumerate(W):
            mina = [u for u in U if u['ord'] == i]
            for u in mina:
                if u['v'] < UTTAL_KOLLA: fynd.append(('fel' if u['v'] < UTTAL_FEL else 'kolla', 'uttal', w, f"[{u['f']}] låter som [{u['hort']}] ({u['v']:.1f})"))
            b = betoning(x, U, i, slut) if mina and not re.search(re.escape(w) + r'\?', text) else None   # sist i en fråga går tonen upp av sig själv
            if b is not None:
                ra.append((w, round(b, 1)))
                if b < BET_KOLLA and (ref := facit(L, text, W, val, i)) and b < min(ref) - BET_MARG:
                    fynd.append(('fel' if b < min(ref) - BET_FEL and len(ref) > 1 else 'kolla', 'betoning', w, f'{b:.1f}, {"tyska röster" if SPRAK == "de" else "Macens röst"} {min(ref):.1f} till {max(ref):.1f}'))
            for a, c in tysta(x):
                if mina and a > mina[0]['a'] + .03 and c < mina[-1]['a'] and c - a > HAL: fynd.append(('fel', 'klipp', w, f'{c - a:.2f} s tystnad mitt i ordet'))
        db = 10 * np.log10((x[:len(x) // 80 * 80].reshape(-1, 80) ** 2).mean(1) + 1e-12); db -= np.percentile(db, 90)
        if db[:2].max() > START: fynd.append(('fel', 'klipp', W[0] if W else '', f'börjar mitt i ljudet ({db[:2].max():.0f} dB)'))
        if db[-4:].max() > SLUT: fynd.append(('fel' if db[-4:].max() > -30 else 'kolla', 'klipp', W[-1] if W else '', f'slutet är avklippt ({db[-4:].max():.0f} dB)'))
        hk = hack(ljud(fil, 44100))
        for t, k in hk:
            if k > HACK and (SPRAK == 'de' or t > .06): w = next((W[u['ord']] for u in U if u['a'] - .04 <= t <= u['b'] + .06), ''); fynd.append(('fel', 'klipp', w, f'hack vid {t:.2f} s ({k:.0f})'))
        n = lambda t: [w.lower() for w in ORD.findall(t) if not LATE.match(w)]
        if difflib.SequenceMatcher(None, ''.join(n(text)), ''.join(n(h))).ratio() < .85: fynd.append(('kolla', 'ord', '', f'whisper hör: {h}'))
        if film:
            p = plats.get(namn)
            if p is None: fynd.append(('kolla', 'film', '', 'hittas inte i filmen (struken eller ny tagning?)'))
            elif p[1]: fynd.append(('fel', 'film', next((W[u['ord']] for u in U if u['a'] <= p[1][0] + .05 <= u['b'] + .1), ''), f'hörs inte hel i filmen: {len(p[1]) * 50} ms fattas från {p[0] + p[1][0]:.1f} s'))
        ut.append(dict(namn=namn, fil=str(fil), text=text, fynd=fynd, tid=(plats.get(namn) or [None])[0], bet=ra, hack=max([k for _, k in hk] or [0]), varsta=min([u['v'] for u in U] or [0]),
                       okanda=[w for w in W if SPRAK == 'de' and not bok.get(w, {}).get('ipa')]))
    return ut, bok

# ---------- rapport ----------
def stavelser(ipa):
    """leoˈpaʁt -> leo<b>paʁt</b>: den betonade stavelsen i fetstil."""
    a, _, b = ipa.partition('ˈ'); m = re.match(r"([^ˌ.ˈ]*)(.*)", b)
    return html.escape(a) + '<b>' + html.escape(m[1]) + '</b>' + html.escape(m[2]) if b else html.escape(ipa)

SV = dict(uttal='Uttal', betoning='Betoning', klipp='Klippt', ord='Fel ord', film='Klippt i filmen')
def rapport(res, bok, ut, titel):
    ant = lambda g: sum(any(f[0] == g for f in r['fynd']) for r in res); kort = []
    for r in sorted((r for r in res if r['fynd']), key=lambda r: -sum(10 if f[0] == 'fel' else 1 for f in r['fynd'])):
        li = []
        for g, art, w, b in r['fynd']:
            d = bok.get(w, {}); nativ = ''
            if art in ('uttal', 'betoning'):
                if d.get('ljud'): nativ = f'<span class=n>Så ska det låta: <audio controls preload=none src="https://commons.wikimedia.org/wiki/Special:FilePath/{urllib.parse.quote(d["ljud"])}"></audio></span>'
                nativ += f'<code>{" eller ".join(map(stavelser, d["ipa"]))}</code>' if d.get('ipa') else ''
                if art == 'betoning': b = 'fel stavelse verkar betonad'
            li.append(f'<li class={g}><b>{SV[art]}{": " + html.escape(w) if w else ""}</b> {html.escape(b)} {nativ}</li>')
        src = urllib.parse.quote(os.path.relpath(r['fil'], ut.parent)); tid = f' · {int(r["tid"] // 60)}:{r["tid"] % 60:04.1f} i filmen' if r['tid'] is not None else ''
        kort.append(f'<section><h2>{html.escape(r["text"])}</h2><p>{html.escape(r["namn"])}{tid}</p><audio controls preload=none src="{src}"></audio><ul>{"".join(li)}</ul></section>')
    okanda = sorted({w for r in res for w in r['okanda']})
    ut.write_text(f'''<!doctype html><html lang=sv><meta charset=utf-8><meta name=viewport content="width=device-width"><title>{html.escape(titel)}</title>
<style>body{{font:17px/1.5 system-ui;max-width:760px;margin:40px auto;padding:0 20px;color:#222;background:#faf8f4}}section{{background:#fff;border-radius:14px;padding:18px 22px;margin:16px 0}}
h2{{margin:0;font-size:21px}}p{{margin:2px 0 10px;color:#666}}ul{{list-style:none;padding:0;margin:12px 0 0}}li{{padding:8px 12px;margin:6px 0;border-left:4px solid #d9a400;background:#fdf8e6}}li.fel{{border-color:#c8321f;background:#fdeeeb}}
audio{{height:34px;vertical-align:middle}}.n{{display:block;margin-top:6px}}code b{{color:#c8321f}}</style>
<h1>{html.escape(titel)}</h1><p>{len(res)} repliker: {ant("fel")} troliga fel (rött), {ant("kolla")} att lyssna på (gult). Lyssna på repliken och sedan på ordet under. Låter betoningen lika är repliken bra.</p>
{"".join(kort) or "<p>Inget att anmärka på.</p>"}<p>Ord som inte finns i ordboken (betoningen är inte kollad): {html.escape(", ".join(okanda)) or "inga"}.</p></html>''')

def main(a):
    opt = lambda k: a[a.index(k) + 1] if k in a else None
    fria = [x for i, x in enumerate(a) if not x.startswith('--') and (i == 0 or not a[i - 1].startswith('--'))]
    if not fria: return print(__doc__)
    kalla = Path(fria[0]); film = fria[1] if len(fria) > 1 else None
    if kalla.is_dir():
        namn = re.sub(r'^\d+-', '', kalla.resolve().name); mapp = REPO / f'assets/ljud/roster/{namn}-{SPRAK}'; rader = []
        for l in (kalla / SPRAK / 'rost.txt').read_text().splitlines():
            if l.strip(): n, t = re.match(r'\s*(\S+)\s+(.+)', l).groups(); rader.append((n, mapp / f'{n}.m4a', re.sub(r'\[[^\]]*\]\s*', '', t)))
        saknas = [n for n, f, _ in rader if not f.exists()]
        if saknas: print('SAKNAR LJUDFIL:', ', '.join(saknas))
        rader = [r for r in rader if r[1].exists()]; ut = Path(opt('--ut') or kalla / SPRAK / 'granskning.html')
        if film and not Path(film).exists(): film = str(kalla / film)
    else:
        rader = [(Path(f).stem, Path(f), t) for f, t in (l.split('\t') for l in kalla.read_text().splitlines() if l.strip())]; ut = Path(opt('--ut') or kalla.with_suffix('.html'))
    if not rader: sys.exit('Inga repliker att granska.')
    res, bok = granska(rader, film); rapport(res, bok, ut.resolve(), f'{dict(de="Tysk", pl="Polsk")[SPRAK]} ljudkoll: {kalla.resolve().stem}')
    for r in res:
        for g, art, w, b in r['fynd']: print(f"{g.upper():5} {art:8} {r['namn']:32} {w:16} {b}   | {r['text']}")
    print(f"{len(res)} repliker, {sum(any(f[0] == 'fel' for f in r['fynd']) for r in res)} med troliga fel. Rapport: {ut}")
    if opt('--json'): Path(opt('--json')).write_text(json.dumps(res, ensure_ascii=False))

if __name__ == '__main__': main(sys.argv[1:])
