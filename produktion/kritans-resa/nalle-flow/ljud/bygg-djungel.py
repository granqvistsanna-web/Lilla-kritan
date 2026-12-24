"""Ljudet till 107 Bussen till djungeln: Malin, effekterna ur manus.md och bussljud C med samma recept som bygg-is.py (koden därifrån). Tiderna ur plattor/ (rendera-djungel.sh),
så ljudet följer bilden. Hela filmen: AVSNITT=djungeln python3 ljud/bygg-gard.py ljud/djungel-mix.wav <melodi> -13.9
python3 ljud/bygg-djungel.py grodan ut.wav      (från nalle-flow/)  en del för sig: grodan apan sengangaren fika papegojan slut"""
import re,subprocess,sys,json,os,glob,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000; R='../../..'; ef=R+'/assets/ljud/effekter/'; ro=R+'/assets/ljud/roster/bussen-till-djungeln/'; o=R+'/produktion/ljud-original/047-buss/'
db=lambda x:10**(x/20)
REP={int(os.path.basename(f)[:2]):os.path.basename(f)[:-4] for f in glob.glob(ro+'*.m4a')}      # replikens nummer i manus → filen
def m(t,nr,*g): return (t,REP[nr],*g)
def T_(n): x=open(f'plattor/djungel-{n}.txt').read(); return {**{a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',x)},'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
# replikerna nr…nr+5 på stoppets egna tider (stopp/src/lib.rs: Tider): vem, namnet, vad djuret gör, nallen svarar, hej då, nu åker vi. handl: papegojan tutar först
def stopp(n,nr,eff,forst=None,handl=.6):
    T=T_(n); ord=(T['vem'],T['pop']+.7,T['handl']+handl,T['harm']+1.6,T['hejda'],T['tut']+.7)
    return dict(slut=T['slut'],broms=(3,5),tut=T['tut'],malin=([m(1.9,forst)] if forst else [])+[m(t,nr+i) for i,t in enumerate(ord)],
        eff=[(T['pop'],'pop/pop-2',-3.1),(T['pop']+.05,'glimt/glimt-1',-7)]+eff(T)+[(T['tut'],'leksakstut/leksakstut-2',-6)])
STOPP=dict(
  grodan=stopp('grodan',5,lambda T:[(2.2,'prassel-lov/prassel-lov-1',-10),(T['kliv'],'hopp-mjuk/hopp-mjuk-1',-9),(T['kliv1']-.1,'landa-mjuk/landa-mjuk-1',-10),(T['pop']+.2,'groda-nyfiken/groda-nyfiken-1',-4),
    (T['handl']+.33,'boing/boing-2',-9),(T['handl']+1.52,'landa-mjuk/landa-mjuk-1',-8),(T['k2']+.65,'hopp-mjuk/hopp-mjuk-1',-8),(T['k2']+1.1,'landa-mjuk/landa-mjuk-1',-12),(T['k2']+1.4,'nalle-fniss/nalle-fniss-4',-14),(T['nick']+.1,'groda-nyfiken/groda-nyfiken-2',-6)]),
  apan=stopp('apan',11,lambda T:[(2.4,'prassel-krona/prassel-krona-1',-16),(T['kliv']-.1,'prassel-krona/prassel-krona-3',-8),(T['pop']+.2,'apa/apa-1',-5),
    (T['handl']+.4,'gung-knarr/gung-knarr-1',-16),(T['k2']+.75,'nalle-glad/nalle-glad-1',-12),(T['nick']+.1,'apa/apa-2',-6)]),
  sengangaren=stopp('sengangaren',34,lambda T:[(.4,'porl/porl-1',-2),(2.2,'porl/porl-1',-4),(T['kliv'],'prassel-lov/prassel-lov-1',-7),(T['pop']+.25,'sengangare-suck/sengangare-suck-1',-5),(T['k2']+.4,'nalle-nojd/nalle-nojd-1',-14),(T['nick']+.1,'sengangare-suck/sengangare-suck-2',-7)],33),
  papegojan=stopp('papegojan',41,lambda T:(lambda h,b:[(0,'regn-lovtak/regn-lovtak-1',-9,5.2),(T['kliv']-.1,'vingflax/vingflax-3',-10),
    (h,'leksakstut/leksakstut-5',-6),(h+1.35,'papegoja-tut/papegoja-tut-1',0),(h+1.6,'nalle-oj/nalle-oj-5',-11),(b,'leksakstut/leksakstut-5',-6),(b+.6,'leksakstut/leksakstut-5',-6),(b+1.6,'papegoja-tut/papegoja-tut-1',0),(b+2.2,'papegoja-tut/papegoja-tut-2',0),
    (T['k2']+.25,'nalle-fniss/nalle-fniss-5',-14),(T['nick']+.12,'papegoja-tut/papegoja-tut-3',-3)])(T['handl'],T['k2']-3.2),40,2.35))
# fikapausen: plattor/fika-djungeln-tider.txt (fika/src/djungeln.rs), nivåerna som 104:s och 106:s
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-djungeln-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,l:F[f'fraga_{i}']+l+.45
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),
  malin=[m(F['paus'],17),m(F['vill'],18),m(F['kul'],19),m(F['dricker'],30,2),m(F['rit0_0']-.1,20)]+[m(F[f'{a}_{i}'],21+3*i+j) for i in range(3) for j,a in enumerate(('fraga','namn'))]
        +[m(F['fakta_0'],23),m(F['fakta_1'],26),m(F['fakta_2'],29),m(F['tack'],31),m(F['aker'],32)],
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+2.2,'nalle-mums/nalle-mums-1',-13),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (svar(0,1.67),'nalle-ooo/nalle-ooo-1',-13),(F['liv_0']-.1,'regn-droppar/regn-droppar-1-stark',-9,3.9),(F['fakta_0']+2.05,'nalle-aaa/nalle-aaa-1',-13),
       (svar(1,.96),'nalle-hmm/nalle-hmm-1',-13),(l1+.75,'glimt/glimt-1',-7),(l1-.2,'nalle-ah/nalle-ah-1',-13),
       (svar(2,1.19),'nalle-ooo/nalle-ooo-2',-13),(l2+.05,'prassel-lov/prassel-lov-1',-14),(l2+.7,'hopp-mjuk/hopp-mjuk-1',-9),(l2+1.55,'landa-mjuk/landa-mjuk-1',-11),(l2+1.0,'nalle-wow/nalle-wow-1',-13),(F['fakta_2']+1.4,'groda-mysig-suck/groda-mysig-suck-1',-7),(F['tack']+1.15,'nalle-tack/nalle-tack-1',-12)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-djungeln.json (../stopp/src/slut_djungeln.rs)
Z=json.load(open('plattor/slut-djungeln.json')); O=Z['ord']; ZL=[1.03,.92,1.28,1.07,1.24,.95,1.74]
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,
  malin=[m(Z['sett'],47)]+[m(t,48+i) for i,t in enumerate(O)]+[m(Z[a],nr) for a,nr in (('framme',55),('tack',56),('fin',57),('da',58),('plats',59),('hejda',60))],
  eff=[(t-.25,'pop/pop-2',-6) for t in O]
      +[(O[0]+ZL[0]-.05,'groda-prat/groda-prat-1',-7),(O[1]+ZL[1]-.05,'apa/apa-1',-8),(O[2]+ZL[2]-.05,'sengangare-suck/sengangare-suck-2',-7),(O[3]+ZL[3]-.05,'papegoja-tut/papegoja-tut-1',-3),
        (O[4]+.2,'regn-droppar/regn-droppar-1-stark',-11,3.2),(O[5]-.2,'glimt/glimt-1',-8),(O[6]+.1,'prassel-lov/prassel-lov-1',-10),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['ptut'],'papegoja-tut/papegoja-tut-1',-1),(Z['brum'],'nalle-nojd/nalle-nojd-2',-12),
        (Z['nick'],'groda-nyfiken/groda-nyfiken-2',-10),(Z['nick']+.3,'apa/apa-2',-12),(Z['nick']+.55,'sengangare-suck/sengangare-suck-2',-13),(Z['nick']+.9,'papegoja-tut/papegoja-tut-3',-8),(Z['hejda']+1.98,'nalle-hejda/nalle-hejda-1',-12),
        (Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
if __name__=='__main__': kod=open('ljud/bygg-is.py').read(); exec(kod[kod.index('def las('):])
