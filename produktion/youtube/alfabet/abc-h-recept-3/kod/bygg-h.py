"""Bygger H:s fristående scen ur ABC G:s beprövade scenmotor. Kör från repots rot."""
from pathlib import Path
import json,re

BASE=Path('produktion/youtube/alfabet/abc-h-recept-3')
s=Path('produktion/youtube/alfabet/abc-g-recept-3/index.html').read_text()
# Byt scenens fyra roller samtidigt, så att den felritade grisen inte blir hunden.
s=re.sub(r'\b(gris|groda|glass|katt)\b',lambda m:{'gris':'hund','groda':'hatt','glass':'humla','katt':'gris'}[m[0]],s)
s=s.replace('abc-g-recept-3','abc-h-recept-3').replace('fram: \'G\'',"fram: 'H'")
s=s.replace('Kritans ABC – G, recept 3','Kritans ABC – H, recept 3')
start=s.index('const BEIGE =');end=s.index('// ---------- scenen ----------',start)
s=s[:start]+r'''
const iTeckning=(d,w,h,H,botten)=>{const q=H/h;let i=0;return d.replace(/-?\d+(\.\d+)?/g,v=>(i++%2?botten-H+v*q:(v-w/2)*q).toFixed(1));};
const kontur=async(f,...matt)=>iTeckning((await(await fetch(`/assets/${f}-kontur.json`)).json()).d,...matt);
const ifyllt=(cx,cy,r,sy)=>spiral(cx,cy,r,3).replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,x,y)=>`${x} ${(cy+(y-cy)*sy).toFixed(1)}`);
const RIGG_SKALA=0.66,HUGO=[1024,1024,1024*RIGG_SKALA,252+(1024-923)*RIGG_SKALA];
const HATT=['solhatt-gul/cut/solhatt-gul',1024,1024,500,250+(1024-804)*500/1024];
const HUMLA=['humla-abc/cut/humla-body',1254,1254,500,250+(1254-1131)*500/1254];
const GQ=300/632,GRIS=['gris-rosa/cut/gris-rosa-rund',1024,1024,1024*GQ,250+(1024-838)*GQ];
const bpunkt=(x,y)=>[(x-627)*500/1254,HUMLA[4]-500+y*500/1254];
const SAKER={
 hund:{rigg:'hunden-hugo',platta:['#68AEDA',15,500,-0.06],fraga:'p-vem',lang:'p-hund',kort:'p-h-h-hund',berom:'p-hund-h',
  streck:[['kontur',await kontur('karaktarer/hunden-hugo/premium/hugo-faceless',...HUGO),'#996027',15,8.5],
   ['nos',iTeckning(ifyllt(512,424,20,0.6),...HUGO),'#3A2921',12,0.7],
   ['oga-l',iTeckning(ifyllt(417,402,12,1.4),...HUGO),'#3A2921',12,0.5],
   ['oga-r',iTeckning(ifyllt(602,401,12,1.4),...HUGO),'#3A2921',12,0.5],
   ['mun',iTeckning('M512 438 L512 452 M482 452 Q497 468 512 452 Q527 468 542 452',...HUGO),'#3A2921',9,0.6],
   ['ora-l',iTeckning('M350 269 Q263 324 255 488 Q273 570 332 522',...HUGO),'#80502B',12,1.2],
   ['ora-r',iTeckning('M665 269 Q752 324 760 488 Q742 570 683 522',...HUGO),'#80502B',12,1.2]]},
 hatt:{platta:['#65AF75',70,450,-0.08],fraga:'p-vad-blir',lang:'p-hatt',kort:'p-h-h-hatt',berom:'p-ocksa-hatt',bild:HATT,
  streck:[['kontur',await kontur('rekvisita/solhatt-gul/cut/solhatt-gul',...HATT.slice(1)),'#D49527',15,6],
   ['band',iTeckning('M248 488 Q512 576 774 488',...HATT.slice(1)),'#CE961E',12,0.9],
   ['blomma',iTeckning(ell(680,530,38,40),...HATT.slice(1)),'#D49527',10,0.8]]},
 humla:{platta:['#9472BF',20,490,-0.06],fraga:'p-vem',lang:'p-humla',kort:'p-h-h-humla',berom:'p-ocksa-humla',bild:HUMLA,
  delar:[['vingar',690,490,'vingar']],ogon:[[...bpunkt(225,650),10]],smil:['M155 752 Q205 787 252 756','#64401E',10],
  streck:[['kontur',await kontur('rekvisita/humla-abc/cut/humla-hel',...HUMLA.slice(1)),'#9A702A',15,7],
   ['rand-1',iTeckning('M520 463 Q595 690 548 1002',...HUMLA.slice(1)),'#77462B',15,1.2],
   ['rand-2',iTeckning('M869 532 Q949 738 920 1005',...HUMLA.slice(1)),'#77462B',15,1.2],
   ['oga',iTeckning(ifyllt(225,650,15,1.2),...HUMLA.slice(1)),'#3A2921',12,0.5]]},
 gris:{platta:['#F2C53D',102,340,0.09,'#CFE6BC'],fraga:'p-vem',lang:'p-gris',bild:GRIS,
  ogon:[[(770-512)*GQ,250-838*GQ+439*GQ,8]],
  streck:[['kontur',await kontur('rekvisita/gris-rosa/cut/gris-rosa-rund',...GRIS.slice(1)),'#B0467A',15,6],
   ['tryne',iTeckning(ell(880,512,50,56),...GRIS.slice(1)),'#8A2E55',13,0.8],
   ['oga',iTeckning(ifyllt(770,439,9,1.2),...GRIS.slice(1)),'#3B3431',11,0.4]]}
};
''' +s[end:]
start=s.index('const A_ROD =');end=s.index('const BILDKLOSS',start)
s=s[:start]+r'''const A_ROD='#D8719C',A_SKALA=0.72;
const A_DRAG=[];
for(const [a,b] of [[[-170,-255],[-170,255]],[[170,-255],[170,255]],[[-170,0],[170,0]]]){
 const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/55);
 for(let i=0;i<n;i++)A_DRAG.push([a.map((v,j)=>lerp(v,b[j],i/n)),a.map((v,j)=>lerp(v,b[j],(i+1)/n))]);
}
''' +s[end:]
# Repliklistan kommer från de faktiska klippen; de tre ljudningarna är uttryckliga platshållare.
tal={r['id']:r['text'] for r in json.loads((BASE/'ljudkontroll/tagning-1-klipp.json').read_text())}
tal.update({'x-glad':'H!','x-halsar':'H-h!','x-ja':'H! H!','x-nej':'H-h.','x-undrar':'H?'})
start=s.index('const TAL =');end=s.index('const D =',start)
s=s[:start]+'const TAL = '+json.dumps(tal,ensure_ascii=False,indent=2)+';\n'+s[end:]
s=re.sub(r"const BRUM =.*?const latFx", "const BRUM=k=>({1:'vov-hej/vov-hej-1',2:'vov-fniss/vov-fniss-1',3:'vov-ja/vov-ja-1',5:'vov-pip/vov-pip-1',6:'vov-babbel/vov-babbel-2'})[k];\nconst TRUT='vov-ja/vov-ja-1';\nconst LAT={hund:[TRUT,0.8],hatt:['plopp/plopp-1',0.5],humla:['surr/surr-1',0.4],gris:['noff-glad/noff-glad-1',0.8]};\nconst latFx",s,flags=re.S)
start=s.index('const tunga =');end=s.index('// Klossarnas lägen:',start)
s=s[:start]+"hund.tempo=0.33; gris.tempo=0.5; hatt.tempo=0.5; humla.tempo=0.42;\n"+s[end:]
reps={'p-bokstaven-g':'p-bokstaven-h','n-hej-g':'n-hej-h','p-inte-g':'p-inte-h','n-var-ar-grisen':'n-var-ar-hunden','n-tre-pa-g':'n-tre-pa-h','p-alla-g':'p-alla-h','n-grisen-dansar':'n-hunden-dansar','n-grodan-snurrar':'n-hatten-snurrar','n-glassen-snurrar':'n-humlan-snurrar','n-vad-kul':'n-tack-slut','p-en-katt':'p-en-gris','p-katt-inte':'p-gris-inte','p-hej-da-katten':'p-hej-da-grisen'}
for a,b in reps.items():s=s.replace(a,b)
s=s.replace('s.T.tryne ? lerp(...s.T.tryne, 0.3)', 's.T.nos ? lerp(...s.T.nos, 0.3)')
start=s.index('// 2. Ord 1');end=s.index('// 7. "Nu leker vi!"',start)
s=s[:start]+r'''
// 2. Hunden, med originalriggens kropp och öron.
t=sag(t-0.6,'n-vad-ritar-nu')-0.5;
gissning(hund,'hoppa','vinka',1.7,MITT,NARA);hoppLjud(hund.svar+0.4);
t=flytta(hund,t+0.3,...KOMPIS,1.3);hund.hopp.push(t-1.0,t-0.5);
hund.levande.push([t,'vinka',t+0.5+D['n-hej-hunden']]);t=sag(t+0.5,'n-hej-hunden');
// 3. Värme och önskan om skugga. Kritan syns och svarar på bönen.
{const a=t+0.3;kamTill(a,560,650,1.6,0.8);kanner(a,a+2.5,'somnig','blyg');
 fxf(a+0.4,'vov-suck/vov-suck-1',0.6,{langd:1.1,fade:0.2});t=sag(a+1,'n-varmt')+0.3;
 kanner(t,t+D['n-vill-skugga']+0.3,'nyfiken','upp');t=sag(t,'n-vill-skugga')+0.4;
 kamTill(t,960,540,1,0.8);KVISA.push(t+0.2);t=sag(t+0.5,'n-rita-skugga')+0.4;kSvar(t,'hopp');
 kanner(t,t+1+D['n-vad-sa-du'],'nyfiken','lutaH');t=sag(t+0.7,'n-vad-sa-du')+0.3;
 t=sag(t,'n-maste-h');hund.levande.push([t,'nicka']);t=sag(t+1.1,'n-kan-du-kritan')+0.4;kSvar(t,'ja');}
// 4. Grisen är kritans misstag, och återkommer som den udda klossen.
{let a=ritaOchGissa(gris,RITA);gris.levande.push([gris.svar+0.3,'gunga',gris.svar+3]);latFx(gris,gris.svar+0.5);
 a=sag(a+0.3,'p-en-gris');a=eTon(a+0.2,'x-undrar','x-nej');a=narbild(a+0.1,{ansikte:'forvanad',ljud:5});
 KVISA.push([a-0.5,a+D['n-busiga']+1]);kSvar(a+D['n-busiga']-0.2,'busig');
 kanner(a,a+D['n-busiga']+0.5,'skrattar');a=sag(a,'n-busiga')+0.3;
 a=sag(a,'n-ingen-hatt')+0.3;a=sag(a,'p-gris-inte')+0.3;
 const b=flytta(gris,a,2380,RITA[1],RITA[2],2.8);gris.levande.push([a,'ga',b]);hund.levande.push([a,'vinka',b]);
 sag(a+0.5,'p-hej-da-grisen');t=b+0.2;}
// 5. Hatten glider i en båge ovanifrån och fästs scenlokalt på hunden.
t=sag(t+0.2,'p-engang');t=sag(t+0.3,'n-nagot-pa-h')-0.2;
gissning(hatt,'vicka','gunga',1.8);
const HATT_SKALA=RIGG_SKALA*KOMPIS[2]*0.67/(500/1024);
const HATT_MAL=[KOMPIS[0],KOMPIS[1]+(252+(319-923)*RIGG_SKALA)*KOMPIS[2]-250*HATT_SKALA,HATT_SKALA];
const HATT_FLYG=t+0.4;hatt.flyg=[HATT_FLYG,1e9,940];t=sag(t+0.1,'n-varsagod');
t=flytta(hatt,t+0.2,900,200,HATT_SKALA,0.8);
t=flytta(hatt,t,...HATT_MAL,1.3);const HATT_PA=t;
fx(t,'plopp',0.5);t=sag(t+0.5,'n-hatten-pa')+0.3;
kanner(t,t+D['n-skugga']+0.5,'glad');t=sag(t,'n-skugga')+0.3;
t=sag(t,'n-saga-tack')+0.8;t=sag(t,'n-tack');hund.levande.push([t,'nicka']);
const HATT_FAST=el('g',{style:'display:none'},hund.fig.querySelector('.kropp'));
await bildEl('solhatt-gul/cut/solhatt-gul',1024,1024,'translate(167 -220) scale(0.67)',HATT_FAST);
// 6. Humlan ritas stor, flyger till hattblomman och landar med ett litet vick.
kamTill(t+0.2,550,640,1.55,0.8);t=sag(t+0.5,'n-blomma')+0.2;kamTill(t,960,540,1,0.8);
KVISA.push(t+0.3);t=sag(t+0.5,'n-rita-surra')+0.2;kSvar(t,'ja');
gissning(humla,'svava','gunga',2.0);humla.flyg=[humla.svar,1e9,940];
t=sag(t+0.2,'n-hej-humlan');const HUM_FLYG=t+0.2;
const HUM_MAL=[494,390.6,0.22];
flytta(humla,HUM_FLYG,800,390,0.38,1.1);flytta(humla,HUM_FLYG+1.1,...HUM_MAL,1.7);
humla.levande.push([HUM_FLYG,'flyga',HUM_FLYG+2.8]);fxf(HUM_FLYG,'surr/surr-1',0.3,{langd:2.8,fade:0.3});
t=sag(HUM_FLYG+0.5,'n-humlan-flyger');const HUM_LANDAR=HUM_FLYG+2.8;
humla.levande.push([HUM_LANDAR,'landad',1e9]);kamTill(HUM_LANDAR-0.6,570,640,1.55,0.8);
t=sag(Math.max(t+0.4,HUM_LANDAR+0.4),'n-humlan-landar');const HATTVICK=t+0.3;
t=sag(HATTVICK+0.4,'n-hatten-vickar');kanner(t,t+2,'fnissig');fxf(t,'vov-fniss/vov-fniss-1',0.5,{langd:1.1,fade:0.3});
t=sag(t+0.5,'n-hunden-fnissar')+0.5;kamTill(t,960,540,1,0.9);
const HUM_LYFTER=t+0.2;humla.levande.push([HUM_LYFTER,'flyga',HUM_LYFTER+2.5]);
flytta(humla,HUM_LYFTER,850,610,0.55,1.3);
const HATT_AV=HUM_LYFTER+0.4;
hatt.kf.push([HATT_AV,...HATT_MAL]);flytta(hatt,HATT_AV,1180,640,0.7,1.2);
t=Math.max(HUM_LYFTER+1.8,HATT_AV+1.4);
''' +s[end:]
# Ta bort G:s glass-tunga och kulförminskning; humlan har en egen vingrörelse.
start=s.index('  if (s === hatt) { const k = bage');end=s.index('  const bit =',start)
s=s[:start]+s[end:]
start=s.index('  const slick = SLICK.reduce');end=s.index('  const v =',start)
s=s[:start]+s[end:]
s=re.sub(r"n === 'kula' \? `translate\(\$\{px\}.*? : `rotate\(\$\{v\[n\]\.toFixed\(2\)\}", "`rotate(${(n === 'vingar' ? (s.levande.filter(x=>x[0]<=t).at(-1)?.[1]==='landad' ? 0 : 5*Math.sin(t*2*Math.PI*6)) : v[n]).toFixed(2)}",s)
# Sätt glada vinkningar genom den gemensamma armhjälparen, så att hundens korta armar syns.
start=s.index("        p = R.blandaPose(p, P('hurra', { armar:");end=s.index('\n        f =',start)
s=s[:start]+"        [f,p]=R.ARMROR.vinka(f,p,t-t0,k);"+s[end:]
s=s.replace("const HUVUD = [-65, -218, 46, 62]", "const HUVUD = [-170, -195, 22, 25]")
# Slutorden har egna korta inspelningar.
s=s.replace("for (const s of ORDEN) { s.hopp.push(t); t = sag(t, s.lang) + 0.45; }", "for (const [i,s] of ORDEN.entries()) { s.hopp.push(t); t=sag(t,['n-slut-hund','n-slut-hatt','n-slut-humla'][i])+0.45; }")
# Fast hatt följer samma kroppsgrupp som öronen. Originalriggen ändras aldrig.
s=s.replace('  for (const s of Object.values(SAKER)) {\n    for (const [id]', "  HATT_FAST.style.display=t>=HATT_PA&&t<HATT_AV?'':'none';\n  const hv=3*Math.sin((t-HATTVICK)*Math.PI*3)*(1-clamp((t-HATTVICK)/1.8))*clamp((t-HATTVICK)/0.1);\n  HATT_FAST.setAttribute('transform',`rotate(${hv} 512 319)`);\n  for (const s of Object.values(SAKER)) {\n    for (const [id]")
s=s.replace("    s.o.setAttribute('transform', `matrix(${M.map", "    if(s===humla&&t>=HUM_LANDAR&&t<HUM_LYFTER){\n      const m=document.getElementById('topp').getCTM().inverse().multiply(HATT_FAST.getCTM());\n      const bloom=new DOMPoint(622.6,135.1).matrixTransform(m);M[4]=bloom.x+23;M[5]=bloom.y-55;\n    }\n    s.o.setAttribute('transform', `matrix(${M.map")
s=s.replace("s.o.style.display = t >= s.syns &&", "s.o.style.display = !(s===hatt&&t>=HATT_PA&&t<HATT_AV) && t >= s.syns &&")
s=s.replace("const iTeckning=", "const iTeckning=")
# Flygande humla: vingarna syns i luften och vilar vid landningen; ingen svävning efter landning.
s=s.replace("  if (typ === 'studsa')", "  if(typ==='landad'){s.liv.setAttribute('transform','');}\n  else if(typ==='flyga'){const h=8*Math.sin(d*Math.PI*2)*inom;s.liv.setAttribute('transform',`translate(0 ${h})`);s.lyft=-h;}\n  else if (typ === 'studsa')")
# Inga röstfiler från G får följa med i H. Tonerna är Olivias H-tagning.
s=s.replace("Object.assign(window, { LJUD", "Object.assign(window, { H_STATUS:{saknadeToner:[],tillfalligLjudning:[]}, H_TIDER:{hund:hund.svar,gris:gris.svar,hatt:hatt.svar,hattPa:HATT_PA,humla:humla.svar,landning:HUM_LANDAR,vick:HATTVICK,lek:NULEKER,disco:MUSIK_DISCO}}); Object.assign(window, { LJUD")
s=s.replace("await Promise.all(LJUD.map(async c =>","for(const c of LJUD)if(c.langd>0)c.fade=Math.min(c.fade??0.3,c.langd*0.4);\nawait Promise.all(LJUD.map(async c =>")
s=s.replace('// Kritans ABC: G (16:9)', '// Kritans ABC: H (16:9)')
s=s.replace('// Grisen vill hoppa, men det är roligast med en kompis. Kritan ritar fel (katten), sedan grodan (de hoppar) och glassen (de delar på den).', '// Hunden behöver skugga. Kritan ritar en gris, sedan hatten och humlan.')
s=s.replace('// Alla repliker är Malins B-tagning (ElevenLabs v3, en tagning), delad med verktyg/dela-tagning.py till assets/ljud/roster/alfabet/abc-b/.', '// Malins 62 berättarrepliker ur H-tagningen; ljudningarna och H-tonerna är Olivia.')
BASE.joinpath('index.html').write_text(s)
print('H-scenen byggd',len(s),'tecken')
