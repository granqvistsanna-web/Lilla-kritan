# Användning: python3 verktyg/meshy-fixa-rigg.py in-rigg.glb ut-rigg.glb [hojd 0.2] [sida 0.12]  (Meshys fyrbenta rigg, se format/3d-dinor.md)
# hojd och sida: hur långt huden går över från benet till kroppen, på höjden och åt sidan. Längre gav inga färre veck hos mamman
# (19/12): vecken kom från konturskalet, som nu skjuts bakåt längs synlinjen i three.js-provet (da1-mamma/index.html, ?konturdjup).
# Flyttar benens övre leder från kroppens mittlinje till benens topp och begränsar deras vikter till benet.
import json,struct,sys,numpy as np
src,dst=sys.argv[1],sys.argv[2]; HOJD=float(sys.argv[3]) if len(sys.argv)>3 else 0.2; SIDA=float(sys.argv[4]) if len(sys.argv)>4 else 0.12
b=bytearray(open(src,'rb').read()); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=20+n+8
def view(i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]; o=B+bv.get('byteOffset',0)+a.get('byteOffset',0)
    comp={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}[a['componentType']]; k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
    assert bv.get('byteStride',0) in (0, k*np.dtype(comp).itemsize), 'interleaved'
    return np.frombuffer(memoryview(b)[o:o+a['count']*k*np.dtype(comp).itemsize],dtype=comp).reshape(a['count'],k)
N=j['nodes']; par={c:i for i,nd in enumerate(N) for c in nd.get('children',[])}
def wpos(i):
    t=np.zeros(3)
    while i is not None:
        assert abs(N[i].get('rotation',[0,0,0,1])[3])>0.99999; t+=N[i].get('translation',[0,0,0]); i=par.get(i)
    return t
idx={nd.get('name'):i for i,nd in enumerate(N)}
sk=j['skins'][0]; joints=sk['joints']; IBM=view(sk['inverseBindMatrices'])
pr=j['meshes'][0]['primitives'][0]
P=view(pr['attributes']['POSITION']); J=view(pr['attributes']['JOINTS_0']); W=view(pr['attributes']['WEIGHTS_0'])
assert W.dtype==np.float32
# benet: (övre led, knäled, förälder, uttagets höjd som andel från knät upp mot gamla leden)
# Meshy namnger benen olika från modell till modell: dinon (19/12) har frontLeg/rearHorselink, mamman clavicle/rearLeg/rearLwr
# triceratopsen (19/12): clavicle.R/frontUpr.L fram, inga övre bakben (rearLwr direkt under hips); lederna sitter redan
# ovanför benen, så andel 1.0 låter dem stå kvar på sin höjd och bara vikterna begränsas
if 'purebind_armature' in idx:
    # sköldpaddan (20/12): Meshys nya skelett (joint_NN), omdöpt med da1-skoldpadda/byt-bennamn.py; allt hänger under chest.
    # Lederna sitter redan ovanför benen (x ±0,29); nyckelbenet (x ±0,23) flyttas ut över benet. Skölden lagas sedan med laga-skal.py
    ben=[('clavicle.L','frontLwr.L','chest',1.0),('clavicle.R','frontLwr.R','chest',1.0),
         ('rearLeg.L_01','rearLwr.L','chest',1.0),('rearLeg.R_01','rearLwr.R','chest',1.0)]
elif 'frontLeg.L_02' in idx and 'rearHorselink.L' in idx:
    # gula syskonet (20/12): frontUpr.L/R → frontLeg.X_02 (knä) fram, rearLwr.L/R → rearHorselink.X bak; lederna sitter redan ovanför benen (x ±0,2)
    ben=[('frontUpr.L','frontLeg.L_02','chest',1.0),('frontUpr.R','frontLeg.R_02','chest',1.0),
         ('rearLwr.L','rearHorselink.L','hips',1.0),('rearLwr.R','rearHorselink.R','hips',1.0)]
elif 'frontUpr.R' in idx and 'frontLwr.L' not in idx:
    # långhalsen (20/12): benen är ett ben var utan knä (frontUpr.L/R, rearLwr.L/R direkt till tån); lederna står redan ovanför benen
    ben=[('frontUpr.L','frontToe.L','chest',1.0),('frontUpr.R','frontToe.R','chest',1.0),
         ('rearLwr.L','rearToe.L','hips',1.0),('rearLwr.R','rearToe.R','hips',1.0)]
elif 'frontUpr.R' in idx and 'rearLeg.L_03' in idx:
    # blå syskonet (20/12): frontUpr.L/R → frontLwr.X fram, rearLwr.L/R → rearLeg.X_03 (knä) bak; lederna sitter redan ovanför benen (x ±0,2)
    ben=[('frontUpr.L','frontLwr.L','chest',1.0),('frontUpr.R','frontLwr.R','chest',1.0),
         ('rearLwr.L','rearLeg.L_03','hips',1.0),('rearLwr.R','rearLeg.R_03','hips',1.0)]
elif 'frontUpr.L' in idx:
    ben=[('frontUpr.L','frontLwr.L','chest',1.0),('clavicle.R','frontLwr.R','chest',1.0),
         ('rearLwr.L','rearHorselink.L','hips',1.0),('rearLwr.R','rearHorselink.R','hips',1.0)]
elif 'rearUpr.R' in idx and 'rearLeg.L_01' in idx:
    # stegosaurusen (20/12): clavicle.L/R fram, rearLeg.L_01 bak vänster men rearUpr.R bak höger; lederna sitter redan vid benen (x ±0,19)
    ben=[('clavicle.L','frontLwr.L','chest',1.0),('clavicle.R','frontLwr.R','chest',1.0),
         ('rearLeg.L_01','rearLwr.L','hips',1.0),('rearUpr.R','rearLwr.R','hips',1.0)]
elif 'frontLeg.L_01' in idx:
    ben=[('frontLeg.L_01','frontLwr.L','chest',0.55),('frontLeg.R_01','frontLwr.R','chest',0.55),
         ('rearLeg.L_01','rearHorselink.L','hips',0.82),('rearLwr.R','rearHorselink.R','hips',0.82)]
else:
    ben=[('clavicle.L','frontLwr.L','chest',0.55),('clavicle.R','frontLwr.R','chest',0.55),
         ('rearLeg.L_01','rearLwr.L','hips',0.82),('rearLeg.R_01','rearLwr.R','hips',0.82)]
# kroppens mittlinje: mitt emellan knäna (mamman står på x ≈ −0,25, inte på 0)
MITT=float(np.mean([wpos(idx[k])[0] for _,k,_,_ in ben])); print('mittlinje x',round(MITT,3))
for ovre,knae,foralder,andel in ben:
    o,k=idx[ovre],idx[knae]; P0=wpos(o); K=wpos(k)
    ny=np.array([K[0], K[1]+andel*(P0[1]-K[1]), K[2]])   # rakt ovanför knät, en bit upp
    d=ny-P0
    N[o]['translation']=list(np.array(N[o].get('translation',[0,0,0]))+d)
    for c in N[o].get('children',[]): N[c]['translation']=list(np.array(N[c].get('translation',[0,0,0]))-d)
    ji=joints.index(o); assert np.allclose(IBM[ji,12:15],-P0,atol=1e-4), (ovre,IBM[ji,12:15],P0)
    IBM[ji,12:15]=-ny
    # vikterna: bara benets sida och nedanför uttaget (mjuk övergång 0,06), resten går till föräldern
    pj=joints.index(idx[foralder]); sida=np.sign(K[0]-MITT)
    hojd=np.clip((ny[1]+HOJD/2-P[:,1])/HOJD,0,1); hojd=hojd*hojd*(3-2*hojd)   # mjuk övergång över 0,2
    rattsida=np.clip(((P[:,0]-MITT)*sida)/SIDA+0.5,0,1); rattsida=rattsida*rattsida*(3-2*rattsida)
    behall=hojd*rattsida
    for s in range(4):
        m=J[:,s]==ji
        flytt=W[m,s]*(1-behall[m]); W[m,s]-=flytt
        # lägg den flyttade vikten på förälderns plats om den finns, annars på denna plats som förälder
        rows=np.where(m)[0]
        for r,f in zip(rows,flytt):
            if f<=0: continue
            hit=np.where(J[r]==pj)[0]
            if len(hit): W[r,hit[0]]+=f
            elif W[r,s]<1e-6: J[r,s]=pj; W[r,s]+=f
            else:
                z=np.argmin(W[r]); 
                if W[r,z]<1e-6: J[r,z]=pj; W[r,z]=f
                else: W[r,s]+=f   # ingen plats: behåll
    print(ovre,'led',P0.round(3),'->',ny.round(3))
W/=W.sum(1,keepdims=True)
js=json.dumps(j,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4)
binchunk=bytes(b[20+n:])
out=struct.pack('<III',0x46546C67,2,12+8+len(js)+len(binchunk))+struct.pack('<II',len(js),0x4E4F534A)+js+binchunk
open(dst,'wb').write(out)
