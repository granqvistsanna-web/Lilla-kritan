"""Bygg första I-scenen ur G-motorn före dess nya sångspår. Kör från repots rot."""
from pathlib import Path
import subprocess, json, re
from PIL import Image

BASE = Path('produktion/youtube/alfabet/abc-i-recept-3')
# Källversion låses när byggaren skapas; andra bokstävers pågående arbete lämnas orört.
REV = '3cd987ce7c2415f397bfc2ebfa5481a379535fd8'
s = subprocess.check_output(['git', 'show', f'{REV}:produktion/youtube/alfabet/abc-g-recept-3/index.html'], text=True)
s = re.sub(r'\b(gris|groda|glass|katt)\b', lambda m: {'gris':'igelkott','groda':'is','glass':'igloo','katt':'potta'}[m[0]], s)
s = s.replace('abc-g-recept-3', 'abc-i-recept-3').replace('Kritans ABC – G', 'Kritans ABC – I').replace("fram: 'G'", "fram: 'I'")

def section(a, b, text):
    global s
    i, j = s.index(a), s.index(b, s.index(a))
    s = s[:i] + text + s[j:]

section('const BEIGE =', '// ---------- scenen ----------', r'''
const iTeckning=(d,w,h,H,botten)=>{const q=H/h;let i=0;return d.replace(/-?\d+(\.\d+)?/g,v=>(i++%2?botten-H+v*q:(v-w/2)*q).toFixed(1));};
const kontur=async(f,...matt)=>iTeckning((await(await fetch(`/assets/${f}-kontur.json`)).json()).d,...matt);
const ifyllt=(cx,cy,r,sy)=>spiral(cx,cy,r,3).replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,x,y)=>`${x} ${(cy+(y-cy)*sy).toFixed(1)}`);
const RIGG_SKALA=0.66,IGGE=[1024,1024,675.84,315.36];
const IS=['is-abc/original/is',2172,724,260,250+(724-643)*260/724];
const IGLOO=['igloo-abc/original/igloo',1536,1024,500,250+(1024-892)*500/1024];
const POTTA=['potta/cut/potta-v3',737,522,360,250];
const IS_FORM=await(await fetch('/assets/rekvisita/is-abc/original/is-kontur.json')).json();
const IGLOO_FORM=await(await fetch('/assets/rekvisita/igloo-abc/original/igloo-kontur.json')).json();
const SAKER={
 igelkott:{rigg:'igelkotten-igge',platta:['#E9AF73',15,560,-0.05],fraga:'p-vem',lang:'p-igelkott',kort:'p-i-i-igelkott',berom:'p-igelkott-i',
  streck:[['kontur',await kontur('karaktarer/igelkotten-igge/premium/igge',...IGGE),'#807267',13,7],
   ['mage',iTeckning(ell(512,660,142,125),...IGGE),'#D7BA98',12,1.2],
   ['nosflack',iTeckning(ell(510,445,64,46),...IGGE),'#C3A282',11,0.7],
   ['nos',iTeckning(ifyllt(511,434,14,0.85),...IGGE),'#3A2921',11,0.5],
   ['mun',iTeckning('M511 446 L511 478 M482 463 Q496 482 511 478 Q526 482 540 463',...IGGE),'#3A2921',8,0.7],
   ['oga-l',iTeckning(ifyllt(420,402,17,1.4),...IGGE),'#3A2921',12,0.5],
   ['oga-r',iTeckning(ifyllt(601,401,17,1.4),...IGGE),'#3A2921',12,0.5]]},
 is:{platta:['#78B9D5',150,900,-0.07],fraga:'p-vad-blir',lang:'p-is',kort:'p-i-i-is',berom:'p-ocksa-is',bild:IS,form:IS_FORM,
  streck:IS_FORM.delar.map((q,i)=>[i?'is-'+i:'kontur',iTeckning(q.d,...IS.slice(1)),'#679EB7',13,3])},
 igloo:{platta:['#9A87C6',60,520,-0.05],fraga:'p-vad-blir',lang:'p-igloo',kort:'p-i-i-igloo',berom:'p-ocksa-igloo',bild:IGLOO,form:IGLOO_FORM,
  streck:[['kontur',iTeckning(IGLOO_FORM.d,...IGLOO.slice(1)),'#679EB7',14,6],
   ['oppning',iTeckning('M236 884 L237 775 Q239 655 355 652 Q479 650 492 774 L492 884',...IGLOO.slice(1)),'#679EB7',13,1.1],
   ['rad-1',iTeckning('M506 283 Q852 338 1180 285',...IGLOO.slice(1)),'#679EB7',11,0.6],
   ['rad-2',iTeckning('M401 461 Q850 531 1285 472',...IGLOO.slice(1)),'#679EB7',11,0.7],
   ['rad-3',iTeckning('M560 677 Q970 720 1339 685',...IGLOO.slice(1)),'#679EB7',11,0.7]]},
 potta:{platta:['#C4869A',50,470,0.06,'#E9E5C7'],fraga:'p-vad-blir',lang:'p-potta',bild:POTTA,
  streck:[['kontur',await kontur('rekvisita/potta/cut/potta-v3',...POTTA.slice(1)),'#B84D47',14,6],
   ['kant',iTeckning('M56 168 Q366 215 684 166',...POTTA.slice(1)),'#C05A51',12,0.8]]}
};
''')
# Mät den befintliga pottan i stället för att anta dess rasterstorlek.
w,h=Image.open('assets/rekvisita/potta/cut/potta-v3.png').size
s=s.replace("'potta/cut/potta-v3',737,522,360,250",f"'potta/cut/potta-v3',{w},{h},360,250")

# Scenens bildklipp visar bara de uppmätta blå formerna. Den inbakade glöden ligger utanför klippet.
needle="  s.liv = el('g', {}, s.b);"
s=s.replace(needle,needle+r'''
  if(s.form){
    const [,w,h,H,botten]=s.bild, q=H/h;
    const d=iTeckning(s.form.d,w,h,H,botten);
    const cp=el('clipPath',{id:`ren-${namn}`,clipPathUnits:'userSpaceOnUse'},defs);
    el('path',{d},cp); s.liv.setAttribute('clip-path',`url(#ren-${namn})`);
    kant.lagg(s.b,{andel:0.01});
  }
''')
section('const A_ROD =','const BILDKLOSS',r'''
const A_ROD='#DE8878',A_SKALA=0.72;
const A_DRAG=[];
for(const [a,b] of [[[-165,-255],[165,-255]],[[0,-255],[0,255]],[[-165,255],[165,255]]]){
 const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/50);
 for(let i=0;i<n;i++)A_DRAG.push([a.map((v,j)=>lerp(v,b[j],i/n)),a.map((v,j)=>lerp(v,b[j],(i+1)/n))]);
}
''')
tal={r['id']:r['text'] for voice in ['malin','olivia'] for r in json.loads((BASE/f'{voice}-klipp.json').read_text())}
section('const TAL =','const D =','const TAL = '+json.dumps(tal,ensure_ascii=False,indent=2)+';\n')
section('const BRUM =','const latFx',"const BRUM=k=>({1:'nos/nos-1',2:'mus-fniss-kort/mus-fniss-kort-1',3:'nos/nos-2',5:'nos/nos-3',6:'nos/nos-1'})[k];\nconst TRUT='nos/nos-1';\nconst LAT={igelkott:[TRUT,0.5],is:['plopp/plopp-1',0.4],igloo:['plopp/plopp-1',0.4],potta:['plopp/plopp-1',0.4]};\n")
section('const tunga =','// Klossarnas lägen:',"igelkott.tempo=0.34; is.tempo=0.56; igloo.tempo=0.52; potta.tempo=0.6;\n")
mapping={'p-hej-hej':'p-hej-hej-kort','p-bokstaven-g':'p-bokstaven-i','n-hej-g':'n-hej-i','p-inte-g':'p-inte-i','n-var-ar-grisen':'n-var-ar-igelkotten','n-tre-pa-g':'n-tre-pa-i','p-alla-g':'p-alla-i','n-grisen-dansar':'n-igelkotten-dansar','n-grodan-snurrar':'n-isen-snurrar','n-glassen-snurrar':'n-igloon-snurrar','n-vad-kul':'n-tack-slut','p-en-katt':'p-en-potta','p-katt-inte':'p-potta-inte','p-hej-da-katten':'p-hej-da-pottan','p-katt':'p-potta'}
for a,b in mapping.items():s=s.replace("'"+a+"'","'"+b+"'")
section('// 2. Ord 1','// 7. "Nu leker vi!"',(BASE/'kod/berattelse.js').read_text()+'\n')
section('  if (s === is) { const k = bage','  const bit =','')
section('  const slick = SLICK.reduce','  const v =','')
s=re.sub(r"n === 'kula' \? `translate\(\$\{px\}.*? : `rotate\(\$\{v\[n\]\.toFixed\(2\)\)","`rotate(${v[n].toFixed(2)}",s) if False else s
# Inga delade djurbilder finns i I, men den gamla motorns oanvända ledhjälpare måste vara ren från glassens nyckelrutor.
s=re.sub(r"n === 'kula' \? `translate\(\$\{px\}.*? : (`rotate\(.*?;)",r'\1',s)
s=s.replace("const HUVUD = [-65, -218, 46, 62]", "const HUVUD = [0, -180, 24, 30]")
start=s.index("        p = R.blandaPose(p, P('hurra', { armar:")
end=s.index('\n        f =',start)
s=s[:start]+"        p=R.blandaPose(p,P('neutral',{armar:[0,43+5*Math.sin((t-t0)*Math.PI*2*1.1)],luta:-1.5}),k);"+s[end:]
# Pottan glider; inga kattben, tassljud eller mjau kopieras till klossleken.
s=s.replace("lat: 'mjau'", "lat: 'plopp'")
s=s.replace("fx(a + 1.0, 'tass', 0.8, { loop: true, langd: b - a - 1.0, fade: 0.5 })", "fx(a + 1.0, 'swoosh', 0.35)")
s=s.replace("const START = [igloo, is, igelkott]", "const START = [igelkott, igloo, is]")
s=s.replace("for (const s of ORDEN) { s.hopp.push(t); t = sag(t, s.lang) + 0.45; }", "for(const [i,s] of ORDEN.entries()){s.hopp.push(t);t=sag(t,['n-slut-igelkott','n-slut-is','n-slut-igloo'][i])+0.45;}")
# Bildens handlingslager: igelkotten först och huset framför den, så att tittut är riktig överlappning.
s=s.replace("  disco(t, ut);", "  if(t>=TITTUT_GOMD[0]&&t<TITTUT_GOMD[1])for(const e of igelkott.mark)e.setAttribute('opacity',0);\n  disco(t, ut);")
s=s.replace("s.o.style.display = t >= s.syns &&", "s.o.style.display = !(s===is&&t>IS_BYGGE+1.4&&t<NULEKER) && t >= s.syns &&")
# Rösterna har redan mätts; fade får aldrig radera korta ljud helt.
s=s.replace("await Promise.all(LJUD.map(async c =>", "for(const c of LJUD)if(c.langd>0)c.fade=Math.min(c.fade??0.3,c.langd*0.4);\nawait Promise.all(LJUD.map(async c =>")
s=s.replace("Object.assign(window, { LJUD", "Object.assign(window,{I_TIDER:{...I_TIDER,lek:NULEKER,disco:MUSIK_DISCO},I_STATUS:{formklipp:true,rostklipp:68}});\nObject.assign(window, { LJUD")
# Inga två musikmattor överlappar, och lekslingan behöver aldrig börja om.
a=s.index('LJUD.unshift(');b=s.index('const STRECK =',a)
s=s[:a]+r'''
const LEKMUSIK=Math.max(NULEKER,MUSIK_DISCO-64);
LJUD.unshift({t:0,fil:'assets/ljud/musik/abc-bad-lang.m4a',vol:0.38,loop:true,langd:LEKMUSIK,fade:1.2},
 {t:LEKMUSIK,fil:'assets/ljud/musik/stada-radion-slinga.m4a',vol:0.42,langd:MUSIK_DISCO-LEKMUSIK,fade:1.3,fadeIn:0.8},
 {t:MUSIK_DISCO,fil:'assets/ljud/musik/disco-funkig.m4a',vol:0.75,langd:20.7,fade:1.4});
if(DURATION>MUSIK_DISCO+20.7)LJUD.push({t:MUSIK_DISCO+20.7,fil:'assets/ljud/musik/abc-bad-lang.m4a',vol:0.35,loop:true,langd:DURATION-MUSIK_DISCO-20.7,fade:1.2,fadeIn:0.8});
''' +s[b:]
s=s.replace('// Kritans ABC: G (16:9)', '// Kritans ABC: I (16:9)')
s=s.replace('// Grisen vill hoppa, men det är roligast med en kompis. Kritan ritar fel (katten), sedan grodan (de hoppar) och glassen (de delar på den).','// Igelkotten bygger en koja: pottan blir fel, isklossar och igloo, sedan tittut.')
BASE.joinpath('index.html').write_text('\n'.join(line.rstrip() for line in s.splitlines())+'\n')
print('I-scenen byggd:',len(s),'tecken')
