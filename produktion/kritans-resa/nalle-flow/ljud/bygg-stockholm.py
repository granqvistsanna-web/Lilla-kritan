"""Ljudet till 127 Bussen till Stockholm: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-stockholm.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=stockholm python3 ljud/bygg-gard.py ljud/stockholm-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-stockholm.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-stockholm.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD,VILA=T_.L,T_.RAD,T_.VILA
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-stockholm/'; E='../../../avsnitt/127-bussen-till-stockholm/ljud/koltrast-'      # koltrastens sång (ljud/README.md i avsnittet)
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/stockholm-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff,**k):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)],**k)
s7=rad('koltrasten','7')-3.6; h1=T_.tid('koltrasten')['handl']+.15; U=T_.tid('farja-ute')
STOPP=dict(
  # sången ensam i 3,5 s, sedan 07, och en kort strof under 08. Melodin och bussen 6 dB lägre under båda
  koltrasten=stopp('koltrasten',lambda t:[(t['kliv']+.05,'prassel-krona/prassel-krona-1',-17),(t['kliv']+.8,'prassel-krona/prassel-krona-1',-22),(s7+.05,E+'1',-7),(h1,E+'2',-13),(t['nick']+.1,'nalle-nojd/nalle-nojd-2',-18.2),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)],sanka=[(s7,s7+3.55,-6),(h1,h1+2.8,-6)]),
  globen=stopp('globen',lambda t:[(t['pop']+.7+L['13']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['handl']+.3,'glimt/glimt-2',-14),(t['nick'],'glimt/glimt-1',-14),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  bavern=stopp('bavern',lambda t:[(t['kliv']+.4,'plask/plask-1',-24),(t['handl']+.4,'knaper-morot/knaper-morot-1',-18),(t['k2']+.5+L['21']+.1,'nalle-oj/nalle-oj-5',-7.6),(t['nick']+2.2,'plask/plask-1',-13),(t['nick']+2.75,'nalle-fniss/nalle-fniss-4',-2.7),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  farjan=stopp('farjan',lambda t:[(4.0,'../../../avsnitt/127-bussen-till-stockholm/ljud/farja-brum',-20),(U['u1']+.5,'nalle-hmm/nalle-hmm-1',-11.2),(U['ramp1']-.2,'dunk/dunk-1',-16),(t['pop']+.45,'bat-tut/bat-tut-1',-16),(U['dunk0'],'dunk/dunk-1',-17),(U['dunk1'],'dunk/dunk-1',-18),
     (U['u2']+.3,'vagor/vagor-1',-22,4.4),(U['m43']+L['43']+.1,'nalle-fniss/nalle-fniss-4',-2.7),(U['u3']+.1,'vagor/vagor-2',-25,4.4),(U['m45']+L['45']+.1,'nalle-wow/nalle-wow-1',-15.9),(U['framme']-.1,'dunk/dunk-1',-20),(t['hejda']-.75,'bat-tut/bat-tut-1',-16),(t['hejda']+L['46']-.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-stockholm-tider.txt (fika/src/stockholm.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-stockholm-tider.txt'))}; l0,l1,l2=F['liv_0'],F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-stockholm'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['fakta_0']+L['31']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+1.1,'vagn-rull/vagn-rull-1',-20,3.),(l2+4.5,'vagn-rull/vagn-rull-1',-20,3.),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-stockholm.json (../stopp/src/slut_stockholm.rs)
Z=json.load(open('plattor/slut-stockholm.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-stockholm'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0)-.1,E+'3',-14,1.1),(efter(1),'glimt/glimt-2',-14),(efter(2),'knaper-morot/knaper-morot-1',-20,1.),(efter(3),'bat-tut/bat-tut-1',-20),(efter(4),'nalle-ah/nalle-ah-2',-14),(efter(5),'glimt/glimt-1',-14),(efter(6),'vagn-rull/vagn-rull-2',-24,1.2),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4)]+[(Z['torn']+.7+.55*k,'glimt/glimt-1',-12) for k in range(3)]+[(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']-.05,E+'3',-14),(Z['nick']+.75,'bat-tut/bat-tut-1',-21),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
