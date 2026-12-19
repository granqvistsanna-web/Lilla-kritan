# Ljus bukhud som Meshys rigg gett vikt på benen (även underbenen, ibland på båda sidors ben) får vikten flyttad till kroppen
# (bakben → hips, framben → chest). Annars drar benen ned bukhuden och vrider den mot kameran, en ljus kil vid låret
# i hundgången (Sanna 19/12). Klorna (ljusa, på tår och fötter) rörs inte.
# Användning: python3 buk-till-kropp.py mamma3-rigg.glb mamma4-rigg.glb
import json,struct,io,sys,numpy as np
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
b=bytearray(open(src,'rb').read()); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=20+n+8
def vy(i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]; o=B+bv.get('byteOffset',0)+a.get('byteOffset',0)
    k={'VEC2':2,'VEC4':4}[a['type']]; dt={5126:'f4',5121:'u1',5123:'u2'}[a['componentType']]
    assert bv.get('byteStride',k*np.dtype(dt).itemsize)==k*np.dtype(dt).itemsize
    return np.frombuffer(bytes(b),dtype=dt,count=a['count']*k,offset=o).reshape(a['count'],k).copy(),o
pr=j['meshes'][0]['primitives'][0]['attributes']
UV,_=vy(pr['TEXCOORD_0']); J,jo=vy(pr['JOINTS_0']); W,wo=vy(pr['WEIGHTS_0']); assert W.dtype==np.float32
names=[j['nodes'][i]['name'] for i in j['skins'][0]['joints']]; ix={m:i for i,m in enumerate(names)}
img=j['images'][j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]
bv=j['bufferViews'][img['bufferView']]; o=B+bv.get('byteOffset',0)
tex=np.asarray(Image.open(io.BytesIO(bytes(b[o:o+bv['byteLength']]))).convert('RGB')).astype(float)
H,Wd=tex.shape[:2]; ljus=tex[np.clip((UV[:,1]*H).astype(int),0,H-1),np.clip((UV[:,0]*Wd).astype(int),0,Wd-1)].mean(1)>200
def vikt(ben): return sum((W*(J==ix[x])).sum(1) for x in ben if x in ix)
GRUPP=[('hips',[f'rearLeg.{s}_01' for s in 'LR']+[f'rearLwr.{s}' for s in 'LR'],[f'{x}.{s}' for x in ('rearFoot','rearToe') for s in 'LR']),
       ('chest',[f'clavicle.{s}' for s in 'LR']+[f'frontLwr.{s}' for s in 'LR'],[f'{x}.{s}' for x in ('frontHorselink','frontToe') for s in 'LR'])]
for kropp,upp,klo in GRUPP:
    m=ljus&(vikt(upp)>0)&(vikt(klo)<0.05); kb=ix[kropp]
    for v in np.where(m)[0]:
        flytt=0.
        for s in range(4):
            if names[J[v,s]] in upp: flytt+=W[v,s]; W[v,s]=0
        lediga=[s for s in range(4) if J[v,s]==kb] or [s for s in range(4) if W[v,s]==0]
        J[v,lediga[0]]=kb; W[v,lediga[0]]+=flytt
    print(kropp,'hörn',int(m.sum()))
b[wo:wo+W.nbytes]=W.tobytes(); b[jo:jo+J.nbytes]=J.tobytes()
open(dst,'wb').write(b)
