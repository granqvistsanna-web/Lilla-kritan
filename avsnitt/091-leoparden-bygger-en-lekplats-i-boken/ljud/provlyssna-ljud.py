"""Provlyssning av ljuden (grind 4): python3 avsnitt/091-leoparden-bygger-en-lekplats-i-boken/ljud/provlyssna-ljud.py  (från repots rot)
Varje ljud höjs/sänks till -9 dBFS topp, 1 s tystnad efter. Skriver provlyssna-091-ljud.m4a och .txt."""
import subprocess, re, pathlib
E = 'assets/ljud/effekter/'; UT = pathlib.Path(__file__).parent
L = [  # rad och vad, fil, högst s
 ('GRÄVSKOPAN 08 motorn bakom kullen (förslag: bussens tyngre tomgång)', 'buss/buss-brum-2', 5), ('08–09, 13 skrammel, gräver', 'grav/grav-1'),
 ('10, 12, 15, 36, 41 tutar', 'tuta-tut/tuta-tut-1'), ('13 töm på högen', 'duns/duns-2'), ('14 jordklumpen på hatten', 'duns/duns-1'),
 ('TIPPBILEN 16 motorn (förslag: brandbilens motor)', 'brandbil-motor/brandbil-motor-1'), ('16–17, 19 backpip', 'pip/pip-1'),
 ('18, 22, 36, 41 tutar', 'tuta-tut/tuta-tut-2'), ('20 sanden rinner A', 'sand/sand-1'), ('20 B', 'sand/sand-2'),
 ('KRANEN 24 motorn (förslag: brum-2)', 'brum/brum-2', 4), ('24–28 kranen och kättingen', 'kran/kran-1', 6),
 ('26, 31, 36, 41 tutar', 'tuta-tut/tuta-tut-3'), ('30 rutschkanan landar', 'duns/duns-2'),
 ('ANDRA MOTORER att välja bland: bussens lätta tomgång', 'buss/buss-brum-1', 5), ('brandbil-motor-2', 'brandbil-motor/brandbil-motor-2'),
 ('brandbil-motor-3', 'brandbil-motor/brandbil-motor-3'), ('brum-1', 'brum/brum-1', 4), ('brum-3', 'brum/brum-3', 4),
 ('LEOPARDEN 03 hej', 'spinn-gullig/spinn-gullig-2'), ('04, 06, 11, 33, 39 glad', 'leo/leo-glad'), ('07, 23 undrar', 'leo/leo-undrar'),
 ('14, 29 oj', 'leo/leo-oj'), ('14, 35 fnissar', 'leo/leo-fniss'), ('38 åka igen', 'spinn-gullig/spinn-gullig-7'), ('42 hej då', 'spinn-gullig/spinn-gullig-8c'),
 ('LEKPLATSEN 34 åker rutschkana', 'wiii/wiii-1'), ('34 landar i sanden', 'sand/sand-3'), ('32 klar', 'tindra/tindra-3'),
 ('SAKER 01 boken', 'glimt/glimt-1'), ('02, 43 boken öppnas, stängs', 'prassel-tyg/prassel-tyg-1'), ('02, 21 pop', 'pop/pop-1'),
 ('05 kritan ritar A', 'krita-ritar/krita-ritar-2'), ('05 B', 'krita-ritar/krita-ritar-3'), ('06, 21, 30 ritningen fylls i', 'glitter/glitter-1'),
 ('43 leoparden skuttar in', 'hopp-mjuk/hopp-mjuk-1'), ('43 landar', 'landa-mjuk/landa-mjuk-1'),
]
SPEC = {}
def ljud(namn, sek, gain=0):
    inn, f = SPEC.get(namn, (['-i', f'{E}{namn}.m4a'], '[0]anull'))
    f += f',aresample=44100,aformat=channel_layouts=mono' + (f',atrim=0:{sek},afade=t=out:st={sek-.6}:d=0.6' if sek else '') + f',volume={gain}dB[u]'
    return subprocess.run(['ffmpeg','-v','error',*inn,'-filter_complex',f,'-map','[u]','-f','f32le','-'],capture_output=True,check=True).stdout
import array, math
ut, rader, t = array.array('f'), [], 0.0
for namn, fil, *s in L:
    a = array.array('f', ljud(fil, s[0] if s else None)); topp = max(map(abs, a)); g = 10**(-9/20)/topp
    print(end='' if topp>.01 else f'TYST: {fil}\n'); rader.append(f'{int(t//60)}:{t%60:04.1f}  {namn}  {fil}  ({20*math.log10(g):+.0f} dB)')
    ut.extend(x*g for x in a); ut.extend([0.0]*44100); t = len(ut)/44100
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','aac','-b:a','160k',str(UT/'provlyssna-091-ljud.m4a')],input=ut.tobytes(),check=True)
(UT/'provlyssna-091-ljud.txt').write_text('\n'.join(rader)+'\n'); print('\n'.join(rader)); print(f'{t:.1f} s')
