# skarv.py: jämför bitens första och sista rutor med samma rutor i gamla filmen (efter samma färgkonvertering som splice.py)
import subprocess,sys; from PIL import Image,ImageChops,ImageStat; import io
O='/Users/sannagranqvist/Documents/Lilla-kritan/avsnitt/076-leoparden-halsar-pa-djuren-i-boken/scener/boken/boken.mp4'
def ruta(f,t,vf):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',f'{t:.4f}','-i',f,'-frames:v','1','-vf',vf,'-f','image2pipe','-c:v','png','-'],capture_output=True).stdout; return Image.open(io.BytesIO(r)).convert('RGB')
for rad in open('bitar.txt'):
    n,a,b=rad.split(); a=float(a);b=float(b)
    import os
    if not os.path.exists(f'r/{n}.klar') : continue
    for namn,t in (('start',a),('slut',b-1/30)):
        x=ruta(O,max(0,t-0.01),'scale=in_color_matrix=bt601:out_color_matrix=bt601,format=rgb24'); y=ruta(f'r/{n}.mp4',max(0,t-a-0.01),'scale=in_color_matrix=bt709:out_color_matrix=bt709,format=rgb24')
        d=ImageChops.difference(x,y); g=d.convert('L').point(lambda v:255 if v>30 else 0)
        print(n,namn,round(t,2),'medel',round(sum(ImageStat.Stat(d).mean)/3,2),'skift',[round(p-q,1) for p,q in zip(ImageStat.Stat(y).mean,ImageStat.Stat(x).mean)],'px>30:',g.histogram()[255],g.getbbox())
