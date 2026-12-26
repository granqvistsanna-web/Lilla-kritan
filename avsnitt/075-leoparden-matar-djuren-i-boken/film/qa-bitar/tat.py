# tat.py start slut [fps] [crop w:h:x:y] -> tat/<start>.jpg, numrerat ark, 5 kolumner
import sys,subprocess,glob,os,tempfile
from PIL import Image,ImageDraw,ImageFont
a,b=float(sys.argv[1]),float(sys.argv[2]); fps=float(sys.argv[3]) if len(sys.argv)>3 else 6; crop=sys.argv[4] if len(sys.argv)>4 else ''; src=sys.argv[5] if len(sys.argv)>5 else '../avsnitt-075.mp4'; tag=sys.argv[6] if len(sys.argv)>6 else ''
d=tempfile.mkdtemp(); vf=f'fps={fps},'+(f'crop={crop},' if crop else '')+'scale=600:-1'
subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',src,'-vf',vf,'-q:v','3',d+'/%03d.jpg'],check=True)
fs=sorted(glob.glob(d+'/*.jpg')); w,h=Image.open(fs[0]).size; K=4; R=-(-len(fs)//K)
S=Image.new('RGB',(K*(w+4),R*(h+4))); D=ImageDraw.Draw(S); F=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',24)
for i,f in enumerate(fs):
    x,y=i%K*(w+4),i//K*(h+4); S.paste(Image.open(f),(x,y)); t=a+i/fps; s=f'{int(t//60)}:{t%60:05.2f}'; D.rectangle([x,y,x+90,y+28],fill='black'); D.text((x+3,y),s,fill='white',font=F)
os.makedirs('t',exist_ok=True); ut=f't/{sys.argv[1]}{tag}.jpg'; S.save(ut,quality=80); print(ut,S.size)
