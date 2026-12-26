"""Ljudet till 123 Bussen till Madagaskar: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-mada.sh). Som bygg-flod.py.
Hela filmen, från nalle-flow/: AVSNITT=madagaskar python3 ljud/bygg-gard.py ljud/mada-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-mada.py). Före inspelningen 28/12 hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-mada.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-madagaskar/'; E='../../../avsnitt/123-bussen-till-madagaskar/ljud/'      # djurens läten
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/mada-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
steg=lambda a,b,d,f,g:[(a+k*d,f'{f}-{k%n+1}',g) for n in (3,) for k in range(int((b-a)/d))]
fg=rad('kameleonten','44'); fr=rad('kameleonten','45')
STOPP=dict(
  lemuren=stopp('lemuren',lambda t:[(t['kliv']-.1,'prassel-gras/prassel-gras-1',-9),(t['pop']+.2,E+'lemur-1',-8),(t['handl']+.1,'prassel-gras/prassel-gras-2',-14),(t['k2']+.5,'nalle-nojd/nalle-nojd-1',-14),(t['nick']+.1,E+'lemur-2',-11),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  flamingon=stopp('flamingon',lambda t:[(t['kliv']+.35+.6*k,'plask/plask-4',-6) for k in range(3)]+[(t['pop']+.2,E+'flamingo-1',-9),(t['handl']+.9,'blubb/blubb-3',-9),(t['k2']+.5,'nalle-hmm/nalle-hmm-1',-11.2),(t['nick']+.1,E+'flamingo-1',-13),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  geckon=stopp('geckon',lambda t:steg(t['kliv']+.2,t['kliv1'],.22,'tass/tass',-20)+[(t['pop']+.2,E+'gecko-1',-11),(rad('geckon','20')+.1,'glimt/glimt-1',-12)]+steg(t['handl']+.2,t['nick']-.6,.26,'tass/tass',-18)+[(rad('geckon','22')+L['22']+.05,'nalle-ooo/nalle-ooo-1',-16.3),(t['hejda']+L['23']+.1,'nalle-hejda/nalle-hejda-3',-8.4),(t['nick']+.1,E+'gecko-1',-14)]),
  kameleonten=stopp('kameleonten',lambda t:[(t['kliv']-.2,'prassel-lov/prassel-lov-1',-12),(t['handl'],'glimt/glimt-2',-10),(fg+L['44']+.1,'nalle-oj/nalle-oj-5',-7.6),(fr-1.6,'glimt/glimt-2',-10),(fr+L['45']+.05,'nalle-wow/nalle-wow-1',-9)]
    +[(t['k2']+.75+.42*k,f'tass-klapp/tass-klapp-{k%3+1}',-13) for k in range(5)]+[(rad('kameleonten','46')+L['46']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(t['hejda']+L['47']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-madagaskar-tider.txt (fika/src/madagaskar.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-madagaskar-tider.txt'))}; l0,l1,l2=(F[f'liv_{i}'] for i in range(3)); svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-madagaskar'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['28']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['29']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'31'),'nalle-ah/nalle-ah-1',-6.4),(l0+.35,'glimt/glimt-1',-9),(F['fakta_0']+L['32']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'33'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'34'),'nalle-ah/nalle-ah-2',-10),(F['fakta_1']+L['35']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'36'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'37'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.1,'pop/pop-2',-9),(F['fakta_2']+L['38']+.15,E+'lemur-sover',-12),(F['tack']+L['39']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-madagaskar.json (../stopp/src/slut_madagaskar.rs)
Z=json.load(open('plattor/slut-madagaskar.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(50+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-madagaskar'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'lemur-1',-13),(efter(1),E+'flamingo-1',-14),(efter(2),E+'gecko-1',-15),(efter(3),'glimt/glimt-2',-12),(efter(4),'glimt/glimt-1',-9),(O[6]+.1,'prassel-lov/prassel-lov-1',-14),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick'],E+'lemur-2',-16),(Z['nick']+.45,E+'flamingo-1',-17),(Z['nick']+.8,E+'gecko-1',-17),(Z['hejda']+L['62']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
