# provögon på kontaktarket: python3 original/ogon.py → djur-prov-ogon.jpg (bara för att välja, riktiga ansikten ritas i kod)
from PIL import Image,ImageDraw
W=Image.open('djur-prov.jpg'); S=4; L=Image.new('RGBA',(W.width*S,W.height*S),(0,0,0,0)); d=ImageDraw.Draw(L)
def o(x,y,r,f): d.ellipse([(x-r*.85)*S,(y-r)*S,(x+r*.85)*S,(y+r)*S],fill=f)
for x,y,r in ((222,168,11),(222,628,10),(795,205,11),(812,668,11),(1497,193,11),(1482,664,11),(2122,186,11),(2124,646,11)):
    if 1400<x<1600: o(x,y,r+3,'#8a8d92')
    o(x,y,r,'#26211f'); o(x-3,y-4,3.4,'white')
W.paste(L.resize(W.size,Image.LANCZOS),(0,0),L.resize(W.size,Image.LANCZOS)); W.save('djur-prov-ogon.jpg',quality=90)
