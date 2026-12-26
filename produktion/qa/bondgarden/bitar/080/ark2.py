import sys,glob; from PIL import Image
ut,c,w,d,*r=sys.argv[1:]; c=int(c);w=int(w);h=w*9//16
f=[x for x in sorted(glob.glob(d+'/*.jpg')) if any(float(q.split('-')[0])<=float(x.split('/')[-1][:-4])<=float(q.split('-')[1]) for q in r)]
im=Image.new('RGB',(c*w,-(-len(f)//c)*h))
for i,n in enumerate(f): im.paste(Image.open(n).resize((w,h)),(i%c*w,i//c*h))
im.save('zoom/'+ut+'.jpg'); print(len(f))
