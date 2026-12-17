"""Provlyssning av ljuden (grind 4): python3 avsnitt/093-god-natt-bondgarden-i-boken/ljud/provlyssna-ljud.py  (från repots rot)
Varje ljud höjs/sänks till -9 dBFS topp, 1 s tystnad efter. Skriver provlyssna-093-ljud.m4a och .txt."""
import subprocess, re, pathlib
E = 'assets/ljud/effekter/'; UT = pathlib.Path(__file__).parent
L = [  # rad och vad, fil, högst s
 ('ÖPPNINGEN 01 boken', 'glimt/glimt-1'), ('02 pärmen', 'prassel-tyg/prassel-tyg-1'), ('02 korten fälls upp', 'pop/pop-1'),
 ('03– nattmattan (syrsor, loop 30 s)', 'syrsor/syrsor-1', 8), ('04 kritan flyger in', 'glimt/glimt-2'),
 ('TRAKTORN 05–06 kör hem, långt bort', 'tuff-tuff/tuff-tuff-1', 6), ('07 motorn tystnar (tuff-tuff-2, saktar och tonar ut)', 'MOTORSTOPP'),
 ('LAMPAN 08, 13a, 16a, 20a, 22 klick A', 'lampa-klick/lampa-klick-1'), ('B', 'lampa-klick/lampa-klick-2'),
 ('STJÄRNAN 09, 13, 16, 20, 23 tänds A', 'tindra/tindra-2'), ('B', 'tindra/tindra-3'),
 ('KON 10 mu lågt A', 'mu/mu-15'), ('B', 'mu/mu-11'), ('11 gäspar (gaspning-2 lägre)', 'GASP_KO'), ('12 lägger sig i halmen', 'prassel-ho/prassel-ho-1'),
 ('GRISEN 14 nöff lågt', 'noff-sot/noff-sot-1'), ('15 rullar ihop sig', 'prassel-gras/prassel-gras-1'), ('vilan: snarkar lågt', 'snark-pip/snark-pip-1'),
 ('LAMMET 17 bä lågt', 'ba-gullig/ba-gullig-1'), ('18 litet gäsp (gaspning-2 ljusare, kort)', 'GASP_LAMM'), ('19 lägger sig intill kon, mysigt', 'lamm-aah/lamm-aah-1'),
 ('VILAN ugglan långt bort A', 'uggla/uggla-1'), ('B (tydligare, sänks i filmen)', 'uggla/uggla-4'),
 ('STJÄRNORNA 25 en per siffra', 'pop/pop-2'), ('28 månen lyser upp', 'tindra/tindra-1'),
 ('SLUTET 31 korten ner, pärmen', 'prassel-tyg/prassel-tyg-1'), ('31 boken landar', 'landa-mjuk/landa-mjuk-1'),
]
SPEC = {'MOTORSTOPP': (['-i', E + 'tuff-tuff/tuff-tuff-2.m4a'], '[0]atrim=0:4,asetrate=44100*0.92,aresample=44100,lowpass=f=2500,afade=t=out:st=1.2:d=2.8'),
        'GASP_KO': (['-i', E + 'gaspning/gaspning-2.m4a'], '[0]asetrate=44100*0.82,aresample=44100'),
        'GASP_LAMM': (['-i', E + 'gaspning/gaspning-2.m4a'], '[0]asetrate=44100*1.18,aresample=44100,atrim=0:1.3,afade=t=out:st=1.0:d=0.3')}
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
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','aac','-b:a','160k',str(UT/'provlyssna-093-ljud.m4a')],input=ut.tobytes(),check=True)
(UT/'provlyssna-093-ljud.txt').write_text('\n'.join(rader)+'\n'); print('\n'.join(rader)); print(f'{t:.1f} s')
