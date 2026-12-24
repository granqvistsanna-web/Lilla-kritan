"""Nallen i 107 Bussen till djungeln: samma recept som lagg-pa.py, med tiderna ur stoppen själva (TIDER, sparade i plattor/djungel-<del>.txt av rendera-djungel.sh).
python3 lagg-pa-djungel.py <del> film/ut.mp4 [ruta0 ruta1]      del: vagen-in-djungeln grodan apan sengangaren fika-djungeln papegojan slut-djungeln
python3 lagg-pa-djungel.py <del> ut-mapp <s,s,…>                stillbilder"""
import sys,os,re,json,subprocess,importlib.util,numpy as np,cv2
sp=importlib.util.spec_from_file_location('L','lagg-pa.py'); L=importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
titta,lugn,bortat=L.titta,L.lugn,L.bortat; DJUR=dict(grodan='groda',apan='apa',sengangaren='sengangare',papegojan='papegoja'); FORE=dict(apan='grodan',sengangaren='apan')          # papegojan kommer efter fikapausen
skutt=lambda t,a,h=38:-h*np.sin(np.pi*np.clip((t-a)/.46,0,1))+h*.18*np.sin(np.pi*np.clip((t-a-.46)/.24,0,1))
def tid(n): return {a:float(b) for a,b in re.findall(r'(\w+) ([\d.]+)',open(f'plattor/djungel-{n}.txt').read())}
def vagen_in(): return {**L.DELAR['vagen_in'],'film':'lager/vagen-in-djungeln'}
def fikan():
    F={a:float(b) for a,b in (r.split() for r in open('plattor/fika-djungeln-tider.txt'))}; T=tid('sengangaren'); l0,l2=F['liv_0'],F['liv_2']
    # blundar nöjt när det varma regnet faller, tittar upp efter bananen (stracker, som i 104) och blir häpen när grodan hoppar upp på bladet
    return L.fikan(F,'fika-djungeln',round((T['slut']-T['k3']-5.45)*24),ut=2.3,tidigt=True,blunda=[(l0+.7,F['sakslut_0']-.35)],forv=(l2+.8,l2+1.75),
        bryn=[(F['brum']-.1,'glad'),(F['brum']+1.5,'av'),(l2+.75,'hapen'),(l2+1.8,'glad'),(l2+3.4,'av')])
def slutet():
    T=json.load(open('plattor/slut-djungeln.json')); o,a,h,c=T['ord'],T['nara'],T['hel'],T['nalle']
    return dict(film='lager/slut-djungeln',ute=1e9,iris=c,
      klipp=[(0,titta('buss-3',0,2.6,3.7),'klipp'),(a,titta('buss-1',a,3.0,4.0,a+.82,6.6),'klipp'),(a+2.22,lugn(a+2.22),'mjuk'),(h,lugn(h),'klipp'),(c,L.vinka(c+.35),'klipp')],
      glad=[(.4,2.6),(o[1]-.2,o[1]+1.4),(o[3]-.2,o[3]+1.4),(T['tut'],a-.1),(T['brum']-.2,T['brum']+1.4),(h+.3,h+2.),(c+1.25,99)],blink=[3.1,8.9,14.,a+1.1,T['da']+.8,c+.35])
SKARVAR={'vagen-in-djungeln':vagen_in,'fika-djungeln':fikan,'slut-djungeln':slutet}
def delen(n):
    if n in SKARVAR: return SKARVAR[n]()
    T=tid(n); a,b,h=T['k2'],T['k3'],T['handl']; f=tid(FORE[n]) if n in FORE else None
    d=dict(film='djungel-'+n,kam=DJUR[n],undan=780,nara=(a,b),
      klipp=[(0,bortat(f['k3']+5.45-f['slut'] if f else -2.3),'klipp'),(6.5,titta('buss-1',7.6,.9,4.2),'klipp'),(a,lugn(a),'klipp'),(b,titta('buss-3',b,2.6,3.7,b+2.7,4.9),'klipp'),(b+4.15,lugn(b+4.15),'mjuk'),(b+5.45,bortat(b+5.45),'mjuk')],
      glad=[(T['pop']+.1,T['pop']+1.6),(b+.5,b+2.4)],blink=[7.4,9.4,h+.2,b-.9,b+4.5])
    if n=='grodan':          # häpen när grodan hoppar, ett eget litet hopp i närbilden och sedan fniss
        d.update(forv=(h+.6,h+1.9),fniss=(a+2.1,b-.1),glad=d['glad']+[(a+1.25,b)],bryn=[(h+.5,'hapen'),(h+1.9,'av'),(a+.6,'hapen'),(a+1.2,'glad'),(b-.6,'av')])
        d['klipp'][2:3]=L.ett_hopp(a)
    if n=='apan':            # gungar i sidled i apans takt (Flow-klippet gungar, 2,8 s per sving)
        d['klipp'][2]=(a,L.fram('gungar',a,.25,.744),'klipp'); d.update(glad=d['glad']+[(a+.7,b)],bryn=[(a+.7,'glad'),(b-.8,'av')])
    if n=='sengangaren':     # vinkar i halv fart, och armen är fortfarande uppe vid klippet
        v=L.vinka(0,.85,9); d['klipp'][2]=(a,lambda t:v((t-a)*.5),'klipp'); d.update(glad=d['glad']+[(a+2.2,b)],blink=[7.4,9.4,h+1.2,a+1.4,b+4.5])
    if n=='papegojan':       # rycker till när papegojan tutar som bussen, och fnissar i närbilden
        s=h+1.35; d.update(forv=(s+.1,s+1.7),hopp=lambda t:skutt(t,s+.05,20),fniss=(a+.25,b-.1),glad=d['glad']+[(s+5.6,a),(a,b)],blink=[7.4,9.4,h+.5,s+3.2,b+4.5],bryn=[(s,'hapen'),(s+1.8,'av'),(a,'glad'),(b-.6,'av')])
    return d
if __name__=='__main__':
    n,ut=sys.argv[1:3]; d=L.klart(delen(n))
    if not ut.endswith('.mp4'):
        os.makedirs(ut,exist_ok=True)
        for t in sys.argv[3].split(','): j=round(float(t)*30); pp=L.plattor(d,max(j/30-.001,0)); cv2.imwrite(f'{ut}/{t}.jpg',cv2.resize(L.bild(d,L.las_en(pp),j)[...,::-1],(640,360),interpolation=cv2.INTER_AREA)); [p.kill() for p in pp]
        sys.exit()
    j0,j1=(int(x) for x in (sys.argv[3:5] or (0,99999))); pp=L.plattor(d,max(j0/30-.001,0))
    e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','-','-an','-vf','scale=out_range=tv:out_color_matrix=smpte170m,format=yuv420p,setparams=range=tv:colorspace=smpte170m','-c:v','libx264','-crf','15','-preset','fast','-movflags','+faststart',ut],stdin=subprocess.PIPE)
    j=j0
    while j<j1 and (x:=L.las_en(pp)): e.stdin.write(L.bild(d,x,j).tobytes()); j+=1
    [p.kill() for p in pp]; e.stdin.close(); e.wait(); print(n,'rutor',j0,j)
