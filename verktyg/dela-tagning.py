#!/usr/bin/env python3
"""Delar en ElevenLabs-tagning med många repliker i en fil per replik.

  python3 verktyg/dela-tagning.py <tagning.mp3> <lista.txt> [utmapp]

lista.txt: en rad per replik i samma ordning som i tagningen, "filnamn  [tagg] Text"
(samma format som kodblocken i manus.md). Raderna utan text hoppas över.
Utmapp är assets/ljud/roster/tittut om inget annat anges. Engelska tagningar: SPRAK=en python3 verktyg/dela-tagning.py … Befintliga filer skrivs inte över.
Kräver ffmpeg och whisper-cli med modellen nedan. Skriver ut vad varje fil säger och kör QA:s koll av röstfilerna (börjar/slutar mitt i ett ord).
"""
import re, subprocess, sys, tempfile, os, difflib

MODELL = os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin')
SPRAK = os.environ.get('SPRAK', 'sv')   # whispers språk
bokst = lambda s: ''.join(c for c in s.lower() if c.isalpha())

def whisper(wav, ord_for_ord):
    ut = subprocess.run(['whisper-cli', '-m', MODELL, '-l', SPRAK, '-f', wav] + (['-ml', '1', '-sow'] if ord_for_ord else ['-nt']),
                        capture_output=True, text=True).stdout
    if not ord_for_ord: return ut.replace('\n', ' ').strip()
    t = lambda s: sum(float(x) * m for x, m in zip(s.split(':'), (3600, 60, 1)))
    return [(t(a), t(b), w) for a, b, w in re.findall(r'\[(\S+) --> (\S+)\][ \t]*(.*)', ut) if bokst(w)]

def main(tagning, lista, utmapp='assets/ljud/roster/tittut'):
    rader = [m.groups() for m in (re.match(r'\s*(\S+)\s+(?:\[[^\]]*\]\s*)?(.+)', r) for r in open(lista)) if m]
    tmp = tempfile.mkdtemp(); wav = f'{tmp}/t.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tagning, '-ar', '16000', '-ac', '1', wav], check=True)
    ord_ = whisper(wav, True)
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
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', fil, '-ar', '16000', '-ac', '1', wav], check=True)
        print(f'{namn:18} {b - a:4.1f} s  manus: {text:32} hörs: {whisper(wav, False)}')
    # samma koll som QA (qa-scen.py, "röst filer"): filer som börjar eller slutar mitt i ett ord
    import importlib.util as u
    sp = u.spec_from_file_location('qa', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'qa-scen.py'))
    qa = u.module_from_spec(sp); sp.loader.exec_module(qa)
    fel = qa.rost_filer([(n, f'{utmapp}/{n}.m4a') for n, _ in rader], {n: [t] for n, t in rader})
    print('KONTROLLERA (lyssna, dela om):\n  ' + '\n  '.join(fel) if fel else 'Inga filer börjar eller slutar mitt i ett ord.')

if __name__ == '__main__':
    main(*sys.argv[1:])
