"""Suddar ögon och mun som Flow ritat av sig själv, så att ansiktet i kod inte blir dubbelt.
python3 tvatta.py klipp/720/fnissar.mp4   (originalet sparas som *-original.mp4; kör spara-ansikte.py efteråt)"""
import sys,os,subprocess,numpy as np,cv2,importlib.util
sp=importlib.util.spec_from_file_location('s','spara-ansikte.py'); S=importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
f=sys.argv[1]; o=f.replace('.mp4','-original.mp4')
if not os.path.exists(o): os.rename(f,o)
q=S.spara(o); e=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-','-c:v','libx264','-crf','8','-pix_fmt','yuv444p',f],stdin=subprocess.PIPE); k=[]
for i,x in enumerate(S.las(o,1280,720)):
    mx,my=q['m'][i]*2; mork=(cv2.GaussianBlur(x,(0,0),.8).astype(int).sum(2)<330).astype('uint8'); n,lab,st,c=cv2.connectedComponentsWithStats(mork); m=np.zeros_like(mork); a=0
    for j in range(1,n):
        w,h,A=st[j,2:5]; dx,dy=c[j]-[mx,my]
        if 15<A<700 and w<60 and h<60 and abs(dx)<115 and -110<dy<45 and np.hypot(dx,dy)<130: m[lab==j]=1; a+=1       # nosen och konturen är större
    k.append(a); e.stdin.write((cv2.inpaint(x,cv2.dilate(m,np.ones((9,9),'uint8')),7,cv2.INPAINT_TELEA) if a else x).tobytes())
e.stdin.close(); e.wait(); print('former per ruta',k)
