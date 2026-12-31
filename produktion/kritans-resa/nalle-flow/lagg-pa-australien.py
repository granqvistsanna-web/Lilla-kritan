"""Nallen i 138 Bussen till Australien: samma recept som lagg-pa-polen.py. Nallen ritas av fframes i samma rendering som resten (NALLE_TABELL).
python3 nalle-tabell.py <del> <ut.txt> <antal rutor> lagg-pa-australien.py      del: koalan sjon nabbdjuret kangurun (vägen in, fikan och slutet är inte byggda)
Tiderna: plattor/australien-<del>.txt och kamera-<djur>.txt, skrivs av rendera-australien.sh."""
import re,importlib.util,numpy as np
sp=importlib.util.spec_from_file_location('H','lagg-pa-hav.py'); H=importlib.util.module_from_spec(sp); sp.loader.exec_module(H)      # LUT, laget, skutt och vägen in är havets
L,LUT=H.L,H.LUT; titta,lugn,bortat=L.titta,L.lugn,L.bortat
def laget(d,namn,kt,t):
    """havets lutning med luft runt om: utan den kapas örat vid bildens överkant innan nallen vrids"""
    g=H.laget(d,namn,kt,t)
    if g is None or g[6] or not (g[4] or g[7]) or t<d['ute']: return g
    i,k,M,sk,vrid,c,_,lyft,m=g; return i,k,M+240,sk,vrid,(c[0]+240,c[1]+240),240,lyft,m
L.laget=laget
import ogon_mjuka; ogon_mjuka.pa(L)      # mjukare ögon i vändningarna (Sanna 27/12)
DJUR={'koalan':'koala','sjon':'rosa-sjo','nabbdjuret':'nabbdjur','kangurun':'kanguru'}; FORE={'sjon':'koalan','nabbdjuret':'sjon'}          # kängurun kommer efter fikapausen
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/australien-{n}.txt').read())}
vand=lambda T:T['tut']+2.5
class Ute:
    """tiden då sjön ses utifrån, som i lagg-pa-polen.py: `t<d['ute']` är sant där (australien::utifran)"""
    def __init__(s,a,b): s.r=(a,b)
    def __gt__(s,t): return type(t) is not int and s.r[0]-1e-3<=t<s.r[1]-1e-3
    def __lt__(s,t): return True
def delen(n):
    LUT[:]=[]; T=tid(n); a,b,h,v,f=T['k2'],T['k3'],T['handl'],vand(T),tid(FORE[n]) if n in FORE else None; u=v-1.3; k=np.loadtxt(f'plattor/kamera-{DJUR[n]}.txt')
    # ingen närbild på nallen (format/kritans-resa.md): den sitter kvar och tittar, och ler
    d=dict(film='australien-'+n,kam=lambda t:L.rad(k,t),undan=780,nara=(1e9,1e9),
      klipp=[(0,bortat(vand(f)-f['slut'] if f else -2.3),'klipp'),(T['vem']+1.15,titta('buss-1',T['pop']-2.6,.9,4.2),'klipp'),(b,titta('buss-3',b,2.6,3.7,u-1.45,4.9),'klipp'),(u,lugn(u),'mjuk'),(v,bortat(v),'mjuk')],
      glad=[(T['pop']+.1,T['pop']+1.6),(T['nick'],T['hejda']+1.4)],blink=[T['pop']-2.8,T['pop']-.8,h+.2,b-.9,u+.3],bryn=[(T['vem']-.4,'hapen'),(T['vem']+1.6,'av')])
    if n=='koalan': d['glad']+=[(h+2.6,h+4.4)]          # fnissar åt koalan som somnar
    if n=='sjon':
        U=tid('sjo-ute'); l=np.loadtxt('plattor/kamera-sjo-lage.txt'); d.update(ute=Ute(U['ut'],U['inn']),lage=lambda t:L.rad(l,t),glad=[(T['pop']+.1,U['ut']),(U['inn'],T['hejda']+1.4)],bryn=[(T['vem']+.6,'hapen'),(T['pop']+.2,'av')],blink=[T['vem']+2.2,U['m14']+1.1,u+.3]); d['klipp'][1]=(T['vem']+1.15,titta('buss-1',T['vem']+1.15,.9,4.2),'klipp')
    if n=='nabbdjuret': d.update(glad=d['glad']+[(a+1.9,a+3.6)],bryn=d['bryn']+[(T['pop']+.4,'hapen'),(T['pop']+2.,'av')])
    if n=='kangurun': d.update(glad=d['glad']+[(b-4.2,b+.2)],bryn=[(T['vem']-1.6,'hapen'),(T['vem']+1.6,'av'),(a+.4,'hapen'),(b-4.4,'av')])
    return d
