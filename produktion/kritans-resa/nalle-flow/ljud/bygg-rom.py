"""Ljudet till 135 Bussen till Rom: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-rom.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=rom python3 ljud/bygg-gard.py ljud/rom-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-rom.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-rom.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-rom/'; E='../../../avsnitt/135-bussen-till-rom/ljud/'      # svalan, fontänen och vingsuset
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/rom-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
FU=T_.tid('fontan-ute'); U=T_.tid('colosseum-ute')
# svalan: rom::flykt (ut 0,38 s efter handlingen, in 3,5–5,6 s) och rom::TRYCK. hägern: hugget i k2
STOPP=dict(
  svalan=stopp('svalan',lambda t:[(t['kliv']+.5,E+'svala-1',-17),(t['pop']+.3,E+'svala-2',-15),(t['handl']+.3,'vingflax/vingflax-1',-16),(t['handl']+4.8,'vingflax/vingflax-2',-18),(t['handl']+5.0,'nalle-ooo/nalle-ooo-2',-16.3),(t['k2']+.6,'lera/lera-1',-14),(t['k2']+1.3,'lera/lera-2',-14),(t['nick']+.2,E+'svala-1',-17),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  fontanen=stopp('fontanen',lambda t:[(.2,E+'fontan',-19,t['slut']-1.),(t['pop']+.4+L['13']+.4,'nalle-wow/nalle-wow-1',-15.9),(t['handl']+.1,E+'fontan',-13,t['k3']-t['handl']),(FU['bage']+.1,'pling/pling-1',-14),(rad('fontanen','15')+L['15']+.15,'nalle-ooo/nalle-ooo-2',-16.3),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  hagern=stopp('hagern',lambda t:[(.2,'porl/porl-1',-24,t['slut']-1.),(t['kliv']+1.05,'plask/plask-1',-20),(t['kliv']+2.2,'plask/plask-2',-20),(t['pop']+.4+L['19']+.3,'nalle-wow/nalle-wow-1',-15.9),(t['k2']+.13,'plask/plask-3',-11),(rad('hagern','21')+L['21']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  colosseum=stopp('colosseum',lambda t:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['pop']+.4+L['41']+.05,'nalle-wow/nalle-wow-1',-15.9),(U['kommer'],E+'vingsus',-20,U['flock_d']),(U['m45']+L['45']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-rom-tider.txt (fika/src/rom.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-rom-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-rom'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['liv_0']+1.7,'droppar/droppar-1',-14,.6),(F['fakta_0']+L['31']+.15,'nalle-fniss/nalle-fniss-4',-2.7),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(l1+.1,'buss/buss-brum',-17,3.4),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+1.4,'vingflax/vingflax-2',-19),(l2+2.2,E+'svala-2',-18),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-rom.json (../stopp/src/slut_rom.rs)
Z=json.load(open('plattor/slut-rom.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-rom'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'svala-1',-17),(efter(1),E+'fontan',-17,1.2),(efter(2),'plask/plask-1',-20),(efter(3),'glimt/glimt-2',-12),(efter(4),'glimt/glimt-1',-12),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']+.1,E+'svala-2',-17),(Z['nick']+.3,E+'fontan',-18,3.),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
# ett ljud som inte finns än (ljud/README.md) lämnar en lucka
import os
for d in STOPP.values():
    saknas={e[1] for e in d['eff'] if e[1].startswith(E) and not os.path.exists(e[1]+'.m4a')}
    if saknas: print('saknas:',*sorted(os.path.basename(x) for x in saknas))
    d['eff']=[e for e in d['eff'] if e[1] not in saknas]
