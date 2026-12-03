def mix(a,b,k): k=max(0,min(1,k)); return '#%02X%02X%02X'%tuple(round(int(a[i:i+2],16)*(1-k)+int(b[i:i+2],16)*k) for i in (1,3,5))
LJ,MI,MO,DJ='#C9FBF3','#5ED9C8','#26AE9F','#137D72'
def ton(x,y,extra=0):
    k=max(0,min(1,(x-40)/520*0.75+(y-60)/440*0.45+extra))
    return mix(LJ,MI,k/0.35) if k<.35 else (mix(MI,MO,(k-.35)/.35) if k<.7 else mix(MO,DJ,(k-.7)/.3))
# Få, stora fasetter med tydlig ljus och mörk sida (ikon-ädelsten); ljuset uppe till vänster.
T=[190,300,410]; G=[40,170,300,430,560]; YT,YG,YB,P=60,200,214,(300,495)
def tri(pts,col): f.append(f'<path d="M{" L".join(f"{x:.0f} {y:.0f}" for x,y in pts)} Z" fill="{col}"/>')
f=[]
t0,t1,t2=[(x,YT) for x in T]; g=[(x,YG) for x in G]; b=[(x,YB) for x in G]; b[0]=(G[0]+6,YB); b[-1]=(G[-1]-6,YB)
tri([t0,g[0],g[1]],'#8FE9DC'); tri([t0,g[1],t1],'#C4F7EF'); tri([t1,g[1],g[2]],'#4FD1C1'); tri([t1,g[2],g[3]],'#22AE9F')
tri([t1,t2,g[3]],'#6EDCCD'); tri([t2,g[3],g[4]],'#14857A')
tri([b[0],b[1],P],'#3CC6B6'); tri([b[1],b[2],P],'#72DDCF'); tri([b[2],b[3],P],'#1C9E90'); tri([b[3],b[4],P],'#0F756B')
G=[G[0],G[-1]]
gord=f'<path d="M{G[0]} {YG} H{G[-1]} L{G[-1]-6} {YB} H{G[0]+6} Z" fill="#E6FFFB" opacity=".9"/>'
OUT=f"M{T[0]} {YT} L{T[-1]} {YT} L{G[-1]} {YG} L{G[-1]-6} {YB} L{P[0]} {P[1]} L{G[0]+6} {YB} L{G[0]} {YG} Z"
kanter=''.join(p.replace(' fill="#',' data-f="#') for p in f)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 520" width="1200" height="1040">
<!-- Turkosa stenen (ädelsten, briljantslipad) i 070, "En sten! Stenen är turkos" (Sanna 2026-12-03, "make diamond look more like gem").
     Fasetter med ljus uppe till vänster, gördel, glans och små blänk. Ansiktet läggs på i kit.js sten(). sten.png = denna i dubbel storlek.
     Genererad av ett litet skript (fasetternas punkter T, G, P); ändra hellre i skriptet än för hand. -->
<defs><filter id="hand" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
<filter id="korn"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 1.25"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<linearGradient id="sken" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="inre" cx=".45" cy=".55" r=".5"><stop offset="0" stop-color="#E9FFFC" stop-opacity=".45"/><stop offset="1" stop-color="#E9FFFC" stop-opacity="0"/></radialGradient>
<clipPath id="form"><path d="{OUT}"/></clipPath></defs>
<g filter="url(#hand)">
<path d="{OUT}" fill="#fff" stroke="#fff" stroke-width="30" stroke-linejoin="round"/>
<g clip-path="url(#form)">
{chr(10).join(f)}
{gord}
<g fill="none" stroke="#F2FFFD" stroke-width="3" stroke-linejoin="round" opacity=".5">{kanter}</g>
<path d="M{T[0]} {YT} L{T[-1]} {YT} L{G[-1]} {YG} L{G[0]} {YG} Z" fill="url(#sken)"/>
<rect width="600" height="520" filter="url(#korn)" opacity=".08"/>
</g>
<path d="{OUT}" fill="none" stroke="#0F6E64" stroke-width="5" stroke-linejoin="round" opacity=".5"/>
<path d="M206 74 L262 74 L214 150 Z" fill="#fff" opacity=".75"/>
<path d="M470 72 l8 -24 l8 24 l24 8 l-24 8 l-8 24 l-8 -24 l-24 -8 Z" fill="#fff"/>
<path d="M120 300 l5 -14 l5 14 l14 5 l-14 5 l-5 14 l-5 -14 l-14 -5 Z" fill="#fff" opacity=".9"/>
</g>
</svg>'''
open('original/adelsten.svg','w').write(svg)
