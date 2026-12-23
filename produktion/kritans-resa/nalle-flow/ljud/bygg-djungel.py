"""Ljudet till stoppen i 107 Bussen till djungeln: effekterna och bussljud C med samma recept som bygg-is.py (koden därifrån). Tiderna ur plattor/djungel-<del>.txt.
python3 ljud/bygg-djungel.py grodan ut.wav      (från nalle-flow/). Utan Malin ännu: ingen loudnorm, för den skulle dra upp motorn när rösten saknas."""
import re,subprocess,sys,json,os,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000; R='../../..'; ef=R+'/assets/ljud/effekter/'; ro=R+'/assets/ljud/roster/bussen-till-djungeln/'; o=R+'/produktion/ljud-original/047-buss/'
db=lambda x:10**(x/20)
def T_(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/djungel-{n}.txt').read())}
def stopp(n,eff): T=T_(n); return dict(slut=T['slut'],broms=(3,5),tut=T['tut'],malin=[],eff=[(T['pop'],'pop/pop-2',-3.1),(T['pop']+.05,'glimt/glimt-1',-7)]+eff(T)+[(T['tut'],'leksakstut/leksakstut-2',-6)])
STOPP=dict(
  grodan=stopp('grodan',lambda T:[(2.2,'prassel-lov/prassel-lov-1',-10),(7.45,'hopp-mjuk/hopp-mjuk-1',-9),(8.70,'landa-mjuk/landa-mjuk-1',-10),(T['pop']+.2,'groda-nyfiken/groda-nyfiken-1',-4),
    (T['handl']+.33,'boing/boing-2',-9),(T['handl']+1.52,'landa-mjuk/landa-mjuk-1',-8),(T['k2']+.65,'hopp-mjuk/hopp-mjuk-1',-8),(T['k2']+1.1,'landa-mjuk/landa-mjuk-1',-12),(T['k2']+1.4,'nalle-fniss/nalle-fniss-4',-14),(T['nick']+.1,'groda-nyfiken/groda-nyfiken-2',-6)]),
  apan=stopp('apan',lambda T:[(2.4,'prassel-krona/prassel-krona-1',-16),(8.6,'prassel-krona/prassel-krona-3',-8),(T['pop']+.2,'apa/apa-1',-5),
    (T['handl']+.4,'gung-knarr/gung-knarr-1',-16),(T['k2']+.75,'nalle-glad/nalle-glad-1',-12),(T['nick']+.1,'apa/apa-2',-6)]),
  sengangaren=stopp('sengangaren',lambda T:[(.4,'porl/porl-1',-2),(2.2,'porl/porl-1',-4),(8.5,'prassel-lov/prassel-lov-1',-7),(T['pop']+.25,'sengangare-suck/sengangare-suck-1',-5),(T['k2']+2.2,'nalle-nojd/nalle-nojd-1',-14),(T['nick']+.1,'sengangare-suck/sengangare-suck-2',-7)]),
  papegojan=stopp('papegojan',lambda T:(lambda h,b:[(0,'regn-lovtak/regn-lovtak-1',-9,5.2),(8.0,'vingflax/vingflax-3',-10),
    (h,'leksakstut/leksakstut-5',-6),(h+1.35,'papegoja-tut/papegoja-tut-1',0),(h+1.6,'nalle-oj/nalle-oj-5',-11),(b,'leksakstut/leksakstut-5',-6),(b+.6,'leksakstut/leksakstut-5',-6),(b+1.6,'papegoja-tut/papegoja-tut-1',0),(b+2.2,'papegoja-tut/papegoja-tut-2',0),
    (T['k2']+.25,'nalle-fniss/nalle-fniss-5',-14),(T['nick']+.12,'papegoja-tut/papegoja-tut-3',-3)])(T['handl'],T['k2']-3.2)))
kod=open('ljud/bygg-is.py').read(); kod=kod[kod.index('def las('):]; assert 'loudnorm=I=-15:TP=-1.5:LRA=11' in kod
exec(kod if STOPP[sys.argv[1]]['malin'] else kod.replace('loudnorm=I=-15:TP=-1.5:LRA=11','volume=8dB,alimiter=limit=.84:level=0'))
