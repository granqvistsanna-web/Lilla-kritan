#!/usr/bin/env python3
"""FIKA före bygget (Kritans resa, 124 och framåt): samma tidsräkning som Fika::new i fika/src/main.rs, så att det räcker med ett bygge.
python3 fika-tid.py stockholm           visar talen bredvid dem i ../stopp/src/<plats>_vag.rs
python3 fika-tid.py stockholm skriv     skriver in dem. Kör först avsnittets langder.py. Fikan kontrollerar ändå talen när den startar."""
import re,sys,pathlib
H=pathlib.Path(__file__).resolve().parent; p=sys.argv[1]; S=H.parent/'stopp/src'
R={a:float(b) for a,b in re.findall(r'(R\w+): f64 = ([\d.]+)',(S/f'{p}_rader.rs').read_text())}
k=(H/f'fika/src/{p}.rs').read_text(); m=(H/'fika/src/main.rs').read_text()
K=dict(R)
for a,b in re.findall(r'const (\w+): (?:f64|\[f64; \d\]) = ([\w. +\-\[\],]+);',k):          # tal och listor av tal, också "IN[1] - 0.15" (136)
    try: K[a]=eval(b,{},K)
    except Exception: pass
vill,brum,aker=(R[x] for x in re.search(r'LANGD: \[f64; 3\] = \[(\w+), (\w+), (\w+)\]',k).groups())
saker=re.findall(r'rit: ([\d.]+),.*?liv: Liv::(\w+), fraga: (\w+), namn: (\w+), fakta: (\w+)',k); assert len(saker)==3,saker
def vantar(liv):      # hur länge saken rör sig innan Malin säger den sanna saken
    x=re.search(rf'Liv::{liv} => ([\w:.]+)(?: \+ ([\d.]+))?[,}}]',re.search(r'let fakta = liv \+ match k\.liv \{(.*)\};',m)[1])
    if not x: return .6
    return (K[x[1].split('::')[1]] if '::' in x[1] else float(x[1]))+float(x[2] or 0)
t=2.9+vill+.35+brum+.15+2.03+3.1+6.6-.35      # rullgardinen är nere
for i,(rit,liv,fr,na,fa) in enumerate(saker):
    fakta=t+(.15 if i else .55)+.5+float(rit)+.4+R[fr]+3.+.8+.4+.25+R[na]+.3+vantar(liv)
    t=fakta+K[fa]+.9+(0 if i else 1.7)
tut=t+.7+2.7+.4+aker+.15; slut=int((tut+2.1)*30+.5)/30
mjuk=lambda x:(lambda x:x*x*(3-2*x))(min(1.,max(0.,x)))
fart=lambda t:1-mjuk((t-.4)/2.) if t<2.4 else mjuk((t-tut-.1)/1.5)
PX=float(re.search(r'const PX_PER: f64 = ([\d.]+)',m+(H.parent/'savann-prov/fframes/src/lib.rs').read_text())[1])
vag=0.
for i in range(1,int(slut*120)+2): vag+=PX*fart(i/120)/120
f=S/f'{p}_vag.rs'; s=f.read_text(); a=re.search(r'pub const FIKA: \[f64; 2\] = \[([\d.]+), ([\d.]+)\];',s)
print(p,'räknat',[slut,vag],'i koden',[float(a[1]),float(a[2])],'stämmer' if abs(slut-float(a[1]))<.002 and abs(vag-float(a[2]))<1 else 'SKILJER')
if sys.argv[2:]==['skriv']: f.write_text(s.replace(a[0],f'pub const FIKA: [f64; 2] = [{slut!r}, {vag!r}];')); print('skrivet i',f.name)
