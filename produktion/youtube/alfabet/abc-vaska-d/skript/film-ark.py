# film-ark.py <film> <ut-prefix> <fps> <start> <slut> [kolumner=4] [rader=6] [bredd=480]: kontaktark med tidsstämpel, flera på en gång
import sys,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
f,ut,fps,a,b=sys.argv[1],sys.argv[2],*map(float,sys.argv[3:6]); k,r,w=[int(x) for x in (sys.argv[6:]+['4','6','480'][len(sys.argv)-6:])]; h=w*9//16
def ark(i):
    t0=a+i*k*r/fps; d=subprocess.run(["ffmpeg","-v","error","-ss",str(t0),"-t",str(min(k*r/fps,b-t0)),"-i",f,"-vf",f"fps={fps}:round=down,scale={w}:{h}","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True).stdout
    n=len(d)//(w*h*3); A=Image.new("RGB",(w*k,h*r),"white"); D=ImageDraw.Draw(A)
    for j in range(min(n,k*r)):
        A.paste(Image.frombytes("RGB",(w,h),d[j*w*h*3:(j+1)*w*h*3]),(j%k*w,j//k*h)); D.text((j%k*w+w-52,j//k*h+3),f"{t0+j/fps:.2f}",fill="black",font_size=16)
    A.save(f"{ut}{i:02d}.jpg",quality=84)
N=int(np.ceil((b-a)*fps/(k*r)))
with ThreadPoolExecutor(4) as p: list(p.map(ark,range(N)))
print(N)
