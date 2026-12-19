# Långhalsens kopia (20/12) av triceratopsens kopia (19/12) av mammans kopia av da1-dino/meshy-gang/bake.py. Bakar Meshys hundgång till bild-för-bild-rotationer per ben (dinons egen hållning kvar) och mäter steglängden.
import json,struct,sys,numpy as np
IN=sys.argv[1] if len(sys.argv)>1 else 'langhals-walk.glb'; UT=sys.argv[2] if len(sys.argv)>2 else 'dog-walk.json'   # python3 bake-gang.py <klipp.glb> <ut.json>
b=open(IN,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=20+n+8
def acc(i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]; o=B+bv.get('byteOffset',0)+a.get('byteOffset',0)
    k={'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']]; r=np.frombuffer(b,dtype='f4',count=a['count']*k,offset=o); return r.reshape(a['count'],k) if k>1 else r
def qmul(a,b):
    x1,y1,z1,w1=a; x2,y2,z2,w2=b
    return np.array([w1*x2+x1*w2+y1*z2-z1*y2, w1*y2-x1*z2+y1*w2+z1*x2, w1*z2+x1*y2-y1*x2+z1*w2, w1*w2-x1*x2-y1*y2-z1*z2])
def qinv(q): return np.array([-q[0],-q[1],-q[2],q[3]])
def slerp(a,b,u):
    d=np.dot(a,b)
    if d<0: b=-b; d=-d
    if d>0.9995: r=a+(b-a)*u; return r/np.linalg.norm(r)
    th=np.arccos(d); return (np.sin((1-u)*th)*a+np.sin(u*th)*b)/np.sin(th)
def rot(q,v): return qmul(qmul(q,np.array([*v,0])),qinv(q))[:3]
N=j['nodes']; par={c:i for i,nd in enumerate(N) for c in nd.get('children',[])}
an=j['animations'][0]; ch={}
for c in an['channels']:
    s=an['samplers'][c['sampler']]; ch[(N[c['target']['node']].get('name'),c['target']['path'])]=(acc(s['input']),acc(s['output']))
T=float(ch[('hips','rotation')][0][-1]); FPS=30; nf=int(round(T*FPS))
def sample(name,path,t):
    if (name,path) not in ch: return np.array(N[[nd.get('name') for nd in N].index(name)].get(path,[0,0,0,1] if path=='rotation' else [0,0,0]),float)
    ts,vs=ch[(name,path)]; i=np.searchsorted(ts,t,side='right')-1; i=max(0,min(i,len(ts)-2)); u=(t-ts[i])/(ts[i+1]-ts[i])
    return slerp(vs[i].astype(float),vs[i+1].astype(float),u) if path=='rotation' else vs[i]+(vs[i+1]-vs[i])*u
# alla roterade ben utom fingrar finns: mamman har fler ryggben (spine_07 … spine_04) och halsben än dinon
ben=sorted(set(N[c['target']['node']]['name'] for c in an['channels'] if c['target']['path']=='rotation')-{'root'})
BENROT=('frontUpr.L','frontUpr.R','rearLwr.L','rearLwr.R')   # långhalsens benrötter (ett ben var, inget knä)
KROPP=[nm for nm in ben if not any(nm.startswith(p) for p in ('clavicle','front','rear'))]
tider=[k*T/nf for k in range(nf)]
raw={nm:[sample(nm,'rotation',t) for t in tider] for nm in ben+['root']}
def medel(nm):
    m=np.mean(raw[nm],0); return m/np.linalg.norm(m)
# dinons hållning: ta bort hundens medelhållning i rot, höft, bröst, hals, huvud, svans; benens rötter tar över förälderns medel så benen står som förut
borttag={nm:medel(nm) for nm in ['root']+KROPP}
names=[nd.get('name') for nd in N]
ut={}
for nm in ben:
    rows=[]
    for k in range(nf):
        q=raw[nm][k]
        if nm in borttag: q=qmul(qinv(borttag[nm]),q)
        if nm in BENROT:
            # benet behåller sin vinkel mot marken: lägg tillbaka medelhållningen hos alla förfäder som tagits bort
            kedja=[]; i=par.get(names.index(nm))
            while i is not None:
                if N[i].get('name') in borttag: kedja.append(N[i].get('name'))
                i=par.get(i)
            M=np.array([0,0,0,1.])
            for a_ in reversed(kedja): M=qmul(M,borttag[a_])
            q=qmul(M,q)
        rows.append([round(float(x),5) for x in q])
    ut[nm]=rows
# rotens lyft och gung (utan medel)
rotq=[qmul(qinv(borttag['root']),q) for q in raw['root']]
ut['root']=[[round(float(x),5) for x in q] for q in rotq]
ty=[sample('root','translation',t)[1] for t in tider]; m=np.mean(ty)
ut['root_y']=[round(float(y-m),5) for y in ty]
json.dump({'langd':T,'fps':FPS,'ben':ut},open(UT,'w'))
print('cykel',T,'s, bildrutor',nf,'kropp',len(KROPP),'ben',len(ben)); print('root_y ±',round(float(np.ptp(ty))/2,4), 'hips_y ±', round(float(np.ptp([sample('hips','translation',t)[1] for t in tider]))/2,4))
