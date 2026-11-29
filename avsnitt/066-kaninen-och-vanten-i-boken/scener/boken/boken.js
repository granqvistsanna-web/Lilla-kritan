// Första rörelseprovet till Sannas färdiga manus. En ren, sökbar tidslinje i den riktiga pop-up-boken.
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, v3, rader, scenen, kontur, vik, stall, PARM, SLUTET, fallning, figurKort, vink, kritan, ljuset, djupskarpa, kamera,
  starta, mjuk, bump, lerp, dataUrl, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { FH, PLATS, KVIST, SRC, backeY, byggUppslaget } from '../../storyboard/uppslaget.js';
import { backeLutning, BUMP_X } from '../../kod/pulkabacke.js';

const RD=rader(await import('../../storyboard/rader.mjs')), {RAD,S,LN,MAL,SVAR,DURATION,rad,ROSTMAPP,MATTA}=RD;
const SC=scenen(), {scen,cam}=SC, U=await byggUppslaget(scen);
const {satt,insida,BAK,MOLN,TRAD,RAMP,PULKA,PALL,MUGG,VANTE,MAT,DRAW,VY}=U;
const key=n=>String(n).padStart(2,'0'), s=n=>S(key(n)), m=n=>MAL(key(n),n);
const ease5=u=>(u=Math.max(0,Math.min(1,u)),u*u*u*(u*(u*6-15)+10));
const e=(t,a,b)=>ease5((t-a)/(b-a)),gate=(t,a,b)=>bump(a,b,t,0.28);
const L=await v2rigg('kaninen-kanel'), FOT=L.FOTTER||947, G=L.figur(512,FOT,1,$('figurer'));
const A=L.ARMROR, E=FH/(FOT-31);
// Smalare sittställning; båda stövlarna har egna ankare på sitsen.
const SITT_BEN={benFram:1,ben:[4,4],benY:[-28,-28]};
const STOVLAR=[{n:'l',sula:[357,991],x:-0.045},{n:'r',sula:[684,982],x:0.052}];

// Plaggen läggs på egna armgrupper som i 039. Den låsta riggen ändras inte.
for(const img of [...G.querySelectorAll('image.arm-l,image.arm-l2,image.arm-r,image.arm-r2')]){
  const cl=img.getAttribute('class'), n=cl.includes('arm-l')?'l':'r', group=document.createElementNS('http://www.w3.org/2000/svg','g');
  group.setAttribute('class',cl); img.setAttribute('class','vante-armbild'); img.replaceWith(group);group.appendChild(img);
  group.insertAdjacentHTML('beforeend',`<image href="/avsnitt/039-kaninen-aker-pulka/klader-lager/overall-arm-${n}.png" width="1024" height="1024"/>`);
  const src=`/assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-${n==='r'?1:2}.png`;
  group.insertAdjacentHTML('beforeend',`<image class="vante-${n}" href="${src}" width="448" height="685" transform="translate(${L.HAND[n][0]} ${L.HAND[n][1]}) rotate(${n==='r'?135:-135}) scale(.26) translate(-224 -620)"/>`);
}
const KL='/avsnitt/039-kaninen-aker-pulka/klader-lager/';
for(const img of [...G.querySelectorAll('image.leg-l,image.leg-r')]){const cl=img.getAttribute('class'),n=cl.endsWith('l')?'l':'r',g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('class',cl);img.setAttribute('class','klatt-ben');img.setAttribute('display','none');img.replaceWith(g);g.appendChild(img);
  g.insertAdjacentHTML('beforeend',`<image href="${KL}byxa-${n}.png" width="1024" height="1024"/><image class="stovel-${n}" href="${KL}stovel-${n}.png" width="1024" height="1024"/>`);}
G.querySelector('.mage').insertAdjacentHTML('afterend',`<image href="${KL}overall-kropp.png" width="1024" height="1024"/><image href="${KL}pannband.png" width="1024" height="1024"/>`);
// Muggens grepp och läppkontakt använder motorns beprövade sak- och drickrörelser.
const cup=L.sakBild(U.muggBild,U.muggI.width,U.muggI.height,{grepp:[705,330],greppFram:[40,360],fot:[300,640],skala:0.27,folj:0,kant:7,mun:[300,62]});
cup.svg+='<g class="choklad-anga" fill="none" stroke="#EDF3F8" stroke-width="14" stroke-linecap="round"><path d="M230 10 Q194 -30 232 -70 Q265 -106 231 -142"/><path d="M370 0 Q407 -40 371 -82 Q340 -117 369 -158"/></g>';
L.sakIn(G,cup);
const FIG=await figurKort(scen,cam,L,G,{fot:FOT,topp:31,hojd:FH}), {m:kanin,BL,nick}=FIG;
const fig2varld=([x,y])=>{kanin.updateMatrixWorld(true);return kanin.localToWorld(v3((x-512)*E,(FOT-y)*E,0.01));};
L.rita(G,L.NEUTRAL,L.POSE0);
ljuset(scen,{himmel:['#F3F8FF','#C7D9EB',2.1],sol:['#FFFAF2',2.0]});
const DOF=djupskarpa(SC), OPPNA=s(3), STANG=S('slut');
const FALL=fallning(satt,OPPNA,STANG,{ner:SLUTET.ner,parm:SLUTET.parm,slag:true});
const FAST=FALL.upp([...BAK,TRAD,...U.VINTERKORT]);
FALL.ner([...FAST,PULKA,PALL,MUGG,MAT,VANTE,FIG]); FIG.upp=s(5)-0.3;
// Kritan ritar fyra saker; alla använder den delade ritmotorn och sina verkliga konturer.
const KR=kritan(cam), DRAWS=[['pulka',10,11],['pall',34,35],['mugg',53,54],['mat',66,67]];
for(const [name,a,b] of DRAWS){const D=DRAW[name],f0=m(b)-0.12,rit0=s(a)+0.55,rit1=f0-(name==='mat'?0.7:3.1);
  D.fyll=[f0,f0+0.65]; D.upp=f0+0.58;
  KR.teckning(name,D.src,D.drag||await kontur(D.json),D.r,D.k.m,
    {in:[s(a),s(a)+0.4],rit:[rit0,rit1],vanta:[rit1+0.1,f0],ut:[f0+0.7,f0+1.4]},D.fyll,[-220,-50]);
}

// Fågelns kropp, näbb, öga och vinge är samma små pappersdjur som i 043/064.
const birdHref=await dataUrl('/assets/rekvisita/smafaglar/cut/fagel-kropp-gul-kod.png');
const birdCanvas=duk(440,420),birdCtx=birdCanvas.getContext('2d'),birdT=tex(birdCanvas);
const BIRD=U.kort(birdT,0.135,0,0,{flik:false});
BIRD.upp=OPPNA+1.0;BIRD.ner=STANG+0.48;const birdImg=new Image();
const birdStart=U.fagelFot(1), birdEnd=v3(0.27,SIDA+0.003,0.405);
const birdPips=[m(23)-0.35,m(24)+0.3,m(64)-0.2,m(69)+0.15];
async function drawBird(t){const fly=gate(t,s(67),s(67)+2.3),pick=t>s(67)+2.3&&t<s(69),pulse=birdPips.reduce((a,p)=>Math.max(a,gate(t,p,p+0.6)),0);
  const blink=bump(0.0,0.14,(t+1.7)%4.6,0.06),open=pick?Math.max(0,Math.sin(t*3.2))*0.55:pulse;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-150 -330 1100 1050" width="440" height="420">${window.fagelSvg('gul',{t,flax:fly,oppen:open,blink,href:birdHref})}</svg>`;
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));birdImg.src=url;await birdImg.decode();URL.revokeObjectURL(url);
  birdCtx.clearRect(0,0,440,420);birdCtx.drawImage(birdImg,0,0);birdT.needsUpdate=true;
  const u=e(t,s(67),s(67)+2.3),p=birdStart.clone().lerp(birdEnd,u);p.y+=Math.sin(Math.PI*u)*0.085;
  BIRD.m.position.copy(p);BIRD.m.rotation.z=pick?0.10*Math.max(0,Math.sin(t*3.2)):0;vik(BIRD,FALL.e(BIRD,t));
  // vik() hanterar fällningen; behåll fågelns verkliga gren-/markhöjd.
  BIRD.m.position.y=p.y; BIRD.m.visible=t>OPPNA+0.75;
}

// Glesa flingor, med fasta frön och ytor som tar emot dem. Inga slumpanrop i bildrutan.
const snowGeo=new THREE.SphereGeometry(0.0032,6,4),snowMat=new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:0.8});
const FLAKES=Array.from({length:12},(_,i)=>{const f=new THREE.Mesh(snowGeo,snowMat.clone());scen.add(f);return {f,x:-1.25+(i*0.317)%2.5,z:-0.32+(i*0.179)%1.02,fas:(i*0.931)%10};});
const TUSS=U.kort(await (await import('/produktion/three-rum/popupbok/uppslag.js')).lad('/assets/rekvisita/snotuss/cut/snotuss.png'),0.031,0,0,{flik:false});
const STEAM=Array.from({length:2},(_,i)=>{const points=Array.from({length:19},(_,j)=>v3(Math.sin(j/18*8+i)*0.004, j/18*0.055,0));
  const f=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:'#E5EDF5',transparent:true,opacity:0.65}));scen.add(f);return f;});

// Fartkurvan: långsamt avstamp, tydlig acceleration, snabb åksida och mjuk inbromsning.
const RIDE_KEYS=[[0,0,0],[0.22,0.05,0.5],[0.68,0.73,1.8],[1,1,0]];
function rideProgress(u){u=Math.max(0,Math.min(1,u));let j=1;while(j<RIDE_KEYS.length-1&&u>RIDE_KEYS[j][0])j++;
  const [a,p0,v0]=RIDE_KEYS[j-1],[b,p1,v1]=RIDE_KEYS[j],d=b-a,x=(u-a)/d;
  return (2*x**3-3*x*x+1)*p0+(x**3-2*x*x+x)*d*v0+(-2*x**3+3*x*x)*p1+(x**3-x*x)*d*v1;}
function invRide(v){let a=0,b=1;for(let i=0;i<26;i++){const c=(a+b)/2;if(rideProgress(c)<v)a=c;else b=c;}return(a+b)/2;}
const rideA=m(16)+1.98,rideB=rideA+4.6,lose=rideA+4.6*invRide((BUMP_X+0.84)/0.76),land=lose+1.0;
const handoff=m(40)+0.35,restored=m(46)+0.35,sitFika=s(51)+3.2,cupIn=m(59)-0.15,cupDown=s(68)-0.4;
function pulkaPos(t){const q=rideProgress((t-rideA)/(rideB-rideA)),pull=e(t,rideA-0.8,rideA-0.43)*(1-e(t,rideA-0.30,rideA));
  const x=lerp(-0.84,-0.08,q)-0.012*pull;return v3(x,SIDA+backeY(x),0.35);}
function sittPunkt(t){const p=pulkaPos(t),a=t<rideB?backeLutning(p.x):0,x=U.SITS.x,y=U.SITS.y-48*E;return v3(p.x+x*Math.cos(a)-y*Math.sin(a),p.y+x*Math.sin(a)+y*Math.cos(a),p.z+0.015);}
const SEAT_START=sittPunkt(0).toArray(),SEAT_END=sittPunkt(rideB+1).toArray();
// Kontinuerlig gång och trappsteg i världsenheter. Fötterna landar på de målade stegytorna.
const paths=[
  [s(5)-0.3,s(5)+2.6,[-1.55,SIDA+backeY(-1.55),0.35],[-1.01,SIDA+backeY(-1.01),0.30],true],
  [s(14),s(14)+1.3,[-1.01,SIDA+backeY(-1.01),0.30],SEAT_START,false],
  [s(19)-0.1,s(19)+1.4,SEAT_END,[0.07,SIDA,0.37],false],
  [s(28),s(29)-0.1,[0.07,SIDA,0.37],[0.37,SIDA,0.29],true],
  [s(38),s(38)+1.2,[0.37,SIDA,0.29],[0.25,SIDA+0.068,0.29],false],
  [s(39),s(39)+1.2,[0.25,SIDA+0.068,0.29],[0.36,SIDA+0.14,0.29],false],
  [s(45),s(45)+1.0,[0.36,SIDA+0.14,0.29],[0.25,SIDA+0.068,0.29],false],
  [s(45)+1.2,s(45)+2.2,[0.25,SIDA+0.068,0.29],[0.16,SIDA,0.36],false],
  [s(51),s(51)+2.1,[0.16,SIDA,0.36],[-0.20,SIDA,0.37],true],
  [s(51)+2.25,sitFika,[-0.20,SIDA,0.37],SEAT_END,false],
];
function bodyPos(t){if(t>=rideA&&t<s(19)-0.1)return sittPunkt(t);
  let p=v3(-1.55,SIDA+backeY(-1.55),0.35);for(const [a,b,f,g,walk] of paths){if(t<a)break;const u=e(t,a,b);p=v3(...f).lerp(v3(...g),u);if(walk&&a<s(6))p.y=SIDA+backeY(p.x);if(!walk)p.y+=Math.sin(Math.PI*u)*0.018;}return p;}
// Sammanhängande skådespeleri: uttrycken hålls över replikerna och byts på händelsen.
const FACE_CUES=[
 [s(5),'glad'],[m(6),'nyfiken'],[m(7),'ivrig'],[m(8),'tanker'],[s(10),'kawaii'],[m(11),'ivrig'],[m(13),'stolt'],
 [s(14),'nyfiken'],[rideA-0.85,'tanker'],[rideA+0.15,'ivrig'],[lose-0.10,'forvanad'],[land+0.05,'tanker'],
 [m(20),'ledsen'],[m(22),'nyfiken'],[m(23)-0.15,'forvanad'],[m(24),'kawaii'],[m(25),'glad'],[m(26),'nyfiken'],[m(27),'ivrig'],
 [s(29),'tanker'],[m(31),'ledsen'],[m(32),'tanker'],[m(33),'kawaii'],[s(34),'nyfiken'],[m(35),'ivrig'],[m(37),'stolt'],
 [s(38),'nyfiken'],[m(40),'ivrig'],[m(41),'nyfiken'],[m(42),'forvanad'],[m(43),'fnissig'],[s(45),'stolt'],[m(46),'ivrig'],[m(48),'glad'],
 [m(49),'nyfiken'],[m(50),'glad'],[s(53),'nyfiken'],[m(54),'kawaii'],[m(56),'ivrig'],[m(58),'stolt'],[m(59),'glad'],
 [m(62),'glad'],[m(64),'nyfiken'],[m(66),'kawaii'],[m(67),'ivrig'],[m(68),'glad'],[m(71),'stolt'],[m(73),'ivrig']
].sort((a,b)=>a[0]-b[0]);
function faceAt(t){const i=Math.max(0,FACE_CUES.findLastIndex(c=>c[0]<=t)),[a,name]=FACE_CUES[i],previous=FACE_CUES[Math.max(0,i-1)][1];
  const open=name=>{const f=L.blanda('neutral',name,1);f.glad=[0,0];if(name==='ledsen'){f.oron=[14,14];f.le=-0.2;f.lock=[0.03,0.03];}return f;};
  let f=L.blanda(open(previous),open(name),e(t,a,a+0.28));
  if(name==='fnissig'){f.mun=[14,12,1,456];f.glad=[0,0];}
  return f;}
function rawPose(t){const n=+rad(t).id||76;let f=faceAt(t),p={...L.POSE0,armar:[-25,-25],fram:[0,0]};
  for(const [a,b,x,y,walk] of paths)if(walk&&t>a&&t<b){const dist=Math.abs(y[0]-x[0]),u=e(t,a,b),phase=u*dist/0.055;
    const fp=L.steg(phase,Math.min(1,gate(t,a,b)*1.4),Math.sign(y[0]-x[0]));f=L.blanda(fp[0],faceAt(t),0.95);p=fp[1];}
  const sitting=(t>s(14)&&t<s(19))||t>sitFika;
  if(sitting){const k=t<s(19)?e(t,s(14),s(14)+1.0):e(t,sitFika-0.6,sitFika);p=L.blandaPose(p,{...p,...L.POSER.sitter,...SITT_BEN},k);}
  if(n>=19&&n<=23){p.rikt=0.3;f.titt=[16,4];}
  if(n>=24&&n<=28){f={...f,titt:[18,-10]};p.rikt=0.35;}
  if(n>=29&&n<=33){[f,p]=A.peka(f,p,[980,190],gate(t,s(29),s(32)+0.2),{hand:'r'});}
  if(n>=34&&n<=37)p.rikt=-0.2;
  if(n>=40&&n<=41){[f,p]=A.peka(f,p,[980,190],gate(t,s(40),s(42)),{hand:'r'});}
  if(n>=42&&n<=44){if(n===44)p.luta=3*Math.sin((t-s(44))*7)*gate(t,s(44),s(45));}
  if([13,37,58].includes(n))[f,p]=nick(f,p,t-SVAR(key(n),n));
  if(n===5||n===17||n===73){[f,p]=vink(f,p,t-m(n),LN(n)+0.7,n===73);}
  if(n===47){const u=gate(t,m(47),m(47)+1.0),v=gate(t,m(47)+1.1,m(47)+2.2);[f,p]=A.satt(f,p,0,25,u);[f,p]=A.satt(f,p,1,25,v);}
  if(t>=cupIn&&t<cupDown){[f,p]=A.bara(f,p,e(t,cupIn,cupIn+0.8),{hand:'l',fram:true});p.hall=[1,0];p.hand=1;p.sakGrepp=1;
    p.fram=[1,1];p.armar=[-124,-124];p.klapp=70;p.armY=40;
    if(n===60){f={...f,mun:[6,7,0,468],streck:0,titt:[-4,10]};p.sakMun=0.5*gate(t,s(60),s(61));}
    if(n===61){const q=L.ataDel('dricka',t-s(61),5.2);f=q[0];p={...p,...q[1]};}
    p={...p,...L.POSER.sitter,...SITT_BEN,hall:p.hall,fram:p.fram,armar:p.armar,hand:1};
    p.armar=[p.armar[0],-124];p.fram=[p.fram[0],1];
  }
  if(n===64||n===65||n===67)f={...f,titt:[16,-8]};
  // Blicken går först. Kaninen samlar kroppen bakåt och sjunker lite före avstampet.
  const ladd=gate(t,rideA-0.85,rideA+0.08),fart=gate(t,rideA+0.1,rideB-0.35);
  if(ladd>0){p.sank=(p.sank||0)+18*ladd;p.strack=(p.strack||0)-0.045*ladd;p.bred=(p.bred||0)+0.028*ladd;p.luta=(p.luta||0)-3.8*ladd;p.oron=[6*ladd,6*ladd];f.titt=[20,10];}
  if(fart>0){p.luta=(p.luta||0)+2.1*fart;p.oron=[-7*fart,-5*fart];f.titt=[18,2];}
  const stopp=gate(t,rideB-0.12,rideB+0.55);p.luta=(p.luta||0)-2.5*Math.sin(Math.PI*e(t,rideB-0.12,rideB+0.55))*stopp;
  const knyck=gate(t,lose-0.38,lose+0.65);if(knyck>0){p.luta=(p.luta||0)+2.4*Math.sin((t-lose)*7)*knyck;f=L.blanda(f,'forvanad',0.6*knyck);}
  const live=L.vila(f,p,t);f=live[0];p=live[1];p.strack=(p.strack||0)+0.006*Math.sin(t*2.4);
  return [f,p];
}
function pose(t){const r=rad(t),u=e(t,r.s,r.s+0.25),now=rawPose(t);if(r.s>0&&u<1){const old=rawPose(r.s-0.001);return [BL(L.blanda(old[0],now[0],u),t),L.blandaPose(old[1],now[1],u)];}return [BL(now[0],t),now[1]];}
function hand(n){const el=[...G.querySelectorAll(':scope > g > .arm-'+n)].find(el=>el.getAttribute('opacity')!=='0');
  const root=G.getCTM(),mt=DOMMatrix.fromMatrix(root).inverse().multiply(DOMMatrix.fromMatrix(el.getCTM()));
  const p=mt.transformPoint(new DOMPoint(...L.HAND[n]));return fig2varld([p.x,p.y]);}

async function bildruta(t){
  FALL.parm(t);for(const k of FAST)stall(k,FALL.e(k,t));
  RAMP.scale.y=e(t,OPPNA+0.5,OPPNA+1.4)*(1-e(t,STANG+0.4,STANG+0.9));
  MOLN.forEach(o=>{o.m.position.x=o.x+0.025*Math.sin(t*0.06+o.n*2);});
  const pp=pulkaPos(t);PULKA.m.position.copy(pp);PULKA.y=pp.y;PULKA.m.visible=t>=DRAW.pulka.fyll[1]-0.1;
  vik(PULKA,FALL.e(PULKA,t,1)); PULKA.m.rotation.z=t<rideB?backeLutning(pp.x):0;
  U.BACKEN.tracks.forEach(track=>track.geometry.setDrawRange(0,Math.round(110*rideProgress((t-rideA)/(rideB-rideA)))));
  if(PULKA.flik){PULKA.flik.visible=PULKA.m.visible&&t<STANG;PULKA.flik.position.set(pp.x,pp.y+0.001,pp.z+0.007);}
  for(const name of ['pall','mugg','mat']){const D=DRAW[name],K=D.k;K.m.visible=t>D.fyll[1]-0.05;vik(K,FALL.e(K,t,1));
    if(K.flik)K.flik.visible=K.m.visible&&t<STANG;}
  // Under ritandet ligger hjälpsakens målplan redan på rätt ställe, men kortet syns först vid fyllningen.
  PALL.m.position.set(0.31,SIDA,0.29);MUGG.m.position.set(-0.28,t<cupIn?SIDA+0.16:SIDA,0.39);
  MUGG.m.visible=t>=DRAW.mugg.fyll[1]-0.05&&(t<cupIn||t>=cupDown);
  if(MUGG.flik)MUGG.flik.visible=MUGG.m.visible&&t>=cupDown&&t<STANG;
  MAT.m.rotation.x=t<s(67)?0:-Math.PI/2;MAT.m.position.y=SIDA+0.003;MAT.m.rotation.z=0;
  if(t>=STANG)vik(MAT,FALL.e(MAT,t,1));

  kanin.position.copy(bodyPos(t));FIG.y=kanin.position.y;vik(FIG,FALL.e(FIG,t,1));kanin.visible=t>=FIG.upp;
  const sitter=(t>s(14)&&t<s(19)-0.1)||t>sitFika;
  kanin.rotation.z=sitter&&t<rideB?backeLutning(pp.x):0;
  const [f,p]=pose(t);L.rita(G,f,p);
  if(sitter&&t<STANG){
    // Scenlokal kontakt: hela byxbenet följer stöveln. Riggens original är orört.
    const k=t<s(19)?e(t,s(14),s(14)+1.2):e(t,sitFika-0.4,sitFika);
    PULKA.m.updateMatrixWorld(true);kanin.updateMatrixWorld(true);
    for(const {n,sula,x} of STOVLAR){
      const target=kanin.worldToLocal(PULKA.m.localToWorld(v3(U.SITS.x+x,U.SITS.y+0.001,0.025))),rigTarget=new DOMPoint(512+target.x/E,FOT-target.y/E);
      for(const leg of G.querySelectorAll('.leg-'+n)){
        const parent=DOMMatrix.fromMatrix(leg.parentElement.getCTM()).inverse(),toParent=parent.multiply(DOMMatrix.fromMatrix(G.getCTM())),goal=toParent.transformPoint(rigTarget),foot=parent.multiply(DOMMatrix.fromMatrix(leg.getCTM())).transformPoint(new DOMPoint(...sula));
        leg.setAttribute('transform',`translate(${(goal.x-foot.x)*k} ${(goal.y-foot.y)*k}) ${leg.getAttribute('transform')}`);
      }
    }
  }
  const lost=t>=lose&&t<restored;G.querySelectorAll('.vante-r').forEach(el=>el.setAttribute('display',lost?'none':'inline'));
  const cupHeld=t>=cupIn&&t<cupDown;
  G.querySelectorAll('.sak-plats').forEach(el=>{if(!cupHeld)el.setAttribute('display','none');});
  G.querySelectorAll('.choklad-anga').forEach(el=>el.setAttribute('opacity',String(0.5+0.15*Math.sin(t*1.3))));
  const h=hand('r');
  VANTE.m.visible=lost;
  if(t<land){const u=e(t,lose,land),end=KVIST.clone();VANTE.m.position.copy(FLY_START.clone().lerp(end,u));VANTE.m.position.y+=Math.sin(Math.PI*u)*0.065;VANTE.m.rotation.z=Math.PI*u;}
  else if(t<handoff){VANTE.m.position.copy(KVIST);VANTE.m.rotation.z=Math.PI;}
  else {VANTE.m.position.copy(KVIST.clone().lerp(h,e(t,handoff,handoff+0.4)));VANTE.m.rotation.z=0.8*(1-e(t,handoff,restored));}
  VANTE.m.rotation.x=0;
  const sn0=m(42)+0.25,sn1=m(43)+0.15,sn2=s(44)+0.55,sn3=sn2+0.8;
  TUSS.m.visible=t>=sn0&&t<sn3+0.5;const nose=fig2varld([512,425]);
  if(t<sn1){const u=e(t,sn0,sn1);TUSS.m.position.copy(KVIST.clone().lerp(nose,u));}
  else if(t<sn2)TUSS.m.position.copy(nose);
  else {const u=e(t,sn2,sn3);TUSS.m.position.copy(nose);TUSS.m.position.x+=u*0.12;TUSS.m.position.y=lerp(nose.y,SIDA,u);}
  FLAKES.forEach(({f,x,z,fas})=>{const u=((t+fas)%10)/10;f.visible=t>OPPNA+1.2&&t<STANG;f.position.set(x+0.02*Math.sin(t*0.3+fas),SIDA+(1-u)*0.95,z);f.material.opacity=0.7*Math.min(1,u*12,(1-u)*12);});
  STEAM.forEach((st,i)=>{st.visible=t>=m(55)&&t<cupIn;st.position.set(-0.28+(i-0.5)*0.018,SIDA+0.16+0.075,0.395);st.material.opacity=0.45+0.12*Math.sin(t*1.4+i);});
  await drawBird(t);await FIG.textur(t);
  DOF.fokus(KAM.aktiv(t));scen.updateMatrixWorld(true);
  let ov=KR.rita(t);if(t>=m(27)&&t<m(27)+1.1)ov+=KR.glimt(t,m(27),KVIST,45,3);
  $('ov').innerHTML=ov;DOF.komp.render();
  const sulor=[];
  if(sitter&&t<STANG)for(const {n,sula,x} of STOVLAR){
    const el=G.querySelector('.stovel-'+n),mt=DOMMatrix.fromMatrix(G.getCTM()).inverse().multiply(DOMMatrix.fromMatrix(el.getCTM())),q=mt.transformPoint(new DOMPoint(...sula)),foot=fig2varld([q.x,q.y]);
    PULKA.m.updateMatrixWorld(true);const local=PULKA.m.worldToLocal(foot.clone());sulor.push({fot:n,fel:local.y-U.SITS.y-0.001,sidfel:local.x-U.SITS.x-x});
  }
  window.KONTAKT={t,rad:rad(t).id,fot:kanin.position.toArray(),pulka:pp.toArray(),tass:h.toArray(),kvist:KVIST.toArray(),avstand:h.distanceTo(KVIST),sulor,
    uttryck:{ogon:f.ogonS,mun:f.mun,bryn:f.bryn,kawaii:f.kawaii,glad:f.glad}};
}

satt(PARM[1]);scen.updateMatrixWorld(true);
const KAM=kamera(cam,VY,{blur:n=>['vante','fika','mat'].includes(n)?0.005:0.002}),{glid}=KAM;
let prev='';for(const r of RAD){if(r.id==='01'){KAM.oppning(r.s,s(3)+1.0,'in');prev='in';continue;}
  if(+r.id<=3)continue;if(r.id==='slut'){KAM.slutet(r.s,insida);continue;}
  const name=r.st.vy;if(name===prev)continue;glid(r.s,0.85,name);prev=name;}
const VOL=f=>/kanin/.test(f)?1.2:/fagel-pip/.test(f)?0.65:/glitter/.test(f)?0.55:0.7;
kanin.position.copy(bodyPos(lose-0.001));kanin.rotation.z=backeLutning(pulkaPos(lose).x);L.rita(G,...pose(lose-0.001));const FLY_START=hand('r').clone();
window.PROV={ride:[rideA,rideB],vante:[lose,land],pall:[s(38),s(42)],fika:[s(60),s(63)],fagelmat:[s(66),s(68)],anslag:[rideA-0.85,rideA],uttryck:FACE_CUES.map(([t,namn])=>({t,namn})),status:'Runda 2 – tempo och skådespeleri'};
window.RIDE_SAMPLE=t=>pulkaPos(t).toArray();
starta(RD,KAM.plan(DURATION),bildruta,{rost:ROSTMAPP,vol:VOL,matta:MATTA,RIT:KR.RIT});
