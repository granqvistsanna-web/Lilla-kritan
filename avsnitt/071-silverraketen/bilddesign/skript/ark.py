import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
def ark(files,out,cols=6,w=400,labels=None):
    h=int(w*9/16); rows=(len(files)+cols-1)//cols
    S=Image.new('RGB',(cols*w,rows*(h+22)),'white'); d=ImageDraw.Draw(S)
    f=ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc',16)
    for k,p in enumerate(files):
        im=Image.open(p).convert('RGB').resize((w,h)); x=(k%cols)*w; y=(k//cols)*(h+22)
        S.paste(im,(x,y)); d.text((x+4,y+h+2),labels[k] if labels else os.path.basename(p)[:-4],fill='black',font=f)
    S.save(out,quality=85)
if __name__=='__main__':
    fs=sorted(glob.glob(sys.argv[1])); ark(fs,sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 6)
