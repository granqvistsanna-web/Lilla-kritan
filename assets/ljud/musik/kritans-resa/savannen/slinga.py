"""savann-badd-X.mp3 → savann-badd-X-lang.m4a: jämn nivå och loopad på taktslaget, 5:00. python3 slinga.py a|b [namn] [slag/min]   (längre tagningar: python3 slinga.py a ../paris/paris-badd 96)"""
import subprocess,os,sys,numpy as np
from scipy.ndimage import gaussian_filter1d
os.chdir(os.path.dirname(os.path.abspath(__file__))); SR=44100; X=sys.argv[1]; SLAG=60/float(sys.argv[3]) if len(sys.argv)>3 else {'a':60/80,'b':60/84}[X]; NAMN=sys.argv[2] if len(sys.argv)>2 else 'savann-badd';      # ../isen/isen-badd för 106
LANGD=int(os.environ.get('LANGD',300)); UT='-lang' if LANGD==300 else f'-lang-{LANGD}'      # LANGD=360: sex minuter, till <namn>-lang-360.m4a
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{NAMN}-{X}.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(float)
SLUT=os.environ.get('SKARV')=='slut'      # SKARV=slut: ingen taktskarv, tagningen klingar ut, vilar 1,2 s och börjar om från början (långa tagningar som slutar i tystnad)
if SLUT: x=np.vstack([x,np.zeros((3*SR,2))])
h=441; m=x.mean(1); D=len(m)/SR; E=np.sqrt((m[:len(m)//h*h].reshape(-1,h)**2).mean(1)); on=np.maximum(np.diff(np.log(E+1e-4),prepend=0),0); on[0]=0; on=gaussian_filter1d(on,1.5)      # anslag, 100/s
# skarven: slutet av slingan (a) ska låta som början (b): jämför klang och anslag 3 s runt varje kandidat
F=2048; hop=h; fr=lambda t0,n:np.array([np.abs(np.fft.rfft(m[int(t0*SR)+i*hop*4:][:F]*np.hanning(F)))[:400] for i in range(n)])
minne={}
def nfr(t):
    k=round(t,3)
    if k not in minne: q=fr(t,75); minne[k]=(q/(np.linalg.norm(q,axis=1,keepdims=True)+1e-6)).ravel()
    return minne[k]
def likhet(a,b):
    A,B=nfr(a),nfr(b)
    o1,o2=on[int(a*100):int(a*100)+300],on[int(b*100):int(b*100)+300]; return A@B/75+np.corrcoef(o1,o2)[0,1]
kand=[] if SLUT else [(likhet(a,b),a,b) for b in np.arange(.0,9.1,SLAG) for a in np.arange(b+(84 if D<100 else round(.7*D/SLAG))*SLAG,D-6.5,SLAG)]
if SLUT: a=(np.nonzero(E>10**-2.25)[0][-1]+1)*h/SR+1.2; b=0.; print('klingar ut, börjar om vid',round(a,2))
else: _,a,b=max(kand); fin=max((likhet(a+d,b),a+d) for d in np.arange(-.12,.121,.01)); a=fin[1]; print('skarv',round(a,2),'->',round(b,2),'likhet',round(fin[0],2))
# långsam nivåutjämning (fönster ca 4 s), högst ±5 dB
L=np.interp(np.arange(len(m)),(np.arange(len(E))+.5)*h,np.sqrt(gaussian_filter1d(E**2,200,mode='nearest'))); mal=np.median(L[SR:int(a*SR)]); g=np.clip(mal/np.maximum(L,1e-5),10**-.25,10**.25); y=x*g[:,None]
n=int(.35*SR); w=np.linspace(0,np.pi/2,n)[:,None]; ia,ib=int(a*SR),int(b*SR); ut=y[:ia+n].copy()
skarvar=[]
while len(ut)<LANGD*SR+n:
    s=len(ut)-n; skarvar.append(round(s/SR,2)); ny=y[ib:ia+n].copy(); ut[s:]=ut[s:]*np.cos(w)+ny[:n]*np.sin(w); ut=np.vstack([ut,ny[n:]])
ut=ut[:LANGD*SR]; ut*=.8/abs(ut).max(); print('skarvar vid',skarvar)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','aac','-b:a','256k',f'{NAMN}-{X}{UT}.m4a'],input=ut.astype(np.float32).tobytes(),check=True)
u=ut.mean(1); k=len(u)//(3*SR); print('dB per 3 s',*(20*np.log10(np.sqrt((u[:k*3*SR].reshape(k,-1)**2).mean(1))+1e-6)).round().astype(int))
e=np.sqrt((u[:len(u)//4410*4410].reshape(-1,4410)**2).mean(1)); 
for s in skarvar: i=int(s*10); print('runt',s,(20*np.log10(e[i-8:i+12])).round().astype(int))
