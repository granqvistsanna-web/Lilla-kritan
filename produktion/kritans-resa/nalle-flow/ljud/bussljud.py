"""Verkligare bussljud till Kritans resa: riktiga bussinspelningar (CC0, assets/ljud/effekter/buss/README.md), varvtalet följer farten.
python3 bussljud.py <repots rot> → buss-A/B/C.wav för giraffens stopp"""
import subprocess,sys,numpy as np
from scipy.signal import butter,sosfiltfilt
from scipy.io import wavfile
rot=sys.argv[1]; SR=48000; o=rot+'/produktion/ljud-original/047-buss/'; ut=rot+'/produktion/kritans-resa/nalle-flow/ljud/'
def las(f,a=0,d=None):
    c=['ffmpeg','-v','error','-ss',str(a)]+(['-t',str(d)] if d else [])+['-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).astype(float)
bp=lambda x,l,h:sosfiltfilt(butter(2,[l,h],'bandpass',fs=SR,output='sos'),x)
norm=lambda x:x/np.sqrt((x**2).mean())
def slinga(x,t=1.):
    n=int(t*SR); w=np.linspace(0,np.pi/2,n); y=x[:-n].copy(); y[:n]=x[:n]*np.sin(w)+x[-n:]*np.cos(w); return y
L=29.2; T=np.arange(int(L*SR))/SR
k=lambda *p:np.interp(T,*zip(*p))
# farten 0–1: kör, bromsar 3–5, kryper i gisspausen, kör igen efter tutet
fart=k((0,1),(3,1),(5,0),(7.5,0),(8.0,.22),(8.9,.22),(9.3,0),(22.95,0),(26.2,1),(L,1))
gas=k((0,.7),(2.9,.7),(3.2,.1),(7.4,.1),(7.9,.5),(8.7,.4),(9.2,.1),(22.9,.1),(23.3,1),(26,1),(26.6,.7),(L,.7))
def motor(x,varv):
    p=np.cumsum(varv)%(len(x)-1); return np.interp(p,np.arange(len(x)),x)
def spela(ut_,x,t,v):
    a=int(t*SR); e=min(len(ut_),a+len(x)); ut_[a:e]+=x[:e-a]*v
vag=norm(bp(slinga(las(o+'brum-453419.mp3',120,34)),110,1800))         # inifrån, medan bussen kör (inte 280–345 s: där pratar folk)
diesel=norm(bp(slinga(las(o+'brum-540398.mp3',1,18)),65,3200)); mjuk=norm(bp(slinga(las(o+'broms-454420.mp3',14,32)),65,2600))
luft=bp(las(o+'broms-801435.mp3',1.5),300,4500); luft/=abs(luft).max()     # tryckluften när bussen stannat (454420 gnisslar)
vaxel=k((0,1.42),(3,1.42),(5,1),(7.5,1),(8,1.12),(8.9,1.1),(9.3,1),(22.9,1),(24.3,1.62),(24.55,1.25),(26.4,1.58),(26.65,1.34),(L,1.45))
jamn=1+.42*fart
def bygg(x,varv,mot,v,br):
    y=motor(x,varv)*(.35+.65*gas)*mot+vag[:len(T)]*fart*v; spela(y,luft,4.6,br); 
    return y*np.minimum(1,np.minimum(T/.3,(L-T)/.4))
V={'A':bygg(mjuk,jamn,.045,.032,.16),'B':bygg(diesel,jamn,.06,.03,.2),'C':bygg(diesel,vaxel,.07,.035,.24)}
for n,y in V.items():
    wavfile.write(ut+f'buss-{n}.wav',SR,(np.clip(y,-1,1)*32767).astype('int16')); print(n,'topp',round(20*np.log10(abs(y).max()),1),'kor',round(20*np.log10(np.sqrt((y[:2*SR]**2).mean())),1),'star',round(20*np.log10(np.sqrt((y[14*SR:16*SR]**2).mean())),1))
