# 3D-moroten (081 Lilla morot): roten 1 enhet hög med spetsen i origo, blasten egen del med vridpunkt i kronan.
# Formen mätt på assets/rekvisita/morot/cut/morot-staende-2.png. Kör: python3 bygg.py && npx -y sculta-3d eval --strict --critique --scene --out morot.glb --render morot.png --view quad morot.sculta
import json, math
PROF = [(0,0),(0.035,0.004),(0.062,0.025),(0.085,0.07),(0.112,0.16),(0.14,0.28),(0.168,0.42),(0.192,0.56),(0.21,0.7),(0.217,0.8),(0.212,0.88),(0.19,0.94),(0.15,0.975),(0.09,0.99),(0,0.985)]
def lag(p, n=3):   # Catmull-Rom, jämn silhuett
    ut=[]
    for i in range(len(p)-1):
        a,b,c,d=p[max(0,i-1)],p[i],p[i+1],p[min(len(p)-1,i+2)]
        for k in range(n):
            t=k/n; ut.append(tuple(max(0,0.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)) for j in (0,1)))
    return ut+[p[-1]]
rad=[f'rot = revolve([{", ".join(f"({r:.4f}, {z:.4f})" for r,z in lag(PROF))}], segs=56) | mat("rot", color=(0.96, 0.54, 0.17), roughness=0.9)']
# ett blad: skaft + fem runda flikar, platt (tunt i Y). [x, z, rx, rz]
FLIK=[(0,0.36,0.105,0.13),(-0.075,0.3,0.08,0.085),(0.075,0.3,0.08,0.085),(-0.055,0.44,0.075,0.08),(0.055,0.44,0.075,0.08),(0,0.52,0.07,0.08)]
def blad(n,lut,az,s):
    r=[f'_s{n} = tube([(0,0,-0.06),(0,0,0.14),(0,0,{0.34})], r=0.021)']
    for i,(x,z,a,b) in enumerate(FLIK): r.append(f'_f{n}_{i} = sphere(1, segs=24) | scale({a}, 0.026, {b}) | move({x}, 0, {z})')
    r.append(f'blad{n} = _s{n} '+' '.join(f'| add(_f{n}_{i})' for i in range(len(FLIK)))+f' | scale({s}) | rot({lut}, 0, 0) | rot(0, 0, {az}) | move({-0.03*math.sin(math.radians(az))*(lut!=0):.4f}, {0.03*math.cos(math.radians(az))*(lut!=0)*-1*-1:.4f}, 0.985) | mat("blad{n%2}", color=({"0.33, 0.62, 0.42" if n%2 else "0.28, 0.55, 0.36"}), roughness=0.9)')
    return r
rad+=blad(0,0,0,1.05)
for i in range(5): rad+=blad(i+1,-36,i*72+18,0.95)
open('morot.sculta','w').write('# genererad av bygg.py\n'+'\n'.join(rad)+'\n')
json.dump({'forald':{f'blad{i}':'rot' for i in range(6)},'vridpunkter':{f'blad{i}':[0,0,0.97] for i in range(6)}},open('rigg.json','w'),indent=1)
