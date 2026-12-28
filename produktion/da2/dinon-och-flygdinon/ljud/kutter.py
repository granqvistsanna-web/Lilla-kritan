# mammans kutter till ägget (scen 18): duvans egen ton, sänkt, tre mjuka fallande stavelser. Kör från repots rot
import subprocess,numpy as np
from pathlib import Path
SR=48000; O='produktion/ljud-original/openverse/110-floden/855913.mp3'   # Green Imperial Pigeon, TheKingOfGeeks360, CC0, https://freesound.org/people/TheKingOfGeeks360/sounds/855913/
def d(a,l,v,lp): 
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(l),'-i',O,'-af',f'aresample={SR},highpass=f=150,asetrate={int(SR*v)},aresample={SR},lowpass=f={lp},lowpass=f={lp}','-ac','1','-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(r,np.float32).copy(); n=int(.09*SR); m=int(.16*SR); x[:n]*=np.sin(np.linspace(0,np.pi/2,n))**2; x[-m:]*=np.cos(np.linspace(0,np.pi/2,m))**2; return x/abs(x).max()
def ihop(b,g): 
    u=[]; 
    for i,(x,a) in enumerate(b): u+=[x*a]+([np.zeros(int(g*SR))] if i<len(b)-1 else [])
    return np.concatenate(u)
K={'kutter-1':ihop([(d(.68,.42,.7,900),.8),(d(.68,.42,.66,900),.9),(d(.68,.42,.62,900),.7)],.07)}
for n,x in K.items(): subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','volume=-3dB','-c:a','aac','-b:a','160k',f'produktion/da2/dinon-och-flygdinon/ljud/{n}.m4a'],input=x.astype(np.float32).tobytes()); print(n,round(len(x)/SR,2))
