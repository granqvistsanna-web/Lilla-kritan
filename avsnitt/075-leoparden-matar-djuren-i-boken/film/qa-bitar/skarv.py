# körs från qa-bitar/: python3 skarv.py. Jämför bitarnas första och sista ruta med gamla filmen
import subprocess,glob,re,io,sys
from PIL import Image,ImageChops,ImageStat
N='scale=in_color_matrix=bt709:out_color_matrix=bt601:in_range=tv:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p,'
R='scale=in_color_matrix=bt601,format=rgb24'
def ruta(f,n,vf):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',f'{max(0,n/30-0.01):.4f}','-i',f,'-frames:v','1','-vf',vf,'-f','image2pipe','-c:v','png','-'],capture_output=True).stdout
    return Image.open(io.BytesIO(r)).convert('RGB')
for f in sorted(glob.glob('bit/*.mp4'),key=lambda x:int(re.findall(r'\d+',x)[0])):
    a,b=map(int,re.findall(r'\d+',f)[:2])
    for nm,n in (('start',a),('slut',b-1)):
        x,y=ruta('../avsnitt-075.mp4',n,R),ruta(f,n-a,N+R); d=ImageChops.difference(x,y); g=d.convert('L').point(lambda v:255 if v>30 else 0)
        print(f,nm,n,'medel',round(sum(ImageStat.Stat(d).mean)/3,2),'skift',[round(p-q,2) for p,q in zip(ImageStat.Stat(y).mean,ImageStat.Stat(x).mean)],'px',g.histogram()[255],g.getbbox())
