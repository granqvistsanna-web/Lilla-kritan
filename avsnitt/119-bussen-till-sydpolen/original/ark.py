# kontaktarket djur-prov.jpg: python3 original/ark.py (från avsnittsmappen)
from PIL import Image,ImageDraw,ImageFont
f=ImageFont.truetype('../../produktion/kritans-resa/nalle-flow/intro/media/Fredoka-Bold.ttf',44)
W=Image.new('RGB',(2480,1000),'white'); d=ImageDraw.Draw(W)
for x,(n,t) in enumerate((('albatross','Albatrossen'),('sjoelefant','Sjöelefanten'),('spackhuggare','Späckhuggaren'),('pingvin','Pingvinen'))):
    d.text((x*620+20,8),t,fill='#4a3428',font=f)
    for y,k in enumerate('ab'):
        i=Image.open(f'original/{n}-{k}.jpeg').convert('RGB').resize((600,450)); W.paste(i,(x*620+10,70+y*465)); d.text((x*620+26,72+y*465),k.upper(),fill='#4a3428',font=f)
W.save('djur-prov.jpg',quality=90)
