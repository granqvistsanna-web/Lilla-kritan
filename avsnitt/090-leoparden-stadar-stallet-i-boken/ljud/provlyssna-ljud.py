"""Provlyssning av ljuden (grind 4): python3 avsnitt/090-leoparden-stadar-stallet-i-boken/ljud/provlyssna-ljud.py  (från repots rot)
Varje ljud höjs/sänks till -9 dBFS topp, 1 s tystnad efter. Skriver provlyssna-090-ljud.m4a och .txt."""
import subprocess, re, pathlib
E = 'assets/ljud/effekter/'; UT = pathlib.Path(__file__).parent
L = [  # rad och vad, fil, högst s
 ('HÄSTEN 03 gnägg inifrån stallet A', 'gnagg/gnagg-1'), ('03 B', 'gnagg/gnagg-2'), ('04 hej, gnägger igen', 'gnagg/gnagg-3'),
 ('08 nosar på det gamla höet', 'nos/nos-hast-1'), ('08 vill inte, fnyser A', 'gnagg-nej/gnagg-nej-1'), ('08 B', 'fnys-sot/fnys-sot-2'),
 ('23 magen kurrar', 'kurr/kurr-1-ljus'), ('28 äter nytt hö', 'hast-ater/hast-ater-1', 4), ('29, 34 glad, hej då', 'gnagg/gnagg-4'),
 ('ÅSNAN 05 hej', 'i-a/i-a-glad-4'), ('08 rynkar nosen', 'i-a/i-a-sur-1'), ('15–16x smaskar på gammalt hö', 'nom/nom-2'), ('17 snopet', 'i-a/i-a-sur-4'),
 ('23 magen kurrar (ljusare)', 'KURR'), ('28 äter nytt hö', 'mums/mums-6'), ('29 glad', 'i-a/i-a-glad-1'), ('34 hej då', 'i-a/i-a-hejda-1'),
 ('LEOPARDEN 06 hej ur hytten', 'spinn-gullig/spinn-gullig-2'), ('09 ja, städa', 'leo/leo-glad'), ('10 hm, hur?', 'leo/leo-undrar'), ('13, 26 tack', 'spinn-gullig/spinn-gullig-2b'),
 ('16 oj, stora ögon', 'leo/leo-oj'), ('20 släpet fullt', 'leo/leo-glad'), ('22 stallet rent', 'leo/leo-stolt'), ('29 skuttar till', 'leo/leo-fniss'),
 ('31 köra igen', 'spinn-gullig/spinn-gullig-7'), ('35 hej då', 'spinn-gullig/spinn-gullig-8c'),
 ('TRAKTORN 06, 21, 22 kör in och ut A', 'tuff-tuff/tuff-tuff-1', 5), ('B', 'tuff-tuff/tuff-tuff-2', 5), ('C (brum)', 'brum/brum-1', 4),
 ('HÖET 14 gaffeln i högen, lyft A', 'prassel-ho/prassel-ho-1'), ('14 lyft B', 'prassel-gras/prassel-gras-1'), ('14 landar i släpet', 'duns/duns-2'), ('21 tipp bakom kullen', 'duns/duns-3'),
 ('27 hö i tråget', 'prassel-gras/prassel-gras-2'),
 ('SAKER 01 boken', 'glimt/glimt-1'), ('11, 24 kritan ritar', 'krita-ritar/krita-ritar-2'), ('12, 25 bilden fylls i', 'glitter/glitter-1'), ('12 i tassarna, 19 räkna', 'pop/pop-1'),
 ('20 släpet fullt', 'tindra/tindra-3'),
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
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','aac','-b:a','160k',str(UT/'provlyssna-090-ljud.m4a')],input=ut.tobytes(),check=True)
(UT/'provlyssna-090-ljud.txt').write_text('\n'.join(rader)+'\n'); print('\n'.join(rader)); print(f'{t:.1f} s')
