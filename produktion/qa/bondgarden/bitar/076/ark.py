# ark.py film ut.jpg start slut fps kolumner bredd [crop x,y,w,h i 0-1]
import subprocess,sys
from PIL import Image,ImageDraw,ImageFont
f,ut,a,b,fps,kol,w=sys.argv[1],sys.argv[2],*map(float,sys.argv[3:8]); kol=int(kol);w=int(w)
cr=sys.argv[8].split(',') if len(sys.argv)>8 else None
vf=f"fps={fps}"
if cr: vf+=f",crop=iw*{cr[2]}:ih*{cr[3]}:iw*{cr[0]}:ih*{cr[1]}"; ar=1080*float(cr[3])/(1920*float(cr[2]))
else: ar=9/16
h=int(w*ar)//2*2
vf+=f",scale={w}:{h}"
r=subprocess.run(["ffmpeg","-v","error","-ss",str(a),"-t",str(b-a),"-i",f,"-vf",vf,"-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True).stdout
n=len(r)//(w*h*3); rad=-(-n//kol)
im=Image.new("RGB",(kol*w,rad*h)); d=ImageDraw.Draw(im); fo=ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc",max(14,w//18))
for i in range(n):
    x,y=i%kol*w,i//kol*h; im.paste(Image.frombytes("RGB",(w,h),r[i*w*h*3:(i+1)*w*h*3]),(x,y))
    s=f"{a+i/fps:.2f}"; d.rectangle([x,y,x+d.textlength(s,fo)+6,y+fo.size+4],fill="black"); d.text((x+3,y+1),s,fill="yellow",font=fo)
im.save(ut,quality=88); print(ut,n)
