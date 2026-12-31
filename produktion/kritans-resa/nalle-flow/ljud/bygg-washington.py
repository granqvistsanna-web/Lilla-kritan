"""Ljudet till 130 Bussen till Washington: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-washington.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=washington python3 ljud/bygg-gard.py ljud/washington-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-washington.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-washington.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-washington/'; E='../../../avsnitt/130-bussen-till-washington/ljud/'      # gåsens kackel, ungarnas pip och fontänen (ljud/README.md där)
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): t=T_.tid(n); return {**t,'namn':t['pop']+.4,'aker':t['tut']+.7}      # som Tider::ny och washington.rs (skrivs inte ut av programmet)
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
U,H_=T_.tid('torn-ute'),T_.tid('hus-ute')      # torn-ute: spegelbildens tider. hus-ute: husets klipp, fontänen och ungarna (washington_vag.rs)
KACKEL,PIP,FONT=E+'kackel',E+'pip',E+'fontan-1'
STOPP=dict(
  tvattbjornen=stopp('tvattbjornen',lambda t:[(t['vem']-2.2,E+'back-1',-26,t['aker']-t['vem']+2.),(t['pop']+.2,'tvattbjorn-gullig/tvattbjorn-gullig-5',-10),(t['handl']-.05,'plask/plask-1',-20),(t['handl']+.6+L['7']+.2,'nalle-fniss/nalle-fniss-4',-2.7),(t['k2']+.4,'droppar/droppar-1',-18,1.2),
      (t['k2']+1.5+L['8']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(t['hejda']-.75,'tvattbjorn-gullig/tvattbjorn-gullig-2',-14),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  vitahuset=stopp('vitahuset',lambda t:[(t['namn']+L['13']+.05,'nalle-wow/nalle-wow-1',-15.9),(H_['ut2']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(H_['ut1'],FONT,-34,H_['ut2']-H_['ut1']),(H_['fontan']-.05,FONT,-22,t['aker']-t['handl']+2.),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  gasen=stopp('gasen',lambda t:[(t['vem']-.25,'prassel-gras/prassel-gras-1',-18),(t['kliv']+.1,'prassel-gras/prassel-gras-2',-18),(t['kliv']+.7,KACKEL+'-1',-20),(t['pop']+.15,KACKEL+'-2',-14),*((H_[f'unge{i}']+.35,PIP+f'-{i+1}',-20) for i in range(3)),(t['handl']+3.3+L['20']+.1,'nalle-fniss/nalle-fniss-4',-2.7),(t['k2']+.9,'plask/plask-1',-24),
      *((H_[f'plums{i}']-.03,E+f'plums-{i+1}',-10) for i in range(3)),(H_['plums2']+.3+L['21']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']-.6,KACKEL+'-2',-22),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  washingtontornet=stopp('washingtontornet',lambda t:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['namn']+L['41']+.05,'nalle-wow/nalle-wow-1',-15.9),(U['m43']+L['43']+.1,'nalle-fniss/nalle-fniss-4',-2.7),(U['vind']-.1,'sus/sus-1',-20,U['tyst']-U['vind']+1.),(U['hel']+.25+L['45']+.05,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-washington-tider.txt (fika/src/washington.rs: FALLER, GAR, KLATTRAR)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-washington-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-washington'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['fakta_0']+L['31']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(l1+1.66,'pling/pling-1',-12),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.3,'tvattbjorn-gullig/tvattbjorn-gullig-3',-18),(l2+1.1,'skrap-bark/skrap-bark-1',-26,1.2),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-washington.json (../stopp/src/slut_washington.rs)
Z=json.load(open('plattor/slut-washington.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-washington'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),'tvattbjorn-gullig/tvattbjorn-gullig-5',-16),(efter(1),FONT,-26,1.),(efter(2),KACKEL+'-1',-19),(efter(3),'glimt/glimt-2',-12),(efter(4),'glimt/glimt-1',-12),(efter(5),'prassel-krona/prassel-krona-2',-20),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['framme'],FONT,-28,Z['nara']-Z['framme']),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']+.2,'tvattbjorn-gullig/tvattbjorn-gullig-2',-17),(Z['nick']+.8,KACKEL+'-1',-22),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
# ljud som inte finns än hoppas över, och skrivs ut
import os
def finns(e): f=(e[1] if e[1].startswith('../../..') else R+'/assets/ljud/effekter/'+e[1])+'.m4a'; ok=os.path.exists(f); ok or print('SAKNAS',e[1]); return ok
for d in STOPP.values(): d['eff']=[e for e in d['eff'] if finns(e)]
