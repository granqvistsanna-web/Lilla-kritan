"""Ljudet till 141 Bussen till Polen: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-polen.sh). Som bygg-london.py.
Hela filmen, från nalle-flow/: AVSNITT=polen python3 ljud/bygg-gard.py ljud/polen-mix.wav <melodi> -14.8
Malins rader och tider är samma lista som textförhandsvisningen (text-polen.py). Nallens nivåer: verktyg/nalleljud.json. Ljuden valda av Sanna 30/12."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-polen.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-polen/'
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/polen-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
KL='albatross-klapper/albatross-klapper-1'; PUFF='noshorning-puff/noshorning-puff-3'; ELD='drak-pust/drak-pust-1'
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
H,U=T_.tid('hus-ute'),T_.tid('drake-ute')          # byn() och elden() i polen.rs
STOPP={
  'storken':stopp('storken',lambda t:[(t['vem']+.2,'prassel-gras/prassel-gras-1',-6),(t['kliv'],'prassel-gras/prassel-gras-1',-3),(t['kliv']+1.3,'prassel-gras/prassel-gras-2',-8),(t['handl']+.1,KL,-9,.8),(t['handl']+.8,KL,-11,.85),(rad('storken','7')+L['7']+.05,'nalle-fniss/nalle-fniss-4',-2.7),
      (t['k2']+.35,KL,-8),(rad('storken','8')+L['8']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  'malade-huset':stopp('malade-huset',lambda t:[(t['pop']+.7+L['13']+.05,'nalle-wow/nalle-wow-1',-15.9),(H['luckor']+.1,'garderob-knarr/garderob-knarr-1',-15),(H['luckor']+1.45,'pling/pling-1',-8),(H['inn']+.3,'glimt/glimt-2',-13),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(t['tut']+2.2,'tag-tjoff/tag-tjoff-1',10),(t['tut']+4.2,'tag-tjoff/tag-tjoff-1',8)]),
  'visenten':stopp('visenten',lambda t:[(t['kliv']+.2,'triceratops-steg/triceratops-steg-1',-14),(t['pop']+.15,PUFF,-15),(rad('visenten','19')+L['19']+.05,'nalle-wow/nalle-wow-1',-15.9),(t['handl']+.1,'prassel-gras/prassel-gras-2',-3),(t['handl']+.9,'prassel-gras/prassel-gras-1',-4),(rad('visenten','20')+L['20']+.05,'nalle-fniss/nalle-fniss-4',-2.7),
      (rad('visenten','21')+L['21']+.05,'nalle-wow/nalle-wow-2',-8.6),(t['nick']+.1,PUFF,-19),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  'draken':stopp('draken',lambda t:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['pop']+.4+L['41']+.05,'nalle-wow/nalle-wow-1',-15.9),(U['nar']+.75,'glimt/glimt-2',-10),(U['nar']+.85,'pling/pling-3',-12),(U['eld1']+.02,ELD,-1),(U['inn']+.05,'nalle-oj/nalle-oj-5',-7.6),(U['inn']+1.2,'nalle-fniss/nalle-fniss-4',-2.7),(U['eld2']+.02,ELD,-4),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)])}
# fikapausen: plattor/fika-polen-tider.txt (fika/src/polen.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-polen-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
KLAPP=l2+1.3+L['37']+.25          # KLAPPER i fika/src/polen.rs
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-polen'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['fakta_0']+L['31']+.15,'nalle-fniss/nalle-fniss-4',-2.7),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.1,'prassel-ho/prassel-ho-1',-14),(KLAPP,KL,-14,.95),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[(l1+.1+.21*i+.36,'hopp-mjuk/hopp-mjuk-1',-20) for i in range(12)]          # varje pappersbit lägger sig med ett litet duns
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-polen.json (../stopp/src/slut_polen.rs)
Z=json.load(open('plattor/slut-polen.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-polen'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(O[0]+.2,KL,-17,.9),(efter(2),PUFF,-20),(efter(3),'glimt/glimt-2',-13),(efter(5),'glimt/glimt-1',-14),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']+.15,KL,-15,.95),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
