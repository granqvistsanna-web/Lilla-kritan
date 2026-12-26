"""Ljudet till 122 Bussen till hagen: Malin och effekterna, tiderna ur plattor/ (rendera-hagen.sh), så ljudet följer bilden. Som bygg-flod.py.
Hela filmen: AVSNITT=hagen python3 ljud/bygg-gard.py ljud/hagen-mix.wav <melodi> -13.9      (från nalle-flow/)
Innan Malin är inspelad (28/12) är replikerna tysta filer, lika långa som uppskattningen i langder.py, och text-hagen.py skriver dem i bild."""
import re,sys,json,subprocess,pathlib
R='../../..'; ef=R+'/assets/ljud/effekter/'; A=R+'/avsnitt/122-bussen-till-hagen'
sys.path.insert(0,A); import langder
RADER=langder.L.rader(); REP={r[0]:r[1] for r in RADER}; L={r[0]:r[3] for r in RADER}
INSPELAD=all(r[4] for r in RADER); ro=R+'/assets/ljud/roster/bussen-till-hagen/' if INSPELAD else A+'/ljud/tyst/'
if not INSPELAD:
    print('OBS: ingen röst än, tysta repliker'); pathlib.Path(ro).mkdir(parents=True,exist_ok=True)
    for n,rep in REP.items():
        f=pathlib.Path(f'{ro}{rep}.m4a')
        if not f.exists(): subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-t',str(L[n]),'-c:a','aac',str(f)],check=True)
def m(t,nr,*g): return (t,REP[nr],*g)
def T_(n): x=open(f'plattor/hage-{n}.txt').read(); return {**{a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',x)},'kliv1':float(re.search(r'kliv [\d.]+-([\d.]+)',x)[1])}
def stopp(n,rader,eff,fakta=None):
    """rader: vem, namn, handling, härmning, hej då, tut. fakta: raden i närbilden efter namnet"""
    T=T_(n); vem,namn,handl,harm,hej,tut=rader
    e=[(T['vem'],vem),(T['pop']+.7,namn)]+([(T['pop']+.7+L[namn]+.4+.6,fakta)] if fakta else [])+[(T['handl']+.6,handl),(T['harm']+1.6,harm),(T['hejda'],hej),(T['tut']+.7,tut)]
    z=eff(T); e+=z.pop('malin',[]) if isinstance(z,dict) else []; z=z['eff'] if isinstance(z,dict) else z
    return dict(slut=T['slut'],broms=(3,5),tut=T['tut'],malin=[m(*x) for x in sorted(e)],eff=[(T['pop'],'pop/pop-2',-3.1),(T['pop']+.05,'glimt/glimt-1',-7)]+z+[(T['tut'],'leksakstut/leksakstut-2',-6)])
def geten(T):
    a=T['k3']+.25; f=a+1.5; l=f+.55; r45=l+.5; g=r45+L['45']-.2; b=g+1.5; r46=b+.6          # extra() i ../../stopp/src/hagen.rs
    return dict(malin=[(r45,'45'),(r46,'46')],eff=[(T['vem']-.5,'prassel-gras/prassel-gras-2',-13),(T['kliv'],'trav/trav-1',-15),(T['pop']+.2,'get-brak/get-brak-1',-11),
      (T['handl']+.2,'smasteg/smasteg-1',-17,1.8),(T['handl']+2.15,'knaper-morot/knaper-morot-1',-12),(T['handl']+2.5,'knaper-morot/knaper-morot-2',-13),(T['handl']+2.9,'knaper-morot/knaper-morot-3',-13),(T['handl']+2.45,'nalle-oj/nalle-oj-5',-9),
      (f,'prassel-lov/prassel-lov-1',-13),(l,'apple-studs/apple-studs-1',-8),(l+.34,'apple-studs/apple-studs-2',-14),(g+.1,'smasteg/smasteg-2',-17,1.1),
      (b+.55,'bett-saftigt/bett-saftigt-1',-10),(b+1.2,'bett-saftigt/bett-saftigt-2',-11),(b+1.85,'bett-saftigt/bett-saftigt-1',-12),(b+.75,'nalle-fniss/nalle-fniss-4',-13),(T['nick']+.1,'get-brak/get-brak-3',-13)])
STOPP=dict(
  hasten=stopp('hasten',('05','06','07','08','09','10'),lambda T:[(T['vem']-1.6,'triceratops-tugg/triceratops-tugg-1',-18),(T['vem']-1.2,'nalle-ooo/nalle-ooo-3',-14),(T['kliv']-.1,'prassel-buske/prassel-buske-1',-11),(T['kliv']+.4,'trav/trav-1',-14),(T['pop']+.2,'gissa-hast/gissa-hast-1',-12),
    (T['handl']+.55,'fnys/fnys-5',-8),(T['harm']+.2,'fnys-sot/fnys-sot-2',-11),(T['harm']+1.05,'fnys-sot/fnys-sot-1',-10),(T['harm']+1.6+L['08']+.15,'nalle-fniss/nalle-fniss-4',-14),(T['nick']+.1,'gissa-hast/gissa-hast-2',-15)]),
  ankan=stopp('ankan',('11','12','14','15','16','17'),lambda T:[(T['vem']-1.4,'plask/plask-3',-16),(T['kliv']+.75,'plask/plask-1',-13),(T['pop']+.2,'kvack-glad/kvack-glad-2',-10),(T['pop']+.7+L['12']+.4+.55,'plask/plask-4',-13),(T['handl']-.4,'plask/plask-3',-13),
    (T['handl']+.02,'skaka-vatten/skaka-vatten-1',-15,1.1),(T['handl']+.7,'fjader-prassel/fjader-prassel-2',-14),(T['harm']+.6,'nalle-fniss/nalle-fniss-5',-15),(T['nick']+.1,'kvack-glad/kvack-glad-1',-11)],fakta='13'),
  hunden=stopp('hunden',('18','19','21','22','23','24'),lambda T:[(T['vem']-1.2,'prassel-gras/prassel-gras-1',-13),(T['kliv'],'prassel-gras/prassel-gras-2',-10),(T['kliv']+.5,'smasteg/smasteg-1',-17,1.7),(T['pop']+.25,'flamt-valp/flamt-valp-1',-13),
    (T['pop']+.7+L['19']+.95,'lagga-sig/lagga-sig-1',-14),(T['handl']+.3,'svansvift/svansvift-2',-14),(T['handl']+1.2,'svansvift/svansvift-2',-15),(T['handl']+2.1,'svansvift/svansvift-2',-16),(T['harm']+.4,'nalle-glad/nalle-glad-2',-15),(T['nick']+.1,'vov/vov-1',-15,.7)],fakta='20'),
  geten=stopp('geten',('41','42','43','44','47','48'),geten))
# fikapausen: plattor/fika-hagen-tider.txt (fika/src/hagen.rs), nivåerna som 110:s
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-hagen-tider.txt'))}; l0,l1,l2=(F[f'liv_{i}'] for i in range(3)); svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],
  malin=[m(F['paus'],'25'),m(F['vill'],'26'),m(F['kul'],'27'),m(F['dricker'],'28'),m(F['rit0_0']-.1,'29')]+[m(F[f'{a}_{i}'],str(30+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[m(F['tack'],'39'),m(F['aker'],'40')],
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+2.75,'nalle-mums/nalle-mums-1',-13),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (svar(0,'30'),'nalle-ooo/nalle-ooo-1',-13),(l0+.1,'prassel-gras/prassel-gras-2',-12),(F['fakta_0']+L['32']-.2,'nalle-fniss/nalle-fniss-4',-12),
       (svar(1,'33'),'nalle-hmm/nalle-hmm-1',-13),(l1+.05,'prassel-lov/prassel-lov-1',-12),*[(l1+.15+.26*i,'pop/pop-2',-15) for i in range(0,9,2)],          # vartannat äpple som poppar (POPPAR i fika/src/hagen.rs)
       (F['fakta_1']+L['35']+.1,'nalle-ah/nalle-ah-1',-13),
       (svar(2,'36'),'nalle-ooo/nalle-ooo-2',-13),(l2+.1,'simma/simma-2',-15,2.),(l2+2.2,'kvack-glad/kvack-glad-2',-12),(F['tack']+1.15,'nalle-tack/nalle-tack-1',-12)]
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-hagen.json (../stopp/src/slut_hagen.rs)
Z=json.load(open('plattor/slut-hagen.json')); O=Z['ord']; efter=lambda i:O[i]+L[str(50+i)]-.05
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,
  malin=[m(Z['sett'],'49')]+[m(t,str(50+i)) for i,t in enumerate(O)]+[m(Z[a],nr) for a,nr in (('framme','57'),('tack','58'),('fin','59'),('da','60'),('plats','61'),('hejda','62'))],
  eff=[(t-.25,'pop/pop-2',-6) for t in O]
      +[(efter(0),'fnys/fnys-5',-14),(efter(1),'kvack-glad/kvack-glad-1',-14),(efter(2),'flamt-valp/flamt-valp-1',-16),(efter(3),'get-brak/get-brak-3',-14),
        (efter(4),'prassel-gras/prassel-gras-1',-13),(efter(5),'apple-studs/apple-studs-1',-14),(O[6]+.1,'plask/plask-3',-15),
        (Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-12),
        (Z['nick'],'gissa-hast/gissa-hast-2',-18),(Z['nick']+.35,'kvack-glad/kvack-glad-1',-16),(Z['nick']+.65,'vov/vov-1',-17,.7),(Z['nick']+.95,'get-brak/get-brak-2',-16),(Z['hejda']+1.98,'nalle-hejda/nalle-hejda-1',-12),
        (Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
