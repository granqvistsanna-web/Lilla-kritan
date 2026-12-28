"""Ljudet till 128 Bussen till Berlin: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-berlin.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=berlin python3 ljud/bygg-gard.py ljud/berlin-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-berlin.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-berlin.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD,VILA=T_.L,T_.RAD,T_.VILA
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-berlin/'; E='../../../avsnitt/128-bussen-till-berlin/ljud/'      # spårvagnens klocka och vildsvinets grymt
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/berlin-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
B={a:float(b) for a,b in (r.split() for r in open('plattor/kamera-berlin-bjorn.txt'))}
STOPP=dict(
  # två små hopp, badet i sanden i två omgångar, och en skakning
  sparven=stopp('sparven',lambda t:[(t['kliv']+.08,'tass/tass-1',-21),(t['kliv']+.93,'tass/tass-1',-21),(t['pop']+.2,'fagel-pip/fagel-pip-1',-14),*[(t['handl']+a,'fjader-prassel/fjader-prassel-1',-22) for a in (.15,.72,1.75,2.32)],(t['k2']+.1,'fjader-prassel/fjader-prassel-2',-14,1.),(t['k2']+.6+L['8']+.15,'nalle-fniss/nalle-fniss-4',-2.7),(t['nick']+.1,'fagel-pip/fagel-pip-1',-17),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  sparvagnen=stopp('sparvagnen',lambda t:[(t['kliv']-.9,E+'klocka-1',-24),(t['kliv'],'vagn-rull/vagn-rull-1',-15,t['kliv1']-t['kliv']),(t['pop']+.7+L['13']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['handl'],E+'klocka-1',-14),(t['handl']+1.2,'glimt/glimt-2',-20),(t['k2']+.2,'vagn-rull/vagn-rull-1',-21,2.4),(t['hejda']-.05,E+'klocka-1',-16),(t['hejda']+.1,'vagn-rull/vagn-rull-1',-15,2.8),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  vildsvinet=stopp('vildsvinet',lambda t:[(t['kliv']+.1,'prassel-buske/prassel-buske-1',-10),(t['pop']+.15,E+'grymt-1',-13),(t['handl']+.3,'prassel-lov/prassel-lov-1',-13),(t['handl']+.6+L['20']+.95,'knaper-morot/knaper-morot-1',-14),(t['k2']+.1,'nalle-oj/nalle-oj-5',-7.6),(t['nick']+.05,E+'grymt-2',-16),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  # tyst från rad 43 till skrattet: björnen är av sten
  stenbjornen=stopp('stenbjornen',lambda t:[(t['vem']-.95,'nalle-hmm/nalle-hmm-1',-11.2),(t['pop']+.7+L['41']+.05,'nalle-ah/nalle-ah-1',-6.4),(t['handl']+.6+L['42']+.05,'nalle-hej/nalle-hej-1',-4.4),(B['m_sten']+L['44']+.15,'nalle-fniss/nalle-fniss-4',-2.7),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-berlin-tider.txt (fika/src/berlin.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-berlin-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-berlin'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['fakta_0']+L['31']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l1+.25,'glimt/glimt-2',-16),(l1+1.75,'glimt/glimt-1',-20),*[(l2+a,'tass/tass-1',-20) for a in (.68,1.13,1.58)],(F['fakta_2']+L['37']+.15,'fagel-pip/fagel-pip-1',-18),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-berlin.json (../stopp/src/slut_berlin.rs)
Z=json.load(open('plattor/slut-berlin.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-berlin'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),'fagel-pip/fagel-pip-1',-19),(efter(1),E+'klocka-1',-20),(efter(2),E+'grymt-2',-19),(efter(4),'glimt/glimt-1',-12),(efter(5),'glimt/glimt-2',-14),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['topp']+1.1,'glimt/glimt-1',-10),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick'],'fagel-pip/fagel-pip-1',-20),(Z['nick']+.5,E+'grymt-2',-20),(Z['nick']+1.05,E+'klocka-1',-21),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
