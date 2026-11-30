# kontaktark.jpg ur frames/ (ark.py [id …] ger ett större ark med bara dem i /tmp)
import sys,re,os
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__))
ids=re.findall(r"(?:R\('|id: ')(\w+)'",open(H+'/rader.mjs').read()); val=sys.argv[1:]
ids=[i for i in ids if not val or i in val]; N,W=(3,960) if val else (6,480); HH=W*9//16
a=Image.new('RGB',(N*W,((len(ids)+N-1)//N)*HH)); d=ImageDraw.Draw(a)
for k,i in enumerate(ids):
    a.paste(Image.open(f'{H}/frames/{i}.jpg').resize((W,HH)),(k%N*W,k//N*HH)); d.text((k%N*W+8,k//N*HH+6),i,fill='white',font_size=W//20,stroke_width=3,stroke_fill='black')
a.save('/private/tmp/claude-501/-Users-sannagranqvist-Documents-Lilla-kritan/0b8f19ca-8987-4838-afc3-e1c5c809df52/scratchpad/ark069.jpg' if val else H+'/kontaktark.jpg',quality=85)
