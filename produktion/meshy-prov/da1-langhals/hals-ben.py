# Långhalsen (20/12): Meshys fyrbenta rigg har bara ett halsben (neck1) längs hela den långa halsen, neck2 sitter vid huvudet.
# Skriptet delar neck1 i tre: två nya ben (neck1b, neck1c) på 1/3 och 2/3 av vägen till neck2, och neck1:s vikter fördelas
# längs halsen med linjära övergångar, så att halsen kan böjas i en mjuk båge.
# python3 hals-ben.py langhals3-rigg.glb langhals4-rigg.glb
import json,struct,sys,numpy as np
src,dst=sys.argv[1],sys.argv[2]
b=bytearray(open(src,'rb').read()); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=20+n+8
def view(i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]; o=B+bv.get('byteOffset',0)+a.get('byteOffset',0)
    comp={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
    assert bv.get('byteStride',0) in (0,k*np.dtype(comp).itemsize)
    return np.frombuffer(memoryview(b)[o:o+a['count']*k*np.dtype(comp).itemsize],dtype=comp).reshape(a['count'],k)
N=j['nodes']; par={c:i for i,nd in enumerate(N) for c in nd.get('children',[])}
idx={nd.get('name'):i for i,nd in enumerate(N)}
def wpos(i):
    t=np.zeros(3)
    while i is not None:
        assert abs(N[i].get('rotation',[0,0,0,1])[3])>0.99999; t+=N[i].get('translation',[0,0,0]); i=par.get(i)
    return t
sk=j['skins'][0]; joints=sk['joints']; IBM=view(sk['inverseBindMatrices']).copy()
pr=j['meshes'][0]['primitives'][0]; P=view(pr['attributes']['POSITION']); J=view(pr['attributes']['JOINTS_0']); W=view(pr['attributes']['WEIGHTS_0'])
n1,n2=idx['neck1'],idx['neck2']; A,E=wpos(n1),wpos(n2)
# nya noder: neck1 -> neck1b -> neck1c -> neck2
nya=[]; forra=n1
for nm,t in (('neck1b',1/3),('neck1c',2/3)):
    pos=A+t*(E-A); nod={'name':nm,'translation':list(pos-wpos(forra)),'children':[]}
    N.append(nod); i=len(N)-1; N[forra]['children'].remove(n2) if n2 in N[forra]['children'] else None
    N[forra]['children'].append(i); par[i]=forra; nya.append((i,pos)); forra=i
N[forra]['children'].append(n2); N[n2]['translation']=list(E-wpos(forra)); par[n2]=forra
for i,pos in nya:
    joints.append(i); m=np.eye(4,dtype=np.float32); m[3,:3]=-pos; IBM=np.vstack([IBM,m.reshape(1,16)])
# vikterna: neck1:s vikt delas med hattfunktioner över knutarna 0, 1/3, 2/3, 1 (neck1, neck1b, neck1c, neck2)
kn=[joints.index(n1),joints.index(nya[0][0]),joints.index(nya[1][0]),joints.index(n2)]
d=E-A; t=np.clip(((P-A)@d)/(d@d),0,1)*3   # 0..3
for r in np.where((J==kn[0]).any(1))[0]:
    s=int(np.where(J[r]==kn[0])[0][0]); w=float(W[r,s])
    if w<=0: continue
    k=min(int(t[r]),2); u=t[r]-k; delar={kn[k]:w*(1-u),kn[k+1]:w*u}
    W[r,s]=0
    for jn,wv in delar.items():
        if wv<=1e-6: continue
        hit=np.where(J[r]==jn)[0]
        if len(hit): W[r,hit[0]]+=wv; continue
        z=int(np.argmin(W[r]))
        if W[r,z]<1e-6: J[r,z]=jn; W[r,z]=wv
        else: W[r,s if J[r,s]==kn[0] else z]+=wv   # ingen plats: lägg på närmaste
W/=W.sum(1,keepdims=True)
print('neck1',A.round(3),'neck2',E.round(3),'nya',[p.round(3) for _,p in nya])
# nya inverse bind matrices i en ny bufferView sist i bin-chunken
binchunk=bytearray(b[20+n+8:]); off=len(binchunk); extra=IBM.astype(np.float32).tobytes(); binchunk+=extra
while len(binchunk)%4: binchunk+=b'\0'
j['buffers'][0]['byteLength']=len(binchunk)
j['bufferViews'].append({'buffer':0,'byteOffset':off,'byteLength':len(extra)})
j['accessors'].append({'bufferView':len(j['bufferViews'])-1,'componentType':5126,'count':len(IBM),'type':'MAT4'})
sk['inverseBindMatrices']=len(j['accessors'])-1
js=json.dumps(j,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4)
out=struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(binchunk))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(binchunk),0x004E4942)+binchunk
open(dst,'wb').write(out)
