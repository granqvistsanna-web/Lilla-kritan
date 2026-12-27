# Traktorn 3, musen 4 och tåget 8 (Sannas val 2026-12-27), av inspelningar som redan finns i repot. Skriver till nya/ bredvid.
#   python3 produktion/youtube/mix/gissa-ljudet-v2/gor-ljud.py
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs("nya",exist_ok=True)
import subprocess,numpy as np
from numpy.fft import rfft,irfft,rfftfreq
M='/Users/sannagranqvist/Documents/Lilla-kritan/';SR=48000;O=M+'produktion/ljud-original/';E=M+'assets/ljud/effekter/'
def las(f,a=0,l=None):
    c=['ffmpeg','-nostdin','-loglevel','error','-ss',str(a)]+(['-t',str(l)] if l else [])+['-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(subprocess.run(c,capture_output=True,check=True).stdout,np.float32).astype(float)
def band(x,lo,hi):
    f=rfftfreq(len(x),1/SR);return irfft(rfft(x)/np.sqrt(1+(lo/np.maximum(f,1))**6)/np.sqrt(1+(f/hi)**6),len(x))
def tona(x,i,u):
    x=x.copy();a,b=int(i*SR),int(u*SR);x[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2;x[-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2;return x
def lagg(y,x,t,g=1):
    i=int(t*SR);n=min(len(x),len(y)-i);y[i:i+n]+=x[:n]*g
def trim(x):
    i=np.flatnonzero(np.abs(x)>.02*np.abs(x).max());return x[i[0]:i[-1]+1]
def fart(x,k):return np.interp(np.arange(0,len(x)-1,k),np.arange(len(x)),x)
def spara(n,x):
    x=x/np.abs(x).max()*.7;w='nya/tmp.wav';subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',w],input=x.astype(np.float32).tobytes(),check=True)
    r=subprocess.run(['ffmpeg','-nostats','-i',w,'-af','apad=pad_dur=3,ebur128=framelog=verbose','-f','null','-'],capture_output=True,text=True)
    r=subprocess.run(['ffmpeg','-nostats','-v','verbose','-i',w,'-af','apad=pad_dur=3,ebur128','-f','null','-'],capture_output=True,text=True).stderr
    import re;s=max(float(v) for v in re.findall(r'S:\s*(-?[\d.]+)',r));g=-18-s
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',w,'-af',f'volume={g}dB,alimiter=limit=0.708:attack=2:release=40:level=disabled','-ac','2','-c:a','aac','-b:a','192k',f'nya/{n}.m4a'],check=True)
    P=np.abs(rfft(x))**2;f=rfftfreq(len(x),1/SR);print(n,round(len(x)/SR,2),'s, lyft',round(g,1),'dB, över 300 Hz',round(P[f>300].sum()/P.sum(),2))
D=O+'effekter/098-openverse/'
spara('gissa-traktor-3',tona(band(las(D+'traktor-diesel-nuncaconoci-506059.mp3',8,2.6),170,5500),.12,.45))
def pip(ns,ts,L,k=1):
    y=np.zeros(int(L*SR))
    for n,t in zip(ns,ts):
        x=trim(las(E+n+'.m4a'));lagg(y,tona(fart(x/np.abs(x).max(),k),.004,.02),t)
    return y
spara('gissa-mus-4',pip(['mus-pip/mus-pip-5','mus-pip/mus-pip-6','mus-pip/mus-pip-5'],[0,.58,1.28],1.85))
p=tona(band(las(O+'openverse/abc-vaska-t/623817.mp3'),110,6500),.003,.12)
def puffar(ts,L):
    y=np.zeros(int(L*SR))
    for i,t in enumerate(ts):lagg(y,fart(p,[1.0,1.07,1.02,1.09][i%4]),t,[1,.72,.85,.68][i%4])
    return y/np.abs(y).max()
def eko(x,d=.09,g=.22):
    y=np.concatenate([x,np.zeros(int(.35*SR))])
    for k in(1,2,3):i=int(d*k*SR);y[i:i+len(x)]+=band(x,150,1800)*g**k*2
    return y
T=np.arange(8)*.29
def sats(n,stot,puff=T,L=2.6,g=.85):
    y=puffar(puff,L);d=np.ones(len(y));d[int(1.16*SR):int(2.2*SR)]=.55;k=int(.06*SR);y*=np.convolve(d,np.ones(k)/k,'same')
    for t,x in stot:lagg(y,eko(x),t,g)
    spara(n,tona(y,.002,.28))
b=trim(las(E+'bat-tut/'+'bat-tut-1.m4a'));x=tona(band(fart(b,1.7),180,3500)[:int(.8*SR)],.02,.12);x/=np.abs(x).max()
sats('gissa-tag-8',[(1.16,tona(x[:int(.28*SR)],.02,.06)),(1.55,x[:int(.7*SR)])])

os.remove('nya/tmp.wav')
