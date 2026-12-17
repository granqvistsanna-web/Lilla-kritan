"""Provlyssning av ljuden (grind 4): python3 avsnitt/097-motsatser-i-boken-2/ljud/provlyssna-ljud.py  (från repots rot)
Varje ljud höjs/sänks till -9 dBFS topp, 1 s tystnad efter. Skriver provlyssna-097-ljud.m4a och .txt."""
import subprocess, re, pathlib
E = 'assets/ljud/effekter/'; UT = pathlib.Path(__file__).parent
L = [  # rad och vad, fil, högst s
 ('ELEFANTEN 03, 30 trut', 'elefant-trut/elefant-trut-1'), ('15, 35 trut', 'elefant-trut/elefant-trut-2'), ('23 stor', 'elefant-trut/elefant-trut-3'),
 ('07 fläktar med öronen (de första 3 s)', 'flakt/flakt-1', 3), ('18, 31 långsamma kliv A', 'steg/steg-1'), ('18 B', 'steg/steg-2'), ('19 springer', 'steg/steg-3'),
 ('19 fnissar', 'fniss/fniss-1'),
 ('KYCKLINGEN 04, 22 pip', 'fagelunge-pip/fagelunge-pip-1'), ('08, 24 pip', 'fagelunge-pip/fagelunge-pip-2'), ('11, 34 pip', 'fagelunge-pip/fagelunge-pip-3'),
 ('08 flämtar', 'flamt/flamt-1'), ('12 smakar (slurp-3, slurp-1 är nästan tyst)', 'slurp/slurp-3'), ('13 ryser', 'brr/brr-1'), ('15 mums (mums-5, ett kort "mmh"; mums-1 är 8 s)', 'mums/mums-5'),
 ('17, 20, 27 springer (smasteg-1 är nästan tyst)', 'smasteg/smasteg-2', 3), ('20 går långsamt, ett tass-steg per kliv (förslag)', 'tass/tass-1'), ('20b åker rutschkanan', 'wiii/wiii-1'), ('20b landar i sanden', 'sand/sand-1'),
 ('25 hoppar upp på huvudet', 'hopp-mjuk/hopp-mjuk-1'), ('25 kompisar', 'jippi/jippi-4'),
 ('SOLEN OCH GLASSEN 05 kritan ritar solen A', 'krita-ritar/krita-ritar-2'), ('05 B', 'krita-ritar/krita-ritar-3'), ('06 solen lyser', 'tindra/tindra-1'),
 ('09 kritan ritar glassen', 'krita-ritar/krita-ritar-4'), ('10 glassen poppar upp', 'pop/pop-2'), ('10 glitter', 'glitter/glitter-1'), ('16 solen till glassen', 'tindra/tindra-2'),
 ('SAKER 01, 26, 33 boken, glimt', 'glimt/glimt-1'), ('28, 33 glimt', 'glimt/glimt-2'), ('02, 36 boken öppnas, stängs', 'prassel-tyg/prassel-tyg-1'), ('02 pop', 'pop/pop-1'),
 ('36 landar', 'landa-mjuk/landa-mjuk-1'),
 ('MATTAN 02– lekplatsen, lågt i filmen', 'lekplatsljud/lekplatsljud-1', 6),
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
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','aac','-b:a','160k',str(UT/'provlyssna-097-ljud.m4a')],input=ut.tobytes(),check=True)
(UT/'provlyssna-097-ljud.txt').write_text('\n'.join(rader)+'\n'); print('\n'.join(rader)); print(f'{t:.1f} s')
