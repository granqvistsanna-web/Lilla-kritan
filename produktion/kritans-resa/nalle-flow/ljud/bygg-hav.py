"""Ljudet till 120 Bussen till havet: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-hav.sh). Som bygg-mada.py.
Hela filmen, från nalle-flow/: AVSNITT=havet python3 ljud/bygg-gard.py ljud/hav-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-hav.py). Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-hav.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-havet/'; E='../../../avsnitt/120-bussen-till-havet/ljud/'      # djurens läten
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/hav-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
H='simma/simma'; m44=rad('delfinen','44')+L['44']; m45=rad('delfinen','45')      # delfinens varv: tomt vatten i 2 s efter Malins fråga, sedan in från höger 1,9 s före "Där är den!"
STOPP=dict(
  krabban=stopp('krabban',lambda t:[(t['kliv']+.2+.24*k,f'tass/tass-{k%3+1}',-22) for k in range(int((t['kliv1']-t['kliv']-.2)/.24))]+[(rad('krabban','7')+.35*k,f'tass/tass-{k%3+1}',-19) for k in range(4)]+[(t['handl']+.1,E+'krabba-klapper-1',-12),(t['handl']+.6+L['8']+.1,E+'krabba-klapper-2',-15)]
    +[(t['k2']+.6+.42*k,f'tass-klapp/tass-klapp-{k%3+1}',-13) for k in range(5)]+[(t['harm']+1.6+L['9']+.05,'nalle-glad/nalle-glad-2',-15),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  skoldpaddan=stopp('skoldpaddan',lambda t:[(t['kliv']+.1,H+'-2',-20),(rad('skoldpaddan','13b')+.2,H+'-1',-22),(rad('skoldpaddan','15b')+.3,H+'-2',-22),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  blackfisken=stopp('blackfisken',lambda t:[(rad('blackfisken','18')-.35,'plopp/plopp-1',-14),(t['kliv']+.1,'blubb/blubb-3',-12),(rad('blackfisken','20')+.2,'glimt/glimt-1',-12),(t['handl']+.2,'blubb/blubb-4',-12),(t['harm']+1.6+L['22']+.05,'nalle-hej/nalle-hej-1',-4.4),(t['hejda']+L['23']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  delfinen=stopp('delfinen',lambda t:[(t['kliv']+.1,H+'-3',-18),(t['pop']+.15,E+'delfin-2',-12),(t['handl']+.2,H+'-3',-18),(t['handl']+.6+L['43']+.05,'nalle-ooo/nalle-ooo-2',-16.3),(m44+1.4,E+'delfin-2',-24),(m45-1.8,H+'-3',-18),(m45+L['45']+.05,'nalle-oj/nalle-oj-5',-7.6),
    (rad('delfinen','46')+L['46']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(t['nick']+.1,E+'delfin-2',-14),(t['hejda']+L['47']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-havet-tider.txt (fika/src/havet.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-havet-tider.txt'))}; l0,l1,l2=(F[f'liv_{i}'] for i in range(3)); svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-havet'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['28']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['29']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'31'),'nalle-ah/nalle-ah-1',-6.4),(l0+.35,'glimt/glimt-1',-9),(l0+1.6,'vagor/vagor-1',-22,2.),(F['fakta_0']+L['32']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'33'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'34'),'nalle-ah/nalle-ah-2',-10),(l1+.3,H+'-1',-24),
       (svar(2,'36'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'37'),'nalle-wow/nalle-wow-2',-8.6),(l2+.3,'plopp/plopp-1',-15),(F['fakta_2']+L['38']+.1,'nalle-aaa/nalle-aaa-3',-7.7),(F['tack']+L['39']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-havet.json (../stopp/src/slut_havet.rs)
Z=json.load(open('plattor/slut-havet.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(50+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-havet'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'krabba-klapper-2',-17,.9),(efter(1),H+'-2',-20,1.),(efter(2),'blubb/blubb-4',-15),(efter(3),E+'delfin-2',-15),(efter(4),'glimt/glimt-2',-12),(efter(5),'glimt/glimt-1',-12),(efter(6),'glimt/glimt-2',-12),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-1',-14),
        (Z['nick'],E+'krabba-klapper-2',-19,.9),(Z['nick']+.6,E+'delfin-2',-18),(Z['hejda']+L['62']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
