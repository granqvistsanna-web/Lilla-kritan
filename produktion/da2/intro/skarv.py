# byter filmens första 2 s ljud mot samma ljud utan plopp. skarv.py film wav [ut.wav]
import sys,subprocess,numpy as np
R=48000
def las(f,t=None): return np.frombuffer(subprocess.run(['ffmpeg','-v','error',*(['-t',str(t)] if t else []),'-i',f,'-f','f32le','-ac','2','-ar',str(R),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
f,w=sys.argv[1:3]; A=las(f,4); B=las(w,4)
a0,a1=int(1.75*R),int(2.6*R); bast=None
n=1<<18; x=A[a0:a1,0]; y=B[:,0]; c=np.fft.irfft(np.fft.rfft(y,n)*np.conj(np.fft.rfft(x,n)),n); d=int(np.argmax(np.r_[c[a0-4800:a0+4800]]))-4800
y=B[a0+d:a1+d]; g=float((A[a0:a1]*y).sum()/(y*y).sum()); r=A[a0:a1]-g*y; db=lambda v:20*np.log10(np.sqrt((v**2).mean())+1e-9)
fore=A[:int(1.5*R)]; k=min(len(fore),len(B)-max(d,0)); 
print(f.split('/')[-1],'mot',w.split('/')[-1],f'förskjutning {d} g {g:.3f} nivå {db(A[a0:a1]):.1f} rest {db(r):.1f} dB')
if len(sys.argv)>3:
    H=las(f).copy(); m=int(2.0*R); u=int(0.15*R); N=m+u; b=np.zeros((N,2),np.float32); i0=max(0,-d); b[i0:]=g*B[i0+d:N+d]; k=np.clip((np.arange(N)-m)/u,0,1)[:,None]; H[:N]=(1-k)*b+k*H[:N]
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(R),'-i','-',sys.argv[3]],input=H.tobytes(),check=True)
