import sys
from PIL import Image
ut,w,k,bg=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; f=sys.argv[5:]
A=Image.new("RGB",(w*k,w*((len(f)+k-1)//k)),bg)
for i,p in enumerate(f):
    im=Image.open(p).convert("RGBA"); im.thumbnail((w-16,w-16),Image.LANCZOS); A.paste(im,(i%k*w+(w-im.width)//2,i//k*w+(w-im.height)//2),im)
A.save(ut,quality=90)
