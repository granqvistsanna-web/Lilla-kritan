"""Ljudet till 136 Bussen till Oslo: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-oslo.sh). Som bygg-paris.py.
Hela filmen, från nalle-flow/: AVSNITT=oslo python3 ljud/bygg-gard.py ljud/oslo-mix.wav <melodi> -13.9
Malins rader och tider är samma lista som textförhandsvisningen (text-oslo.py). Före inspelningen hoppas hennes filer över. Nallens nivåer: verktyg/nalleljud.json."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-oslo.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-oslo/'; E='../../../avsnitt/136-bussen-till-oslo/ljud/'      # visslingen, snön, krafset, seglet och lamporna
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/oslo-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
U=T_.tid('backe-ute'); DRAG=(.15,.9,1.65); LANDAR=(.53,1.17,1.81)      # oslo::DRAG och LANDAR
STOPP=dict(
  domherren=stopp('domherren',lambda t:[(t['kliv']-1.4,E+'domherre-1',-20)]+[(t['kliv']+s,'hopp-mjuk/hopp-mjuk-1',-17) for s in LANDAR]+[(t['kliv']+s-.1,E+f'drasar-{1+i%2}',-14) for i,s in enumerate(LANDAR)]+[(t['pop']+.2,E+'domherre-2',-14),(t['handl']+.1,'fjader-prassel/fjader-prassel-1',-12),(rad('domherren','8')+L['8']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(t['nick'],E+'domherre-1',-15),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  skeppet=stopp('skeppet',lambda t:[(.2,E+'fjord-lugn',-13,t['slut']-1.),(t['pop']+.4+L['13']+.4,'nalle-wow/nalle-wow-1',-15.9),(t['handl'],E+'segel-1',-10),(t['hejda']+L['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  radjuret=stopp('radjuret',lambda t:[(t['kliv']+.2,'knarr-sno/knarr-sno-1',-14,t['kliv1']-t['kliv'])]+[(t['handl']+s+.2,E+f'krafs-{1+i%2}',-9) for i,s in enumerate(DRAG)]+[(t['k2']+.2,'knaper-morot/knaper-morot-1',-20,1.6),(rad('radjuret','21')+L['21']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']+L['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  hoppbacken=stopp('hoppbacken',lambda t:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['pop']+.4+L['41']+.05,'nalle-wow/nalle-wow-1',-15.9)]+[(U['m43']-.7,'is-glid/is-glid-1',-15,1.9),(U['m43']+3.3,'landa-mjuk/landa-mjuk-1',-16)]          # haren åker, hoppar och landar (oslo::AKER)
      +[(U['tand']+i*(U['tand_d']-.5)/(U['lampor']-1),E+f'lampa-{1+i//3}',-16) for i in range(0,int(U['lampor']),3)]+[(U['m45']+L['45']+.1,'nalle-wow/nalle-wow-2',-8.6),(t['hejda']+L['46']+.05,'nalle-hejda/nalle-hejda-1',-6.3)]))
# fikapausen: plattor/fika-oslo-tider.txt (fika/src/oslo.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-oslo-tider.txt'))}; l1,l2=F['liv_1'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-oslo'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(F['liv_0']+.25,'glid/glid-1',-14),(F['fakta_0']+L['31']+.15,'nalle-fniss/nalle-fniss-4',-2.7),
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(l1+.35,E+'drasar-1',-11),(l1+1.2,E+'drasar-2',-12),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.1,'vingflax/vingflax-1',-16,.95),(l2+1.05,'hopp-mjuk/hopp-mjuk-1',-17),(l2+1.7,'fro-prassel/fro-prassel-1',-14),(l2+2.3,'fro-prassel/fro-prassel-2',-15),(l2+3.6,'fro-prassel/fro-prassel-3',-16),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-oslo.json (../stopp/src/slut_oslo.rs)
Z=json.load(open('plattor/slut-oslo.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(49+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-oslo'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),E+'domherre-1',-16),(efter(1),'pling/pling-1',-17),(efter(3),'glimt/glimt-2',-12),(efter(4),'glimt/glimt-1',-12),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']+.1,E+'domherre-2',-17),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
# ett ljud som inte finns än (ljud/README.md) lämnar en lucka
import os
for d in STOPP.values():
    saknas={e[1] for e in d['eff'] if e[1].startswith(E) and not os.path.exists(e[1]+'.m4a')}
    if saknas: print('saknas:',*sorted(os.path.basename(x) for x in saknas))
    d['eff']=[e for e in d['eff'] if e[1] not in saknas]
