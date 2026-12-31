"""Ljudet till 119 Bussen till Sydpolen: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-sydpolen.sh). Som bygg-polen.py.
Hela filmen, från nalle-flow/: AVSNITT=sydpolen python3 ljud/bygg-gard.py ljud/sydpolen-mix.wav <melodi> -15.9
Malins rader och tider: text-sydpolen.py. Nallens nivåer: verktyg/nalleljud.json. Aldrig blubb-1/-2 (kräver kreditering), inga plats- eller vindljud."""
import re,json,importlib.util
sp=importlib.util.spec_from_file_location('T','ljud/text-sydpolen.py'); T_=importlib.util.module_from_spec(sp); sp.loader.exec_module(T_); L,RAD=T_.L,T_.RAD
R='../../..'; ro=R+'/assets/ljud/roster/bussen-till-sydpolen/'
REP={r.split()[0].split('-')[0].lstrip('0'):r.split()[0] for f in sorted(T_.A.glob('rost-*.txt')) for r in f.read_text().splitlines() if r.strip()}
malin=lambda d:[(t,REP[n]) for t,n in RAD[d]]
rad=lambda d,n:next(t for t,m in RAD[d] if m==n)
def T(n): x=open(f'plattor/sydpolen-{n}.txt').read(); return {**T_.tid(n),'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
KL='albatross-klapper/albatross-klapper-1'; MOO='sjoelefant-moo/sjoelefant-moo-1'; TRUT='pingvin-trut/pingvin-trut-1'
def stopp(n,eff):
    t=T(n); return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=malin(n),eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
S=T_.tid('skutt')          # skutt() i sydpolen.rs
STOPP={
  'albatrossen':stopp('albatrossen',lambda t:[(t['kliv']-.05,'fjader-prassel/fjader-prassel-1',-12),(t['pop']+.15,KL,-12,.8),(t['k2']+.25,'fjader-prassel/fjader-prassel-1',-7),(t['k2']+.3,'swoosh/swoosh-1',-24),(t['k2']+4.,'fjader-prassel/fjader-prassel-1',-11),(t['hejda']+L['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  'sjoelefanten':stopp('sjoelefanten',lambda t:[(t['vem']-.25,'nos/nos-2',-14),(t['kliv']+.1,'sno-duns/sno-duns-1',-8),(t['kliv']+1.,'sno-duns/sno-duns-1',-16),(t['k2']+.8,MOO,-8),(t['hejda']+L['17']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  'spackhuggaren':stopp('spackhuggaren',lambda t:[(3.,'vagor/vagor-1',-26),(t['kliv']+1.5,'plask/plask-1',-13),(t['handl']+.1,'porl/porl-1',-13,1.6),(t['handl']+1.2,'droppar/droppar-1',-10),(rad('spackhuggaren','22')+L['22']+.03,'nalle-ooo/nalle-ooo-3',-11.7),(rad('spackhuggaren','23')+L['23']+.05,'nalle-glad/nalle-glad-2',-15),(t['hejda']+L['24']+.05,'nalle-hejda/nalle-hejda-3',-8.4),(t['nick']+2.3,'blubb/blubb-3',-12)]),
  'pingvinerna':{**stopp('pingvinerna',lambda t:[(S['bub'],'blubb/blubb-3',-7),(t['vem']+L['42']+.1,'nalle-undrar/nalle-undrar-1',-18.3),(t['vem']+L['42']+.7,'blubb/blubb-4',-7,1.2),(t['pop']+.2,TRUT,-12,.7),(S['hopp1']+1.,'nalle-oj/nalle-oj-5',-7.6),(S['sist'],'blubb/blubb-4',-11,.5),(rad('pingvinerna','47')+L['47']+.02,'nalle-fniss/nalle-fniss-5',-2.2),(t['hejda']+L['48']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]
      +[e for i in (1,2,3) for e in ((S[f'hopp{i}']+.02,f'plupp/plupp-{i}',-5),(S[f'hopp{i}']+.9,f'landa-mjuk/landa-mjuk-{i}',-8))]),'sanka':[(4.6,S['m46']+L['46'],-6)]}}
# fikapausen: plattor/fika-sydpolen-tider.txt (fika/src/sydpolen.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-sydpolen-tider.txt'))}; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
KNAK=1.35          # KNAK i fika/src/sydpolen.rs: då knäcks isen framför båten
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),malin=malin('fika-sydpolen'),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['klunk']+1.6,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['30']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'32'),'nalle-ah/nalle-ah-1',-6.4),(F['liv_0']+.1,'swoosh/swoosh-2',-22),(F['fakta_0']+L['33']+.15,'nalle-brr/nalle-brr-1',-7.9),
       (svar(1,'34'),'nalle-hmm/nalle-hmm-1',-11.2),(namn(1,'35'),'nalle-wow/nalle-wow-2',-8.6),(F['liv_1']+KNAK,'knack-is/knack-is-1',-5),(F['liv_1']+KNAK+.14,'knack-is/knack-is-2',-8),
       (svar(2,'37'),'nalle-ooo/nalle-ooo-2',-16.3),(namn(2,'38'),'nalle-ah/nalle-ah-2',-10),(F['liv_2']+.3,'glimt/glimt-2',-10),(F['tack']+L['40']+.1,'nalle-tack/nalle-tack-1',.2)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-sydpolen.json (../stopp/src/slut_sydpolen.rs)
Z=json.load(open('plattor/slut-sydpolen.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(51+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,malin=malin('slut-sydpolen'),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(efter(0),KL,-17,.8),(efter(1),MOO,-16,.8),(efter(2),'porl/porl-1',-17,.7),(efter(3),TRUT,-16,.7),(efter(4),'swoosh/swoosh-2',-25),(efter(5),'knack-is/knack-is-1',-9),(efter(6),'glimt/glimt-2',-13),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-1',-14),
        (Z['nick']+.15,KL,-17,.8),(Z['nick']+.5,TRUT,-17,.7),(Z['hejda']+L['63']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
