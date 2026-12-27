"""Ljudet till 134 Bussen till London: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-london.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=london python3 ljud/bygg-gard.py ljud/london-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-london.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-london.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-london/'; E='../../../avsnitt/134-bussen-till-london/ljud/'      # klockslagen, visaren, stenen, dörrarna, tutet, plasket och kraxet
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/london-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
U=T_.tid('torn-ute')          # london::Slagen
STOPP={
  'korpen':stopp('korpen',lambda t:[(t['kliv']+.3,E+'krax-1',-22),(t['kliv']+1.2,'hopp-mjuk/hopp-mjuk-1',-15),(t['pop']+.2,E+'krax-1',-15),(t['handl']+.75,E+'sten-lyft',-14),(t['handl']+2.25,E+'sten-lyft',-16),(rad('korpen','7')+L['7']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(rad('korpen','8')+L['8']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['nick'],E+'krax-1',-18),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  'roda-bussen':stopp('roda-bussen',lambda t:[(t['kliv1']-.1,'pschhh/pschhh-2',-13),(t['pop']+.7+L['13']+.05,'nalle-wow/nalle-wow-1',-15.9),(t['handl'],'glimt/glimt-2',-15),(t['handl']+1.1,'glimt/glimt-1',-15),(t['k2']+.45,E+'dorr-upp',-10),(t['k2']+2.7,E+'dorr-igen',-10),(max(rad('roda-bussen','15')+L['15'],t['k2']+3.4)+.05,'nalle-fniss/nalle-fniss-4',-2.7),(t['nick'],E+'tut-rod',-8),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  'pelikanen':stopp('pelikanen',lambda t:[(t['kliv']+.4,'smasteg/smasteg-1',-18,1.8),(t['pop']+.7+L['19']+.05,'nalle-wow/nalle-wow-1',-15.9),(t['handl']+.85,E+'plask-nabb',-12),(rad('pelikanen','20')+L['20']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(rad('pelikanen','21')+L['21']+.1,'nalle-fniss/nalle-fniss-4',-2.7),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  'klocktornet':stopp('klocktornet',lambda t:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['pop']+.4+L['41']+.05,'nalle-wow/nalle-wow-1',-15.9),(U['hopp']+.1,E+'visare',-9),(U['slag1'],E+'slag-1',-5),(U['slag2'],E+'slag-2',-5),(U['slag3'],E+'slag-3',-5),(U['m44']+L['44']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)])}
# fikapausen: plattor/fika-london-tider.txt (fika/src/london.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-london-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-london'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['liv_0']+1.4,'knaster/knaster-1',-12,.4),(F['fakta_0']+L['31']+.15,'nalle-fniss/nalle-fniss-4',-2.7),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(F['fakta_1']+L['34']+.1,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.4,'hopp-mjuk/hopp-mjuk-1',-18),(l2+.9,'hopp-mjuk/hopp-mjuk-1',-18),(l2+1.65,'hopp-mjuk/hopp-mjuk-1',-15),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-london.json (../stopp/src/slut_london.rs)
Z=json.load(open('plattor/slut-london.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-london'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'krax-1',-17),(efter(1),E+'tut-rod',-15),(efter(2),E+'plask-nabb',-15),(efter(3),E+'slag-1',-15),(efter(4),'glimt/glimt-1',-12),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']+.1,E+'krax-1',-18),(Z['nick']+.6,E+'tut-rod',-15),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
# ett ljud som inte finns än (ljud/README.md) lämnar en lucka
import os
for d in STOPP.values():
    saknas={e[1] for e in d['eff'] if e[1].startswith(E) and not os.path.exists(e[1]+'.m4a')}
    if saknas: print('saknas:',*sorted(os.path.basename(x) for x in saknas))
    d['eff']=[e for e in d['eff'] if e[1] not in saknas]
