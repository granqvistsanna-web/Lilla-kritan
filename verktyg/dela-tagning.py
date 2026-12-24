#!/usr/bin/env python3
"""Delar en ElevenLabs-tagning med många repliker i en fil per replik.

  python3 verktyg/dela-tagning.py <tagning.mp3> <lista.txt> [utmapp]

lista.txt: en rad per replik i samma ordning som i tagningen, "filnamn  [tagg] Text"
(samma format som kodblocken i manus.md). Raderna utan text hoppas över.
Utmapp är assets/ljud/roster/tittut om inget annat anges. Engelska tagningar: SPRAK=en python3 verktyg/dela-tagning.py … Befintliga filer skrivs inte över.
Kräver ffmpeg och whisper-cli med modellen nedan. Skriver ut vad varje fil säger, jämför varje fil med sin manusrad (ord som saknas eller
hör till raden bredvid) och kör QA:s koll av röstfilerna (börjar/slutar mitt i ett ord).

  SPRAK=pl python3 verktyg/dela-tagning.py --kolla <lista.txt> <mapp>     bara jämförelsen, på filer som redan finns
"""
import re, subprocess, sys, tempfile, os, difflib

MODELL = os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin')
SPRAK = os.environ.get('SPRAK', 'sv')   # whispers språk
bokst = lambda s: ''.join(c for c in s.lower() if c.isalpha())

def ordtider(wav):
    ut = subprocess.run(['whisper-cli', '-m', MODELL, '-l', SPRAK, '-f', wav, '-ml', '1', '-sow'], capture_output=True, text=True).stdout
    t = lambda s: sum(float(x) * m for x, m in zip(s.split(':'), (3600, 60, 1)))
    return [(t(a), t(b), w) for a, b, w in re.findall(r'\[(\S+) --> (\S+)\][ \t]*(.*)', ut) if bokst(w)]

def hor_alla(filer):
    """Vad whisper hör i varje fil. En körning för alla, så att modellen bara laddas en gång."""
    if not filer: return []
    tmp = tempfile.mkdtemp(); wavar = [f'{tmp}/{k}.wav' for k in range(len(filer))]
    for f, w in zip(filer, wavar):   # 0,6 s tystnad efter: annars tappar whisper ord i korta filer
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f, '-af', 'apad=pad_dur=0.6', '-ar', '16000', '-ac', '1', w], check=True)
    subprocess.run(['whisper-cli', '-m', MODELL, '-l', SPRAK, '-nt', '-otxt'] + [z for w in wavar for z in ('-f', w)], capture_output=True, check=True)
    return [' '.join(open(w + '.txt').read().split()) for w in wavar]

# whisper skriver "2." för "zwei"
TAL = dict(zip(map(str, range(1, 11)), {'sv': 'ett två tre fyra fem sex sju åtta nio tio', 'en': 'one two three four five six seven eight nine ten',
      'de': 'eins zwei drei vier fünf sechs sieben acht neun zehn', 'pl': 'jeden dwa trzy cztery pięć sześć siedem osiem dziewięć dziesięć'}.get(SPRAK, '').split()))

def ordlista(s):   # orden utan läten som "mmm", "hm" och "brr" (ingen vokal), som whisper sällan hör
    alla = [bokst(w) for w in re.sub(r'\d+', lambda t: TAL.get(t[0], t[0]), s).split() if bokst(w)]
    return [w for w in alla if re.search('[aeiouyåäöüóąęæøéèà]', w)] or alla

# suckar och skratt ur taggarna ([happy sigh]) hör whisper som "Ach". Räknas bara om de står i manus, annars flyttas snittet till efter sucken
LATEN = set('ach ah åh aha oh och uff aj ai ay ha haha hihi'.split())
enkel = lambda w: re.sub(r'(.)\1+', r'\1', w)   # "ahh" = "ah"
def horda(manus, hort):
    m = ordlista(manus)   # "Ha, ha!" i manus = "Haha" som det hörs
    return [w for w in ordlista(hort) if enkel(w) not in LATEN or enkel(w) in map(enkel, m) or ''.join(m).startswith(w)]

def skiljer(manus, hort, laten=False):
    """Antal bokstäver som skiljer manus från det som hörs. laten: räkna även "hm" och suckar."""
    m, h = (bokst(manus), bokst(hort)) if laten else (''.join(ordlista(manus)), ''.join(horda(manus, hort)))
    return len(m) + len(h) - 2 * sum(b.size for b in difflib.SequenceMatcher(None, m, h, autojunk=False).get_matching_blocks())

def jamfor(rader, hort):
    """Rader där filen inte säger sin egen manusrad: ett ord saknas först eller sist, eller hör till raden bredvid."""
    lik = lambda a, b: difflib.SequenceMatcher(None, a, b).ratio()
    finns = lambda w, ord_: any(lik(w, x) >= .7 for x in ord_)
    manus = [ordlista(t) for _, t in rader]; ut = []
    for i, ((namn, text), h) in enumerate(zip(rader, hort)):
        m, o = manus[i], horda(text, h); fel = []
        if not o: fel.append('inget hörs')
        else:
            M, O = ''.join(m), ''.join(o)
            if max(lik(m[0], w) for w in o[:2]) < .65 and lik(M[:5], O[:5]) < .6: fel.append(f'"{m[0]}" saknas först')
            if max(lik(m[-1], w) for w in o[-2:]) < .65 and lik(M[-5:], O[-5:]) < .6: fel.append(f'"{m[-1]}" saknas sist')
            if abs(len(M) - len(O)) >= 3 and lik(M, O) < .96: fel.append('för mycket' if len(O) > len(M) else 'för lite')
            if i + 1 < len(rader) and finns(o[-1], manus[i + 1][:2]) and not finns(o[-1], m): fel.append(f'slutar med "{o[-1]}" ur nästa rad')
            if i and finns(o[0], manus[i - 1][-2:]) and not finns(o[0], m): fel.append(f'börjar med "{o[0]}" ur raden före')
        if fel: ut.append(f'{namn}: {", ".join(fel)} | manus: {text} | hörs: {h}')
    return ut

def las(lista):
    return [m.groups() for m in (re.match(r'\s*(\S+)\s+(?:\[[^\]]*\]\s*)*(.+)', r) for r in open(lista)) if m]

def kolla(lista, mapp):
    rader = [(n, t) for n, t in las(lista) if os.path.exists(f'{mapp}/{n}.m4a')]
    fel = jamfor(rader, hor_alla([f'{mapp}/{n}.m4a' for n, _ in rader]))
    print(f'{mapp}: {len(rader)} filer, {len(fel)} att lyssna på' + ''.join('\n  ' + f for f in fel))

def main(tagning, lista, utmapp='assets/ljud/roster/tittut'):
    rader = las(lista)
    tmp = tempfile.mkdtemp(); wav = f'{tmp}/t.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tagning, '-ar', '16000', '-ac', '1', wav], check=True)
    ord_ = ordtider(wav)
    tyst = subprocess.run(['ffmpeg', '-i', wav, '-af', 'silencedetect=noise=-30dB:d=0.08', '-f', 'null', '-'], capture_output=True, text=True).stderr
    tyst = list(zip(map(float, re.findall(r'silence_start: ([\d.]+)', tyst)), map(float, re.findall(r'silence_end: ([\d.]+)', tyst))))
    # snittet läggs i pausens tystaste 20 ms, inte i mitten: en −30 dB-paus kan rymma ett svagt ordslut ("time")
    # eller en suck, som mitten skar av (Sanna 2026-12-04)
    import numpy as np
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    def tystast(a, b, v=320):
        i0, i1 = int(a * 16000), max(int(b * 16000), int(a * 16000) + v)
        e = [(x[i:i + v] ** 2).mean() for i in range(i0, i1 - v + 1, v // 4)] or [0]
        return round((i0 + int(np.argmin(e)) * (v // 4) + v / 2) / 16000, 3)
    slut = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav], capture_output=True, text=True).stdout)
    # gränsen efter varje replik: manusets bokstäver läggs mot det som hördes (difflib), så att ett utelämnat
    # "hihi" eller "shh" bara stör där det sitter
    hort, vem = '', []
    for k, (*_, w) in enumerate(ord_): hort += bokst(w); vem += [k] * len(bokst(w))
    manus = ''.join(bokst(t) for _, t in rader)
    block = difflib.SequenceMatcher(None, manus, hort, autojunk=False).get_matching_blocks()
    def hordPos(p):   # var i det hörda manusets bokstav p hamnar
        a, b, n = max((bl for bl in block if bl.a <= p and bl.size), key=lambda bl: bl.a, default=(0, 0, 1))
        return min(b + min(p - a, n - 1), len(vem) - 1)
    snitt, mal = [0.0], 0
    for _, text in rader[:-1]:
        mal += len(bokst(text))
        i = vem[hordPos(mal - 1)]
        a, b = ord_[i][1], ord_[min(i + 1, len(ord_) - 1)][0]
        # längsta pausen vid gränsen, men bara pauser som slutar efter sista ordets slut: förut kunde pausen FÖRE
        # sista ordet vinna, så att repliken slutade för tidigt och ordet hamnade i början av nästa fil (Sanna 2026-11-25)
        nara = [p for p in tyst if p[1] > a + 0.03 and p[0] < b + 0.05]
        # två repliker i ett andetag: whispers ordtider kan ligga långt fel ("Dwa oczka! I nos …", 064 på polska 2026-12-13).
        # Ingen paus vid gränsen: ta den närmaste inom 0,9 s (vintern på tyska låg 0,84 s fel) i stället för att klippa mitt i talet
        if not nara: nara = sorted((p for p in tyst if p[1] - p[0] > 0.12 and abs(p[0] - a) < 0.9), key=lambda p: abs(p[0] - a))[:1]
        p = max(nara, key=lambda p: p[1] - p[0]) if nara else (a, b)
        snitt.append(tystast(*p))
    snitt.append(slut)
    # whisper tappar ibland ett ord ("Tack!" direkt efter "tack?"), så att två gränser hamnar på samma ställe:
    # lägg då gränsen i den längsta pausen mellan grannarna
    for i in range(1, len(snitt) - 1):
        if snitt[i] < snitt[i - 1] + 0.3:
            lo, hi = snitt[i - 1] + 0.3, snitt[i + 1] - 0.3
            inne = [p for p in tyst if p[0] > lo and p[1] < hi]
            if inne:
                p = max(inne, key=lambda p: p[1] - p[0]); snitt[i] = tystast(*p)
    # whispers ordtider kan ligga 0,3 s fel, så att svarsordet efter en fråga ("… podoba? | Żółty?", "… największa? | Tak") följer med
    # frågan (062 och 068 på polska 2026-12-24). Lyssna därför på delarna: stämmer en del inte med sin rad provas pauserna runt
    # snittet, och snittet flyttas dit där båda sidor stämmer bäst
    def pauser(i):   # de tre längsta pauserna inom 1,2 s från snittet
        nara = [p for p in tyst if p[1] > snitt[i] - 1.2 and p[0] < snitt[i] + 1.2]
        return [tystast(*p) for p in sorted(nara, key=lambda p: p[0] - p[1])[:3]]
    hort = {}   # (start, slut) -> det som hörs, så att samma del aldrig lyssnas på två gånger
    def hor_delar(delar):
        nya = [ab for ab in dict.fromkeys(delar) if ab not in hort]
        for k, (a, b) in enumerate(nya):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '16000', '-ac', '1', '-i', '-', f'{tmp}/del-{k}.wav'],
                           input=x[int(a * 16000):int(b * 16000)].tobytes(), check=True)
        hort.update(zip(nya, hor_alla([f'{tmp}/del-{k}.wav' for k in range(len(nya))])))
        return [hort[ab] for ab in delar]
    for _ in range(4):
        d = [skiljer(t, h) for (_, t), h in zip(rader, hor_delar(list(zip(snitt, snitt[1:]))))]
        prov = [(i, c) for i in range(1, len(rader)) if d[i - 1] + d[i] >= 3
                for c in pauser(i)
                if abs(c - snitt[i]) > 0.1 and snitt[i - 1] + 0.2 < c < snitt[i + 1] - 0.2]
        h = hor_delar([ab for i, c in prov for ab in ((snitt[i - 1], c), (c, snitt[i + 1]))])
        bast = {}
        for k, (i, c) in enumerate(prov):
            n, lika = (skiljer(rader[i - 1][1], h[2 * k], l) + skiljer(rader[i][1], h[2 * k + 1], l) for l in (False, True))
            # lika bra: lätena avgör, så att "Hmm" stannar i "Hmm, vem är det där?"
            if n <= d[i - 1] + d[i] - 3 and (n, lika) < bast.get(i, (999,))[:2]: bast[i] = (n, lika, c)
        flyttade = set()
        for i, (n, _, c) in sorted(bast.items(), key=lambda b: b[1]):   # det säkraste först; grannarna provas om i nästa varv
            if {i - 1, i + 1} & flyttade: continue
            flyttade.add(i)
            print(f'snittet {rader[i - 1][0]} | {rader[i][0]} flyttat {snitt[i]:.2f} → {c:.2f} s ({d[i - 1] + d[i]} → {n} bokstäver fel)')
            snitt[i] = c
        if not bast: break
    os.makedirs(utmapp, exist_ok=True)
    for (namn, text), a, b in zip(rader, snitt, snitt[1:]):
        fil = f'{utmapp}/{namn}.m4a'
        if os.path.exists(fil): print(f'{namn:18} FINNS REDAN, hoppar över'); continue
        # tystnaden trimmas här (−60 dB, 0,05 s kvar före och 0,1 s efter), inte med ffmpeg:s silenceremove: den nollställde
        # ett sampel där trimningen slutade, ett hack 0,05 s in och 0,1 s före slutet i varje fil (qa-uttal, 2026-12-16)
        y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-to', str(b), '-i', tagning, '-ac', '1', '-ar', '44100',
                                          '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
        hors = np.flatnonzero(np.abs(y) > 0.001)
        if len(hors): y = y[max(0, hors[0] - 2205):hors[-1] + 4410].copy()
        n = min(len(y), 882); y[:n] *= np.linspace(0, 1, n)   # tona in 0,02 s
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '44100', '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', '128k', fil],
                       input=y.tobytes(), check=True)
    hort = hor_alla([f'{utmapp}/{n}.m4a' for n, _ in rader])
    for (namn, text), h in zip(rader, hort): print(f'{namn:18} manus: {text:32} hörs: {h}')
    # samma koll som QA (qa-scen.py, "röst filer"): filer som börjar eller slutar mitt i ett ljud. Orden kollas i jamfor, så {} här
    import importlib.util as u
    sp = u.spec_from_file_location('qa', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'qa-scen.py'))
    qa = u.module_from_spec(sp); sp.loader.exec_module(qa)
    fel = qa.rost_filer([(n, f'{utmapp}/{n}.m4a') for n, _ in rader], {}) + jamfor(rader, hort)
    print('KONTROLLERA (lyssna, dela om):\n  ' + '\n  '.join(fel) if fel else 'Alla filer säger sin manusrad, inga börjar eller slutar mitt i ett ord.')

if __name__ == '__main__':
    kolla(*sys.argv[2:]) if sys.argv[1] == '--kolla' else main(*sys.argv[1:])
