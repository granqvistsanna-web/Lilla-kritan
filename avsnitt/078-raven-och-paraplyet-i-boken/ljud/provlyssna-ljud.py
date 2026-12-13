"""Provlyssning av ljuden (grind 4): python3 avsnitt/078-raven-och-paraplyet-i-boken/ljud/provlyssna-ljud.py  (från repots rot)
Varje ljud höjs/sänks till -9 dBFS topp, 1 s tystnad efter. Skriver provlyssna-078-ljud.m4a och .txt."""
import subprocess, re, pathlib
E = 'assets/ljud/effekter/'; UT = pathlib.Path(__file__).parent
L = [  # rad och vad, fil, högst s
 ('RÄVEN 04 hej', 'rav-gullig/rav-gullig-1'), ('05 ja, promenad', 'rav-gullig/rav-gullig-2'),
 ('08 trumpen, blöta öron', 'rav-gullig/rav-gullig-6d'), ('09 trumpen', 'rav-gullig/rav-gullig-6b'),
 ('11 får paraplyet', 'rav-gullig/rav-gullig-2b'), ('12 tackar', 'rav-gullig/rav-gullig-7'),
 ('14 torr igen, litet fniss', 'rav-gullig/rav-gullig-3'), ('19 ja, musen får plats', 'rav-gullig/rav-gullig-7c'),
 ('25 ja, igelkotten får plats', 'rav-gullig/rav-gullig-7'), ('27 oj, taggarna', 'rav-gullig/rav-gullig-5c'),
 ('28 långt fniss', 'rav-fniss/rav-fniss-1'), ('31 svansen är blöt', 'rav-gullig/rav-gullig-6b'),
 ('32 undrar', 'rav-gullig/rav-gullig-5'), ('34 får kojan', 'rav-gullig/rav-gullig-2c'),
 ('35 tackar', 'rav-gullig/rav-gullig-2b'), ('40 hela svansen inne, långt fniss', 'rav-fniss/rav-fniss-4'),
 ('47 förtjust, regnbågen', 'rav-gullig/rav-gullig-2d'), ('51 vill gå hem', 'rav-gullig/rav-gullig-7c'), ('58 hej då', 'rav-gullig/rav-gullig-8'),
 ('MUSEN 16 pip under lövet', 'mus-pip/mus-pip-6'), ('17 hej', 'mus-hej/mus-hej-1'),
 ('18 fryser A', 'huttra/huttra-1'), ('18 fryser B', 'mus-trumpen/mus-trumpen-1'), ('20 inne, förtjust', 'mus-fortjust/mus-fortjust-1'),
 ('21 skönt, suck', 'mus-suck/mus-suck-1'), ('35 glad', 'mus-pip/mus-pip-7'), ('54 hej då', 'mus-hejda/mus-hejda-1'),
 ('IGELKOTTEN 22 nosar', 'nos/nos-2'), ('24, 51 skakar av sig vattnet A (4 droppar)', 'DROPPAR'), ('24, 51 skakar av sig vattnet B (hund)', 'skaka-vatten/skaka-vatten-1'), ('55 nosar hej då', 'nos/nos-3'),
 ('REGNET 06 de första dropparna', 'regn-droppar/regn-droppar-1-stark'), ('07-44 regnmattan A', 'regn/regn-4', 6), ('07-44 regnmattan B', 'regn/regn-2', 6),
 ('13 på paraplyet A (samma droppar, dämpade)', 'DUK'), ('13 på paraplyet B1', 'regn-paraply/regn-paraply-1'), ('13 på paraplyet B2', 'regn-paraply/regn-paraply-2'), ('43 på lövtaket A (samma droppar, mörkare)', 'TAK'), ('43 på lövtaket B1', 'regn-lovtak/regn-lovtak-1'), ('43 på lövtaket B2', 'regn-lovtak/regn-lovtak-2'),
 ('SAKER 10, 33 kritan ritar', 'krita-ritar/krita-ritar-2'), ('11, 34 bilden fylls i', 'glitter/glitter-1'),
 ('15 lövet går', 'prassel-lov/prassel-lov-1'), ('41 ett, två, tre', 'glimt/glimt-2'),
 ('45 solen', 'glitter/glitter-2'), ('45 fåglarna efter regnet', 'fagelkvitter/fagelkvitter-1-stark', 6), ('47 regnbågen', 'tindra/tindra-3'),
 ('49 röd, gul, grön, blå', 'glimt/glimt-1'),
]
D1 = E + 'regn-droppar/regn-droppar-1-stark.m4a'; DR = E + 'droppar/droppar-1.m4a'
SPEC = {'DROPPAR': (['-i', DR], '[0]asplit=4[a][b][c][d];[b]adelay=170:all=1[b1];[c]adelay=290:all=1,asetrate=44100*1.12,aresample=44100[c1];[d]adelay=480:all=1[d1];[a][b1][c1][d1]amix=4:normalize=0'),
 'DUK': (['-i', D1], '[0]lowpass=f=2600,equalizer=f=420:t=q:w=1.2:g=8'), 'TAK': (['-i', D1], '[0]lowpass=f=1300,equalizer=f=220:t=q:w=1:g=6')}
def ljud(namn, sek, gain=0):
    inn, f = SPEC.get(namn, (['-i', f'{E}{namn}.m4a'], '[0]anull'))
    f += f',aresample=44100,aformat=channel_layouts=mono' + (f',atrim=0:{sek},afade=t=out:st={sek-.6}:d=0.6' if sek else '') + f',volume={gain}dB[u]'
    return subprocess.run(['ffmpeg','-v','error',*inn,'-filter_complex',f,'-map','[u]','-f','f32le','-'],capture_output=True,check=True).stdout
import array, math
ut, rader, t = array.array('f'), [], 0.0
for namn, fil, *s in L:
    a = array.array('f', ljud(fil, s[0] if s else None)); topp = max(map(abs, a)); g = 10**(-9/20)/topp
    rader.append(f'{int(t//60)}:{t%60:04.1f}  {namn}  {fil}  ({20*math.log10(g):+.0f} dB)')
    ut.extend(x*g for x in a); ut.extend([0.0]*44100); t = len(ut)/44100
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','aac','-b:a','160k',str(UT/'provlyssna-078-ljud.m4a')],input=ut.tobytes(),check=True)
(UT/'provlyssna-078-ljud.txt').write_text('\n'.join(rader)+'\n'); print('\n'.join(rader)); print(f'{t:.1f} s')
