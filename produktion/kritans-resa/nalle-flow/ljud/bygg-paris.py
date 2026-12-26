"""Ljudet till 124 Bussen till Paris: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-paris.sh). Som bygg-mada.py.
Hela filmen, från nalle-flow/: AVSNITT=paris python3 ljud/bygg-gard.py ljud/paris-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-paris.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-paris.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-paris/'; E='../../../avsnitt/124-bussen-till-paris/ljud/'      # duvans kutter
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/paris-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
steg=lambda a,b,d,g:[(a+k*d,f'tass/tass-{k%3+1}',g) for k in range(int((b-a)/d))]
f7=rad('duvan','7'); U=T_.tid('torn-ute')
STOPP=dict(
  duvan=stopp('duvan',lambda t:steg(t['kliv']+.2,t['kliv1'],.45,-20)+[(t['pop']+.2,E+'duva-1',-10)]+steg(f7,f7+L['7'],.45,-20)+[(t['handl']+.5+.95*k,'pick/pick-1',-16) for k in range(3)]+[(t['k2']+.4,'nalle-mums/nalle-mums-1',-12.7),(t['nick']+.1,E+'duva-1',-14),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  katten=stopp('katten',lambda t:[(t['kliv']-1.6,'mjau-spinn/mjau-spinn-1',-16),(t['kliv']+.7,'tass/tass-1',-20),(t['kliv']+1.1,'tass/tass-2',-20),(t['pop']+.15,'mjau/mjau-1',-9),(t['handl']+1.2,'mjau-gullig/mjau-gullig-4',-12),(t['k2']+.5,'nalle-nojd/nalle-nojd-1',-14),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  karusellen=stopp('karusellen',lambda t:[(t['kliv']+.2,'prassel-lov/prassel-lov-1',-14),(t['pop']+.15,'ding/ding-1',-10),(t['handl'],'gung-knarr/gung-knarr-1',-18),(t['handl']+3.,'ding/ding-2',-15),(t['k2']+.5,'nalle-fniss/nalle-fniss-4',-2.7),(t['hejda']-.1,'ding/ding-1',-12),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  tornet=stopp('tornet',lambda t:[(t['kliv']+.3,'nalle-hmm/nalle-hmm-1',-11.2),(U['u2']+.1,'glimt/glimt-2',-14),(t['pop']+.5+L['43']+.05,'nalle-wow/nalle-wow-1',-9),(U['duns'],'duns/duns-1',-12),(U['duns']+.6,'nalle-fniss/nalle-fniss-4',-2.7),(t['k3']+.4,'glimt/glimt-1',-12),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-paris-tider.txt (fika/src/paris.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-paris-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-paris'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['fakta_0']+L['31']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(l1+.5,'pop/pop-2',-9),(l1+1.1,'dunk/dunk-1',-14),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.1,'pop/pop-2',-9),(F['fakta_2']+L['37']+.15,'snark-katt/snark-katt-1',-18),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-paris.json (../stopp/src/slut_paris.rs)
Z=json.load(open('plattor/slut-paris.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-paris'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'duva-1',-15),(efter(1),'mjau/mjau-1',-15),(efter(2),'ding/ding-1',-15),(efter(3),'glimt/glimt-2',-12),(efter(4),'glimt/glimt-1',-12),(efter(5),'dunk/dunk-1',-18),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick'],E+'duva-1',-17),(Z['nick']+.5,'mjau/mjau-1',-17),(Z['nick']+.95,'ding/ding-1',-18),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
