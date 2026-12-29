"""Kortar tysta hål mitt i en tagning till en kort vila (ElevenLabs lämnar ibland en hel del tyst). python3 korta-tystnad.py <fil-original.mp3> <fil.mp3> <vila s>"""
import subprocess,sys,numpy as np
SR=44100; inn,ut,vila=sys.argv[1],sys.argv[2],float(sys.argv[3])
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',inn,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
h=2205; e=np.sqrt((x[:len(x)//h*h].mean(1).reshape(-1,h)**2).mean(1)); tyst=np.r_[e<10**(-45/20),False]; bitar=[]; a=0; i=0
while i<len(tyst):
    if tyst[i]:
        j=i
        while tyst[j]: j+=1
        if (j-i)*h/SR>2.2 and j<len(e): bitar.append(x[a:i*h+int(vila*SR)]); print('hål',round(i*h/SR,1),'–',round(j*h/SR,1),'s →',vila,'s'); a=j*h      # sista tystnaden (slutet) får vara, slingan klipper före den
        i=j
    i+=1
bitar.append(x[a:]); y=np.vstack(bitar)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','192k',ut],input=y.tobytes(),check=True); print(ut,round(len(y)/SR,1),'s')
