"""Ljudet till 138 Bussen till Australien: Malin och effekterna ur manus.md, tiderna ur plattor/ (rendera-australien.sh tider). Som bygg-polen.py.
Hela filmen, från nalle-flow/: AVSNITT=australien python3 ljud/bygg-gard.py ljud/australien-mix.wav <melodi> <nivå> (satt-ihop-australien.sh). Nallens nivåer: verktyg/nalleljud.json."""
import re,glob,os,json
R='../../..'; A=R+'/avsnitt/138-bussen-till-australien'; ro=R+'/assets/ljud/roster/bussen-till-australien/'; ef=R+'/assets/ljud/effekter/'
L={a.lstrip('R').lower().lstrip('0'):float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',open('../stopp/src/australien_rader.rs').read())}
REP={os.path.basename(f).split('-')[0].lstrip('0'):os.path.basename(f)[:-4] for f in glob.glob(ro+'[0-9]*.m4a')}
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/australien-{n}.txt').read())}
def ungen(t):
    """ungen() i ../stopp/src/australien.rs"""
    b=t['pop']+.7+L['41']+.7; h=b+.4; m42=h+.4; mage=m42+L['42']+.8; m43=mage+2.4; o=m43+L['43']+.4; u=o+1.1; m44=u+.6; nos=m44+L['44']+.6; return dict(hopp=h,m42=m42,mage=mage,m43=m43,oron=o,upp=u,m44=m44,nos=nos,m45=nos+.6)
U=tid('sjo-ute')      # tiderna då sjön ses utifrån
def stopp(n,nr,mitt,eff):
    t=tid(n); m=[(t['vem'],nr[0]),(t['pop']+.7,nr[1]),*mitt(t),(t['hejda'],nr[2]),(t['tut']+.7,nr[3])]; e={k:a+L[k] for a,k in m}
    assert all(a+L[k]<=b+.02 for (a,k),(b,_) in zip(m,m[1:])),m
    return dict(slut=t['slut'],broms=(3,5),tut=t['tut'],malin=[(a,REP[k]) for a,k in m],eff=[(t['pop'],'pop/pop-2',-3.1),(t['pop']+.05,'glimt/glimt-1',-7)]+eff(t,e)+[(t['tut'],'leksakstut/leksakstut-2',-6)])
HOPP=lambda a:[(a,'dino-hopp/dino-hopp-1',-12),(a+.56,'landa-mjuk/landa-mjuk-1',-6)]
STOPP={
  'koalan':stopp('koalan',('5','6','10','11'),lambda t:[(t['handl']+1.2,'7'),(t['k2']+.6,'8')],lambda t,e:[(t['kliv']+.35,'skrap-bark/skrap-bark-1',-19),(t['kliv']+1.35,'skrap-bark/skrap-bark-2',-19),(t['handl']+.1,'mums/mums-5',-13),(e['7']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(e['8']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(e['10']+.1,'nalle-hejda/nalle-hejda-1',-6.3)]),
  'sjon':stopp('sjon',('12','13','16','17'),lambda t:[(U['m14'],'14'),(U['m15'],'15')],lambda t,e:[(e['13']+.02,'nalle-wow/nalle-wow-1',-15.9),(U['ut']+.6,'glimt/glimt-2',-13),(U['ut']+1.,'pling/pling-1',-14),(e['15']+.1,'nalle-ooo/nalle-ooo-2',-16.3),(e['16']+.1,'nalle-hejda/nalle-hejda-2',-5.2)]),
  'nabbdjuret':stopp('nabbdjuret',('18','19','22','23'),lambda t:[(t['handl']+.6,'20'),(t['k2']+1.4,'21')],lambda t,e:[(t['kliv']+.1,'prassel-gras/prassel-gras-1',-8),(t['kliv']+.3,'plask/plask-2',-9),(t['kliv']+1.6,'plask/plask-2',-13),(e['19']+.05,'nalle-wow/nalle-wow-2',-8.6),(t['handl']+.15,'plask/plask-2',-8),(t['k2'],'plask/plask-1',-10),(t['k2']+.85,'skaka-vatten/skaka-vatten-1',-9),(e['21']+.05,'nalle-fniss/nalle-fniss-4',-2.7),(e['22']+.1,'nalle-hejda/nalle-hejda-3',-8.4)]),
  'kangurun':stopp('kangurun',('40','41','46','47'),lambda t:[(ungen(t)['m'+k],k) for k in ('42','43','44','45')],lambda t,e:[(t['vem']-1.4,'nalle-ooo/nalle-ooo-3',-11.7),(t['kliv']+.1,'prassel-gras/prassel-gras-1',-4)]+[x for i in range(3) for x in HOPP(t['kliv']+.65+.7*i)]+[(e['41']+.05,'nalle-wow/nalle-wow-1',-15.9)]+HOPP(ungen(t)['hopp'])
      +[(t['harm']+.45,'prassel-tyg/prassel-tyg-1',-14),(t['harm']+1.4,'prassel-tyg/prassel-tyg-1',-14),(ungen(t)['m43']-.75,'nalle-hmm/nalle-hmm-2',-15.5),(ungen(t)['upp']+.1,'mus-pip/mus-pip-6',-13),(e['45']+.1,'nalle-nojd/nalle-nojd-2',-18.2),(e['46']+.1,'nalle-hejda/nalle-hejda-1',-6.3)])}
def rader(m):
    """Malins rader i en del: (tid, nummer) -> (tid, fil). Ingen rad får gå in i nästa"""
    m=sorted(m); assert all(a+L[k]<=b+.02 for (a,k),(b,_) in zip(m,m[1:])),m; return [(a,REP[k]) for a,k in m]
V=float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/australien_vag.rs').read())[1])      # det enda stället där vilan i vägen in står
VAGEN=rader([(2.2,'1'),(2.2+L['1']+.5,'1b'),(5.9+V,'2'),(11.1+V,'3'),(13.2+V,'4')])      # som bygg-gard.py, V senare efter 01b
malin=lambda d:VAGEN
# fikapausen: plattor/fika-australien-tider.txt (fika/src/australien.rs)
F={a:float(b) for a,b in (x.split() for x in open('plattor/fika-australien-tider.txt'))}; l0,l2=F['liv_0'],F['liv_2']; svar=lambda i,nr:F[f'fraga_{i}']+L[nr]+.45; namn=lambda i,nr:F[f'namn_{i}']+L[nr]+.02
STOPP['fika']=dict(slut=F['slut'],broms=(.4,2.4),tut=F['tut'],tyst=(2.4,4.4,F['tut']-.5,F['tut']),
  malin=rader([(F['paus'],'24'),(F['vill'],'25'),(F['kul'],'26'),(F['dricker'],'27'),(F['rit0_0']-.1,'28')]+[(F[f'{a}_{i}'],str(29+3*i+j)) for i in range(3) for j,a in enumerate(('fraga','namn','fakta'))]+[(F['tack'],'38'),(F['aker'],'39')]),
  eff=[(F['brum'],'nalle-glad/nalle-glad-1',-10.1),(F['klunk'],'slurp/slurp-5',-14),(F['dricker']+L['27']+.1,'nalle-mums/nalle-mums-1',-12.7),(F['ner0'],'prassel-tyg/prassel-tyg-1',-6),(F['upp0'],'prassel-tyg/prassel-tyg-1',-6),(F['tut'],'leksakstut/leksakstut-2',-6),
       (F['rit0_0']+L['28']+.1,'nalle-ooo/nalle-ooo-1',-16.3),(namn(0,'30'),'nalle-ah/nalle-ah-1',-6.4),(l0+1.15+.55,'landa-mjuk/landa-mjuk-1',-13),(l0+1.15+1.05,'landa-mjuk/landa-mjuk-1',-17),(F['fakta_0']+L['31']+.15,'nalle-fniss/nalle-fniss-4',-2.7),          # kakan tippar över och tillbaka (GULT i fika/src/australien.rs)
       (svar(1,'32'),'nalle-hmm/nalle-hmm-2',-15.5),(namn(1,'33'),'nalle-ah/nalle-ah-2',-10),(F['fakta_1']+L['34']+.1,'nalle-wow/nalle-wow-2',-8.6),
       (svar(2,'35'),'nalle-ooo/nalle-ooo-3',-11.7),(namn(2,'36'),'nalle-aaa/nalle-aaa-3',-7.7),(l2+.1,'plask/plask-2',-14),(l2+1.55,'plask/plask-1',-14),(F['tack']+L['38']+.1,'nalle-tack/nalle-tack-1',.2)]          # näbbdjuret kommer upp och dyker (DYKER)
      +[e for i in range(3) for e in ((F[f'rit0_{i}'],f'krita-ritar/krita-ritar-{i+1}',1.6,F[f'rit1_{i}']-F[f'rit0_{i}']),(F[f'fyll_{i}'],'pling/pling-1',-.9),(F[f'pop_{i}'],'pop/pop-2',-3.1))])
# slutet: plattor/slut-australien.json (../stopp/src/slut_australien.rs)
Z=json.load(open('plattor/slut-australien.json')); O=Z['ord']
STOPP['slut']=dict(slut=Z['slut'],broms=(Z['broms'],Z['stopp']),tut=1e6,av=Z['stopp']+.4,tid=Z,
  malin=rader([(Z['sett'],'48')]+[(t,str(49+i)) for i,t in enumerate(O)]+[(Z[a],n) for a,n in (('framme','56'),('tack','57'),('fin','58'),('da','59'),('plats','60'),('hejda','61'))]),
  eff=[(t-.25,'pop/pop-2',-6) for t in O]+[(Z['stopp']+.05,'pschhh/pschhh-2',-4),(Z['tut'],'leksakstut/leksakstut-2',-6),(Z['brum'],'nalle-nojd/nalle-nojd-2',-18.2),
        (Z['nick']+.15,'mus-pip/mus-pip-6',-17),(Z['hejda']+L['61']+.1,'nalle-hejda/nalle-hejda-2',-5.2),(Z['iris']-1.,'../musik/kritans-resa/resa-jingel-f',-9,Z['slut']-Z['iris']+1.)])
alla=[f for _,f in VAGEN]+[f for s in STOPP.values() for _,f in s['malin']]; assert sorted(alla)==sorted(REP.values()) and len(alla)==61,(set(alla)^set(REP.values()),len(alla))
