"""Ljudet till 110 Bussen till floden: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-flod.sh), så ljudet följer bilden.
Hela filmen: AVSNITT=floden python3 ljud/bygg-gard.py ljud/flod-mix.wav <melodi> -13.9      En del för sig: python3 ljud/bygg-flod.py strutsen ut.wav   (från nalle-flow/)
Så länge Malin inte är inspelad används skissrösten (avsnitt/110-bussen-till-floden/skissrost.py), lika lång som uppskattningen i langder.py."""
import re,sys,json,subprocess,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=48000; R='../../..'; ef=R+'/assets/ljud/effekter/'; ro=R+'/assets/ljud/roster/bussen-till-floden/'; o=R+'/produktion/ljud-original/047-buss/'; A=R+'/avsnitt/110-bussen-till-floden'
db=lambda x:10**(x/20)
sys.path.insert(0,A); from langder import rader
RADER=rader(); REP={r[0]:r[1] for r in RADER}; L={r[0]:r[3] for r in RADER}
if not all(r[4] for r in RADER): ro=A+'/skissrost/'; print('OBS: skissröst, inte Malin')
def jamn(nr):      # raderna skiljer 9 LU i Malins tagningar (28/12): 70 % av vägen mot -16 LUFS (starkaste 0,4 s), högst 3,5 dB
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f'{ro}{REP[nr]}.m4a','-af','apad=pad_dur=1,ebur128','-f','null','-'],capture_output=True,text=True).stderr
    return round(float(np.clip(.7*(-16-max(float(x) for x in re.findall(r'M:\s*(-?[\d.]+)',e))),-3.5,3.5)),1)
def m(t,nr): return (t,REP[nr],jamn(nr))
def T_(n): x=open(f'plattor/flod-{n}.txt').read(); return {**{a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',x)},'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,malin,eff):
    T=T_(n); e,z=malin(T),eff(T)
    return dict(slut=T['slut'],broms=(3,5),tut=T['tut'],malin=[m(*x) for x in e],eff=[(T['pop'],'pop/pop-2',-3.1),(T['pop']+.05,'glimt/glimt-1',-7)]+z+[(T['tut'],'leksakstut/leksakstut-2',-6)])
def gnugg(T): a,b=T['handl']+.8,T['nick']-.9; return [(a+k/2.3-.18,f'skrap-bark/skrap-bark-{k%2+1}',-18) for k in range(int((b-a)*2.3)+1)]      # ett drag per halv sväng (fl_kliar i floden.rs, 1,15 Hz)
def springer(T):      # ett steg varje gång en fot sätts i (spring() och SPRINGSTEG i floden.rs), svagare när strutsen kommer bort
    i=lambda x:np.clip(x,0,1)**3-.5*np.clip(x,0,1)**4+max(x-1,0); vag=lambda u:409.5*i((u-.5)/1.3)+576*i((u-3.2)/1.2)
    ut=[]; n=1
    for u in np.arange(0,5.6,.005):
        if vag(u)/330>=.5*n-.25: ut.append((T['tut']+float(u)-.02,f'struts-steg/struts-steg-{n%2+1}',-14-max(u-4.2,0)*6)); n+=1
    return ut
bubbla=lambda T:(lambda b:(b,b+1.8,max(b+1.8+L['45']-1.1,b+2.6),T['harm']))(T['handl']+.6+L['44']+.2)      # börjar växa, 45, släpper, spricker (extra() i floden.rs)
STOPP=dict(
  strutsen=stopp('strutsen',lambda T:[(T['vem'],'05'),(T['pop']+.7,'06'),(T['pop']+1.1+L['06']+.15,'06b'),(T['handl']+.6,'07'),(T['hejda'],'09'),(T['tut']+.7,'10')],
    lambda T:[(T['kliv']-.1,'prassel-gras/prassel-gras-1',-9),(T['pop']+.1,'struts-hoo/struts-hoo-1',-12),(T['handl']+.05,'fjader-prassel/fjader-prassel-1',-17),(T['handl']+.55,'fjader-prassel/fjader-prassel-2',-8),(T['nick']+.1,'struts-hoo/struts-hoo-2',-13)]+springer(T)),
  noshorningen=stopp('noshorningen',lambda T:[(T['vem'],'11'),(T['pop']+.7,'12'),(T['pop']+1.1+L['12']+.15,'12b'),(T['handl']+.6,'13')]+[(T['harm']+1.25,'14')]+[(T['hejda'],'15'),(T['tut']+.7,'16')],
    lambda T:[(T['kliv'],'triceratops-steg/triceratops-steg-1',-12),(T['pop']+.2,'noshorning-puff/noshorning-puff-3',-13)]+gnugg(T)+[(T['harm'],'nalle-wow/nalle-wow-1',-12)]+[(T['handl']+1.2,'prassel-lov/prassel-lov-1',-12),(T['handl']+2.6,'prassel-lov/prassel-lov-1',-14),(T['nick']+.1,'noshorning-puff/noshorning-puff-1',-13)]),
  krokodilen=stopp('krokodilen',lambda T:(lambda h:[(1.9,'17'),(T['vem'],'18'),(T['vem']+L['18']+.45,'19'),(T['pop']+.7,'20'),(h,'21'),(h+L['21']+.9,'22'),(T['harm']+2.1,'23'),(T['hejda'],'24'),(T['tut']+.7,'25')])(T['handl']+4.9),
    lambda T:[(T['vem']-.6,'glimt/glimt-1',-7),(T['vem']-.6,'nalle-oj/nalle-oj-5',-13),(T['kliv'],'blubb/blubb-3',-12),(T['pop']+.2,'krokodil-brum/krokodil-brum-1',-13),(T['handl']+.45,'plask/plask-1',-13),(T['handl']+4.4,'landa-mjuk/landa-mjuk-1',-12),
      (T['handl']+4.9+L['21']+.35,'krokodil-brum/krokodil-brum-2',-14),(T['k2']+.35,'nalle-gasp/nalle-gasp-3',-13),(T['nick']+.1,'krokodil-brum/krokodil-brum-1',-13)]),
  flodhasten=stopp('flodhasten',lambda T:[(T['vem'],'42'),(T['pop']+.7,'43'),(T['handl']+.6,'44'),(bubbla(T)[1],'45'),(T['harm']+1.6,'46'),(T['hejda'],'47'),(T['tut']+.7,'48')],
    lambda T:(lambda b:[(T['kliv'],'blubb/blubb-3',-10),(T['pop']+.2,'gissa-flodhast/gissa-flodhast-1',-6),(T['handl']+.7,'blubb/blubb-4',-7),(b[2],'swoosh/swoosh-1',-20),(b[3],'plopp/plopp-1',-3),(b[3]+.05,'glimt/glimt-1',-9),(b[3]+.12,'nalle-oj/nalle-oj-5',-10),
      (b[3]+.95,'nalle-fniss/nalle-fniss-5',-13),(T['nick']+.1,'gissa-flodhast/gissa-flodhast-1',-12),(T['nick']+.4,'blubb/blubb-4',-14)])(bubbla(T))))
# fikapausen: plattor/fika-floden-tider.txt (fika/src/floden.rs), nivåerna som 104:s, 106:s och 107:s
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-floden-tider.txt'))}; l0,l1,l2=(F[f'liv_{i}'] for i in range(3)); svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),
  malin=[m(F['paus'],'26'),m(F['vill'],'27'),m(F['kul'],'28'),m(F['dricker'],'28b'),m(F['rit0_0']-.1,'29')]+[m(F[f'{a}_{i}'],str(30+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[m(F['tack'],'40'),m(F['aker'],'41')],
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+2.75,'nalle-mums/nalle-mums-1',-13),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (svar(0,'30'),'nalle-ooo/nalle-ooo-1',-13),(l0+.15,'lera/lera-3',-6),(l0+1.55,'lera/lera-3',-6),(F['fakta_0']+L['32']+.15,'nalle-fniss/nalle-fniss-4',-14),
       (svar(1,'33'),'nalle-hmm/nalle-hmm-1',-13),(l1,'porl/porl-1',-12,2.6),(l1+.5,'prassel-gras/prassel-gras-2',-12),(F['fakta_1']+L['35']+.1,'nalle-ah/nalle-ah-1',-13),
       (svar(2,'36'),'nalle-ooo/nalle-ooo-2',-13),(.3,'bat-forbi/bat-forbi-1',-19),(l2+.5,'bat-motor/bat-motor-1',-20,F['upp0']-l2-.3),(F['fakta_2']+L['38']+.1,'nalle-glad/nalle-glad-2',-13),(F['tack']+1.15,'nalle-tack/nalle-tack-1',-12)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-floden.json (../stopp/src/slut_floden.rs)
Z=json.load(open('plattor/slut-floden.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(50+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,
  malin=[m(Z['sett'],'49')]+[m(t,str(50+i)) for i,t in enumerate(O)]+[m(Z[a],nr) for a,nr in (('framme','57'),('tack','58'),('fin','59'),('da','60'),('plats','61'),('hejda','62'))],
  eff=[(t-.25,'pop/pop-2',-6) for t in O]
      +[(efter(0),'struts-hoo/struts-hoo-2',-14),(efter(1),'noshorning-puff/noshorning-puff-1',-14),(efter(2),'krokodil-brum/krokodil-brum-1',-14),(efter(3),'blubb/blubb-4',-10),
        (efter(4),'lera/lera-3',-9),(O[5]+.1,'prassel-gras/prassel-gras-1',-12),(O[6]-.4,'bat-motor/bat-motor-1',-20,3.6),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-12),
        (Z['nick'],'struts-hoo/struts-hoo-2',-17),(Z['nick']+.35,'noshorning-puff/noshorning-puff-1',-17),(Z['nick']+.6,'krokodil-brum/krokodil-brum-1',-17),(Z['nick']+.9,'gissa-flodhast/gissa-flodhast-1',-13),(Z['hejda']+1.98,'nalle-hejda/nalle-hejda-1',-12),
        (Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
STOPP['flodhasten']['dampa']=((h:=T_('flodhasten')['harm'])-1.5,h,-9)      # tyst medan bubblan vilar mot rutan, plopp på harm
if __name__=='__main__': kod=open('ljud/bygg-is.py').read(); exec(kod[kod.index('def las('):])
