# Shorts ur ett färdigt avsnitt, samma recept som 019–021: stående 1080×1920, hela 16:9-bilden i mitten med en suddig, förstorad kopia
# ovanför och under, 0,3 s toning in och ut, −14 LUFS (tvåpass). Undertexterna (SRT) tas ur filmens egen film/avsnitt-NNN.sv.srt,
# så klippen börjar och slutar mellan Malins repliker. Tiderna är filmtid i sekunder.
# Kör (från repots rot): python3 avsnitt/gor-shorts-ur-srt.py 022 [nr …]   → avsnitt/022-*/shorts/NN-namn.mp4 + .srt
# --staende <scen>: bilden i stället renderad stående ur three.js-scenen (?short, 1080×1920, kameran justeras med kamera({ kort }) i scenen),
# ljudet ur filmen som förut → NN-namn-staende.mp4. Bara när filmen börjar med scenen (bilderböckerna, 080, Sanna 2026-12-18: "more vertical, like zoomed in").
import json, re, subprocess, sys, pathlib
AVS = pathlib.Path(__file__).resolve().parent
# avsnitt: [(nr, namn, start, slut)]
SHORTS = {
    '022': [(1, 'en-banan', 46.0, 68.5), (2, 'tittut-var-ar-kaninen', 68.5, 100.0),
            (3, 'var-tog-glaset-vagen', 118.0, 137.9), (4, 'mjolkmustasch', 137.9, 162.0)],
    '023': [(1, 'en-hal-tval', 51.5, 88.0), (2, 'gnugga-gnugga-ren', 88.0, 108.0),
            (3, 'kan-du-hjalpa-bjornen', 108.0, 140.5), (4, 'klapp-klapp-och-handduken', 140.5, 184.0)],
    '024': [(1, 'en-rod-mossa', 43.5, 70.9), (2, 'tittut-var-ar-lammet', 70.9, 92.0),
            (3, 'var-ar-stovlarna', 110.0, 139.0), (4, 'stamp-stamp-stamp', 139.0, 163.5)],
    # Vinterböckerna (Kritans bok med kaninen), 2026-12-09. 072 och 073 fick sin .sv.srt ur rader.mjs, kollad med whisper.
    '064': [(1, 'fryser-du-om-oronen', 56.6, 95.0), (2, 'rulla-rulla-snoboll', 105.6, 138.5),
            (3, 'vem-ar-det-som-piper', 140.4, 164.6), (4, 'snogubben-far-en-nasa', 227.0, 272.6)],
    '066': [(1, 'en-rod-pulka', 21.3, 48.4), (2, 'var-tog-vanten-vagen', 66.4, 100.0),
            (3, 'en-pall-nu-nar-du', 113.6, 156.0), (4, 'varm-choklad', 177.7, 218.5)],
    '072': [(1, 'hur-ska-kaninen-leka-pa-isen', 45.0, 80.0), (2, 'det-gar-fort', 80.0, 103.5),
            (3, 'sma-skridskor', 120.1, 155.1)],
    '073': [(1, 'var-ar-manen', 7.5, 38.4), (2, 'hopp-hopp-blink', 69.9, 97.2),
            (3, 'vems-spar-ar-det', 116.6, 157.5), (4, 'ett-tacke', 190.9, 222.3)],
    # Bondgården i boken 075–080 (bilderböcker), 2026-12-17. 075–077 fick sin .sv.srt ur röstfilerna (korrelerade mot filmens ljud), 078 och 080 hade en.
    # årstidsböckerna (2026-12-29): bara stående, sikten i scenen
    '062': [(1, 'glass-pa-nasan', 71.1, 91.8), (2, 'ett-sandslott', 186.5, 207.3)],
    '063': [(1, 'en-varm-halsduk', 59.4, 92.6), (2, 'hopp-plask', 242.2, 267.7)],
    '065': [(1, 'aggen-ror-sig', 198.6, 225.5), (2, 'fjarilen-pa-huvudet', 167.95, 188.2)],
    '072': [(1, 'kaninen-halkar', 24.1, 45.0), (2, 'rakt-in-i-snon', 76.3, 94.2), (3, 'sma-skridskor', 120.6, 150.1)],
    '067': [(1, 'blas-upp-badbollen', 55.9, 88.2), (2, 'vem-kommer-i-vassen', 101.3, 125.6), (3, 'smultron-pa-stra', 196.3, 222.9)],   # bara stående, sikten i scenen
    '068': [(1, 'kritan-ritar-regn', 102.4, 125.2), (2, 'ett-fro-vaknar', 126.7, 143.2), (3, 'vem-graver', 212.6, 248.3)],   # bara stående, sikten i scenen
    # 069 (2026-12-29): bara stående, sikten i scenen
    '069': [(1, 'applet-pa-huvudet', 69.3, 90.05), (2, 'lovhogen-snarkar', 101.0, 135.4), (3, 'vad-ritar-kritan', 154.3, 174.2)],
    '075': [(1, 'en-rod-lada', 6.5, 30.0), (2, 'vem-sager-mu', 69.64, 91.08), (3, 'vem-sager-noff', 111.93, 133.4)],
    '076': [(1, 'tre-kattungar', 91.68, 126.7), (2, 'vad-ska-hunden-leka-med', 167.1, 193.35)],
    '077': [(1, 'skalen-ar-tom', 23.95, 61.6), (2, 'kon-vill-ata-forst', 73.28, 110.3)],
    '078': [(1, 'dropp-dropp', 25.25, 63.3), (2, 'ett-lov-som-gar', 75.07, 108.8)],
    '080': [(1, 'vattna-vattna', 23.7, 62.3), (2, 'en-bla-och-en-rod-fagel', 64.3, 102.0)],
    # 090 bara i helskärm (--staende boken), 2026-12-25; .sv.srt ur rader.json, korrelerad mot filmens ljud.
    '090': [(1, 'asnan-ater-det-gamla-hoet', 70.1, 92.4)],
    # 093 (--staende garden) och 098 (--staende hagen) bara i helskärm, 2026-12-29; .sv.srt ur rader.json. Kvällsshorts ur 093 börjar när kameran är framme hos djuret.
    '093': [(1, 'god-natt-kon', 42.9, 66.8), (2, 'grisen-som-en-boll', 69.2, 89.6), (3, 'under-honans-vinge', 120.9, 146.8)],
    '098': [(1, 'dra-dra-loss', 56.0, 79.15), (2, 'var-ar-applet', 79.18, 99.05), (3, 'vem-puffar', 16.6, 46.6)],
    # Kritans musik 081–089 (musikvideor), 2026-12-17: en short per sång, vers + refräng (klippt på radens början/slut). .sv.srt = sångtexten, tider ur takt.mjs.
    '081': [(1, 'refrangen', 10.2, 48.8)],
    '082': [(1, 'refrangen', 12.2, 38.9)],
    '083': [(1, 'refrangen', 10.3, 38.9)],
    '084': [(1, 'rakningen', 13.4, 40.3)],
    '085': [(1, 'formerna', 103.2, 129.2)],
    '087': [(1, 'refrangen', 6.83, 33.0)],
    '089': [(1, 'refrangen', 11.0, 37.2)],
}

def tid(s):
    h, m, r = s.split(':'); r, ms = r.split(','); return int(h) * 3600 + int(m) * 60 + int(r) + int(ms) / 1000
srt_tid = lambda t: f'{int(t // 3600):02}:{int(t % 3600 // 60):02}:{int(t % 60):02},{round(t % 1 * 1000) % 1000:03}'

def lufs(fil, a, d):
    ut = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-ss', f'{a:.2f}', '-t', f'{d:.2f}', '-i', fil, '-af',
                         'loudnorm=I=-14:TP=-1.5:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', ut).group())

STAENDE = sys.argv.pop(sys.argv.index('--staende') + 1) if '--staende' in sys.argv else None
if STAENDE: sys.argv.remove('--staende')
avs = sys.argv[1]
mapp = next(AVS.glob(f'{avs}-*'))
film = mapp / f"film/avsnitt-{avs}{'-qa' if avs in ('093', '098') else ''}.mp4"   # 093 och 098: den rättade filmen som ska upp
srt = (mapp / f'film/avsnitt-{avs}.sv.srt').read_text().replace('\r', '')
rader = [(tid(m[2]), tid(m[3]), m[4].strip()) for m in re.finditer(r'(\d+)\n(\S+) --> (\S+)\n(.+?)(?:\n\n|\Z)', srt, re.S)]
(mapp / 'shorts').mkdir(exist_ok=True)
for nr, namn, a, b in SHORTS[avs]:
    if len(sys.argv) > 2 and str(nr) not in sys.argv[2:]: continue
    ut, d = mapp / 'shorts' / f'{nr:02}-{namn}', b - a
    ur = [(s - a, min(e, b) - a, tx.replace('\n', ' ')) for s, e, tx in rader if a <= s < b]
    ut.with_suffix('.srt').write_text(''.join(f'{i}\n{srt_tid(s)} --> {srt_tid(e)}\n{tx}\n\n' for i, (s, e, tx) in enumerate(ur, 1)))
    m = lufs(film, a, d)
    an = (f"loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']},aresample=48000")
    fk = (f'[0:v]split[v][b];[b]scale=-2:1920,crop=1080:1920,gblur=sigma=40,eq=brightness=0.04[bg];'
          f'[v]scale=1080:608[fg];[bg][fg]overlay=0:656,fade=in:d=0.3,fade=out:st={d - 0.3:.2f}:d=0.3,format=yuv420p[ut];'
          f'[0:a]{an},afade=in:d=0.3,afade=out:st={d - 0.3:.2f}:d=0.3[a]')
    if STAENDE:
        bild = mapp / 'shorts' / f'.{nr:02}-bild.mp4'
        subprocess.run(['bash', 'verktyg/rendera-plats.sh', 'node', mapp / 'scener/render.mjs', mapp / 'scener' / STAENDE, '--fraga', 'short',
                        '--fran', f'{a}', '--till', f'{b}', '--ut', bild], check=True, stdout=subprocess.DEVNULL)
        fk = (f'[0:v]fade=in:d=0.3,fade=out:st={d - 0.3:.2f}:d=0.3,format=yuv420p[ut];'
              f'[1:a]{an},afade=in:d=0.3,afade=out:st={d - 0.3:.2f}:d=0.3[a]')
        subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', bild, '-ss', f'{a:.2f}', '-t', f'{d:.2f}', '-i', film,
                        '-filter_complex', fk, '-map', '[ut]', '-map', '[a]', '-t', f'{d:.2f}', '-c:v', 'libx264', '-crf', '18', '-r', '30',
                        '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', ut.parent / f'{ut.name}-staende.mp4'], check=True)
        bild.unlink(); print(ut.name + '-staende.mp4', f'{d:.1f} s'); continue
    subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-ss', f'{a:.2f}', '-t', f'{d:.2f}', '-i', film,
                    '-filter_complex', fk, '-map', '[ut]', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-r', '30',
                    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', ut.with_suffix('.mp4')], check=True)
    print(ut.name + '.mp4', f'{d:.1f} s', len(ur), 'rader', f"klippet var {m['input_i']} LUFS")
