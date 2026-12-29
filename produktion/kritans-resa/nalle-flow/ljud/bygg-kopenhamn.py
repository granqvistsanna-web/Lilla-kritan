"""Ljudet till 126 Bussen till Köpenhamn: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-kopenhamn.sh). Som bygg-mada.py.
Hela filmen, från nalle-flow/: AVSNITT=kopenhamn python3 ljud/bygg-gard.py ljud/kopenhamn-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-kopenhamn.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-kopenhamn.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD,VILA=T_.L,T_.RAD,T_.VILA
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-kopenhamn/'; E='../../../avsnitt/126-bussen-till-kopenhamn/ljud/'      # måsen och bussens tut
BRO,BRO_KORT=E+'bro-signal-1',E+'bro-signal-2'      # brons eget horn i stället för plinget: lång–kort när den ska öppnas, en kort när den är nere (Sanna 29/12)
BUSSTUT=E+'busstut-1'      # Sanna 28/12: "sound more like traffic horn", i hela 126 (introt och vägen in byts i bygg-gard.py)
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/kopenhamn-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],BUSSTUT,-6)])
steg=lambda a,b,d,g:[(a+k*d,f'tass/tass-{k%3+1}',g) for k in range(int((b-a)/d))]
U=T_.tid('bro-ute')
STOPP=dict(
  masen=stopp('masen',lambda t:[(t['kliv']+1.,'smasteg/smasteg-2',-12,1.4),(t['pop']+.2,E+'mas-1',-13)]+steg(t['pop']+1.9,t['handl']-.1,.24,-19)
    +[(t['handl']+.1,'pop/pop-2',-12),(rad('masen','9')-.8,'plopp/plopp-1',-13),(rad('masen','9')+L['9']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(t['nick']+.1,E+'mas-2',-17),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  cykeln=stopp('cykeln',lambda t:[(t['kliv']+.3,'prassel-lov/prassel-lov-1',-16),(t['pop']+.25,'cykelklocka/cykelklocka-1',-13)]+[(t['handl']+.3+.3*k,'tick/tick-1',-22) for k in range(int((t['k2']-t['handl']-.3)/.3))]
    +[(rad('cykeln','15')+L['15']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['nick']-.1,'cykelklocka/cykelklocka-1',-15),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  svanen=stopp('svanen',lambda t:[(t['kliv']+.4,'plask/plask-3',-28),(t['kliv']+1.7,'plask/plask-4',-18),(t['handl']+.12,'fagelunge-pip/fagelunge-pip-1',-20),(t['handl']+.42,'fagelunge-pip/fagelunge-pip-2',-21),
    (rad('svanen','20')+L['20']+.05,'nalle-oj/nalle-oj-5',-7.6),(rad('svanen','21')+L['21']+.1,'nalle-nojd/nalle-nojd-2',-18.2),(t['nick']+.2,'plask/plask-4',-20),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  bron=stopp('bron',lambda t:[(3.6,BRO,-9)]+[(5.6,'nalle-hmm/nalle-hmm-1',-11.2),(U['res0']+.1,'gung-knarr/gung-knarr-1',-20),(U['res0']+2.4,'gung-knarr/gung-knarr-1',-22),(t['pop']+.5+L['43']+.05,'nalle-wow/nalle-wow-1',-15.9),
    (U['bat0']+.6+L['44']+.4,'bat-tut/bat-tut-1',-6),(U['ner0']+.2,'gung-knarr/gung-knarr-1',-22),(U['ner1']-.05,'dunk/dunk-1',-13),(U['ner1']-.75,BRO_KORT,-14),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-kopenhamn-tider.txt (fika/src/kopenhamn.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-kopenhamn-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-kopenhamn'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],BUSSTUT,-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['fakta_0']+L['31']+.15,'nalle-nojd/nalle-nojd-2',-18.2),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(F['liv_0']+.75,'knaster/knaster-2',-17,.8),(l1+.75,'pop/pop-2',-9),(l1+1.9,'gissa-bi/gissa-bi-2',-17),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.1,'vind-host/vind-host-1',-6,3.6),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-kopenhamn.json (../stopp/src/slut_kopenhamn.rs)
Z=json.load(open('plattor/slut-kopenhamn.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-kopenhamn'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'mas-2',-16),(efter(1),'cykelklocka/cykelklocka-1',-17),(efter(2),'plask/plask-4',-18),(efter(3),BRO_KORT,-20),(efter(4),'glimt/glimt-2',-12),(efter(5),'glimt/glimt-1',-12),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],BUSSTUT,-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick'],E+'mas-2',-17),(Z['nick']+.7,'cykelklocka/cykelklocka-1',-18),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
