"""Ljudet till 129 Bussen till Tokyo: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-tokyo.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=tokyo python3 ljud/bygg-gard.py ljud/tokyo-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-tokyo.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-tokyo.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD,VILA=T_.L,T_.RAD,T_.VILA
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-tokyo/'; E='../../../avsnitt/129-bussen-till-tokyo/ljud/'      # tågets signal och svisch
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/tokyo-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
f7=rad('karpen','7'); U=T_.tid('trad-ute')
STOPP=dict(
  karpen=stopp('karpen',lambda t:[(t['kliv']+.3,'porl/porl-1',-24),(t['pop']+.2,'blubb/blubb-3',-5),(t['handl']+.1,'blubb/blubb-3',-3),(t['handl']+1.75,'blubb/blubb-4',-5),(f7+L['7']+.25,'nalle-fniss/nalle-fniss-4',-2.7),(t['hejda']+.35,'blubb/blubb-4',-5),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  taget=stopp('taget',lambda t:[(t['pop']+.35,E+'signal-1',-9),(t['handl']-.5,'nalle-ooo/nalle-ooo-2',-16.3),(U['tag0'],E+'svisch-1',-7),(U['tag1']+.1+L['15']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']-1.1,E+'signal-1',-24),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  glasogonfageln=stopp('glasogonfageln',lambda t:[(t['kliv']+.15,'hopp-mjuk/hopp-mjuk-1',-16),(t['kliv']+1.1,'hopp-mjuk/hopp-mjuk-1',-16),(t['pop']+.15,'fagel-pip/fagel-pip-1',-14),(rad('glasogonfageln','20')+L['20']+.15,'nalle-fniss/nalle-fniss-4',-2.7),(t['hejda']+.2,'fagel-pip/fagel-pip-3',-13),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  korsbarstraden=stopp('korsbarstraden',lambda t:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['pop']+.4+L['41']+.05,'nalle-wow/nalle-wow-1',-15.9),(U['regn']-.2,'sus/sus-1',-20,7.5),(U['regn']+1.+L['43']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-tokyo-tider.txt (fika/src/tokyo.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-tokyo-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-tokyo'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(rad('fika-tokyo','31b')+L['31b']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(l1+.15,'klad-sus/klad-sus-1',-20),(l1+.95,'klad-sus/klad-sus-2',-22),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+1.2,'blubb/blubb-4',-10),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-tokyo.json (../stopp/src/slut_tokyo.rs)
Z=json.load(open('plattor/slut-tokyo.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-tokyo'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),'blubb/blubb-3',-8),(efter(1),E+'signal-1',-15),(efter(2),'fagel-pip/fagel-pip-1',-18),(efter(3),'glimt/glimt-2',-12),(efter(4),'glimt/glimt-1',-12),(efter(5),'klad-sus/klad-sus-3',-20),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']+.2,'blubb/blubb-4',-10),(Z['nick']+.75,'fagel-pip/fagel-pip-3',-18),(Z['nick']+1.05,E+'signal-1',-18,.65),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
