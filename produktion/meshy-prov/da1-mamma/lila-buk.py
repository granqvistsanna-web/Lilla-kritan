# Gör mammans ljusa buk, bröst och halsens framsida lila i texturen (Sanna 19/12: "can we remove the white belly?").
# Skuggningen behålls: varje ljus pixel får kroppens lila gånger sin egen ljushet. Klorna (trianglar med vikt på tår och fötter) behålls ljusa.
# Användning: python3 lila-buk.py mamma3-rigg.glb mamma-lila.png [buk-färg r,g,b]
import json,struct,io,sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
src,ut=sys.argv[1],sys.argv[2]
b=open(src,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=20+n+8
def acc(i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]; o=B+bv.get('byteOffset',0)+a.get('byteOffset',0)
    k={'SCALAR':1,'VEC2':2,'VEC4':4}[a['type']]; dt={5126:'f4',5121:'u1',5123:'u2',5125:'u4'}[a['componentType']]
    return np.frombuffer(b,dtype=dt,count=a['count']*k,offset=o).reshape(a['count'],k)
p=j['meshes'][0]['primitives'][0]; pr=p['attributes']
UV=acc(pr['TEXCOORD_0']).astype(float); J=acc(pr['JOINTS_0']).astype(int); W=acc(pr['WEIGHTS_0']).astype(float); IX=acc(p['indices']).reshape(-1,3)
names=[j['nodes'][i]['name'] for i in j['skins'][0]['joints']]
img=j['images'][j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]
bv=j['bufferViews'][img['bufferView']]; o=B+bv.get('byteOffset',0)
tex=Image.open(io.BytesIO(b[o:o+bv['byteLength']])).convert('RGB'); Wd,H=tex.size; t=np.asarray(tex).astype(float)
# klor: trianglar vars hörn har vikt på tår/fötter
fot=[i for i,m in enumerate(names) if m.startswith(('frontToe','rearToe','frontHorselink','rearFoot'))]
fv=sum((W*(J==i)).sum(1) for i in fot)>0.3
skydd=Image.new('L',(Wd,H),0); d=ImageDraw.Draw(skydd)
for tri in IX[fv[IX].any(1)]: d.polygon([(UV[v,0]*Wd,UV[v,1]*H) for v in tri],fill=255)
skydd=np.asarray(skydd.filter(ImageFilter.MaxFilter(9)))>0
lum=t.mean(2)
# hur ljus (krämig) pixeln är: 0 vid kroppens lila, 1 vid buken; mjuk övergång i kanterna
lila=np.array([164,135,200.]); kram=np.array([250,226,220.])
s=np.clip((lum-lila.mean())/(kram.mean()-lila.mean()),0,1); s[skydd]=0
# buken: ett ljusare lila än kroppen (Sanna 19/12: "make belly paler lilac"), skuggningen följer med; 4:e argumentet ger en annan färg, t.ex. 210,192,232
BUK=np.array([float(x) for x in (sys.argv[3] if len(sys.argv)>3 else '206,186,232').split(',')])
ny=np.clip(BUK[None,None,:]*(lum/kram.mean())[...,None],0,255)
ut_=t*(1-s[...,None])+ny*s[...,None]
Image.fromarray(ut_.astype('u1')).save(ut); print('ändrade pixlar',int((s>0.05).sum()),'klor skyddade',int(skydd.sum()))
