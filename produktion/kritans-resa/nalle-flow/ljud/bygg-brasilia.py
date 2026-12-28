"""Ljudet till 131 Bussen till Brasilia: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-brasilia.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=brasilia python3 ljud/bygg-gard.py ljud/brasilia-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-brasilia.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-brasilia.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-brasilia/'; E='../../../avsnitt/131-bussen-till-brasilia/ljud/'      # tukanens läte, kapybarans pip och vattnet som kluckar
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/brasilia-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
def ute(d): return {a:float(b) for a,b in (r.split() for r in open(f'plattor/kamera-brasilia-{d}-ute.txt'))}
U,G,V,K=(ute(d) for d in ('tukan','katedral','bro','kapybara'))
STOPP=dict(
  # två hopp ut ur bladen, frukten som är nere, och lätet när den poppar och nickar
  tukanen=stopp('tukanen',lambda t:[(t['kliv']+.02,'prassel-lov/prassel-lov-1',-14),(t['kliv']+.72,'tass/tass-1',-21),(t['kliv1']-.1,'tass/tass-1',-21),(t['pop']+.15,E+'tukan-1',-15),(U['frukt'],'pop/pop-2',-22),(U['nere'],'pop/pop-2',-13),(t['handl']+2.85+L['7']+.1,'nalle-fniss/nalle-fniss-4',-2.7),(t['k2']+.7+L['8']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(t['nick']+.05,E+'tukan-2',-18),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  # glaset tänds i tre färger på orden, ett litet glitter vardera
  katedralen=stopp('katedralen',lambda t:[(t['pop']+.7+L['13']+.1,'nalle-wow/nalle-wow-1',-15.9),(t['k2']+.35,'nalle-ooo/nalle-ooo-2',-16.3),*[(G[g],'glimt/glimt-2',-19) for g in ('bla','gron','vit')],(t['nick'],'pling/pling-1',-15),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  trebagsbron=stopp('trebagsbron',lambda t:[(t['kliv']-.6,E+'klucka-1',-27,3.2),(t['pop']+.7+L['19']+.05,'nalle-ooo/nalle-ooo-3',-11.7),(t['handl']+1.,E+'klucka-1',-29,3.2),(t['k2']+.2,E+'klucka-1',-29,3.2),(t['k2']+.6+L['21']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['k3']+.35,'glimt/glimt-1',-14),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  # inget ljud medan kapybaran gäspar: melodin ensam
  kapybaran=stopp('kapybaran',lambda t:[(t['vem']-1.6,'nalle-ooo/nalle-ooo-3',-11.7),(t['kliv']+.1,'prassel-gras/prassel-gras-1',-16),(t['pop']+.12,E+'pip-1',-16),(t['pop']+.7+L['41']+.05,'nalle-wow/nalle-wow-1',-15.9),(K['landar1']+.1,'fagel-pip/fagel-pip-1',-15),(K['huvud']+.1,'fagel-pip/fagel-pip-1',-15),(K['m43']+L['43']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(K['m45']+L['45']+.1,'nalle-nojd/nalle-nojd-2',-18.2),(t['nick']+.05,E+'pip-1',-19),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-brasilia-tider.txt (fika/src/brasilia.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-brasilia-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-brasilia'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['fakta_0']+L['31']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l1+1.05,'studs/studs-1',-15),(l2+.3,E+'klucka-1',-25,3.2),(l2+3.8,E+'klucka-1',-30,3.2),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[(F[f'rit0_{i}']+3.8,f'krita-ritar/krita-ritar-{(i+1)%3+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']-3.8) for i in range(3)]   # ljudfilen är 4 s, teckningarna längre
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-brasilia.json (../stopp/src/slut_brasilia.rs)
Z=json.load(open('plattor/slut-brasilia.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-brasilia'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'tukan-2',-20),(efter(1),'glimt/glimt-1',-12),(efter(2),E+'klucka-1',-29,1.2),(efter(3),E+'pip-1',-20),(efter(6),'glimt/glimt-2',-14),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['framme']+.3,'glimt/glimt-1',-14),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick'],E+'tukan-2',-21),(Z['nick']+.55,'fagel-pip/fagel-pip-1',-20),(Z['nick']+1.,'glimt/glimt-2',-16),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
