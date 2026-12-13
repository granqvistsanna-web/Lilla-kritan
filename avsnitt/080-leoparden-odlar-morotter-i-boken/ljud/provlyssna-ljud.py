"""Provlyssning av ljuden (grind 4): python3 avsnitt/080-leoparden-odlar-morotter-i-boken/ljud/provlyssna-ljud.py  (från repots rot)
Varje ljud höjs/sänks till -9 dBFS topp, 1 s tystnad efter. Skriver provlyssna-080-ljud.m4a och .txt."""
import subprocess, re, pathlib
E = 'assets/ljud/effekter/'; UT = pathlib.Path(__file__).parent
L = [  # rad och vad, fil, högst s
 ('LEOPARDEN 03 hej', 'spinn-gullig/spinn-gullig-2'), ('07 ja, vattna', 'spinn-gullig/spinn-gullig-7b'), ('09, 22 får saken, tackar', 'spinn-gullig/spinn-gullig-2b'),
 ('15 nöjd', 'spinn-gullig/spinn-gullig-4b'), ('16 åh nej', 'spinn-gullig/spinn-gullig-6b'), ('17 litet fniss', 'spinn-gullig/spinn-gullig-3'), ('18 ledsen', 'spinn-gullig/spinn-gullig-6'),
 ('27 fniss, fågeln äter frön', 'spinn-fniss/spinn-fniss-4'), ('28 gäspar', 'gaspning/gaspning-2'), ('29 god morgon', 'spinn-gullig/spinn-gullig-1d'), ('30 oj, vad de har växt', 'spinn-gullig/spinn-gullig-5'),
 ('36 ja, köra hem', 'spinn-gullig/spinn-gullig-4'), ('41 hej då', 'spinn-gullig/spinn-gullig-7'),
 ('FÅGELN 12 vingarna', 'vingflax/vingflax-1'), ('12 hej', 'fagel-pip/fagel-pip-1'), ('13, 15b, 16c nafsar i blasten', 'pick/pick-1'), ('14, 16b flyger upp', 'vingflax/vingflax-2'),
 ('16c oskyldigt pip', 'fagel-pip/fagel-pip-2'), ('23 bromsar och vänder', 'vingflax/vingflax-4'), ('23 snopet pip', 'fagel-pip/fagel-pip-3'),
 ('24 magen kurrar A (som den är)', 'kurr/kurr-1'), ('24 magen kurrar B (ljusare, liten mage)', 'KURR'), ('27, 35, 40 glad', 'fagel-pip/fagel-pip-6'),
 ('VATTNET 10 A (droppar)', 'regn-droppar/regn-droppar-1', 4), ('10 B (porl)', 'porl/porl-1'),
 ('SAKER 04, 08, 39 glimtar', 'glimt/glimt-1'), ('06 blasten vajar', 'prassel-gras/prassel-gras-1'), ('11, 28b en planta växer', 'pop/pop-1'),
 ('20, 25 kritan ritar', 'krita-ritar/krita-ritar-2'), ('21, 26 bilden fylls i', 'glitter/glitter-1'), ('22b fågelskrämman trycks ner', 'duns/duns-2'),
 ('28b natten, syrsor', 'syrsor/syrsor-1', 5), ('29 fåglarna på morgonen', 'fagelsang/fagelsang-1'), ('31 skottkärran rullar', 'skottkarra/skottkarra-1'), ('37 skottkärran, kort', 'skottkarra/skottkarra-2'),
 ('32 upp med moroten', 'plupp/plupp-2'), ('32 ner i kärran A', 'lagga-sig/lagga-sig-1'), ('32 ner i kärran B', 'landa-mjuk/landa-mjuk-3'), ('33 kärran är full', 'tindra/tindra-3'),
 ('UTE hela dagen, lågt', 'fagelkvitter/fagelkvitter-1', 5), ('steg i gräset', 'tass/tass-1'),
]
SPEC = {'KURR': (['-i', E + 'kurr/kurr-1.m4a'], '[0]asetrate=44100*1.4,aresample=44100')}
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
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','aac','-b:a','160k',str(UT/'provlyssna-080-ljud.m4a')],input=ut.tobytes(),check=True)
(UT/'provlyssna-080-ljud.txt').write_text('\n'.join(rader)+'\n'); print('\n'.join(rader)); print(f'{t:.1f} s')
