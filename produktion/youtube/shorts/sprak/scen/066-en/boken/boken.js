// Första rörelseprovet till Sannas färdiga manus. En ren, sökbar tidslinje i den riktiga pop-up-boken.
import * as THREE from 'three';
import { SIDA, duk, tex } from '/produktion/three-rum/popupbok/bok-parm.js';
import { $, v3, rader, scenen, kontur, vik, stall, PARM, SLUTET, fallning, figurKort, vink, kritan, ljuset, djupskarpa, kamera,
  starta, renaOgon, mjuk, bump, lerp, dataUrl, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { FH, PLATS, KVIST, SRC, PALLX, PALLZ, PALLSTEG, MUGGH, backeY, byggUppslaget } from '/avsnitt/066-kaninen-och-vanten-i-boken/storyboard/uppslaget.js';
import { pulkaLage, BUMP_X } from '/avsnitt/066-kaninen-och-vanten-i-boken/kod/pulkabacke.js';

const RD=rader(await import('/avsnitt/066-kaninen-och-vanten-i-boken/storyboard/rader.mjs')), {RAD,S,LN,MAL,SVAR,DURATION,rad,ROSTMAPP,MATTA,ORDTID,DE}=RD;
const SC=scenen(), {scen,cam}=SC, U=await byggUppslaget(scen);
const {satt,insida,BAK,MOLN,TRAD,RAMP,PULKA,PALL,MUGG,VANTE,MAT,DRAW,VY}=U;
const key=n=>String(n).padStart(2,'0'), s=n=>S(key(n)), tyst=n=>!RAD.find(r=>r.id===key(n)).malin.length;
// De tysta raderna har ingen replik: rörelsen räknas från radens början.
const m=n=>tyst(n)?s(n)+0.25:MAL(key(n),n), sv=n=>tyst(n)?s(n)+0.25:SVAR(key(n),n);
const ease5=u=>(u=Math.max(0,Math.min(1,u)),u*u*u*(u*(u*6-15)+10));
const e=(t,a,b)=>ease5((t-a)/(b-a)),gate=(t,a,b)=>bump(a,b,t,0.28);
// Hej då (Sanna 2/12): saken studsar och glimtar på sitt ord. Ordets start i röstfilen (72 fågeln, 73 trädet, 75 pulkan).
const ORD=ORDTID,ord=n=>m(n)+ORD[n];   // sv och en i rader.mjs ORDTID
const L=await v2rigg('kaninen-kanel'), FOT=L.FOTTER||947, G=L.figur(512,FOT,1,$('figurer'));
const A=L.ARMROR, E=FH/(FOT-31);
// Kaninens egna baktassar vilar på sitsen; benen ligger bakom magen.
const SITT_BEN={benFram:0,ben:[0,0],benY:[-28,-28],benS:[-0.12,-0.12]};
const FOTANKARE=[{n:'l',sula:[330,950],x:-0.060},{n:'r',sula:[701,941],x:0.060}];

// Pannband och rosa vantar. Kaninens låsta kropp och lemmar används utan kläder.
for(const img of [...G.querySelectorAll('image.arm-l,image.arm-l2,image.arm-r,image.arm-r2')]){
  const cl=img.getAttribute('class'), n=cl.includes('arm-l')?'l':'r', group=document.createElementNS('http://www.w3.org/2000/svg','g');
  group.setAttribute('class',cl); img.setAttribute('class','vante-armbild'); img.replaceWith(group);group.appendChild(img);
  const src=`/assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-${n==='r'?1:2}.png`;
  group.insertAdjacentHTML('beforeend',`<image class="vante-${n}" href="${src}" width="448" height="685" transform="translate(${L.HAND[n][0]} ${L.HAND[n][1]}) rotate(${n==='r'?135:-135}) scale(.26) translate(-224 -500)"/>`);
  // Vanten som tassen håller i (efter kvisten): bakom tassen, så att tassen ligger på muddens kant.
  if(n==='r')group.insertAdjacentHTML('afterbegin',`<image class="vante-hall-r" href="${src}" width="448" height="685" display="none"/>`);
}
const VANTBILD=[...G.querySelectorAll('image.vante-l,image.vante-r')].map(el=>({el,t:el.getAttribute('transform')}));
const KL='/avsnitt/039-kaninen-aker-pulka/klader-lager/';
G.querySelector('.mage').insertAdjacentHTML('afterend',`<image href="${KL}pannband.png" width="1024" height="1024"/>`);
// Muggen i tassarna är samma bild som muggkortet (samma beskärning och storlek), ritad i riggen mellan magen och vantarna.
// Båda vantarna läggs mot muggens sidor; muggen glider mellan dem från kortet och tillbaka ner i snön.
const KOPPBILD=U.MUGG.m.material.map.image, KOPP={w:KOPPBILD.width,h:KOPPBILD.height,mitt:[284,345],kropp:66,sida:41,href:KOPPBILD.toDataURL()};
const KROPP=G.querySelector(':scope > g');
{const klapp=[...KROPP.querySelectorAll(':scope > .arm-l')].find(g=>/klapp/.test(g.querySelector('.vante-armbild')?.getAttribute('href')||''))||KROPP.querySelector(':scope > .arm-l');
  const arm=n=>[...KROPP.querySelectorAll(':scope > .arm-'+n+' .vante-armbild')].map(i=>i.getAttribute('href')).find(h=>h.endsWith(`arm-${n}.png`));
  for(const n of ['l','r']){const [x0,y0,x1,y1]=n==='l'?[297,516,243,562]:[713,516,767,562];
    $('defs').insertAdjacentHTML('beforeend',`<linearGradient id="fikag-${n}" gradientUnits="userSpaceOnUse" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"><stop offset="0" stop-color="#000"/><stop offset="0.45" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="fikam-${n}" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="url(#fikag-${n})"/></mask>`);
    klapp.insertAdjacentHTML('beforebegin',`<g class="fika-arm fika-${n}" display="none"><image href="${arm(n)}" width="1024" height="1024" mask="url(#fikam-${n})"/></g>`);}
  KROPP.querySelector('.fika-arm').insertAdjacentHTML('beforebegin',`<g class="kopp-rigg" display="none"><image href="${KOPP.href}" width="${KOPP.w}" height="${KOPP.h}"/><g class="choklad-anga" fill="none" stroke="#EDF3F8" stroke-width="14" stroke-linecap="round"><path d="M210 -10 Q174 -50 212 -90 Q245 -126 211 -162"/><path d="M350 -20 Q387 -60 351 -102 Q320 -137 349 -178"/></g></g>`);}
const FIG=await figurKort(scen,cam,L,G,{fot:FOT,topp:31,hojd:FH}), {m:kanin,BL,nick}=FIG;
const fig2varld=([x,y])=>{kanin.updateMatrixWorld(true);return kanin.localToWorld(v3((x-512)*E,(FOT-y)*E,0.01));};
L.rita(G,L.NEUTRAL,L.POSE0);
ljuset(scen,{himmel:['#F4F8FF','#C8D2DC',2.3],sol:['#FFF6EA',2.0],hojd:4.4});   // som 064
cam.near=0.25;cam.updateProjectionMatrix();   // bättre djupprecision: marken och stigen flimrar inte
const DOF=djupskarpa(SC), OPPNA=s(3), STANG=S('slut');
const FALL=fallning(satt,OPPNA,STANG,{ner:SLUTET.ner,parm:SLUTET.parm,slag:true});
const FAST=FALL.upp([...BAK,TRAD,...U.VINTERKORT]);
FALL.ner([...FAST,PULKA,PALL,MUGG,MAT,VANTE,...U.VANTPAR,FIG]); FIG.upp=s(5)-0.3;
// Kritan ritar fyra saker; alla använder den delade ritmotorn och sina verkliga konturer.
const KR=kritan(cam), DRAWS=[['pulka',10,11],['pall',34,35],['mugg',53,54],['mat',66,67]];
for(const [name,a,b] of DRAWS){const D=DRAW[name],f0=m(b)-0.12,rit0=s(a)+0.55,rit1=f0-(name==='mat'?0.7:3.1);
  D.fyll=[f0,f0+0.65]; D.upp=f0+0.58;
  // muggens väntplats till höger, fri från ansiktet
  KR.teckning(name,D.src,D.drag||await kontur(D.json),D.r,D.k.m,
    {in:[s(a),s(a)+0.4],rit:[rit0,rit1],vanta:[rit1+0.1,f0],ut:[f0+0.7,f0+1.4]},D.fyll,name==='mugg'?[200,-40]:[-220,-50]);
}

// Fågelns kropp, näbb, öga och vinge är samma små pappersdjur som i 043/064.
const birdHref=await dataUrl('/assets/rekvisita/smafaglar/cut/fagel-kropp-gul-kod.png');
const birdCanvas=duk(440,420),birdCtx=birdCanvas.getContext('2d'),birdT=tex(birdCanvas);
const BIRD=U.kort(birdT,0.135,0,0,{flik:false});
BIRD.upp=OPPNA+1.0;BIRD.ner=STANG+0.48;const birdImg=new Image();
const birdStart=U.fagelFot(1), birdEnd=v3(0.30,SIDA+0.003,0.405);
const birdPips=[m(23)-0.35,m(24)+0.3,m(64)-0.2,ord(72),sv(25),s(4)+4.05,s(67)+3.5];
// Fågeln flyger in och sätter sig i trädet (rad 4) och ner till fröna (rad 67): avstamp, båge med vingslag, bromsar med kroppen uppåt,
// sjunker ihop när den landar. På grenen små skutt, på marken hackar den, skuttar och tittar upp mot kaninen.
const FL=[[s(4)+0.4,s(4)+2.8,v3(1.75,SIDA+1.02,0.45),birdStart,0.04],[s(67)+0.9,s(67)+3.3,birdStart,birdEnd,0.10]];
function fagelLage(t){
  const o={p:birdStart.clone(),v:0,sy:1,fly:0,pick:0};
  for(const [a,b,f,g,arc] of FL){if(t<a)break;const u=Math.min(1,(t-a)/(b-a)),q=ease5(Math.pow(u,0.86));
    o.p=f.clone().lerp(g,q);o.p.y+=arc*Math.sin(Math.PI*u)**1.2;o.fly=e(t,a-0.15,a+0.15)*(1-e(t,b-0.12,b+0.08));
    o.p.y+=0.011*Math.sin(t*2*Math.PI*4)*o.fly*Math.sin(Math.PI*u);
    o.v=0.22*Math.sin(Math.PI*Math.min(1,u/0.7))*o.fly-0.34*gate(t,b-0.55,b+0.05);
    const l=t-b;if(l>0&&l<0.7){o.sy=1-0.16*Math.exp(-6*l)*Math.cos(l*16);o.p.y+=0.016*Math.max(0,Math.sin(Math.PI*(l-0.25)/0.3))*(l>0.25&&l<0.55);}}
  const A0=FL[0][1]+0.8,A1=FL[1][0]-0.15,B0=FL[1][1]+0.6,B1=STANG;
  if(t>FL[1][0]-0.35&&t<FL[1][0])o.sy=1-0.14*Math.sin(Math.PI*(t-FL[1][0]+0.35)/0.35);   // laddar före avstampet
  if(t>A0&&t<A1){const w=(t-A0)%3.4,h=w<0.32?Math.sin(Math.PI*w/0.32):0;o.p.y+=0.012*h;o.sy=1-(w>=0.32&&w<0.5?0.08*Math.sin(Math.PI*(w-0.32)/0.18):0);o.v=0.07*Math.sin((t-A0)*1.7);}
  if(t>B0&&t<B1){const w=(t-B0)%3.0,hopp=(x,d=0.3)=>w>x&&w<x+d?Math.sin(Math.PI*(w-x)/d):0,st=(x,d=0.3)=>ease5((w-x)/d);
    o.p.x+=0.022*(st(1.0)-st(2.5));o.p.y+=0.016*(hopp(1.0)+hopp(2.5));
    o.pick=Math.max(hopp(0.1,0.34),hopp(0.52,0.34),hopp(1.5,0.34));o.v=0.52*o.pick;o.sy=1-0.05*(hopp(1.3,0.16)+hopp(2.8,0.16));
    if(t>s(72)+0.3){o.pick=0;o.v=-0.06+0.03*Math.sin(t*2);o.p.copy(birdEnd);}}   // tittar upp vid hejdået
  for(const p of birdPips){const h=gate(t,p,p+0.42);if(o.fly<0.05){o.p.y+=0.008*h;o.v-=0.10*h;}}
  {const u=(t-ord(72))/0.45;if(u>0&&u<1)o.p.y+=0.022*Math.sin(Math.PI*u);}   // skuttar på "fågeln"
  return o;}
async function drawBird(t){const o=fagelLage(t),pulse=birdPips.reduce((a,p)=>Math.max(a,gate(t,p,p+0.6)),0);
  const blink=bump(0.0,0.14,(t+1.7)%4.6,0.06),open=Math.max(o.pick*0.6,pulse);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-150 -330 1100 1050" width="440" height="420"><g transform="translate(800 0) scale(-1 1)">${window.fagelSvg('gul',{t,flax:o.fly,oppen:open,blink,href:birdHref})}</g></svg>`;
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));birdImg.src=url;await birdImg.decode();URL.revokeObjectURL(url);
  birdCtx.clearRect(0,0,440,420);birdCtx.drawImage(birdImg,0,0);birdT.needsUpdate=true;
  BIRD.m.position.copy(o.p);BIRD.m.rotation.z=o.v;vik(BIRD,FALL.e(BIRD,t));
  // vik() hanterar fällningen; behåll fågelns verkliga gren-/markhöjd.
  BIRD.m.position.y=o.p.y;BIRD.m.scale.set(2-o.sy,o.sy,1); BIRD.m.visible=t>FL[0][0];
}

// Glesa flingor, med fasta frön och ytor som tar emot dem. Inga slumpanrop i bildrutan.
const snowGeo=new THREE.SphereGeometry(0.0032,6,4),snowMat=new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true,opacity:0.8});
const FLAKES=Array.from({length:12},(_,i)=>{const f=new THREE.Mesh(snowGeo,snowMat.clone());scen.add(f);return {f,x:-1.25+(i*0.317)%2.5,z:-0.32+(i*0.179)%1.02,fas:(i*0.931)%10};});
const TUSS=U.kort(await (await import('/produktion/three-rum/popupbok/uppslag.js')).lad('/assets/rekvisita/snotuss/cut/snotuss.png'),0.031,0,0,{flik:false});
// Små snöbitar som yr när snön släpper, landar på nosen och skakas av.
const BITAR=Array.from({length:14},()=>{const f=new THREE.Mesh(new THREE.SphereGeometry(0.0048,8,6),new THREE.MeshBasicMaterial({color:'#FFFFFF',transparent:true}));f.visible=false;scen.add(f);return f;});
function yr(t,t0,o,n,r,upp,fall=0.9){if(t<t0||t>t0+0.9)return;const u=t-t0;for(let i=0;i<n;i++){const f=BITAR[i],a=i*2.4+0.6,q=1-Math.exp(-3.2*u),d=r*(0.55+0.45*((i*0.37)%1));
  f.visible=true;f.position.set(o.x+Math.cos(a)*d*q,o.y+upp*(0.5+0.5*Math.sin(a))*q-fall*0.5*u*u,o.z+0.012);f.scale.setScalar(0.6+0.5*((i*0.61)%1));f.material.opacity=1-u/0.9;}}
TUSS.m.material.color.set('#E8F1FA');   // lite blå, så att snön syns mot den ljusa himlen
const STEAM=Array.from({length:2},(_,i)=>{const points=Array.from({length:19},(_,j)=>v3(Math.sin(j/18*8+i)*0.004, j/18*0.055,0));
  const f=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:'#E5EDF5',transparent:true,opacity:0.65}));scen.add(f);return f;});

// Fartkurvan: långsamt avstamp, tydlig acceleration, snabb åksida och mjuk inbromsning.
const RIDE_KEYS=[[0,0,0],[0.22,0.05,0.5],[0.68,0.73,1.8],[1,1,0]];
function rideProgress(u){u=Math.max(0,Math.min(1,u));let j=1;while(j<RIDE_KEYS.length-1&&u>RIDE_KEYS[j][0])j++;
  const [a,p0,v0]=RIDE_KEYS[j-1],[b,p1,v1]=RIDE_KEYS[j],d=b-a,x=(u-a)/d;
  return (2*x**3-3*x*x+1)*p0+(x**3-2*x*x+x)*d*v0+(-2*x**3+3*x*x)*p1+(x**3-x*x)*d*v1;}
function invRide(v){let a=0,b=1;for(let i=0;i<26;i++){const c=(a+b)/2;if(rideProgress(c)<v)a=c;else b=c;}return(a+b)/2;}
const rideA=ord(16),rideB=rideA+4.6,lose=rideA+4.6*invRide((BUMP_X+1.06)/0.98),land=lose+1.0;
const sitFika=s(51)+3.2;
// Bulan: pulkan studsar, är i luften 0,42 s och landar mjukt (Sanna 30/11 "a little bump on end of hill to make vante fly off").
const HOPP=0.42,hoppU=t=>(t-lose)/HOPP,hoppK=t=>{const u=hoppU(t);return u>0&&u<1?u:0;};
// Vanten: tassen sträcks till muddens mitt på kvisten, griper, drar loss den (kvisten släpper snön), håller den hängande
// bakom tassen, går ner från pallen och trär på den: vanten vänds ut förbi tassen och glider på.
const VT={reach0:s(40)+0.05,grip:s(40)+0.85,pull0:s(41)+0.5,pull1:s(41)+1.3,on0:s(45)+2.3},HOLDH=15;
VT.onA=VT.on0+0.4;VT.onB=VT.onA+0.3;VT.on1=VT.onB+0.4;
const restored=VT.on1;
// Snön från den höga grenen: trädet skakar när vanten släpper, snön glider ut till grenens spets, faller och landar på nosen.
const SNO={glid:s(43)-1.5,fall:s(43)-0.62,traff:s(43)+0.02,skak:s(44)+0.55};
const TRX=0.754,TRH=0.78,SNO_A=v3(TRX+(225-400)*TRH/1000,SIDA+(1000-305)*TRH/1000,0.13),SNO_B=v3(TRX+(168-400)*TRH/1000,SIDA+(1000-292)*TRH/1000,0.13);
const tradSkak=t=>{const a=t-VT.pull0-0.45;return (a>0?0.016*Math.exp(-1.5*a)*Math.sin(a*15):0)+0.006*Math.sin(t*16)*gate(t,SNO.glid-0.2,SNO.fall)+0.010*Math.sin((t-ord(73))*5)*gate(t,ord(73)-0.1,ord(73)+1.6);};
// Muggen ritas stående på pulkan framför kaninen och flyttar sig aldrig själv: armarna kommer fram, vantarna öppnar sig
// på var sin sida, sluter sig om muggens sidor och lyfter den. På rad 67 sänker tassarna den till samma plats, släpper och går tillbaka.
// Vantarna går direkt från kroppens kant till muggens sidor (och tillbaka), aldrig bakom muggen.
const MUGGLUFT=v3(0.16,SIDA+0.17,0.40),MUGGFLYG=[m(54)+0.75,m(54)+1.95];   // ritas bredvid kaninen och flyger ner till sätet, som pulkan
const KT={in0:s(57)+0.1,g0:s(57)+0.9,rel0:s(68)-1.4};
KT.g1=KT.g0+0.25;KT.close=KT.g1+0.3;KT.ut0=KT.rel0+0.3;KT.out0=KT.ut0+0.1;KT.back=KT.out0+0.8;
KT.r0=KT.in0;KT.r1=KT.back;   // muggen ligger i riggen hela tiden tassarna är framme, så att vantarna aldrig byter sida om den
// Vantarna av när muggen har landat på sätet (Sanna 30/11 "later when mug appear"): tassarna sänks, skakar av sig en vante i taget och den faller ner på pulkans säte.
const AV0=MUGGFLYG[1]+0.1,AV={ner:AV0,a:[AV0+0.5,AV0+0.95],fall:0.5,upp:AV0+1.7};
const ARMVILA=-58;   // sittande med bara tassar: armarna ner längs sidorna
const STEG1=[PALLX+PALLSTEG[0][0],SIDA+PALLSTEG[0][1],PALLZ+0.03],STEG2=[PALLX+PALLSTEG[1][0],SIDA+PALLSTEG[1][1],PALLZ+0.03];
const UNDER=[0.36,SIDA,PALLZ+0.03],VID_PALL=[0.03,SIDA,PALLZ+0.03],NERE=[0.14,SIDA,0.37],FRAMFOR=[-0.10,SIDA,0.395];
// Ansats: två gungningar på "Klara, färdiga", ett tag bakåt, sedan i väg.
const GUNG=t=>{const u=(t-rideA+2.0)/0.6;return u>0&&u<2?Math.sin(2*Math.PI*u)*Math.sin(Math.PI*u/2)**0.5*0.016:0;};
function pulkaPos(t){const q=rideProgress((t-rideA)/(rideB-rideA)),pull=e(t,rideA-0.75,rideA-0.25)*(1-e(t,rideA-0.18,rideA+0.55)),gung=GUNG(t);
  const x=lerp(-1.06,-0.08,q)-0.050*pull+gung;return v3(x,SIDA+pulkaLage(x).y+0.045*Math.sin(Math.PI*hoppK(t)),0.35);}
const pulkaV=t=>pulkaLage(pulkaPos(t).x).v+0.13*Math.sin(2*Math.PI*hoppK(t));
// Pulkan ritas vågrätt i luften och flyger sedan i en båge ner till krönet, där den landar i backens vinkel (Sanna 30/11).
const LUFT=v3(-0.92,SIDA+0.60,0.38),FLYG=[s(12)+0.15,s(12)+1.75];
function pulkaLuft(t){if(t>=FLYG[1])return null;const u=e(t,...FLYG),mal=pulkaPos(0),p=LUFT.clone().lerp(mal,u);
  p.y+=0.11*Math.sin(Math.PI*Math.min(1,u))+0.006*Math.sin(t*2.2)*(1-u);return {p,v:u*pulkaLage(mal.x).v-0.10*Math.sin(Math.PI*u),sk:lerp(1.3,1,u)};}
function sittPunkt(t){const p=pulkaPos(t),a=t<rideB?pulkaV(t):0,x=U.SITS.x,y=U.SITS.y-71*E;return v3(p.x+x*Math.cos(a)-y*Math.sin(a),p.y+x*Math.sin(a)+y*Math.cos(a),p.z+0.015);}
const SEAT_START=sittPunkt(0).toArray(),SEAT_END=sittPunkt(rideB+1).toArray();
// Kontinuerlig gång och trappsteg i världsenheter. Fötterna landar på de målade stegytorna.
const STAR=[-1.42,SIDA+backeY(-1.42),0.37],AVSTIGEN=[0.24,SIDA,0.385];   // väntar bakom pulkan, kliver av framför den
const paths=[
  [s(14),s(14)+1.0,STAR,SEAT_START,0.10],
  [s(19)-0.1,s(19)+0.95,SEAT_END,AVSTIGEN,0.075],
  [s(28),s(29)-0.1,AVSTIGEN,UNDER,true],
  // Kaninen kliver åt sidan innan kritan ritar pallen under kvisten, så att pallen inte ritas genom benen.
  [s(32)+0.3,s(32)+1.9,UNDER,VID_PALL,true],
  [s(38),s(38)+1.2,VID_PALL,STEG1,'hopp'],
  [s(39),s(39)+1.2,STEG1,STEG2,'hopp'],
  [s(45),s(45)+1.0,STEG2,STEG1,'hopp'],
  [s(45)+1.2,s(45)+2.2,STEG1,NERE,'hopp'],
  [s(51),s(51)+2.1,NERE,FRAMFOR,true],
  [s(51)+2.25,sitFika,FRAMFOR,SEAT_END,0.05],
];
// Upp på kullen i fyra skutt: samlar sig, hoppar i en båge, sjunker ihop när den landar.
const KULLE=[-1.84,-1.73,-1.62,-1.52,-1.42],KH0=s(5)+0.35,KHD=0.6,kullHopp=t=>{const u=(t-KH0)/KHD,i=Math.max(0,Math.min(3,Math.floor(u))),w=Math.max(0,Math.min(1,u-i));return {i,w,j:Math.max(0,Math.min(1,(w-0.2)/0.6))};};
function kullPos(t){const {i,j}=kullHopp(t),x=lerp(KULLE[i],KULLE[i+1],j);return v3(x,SIDA+lerp(backeY(KULLE[i]),backeY(KULLE[i+1]),ease5(j))+0.075*Math.sin(Math.PI*j),0.37);}
// Provar att hoppa efter vanten två gånger efter "Når du?".
const FORSOK=[s(30)+LN(30)+0.40,s(30)+LN(30)+1.10];
function bodyPos(t){if(t>=rideA&&t<s(19)-0.1)return sittPunkt(t);
  let p=kullPos(t);for(const [a,b,f,g,walk] of paths){if(t<a)break;const u=e(t,a,b);p=v3(...f).lerp(v3(...g),u);
    if(a===s(28))p.z=lerp(f[2],g[2],e(u,0.45,1));   // förbi pulkans ände först, sedan in mot trädet
    // Hopp upp: höjden först, sedan sidled. Hopp ner: sidled först. Fötterna går fria från stegets kant.
    if(walk==='hopp'){const upp=g[1]>f[1],uy=upp?e(t,a,a+(b-a)*0.6):e(t,a+(b-a)*0.45,b),ux=upp?e(t,a+(b-a)*0.3,b):e(t,a,a+(b-a)*0.65);
      p.set(lerp(f[0],g[0],ux),lerp(f[1],g[1],uy)+Math.sin(Math.PI*u)*0.03,lerp(f[2],g[2],ux));}
    // På och av pulkan: ett riktigt hopp över kanten (walk = hopphöjden). Upp först, sedan sidled, sist rakt ner på sitsen/snön.
    else if(walk!==true){const w=(t-a)/(b-a),ux=ease5((w-0.22)/0.64),uy=Math.max(0,Math.min(1,w));
      p.set(lerp(f[0],g[0],ux),lerp(f[1],g[1],ease5((w-0.25)/0.65))+walk*Math.sin(Math.PI*uy)**0.8,lerp(f[2],g[2],ux));}}
  for(const a of FORSOK){const u=(t-a)/0.5;if(u>0&&u<1)p.y+=0.065*Math.sin(Math.PI*u);}return p;}
// Sammanhängande skådespeleri: uttrycken hålls över replikerna och byts på händelsen.
const FACE_CUES=[
 [s(5),'glad'],[m(6),'nyfiken'],[m(7),'ivrig'],[m(8),'tanker'],[s(10),'kawaii'],[m(11),'ivrig'],[m(13),'kawaii'],
 [s(14),'nyfiken'],[s(15)+0.9,'nyfiken'],[rideA-0.8,'tanker'],[rideA+0.15,'ivrig'],[lose-0.10,'forvanad'],[land+0.05,'tanker'],
 [m(20),'ledsen'],[m(22),'nyfiken'],[m(23)-0.15,'forvanad'],[m(24),'kawaii'],[m(25),'glad'],[m(26),'nyfiken'],[m(27),'ivrig'],
 [s(29),'tanker'],[m(31),'ledsen'],[m(32),'tanker'],[m(33),'kawaii'],[s(34),'nyfiken'],[m(35),'ivrig'],[m(37),'kawaii'],
 [s(38),'nyfiken'],[m(40),'ivrig'],[m(41),'nyfiken'],[m(42),'forvanad'],[SNO.traff+0.45,'forvanad'],[m(43)+0.9,'fnissig'],[s(45),'kawaii'],[m(46),'ivrig'],[m(48),'glad'],
 [sv(8)-0.1,'ledsen'],[s(9)+0.15,'nyfiken'],[sv(21)-0.1,'ledsen'],[s(22)-0.2,'tanker'],[sv(27)-0.1,'kawaii'],[sv(48)-0.1,'fnissig'],
 [sv(62)-0.1,'kawaii'],
 [m(49),'nyfiken'],[m(50),'glad'],[s(53),'nyfiken'],[m(54),'kawaii'],[m(56),'ivrig'],[m(58),'kawaii'],[m(59),'glad'],
 [m(62),'glad'],[m(64),'nyfiken'],[m(66),'kawaii'],[m(67),'ivrig'],[m(68),'glad'],[m(69),'nyfiken'],[sv(69)-0.1,'glad'],[m(74),'kawaii'],[m(76),'ivrig']
].sort((a,b)=>a[0]-b[0]);
function faceAt(t){const i=Math.max(0,FACE_CUES.findLastIndex(c=>c[0]<=t)),[a,name]=FACE_CUES[i],previous=FACE_CUES[Math.max(0,i-1)][1];
  const open=name=>{const f=L.blanda('neutral',name,1);f.glad=[0,0];if(name==='ledsen'){f.oron=[14,14];f.le=-0.2;f.lock=[0.03,0.03];}return f;};
  let f=L.blanda(open(previous),open(name),e(t,a,a+0.28));
  if(name==='fnissig'){f.mun=[14,12,1,456];f.glad=[0,0];}
  return f;}
const JIPPI=[11,35,48,50],jippi=(t,i)=>{const u=(t-sv(i)-0.1)/0.46;return u<=0||u>=2?0:Math.sin(Math.PI*(u%1))*(u<1?1:0.7);};
function rawPose(t){const n=+rad(t).id||76;let f=faceAt(t),p={...L.POSE0,armar:[-25,-25],fram:[0,0]};
  for(const [a,b,x,y,walk] of paths)if(walk===true&&t>a&&t<b){const dist=Math.abs(y[0]-x[0]),u=e(t,a,b),phase=u*dist/0.055;
    const fp=L.steg(phase,Math.min(1,gate(t,a,b)*1.4),Math.sign(y[0]-x[0]));f=L.blanda(fp[0],faceAt(t),0.95);p=fp[1];}
  const sitting=(t>s(14)&&t<s(19))||t>sitFika;
  if(sitting){const k=t<s(19)?e(t,s(14),s(14)+1.0):e(t,sitFika-0.6,sitFika);p=L.blandaPose(p,{...p,...L.POSER.sitter,...SITT_BEN},k);}
  if(n>=19&&n<=23){p.rikt=0.3;f.titt=[16,4];}
  if(n>=24&&n<=28){f={...f,titt:[18,-10]};p.rikt=0.35;}
  if(n>=29&&n<=32){const k=gate(t,s(29),s(32)+0.2);[f,p]=A.satt(f,p,1,48,k);p.strack=(p.strack||0)+0.03*k*Math.abs(Math.sin((t-s(29))*2.2));f={...f,titt:[16,-10]};}
  if(n>=34&&n<=37)p.rikt=-0.2;
  // Tå-höjning när tassen sträcks mot vanten; själva armen läggs på i bildrutan (armHoger) mot muddens uppmätta plats.
  {const ta=gate(t,VT.reach0,VT.pull0+0.5);if(ta>0){p.strack=(p.strack||0)+0.025*ta;f={...f,titt:[16,-10]};}}
  {const k=gate(t,AV.ner,AV.upp+0.3);if(k>0){for(const i of [0,1])[f,p]=A.satt(f,p,i,-38+5*Math.sin((t-AV.a[i])*26)*gate(t,AV.a[i]-0.28,AV.a[i]+0.05),k);f={...f,titt:[t<AV.a[0]+0.35?-14:14,14]};}}
  {const k=e(t,AV.upp,AV.upp+0.4);if(k>0)for(const i of [0,1])[f,p]=A.satt(f,p,i,ARMVILA,k);}
  if([13,14,37,49,58,69].includes(n))[f,p]=nick(f,p,t-sv(n));   // 69: svarar ja och nickar
  if(n===5)[f,p]=vink(f,p,t-KH0-4*KHD-0.1,2.0);
  if(n===17||n===76)[f,p]=vink(f,p,t-m(n),LN(n)+0.7,n===76);
  if(n===25)[f,p]=vink(f,p,t-m(25)-0.2,1.9);
  // vinkar till fågeln, trädet och kritan med vänster arm (sittande)
  for(const i of [72,73,74]){const k=gate(t,m(i)+0.1,m(i)+(i===74?2.5:1.5));if(k>0)[f,p]=A.satt(f,p,0,34+15*Math.sin((t-m(i))*8.2),k);}
  if(n===47){const u=gate(t,m(47),ord(47)-0.1),v=gate(t,ord(47),ord(47)+1.1);[f,p]=A.satt(f,p,0,25,u);[f,p]=A.satt(f,p,1,25,v);}
    if(n===60)f={...f,mun:[6,7,0,468],streck:0,titt:[-4,10]};
    if(n===61)f=L.ataDel('dricka',t-s(61),5.2)[0];
  if(n===64||n===65||n===67)f={...f,titt:[16,-8]};
  // Skutten upp på kullen.
  if(t<KH0+4*KHD+0.2&&t>KH0){const {w,j}=kullHopp(t),ned=(w<0.2?Math.sin(Math.PI*w/0.2):0)+(w>0.78?Math.sin(Math.PI*(w-0.78)/0.22):0),luft=Math.sin(Math.PI*j);
    p.strack=(p.strack||0)+0.05*luft-0.06*ned;p.bred=(p.bred||0)-0.015*luft+0.03*ned;p.luta=(p.luta||0)+3*luft;p.oron=[12*luft-8*ned,12*luft-8*ned];
    for(const a of [0,1])[f,p]=A.satt(f,p,a,10+24*luft,Math.max(luft,0.4));f={...f,titt:[12,-4]};}
  // Försöker nå: samlar sig, hoppar med tassen uppe.
  for(const a of FORSOK){const lad=gate(t,a-0.28,a+0.05),u=(t-a)/0.5,luft=u>0&&u<1?Math.sin(Math.PI*u):0,land=gate(t,a+0.45,a+0.75);
    if(lad+luft+land>0){p.sank=(p.sank||0)+8*lad;p.strack=(p.strack||0)-0.05*lad+0.06*luft-0.045*land;p.bred=(p.bred||0)+0.02*(lad+land);p.oron=[-8*lad+11*luft,-8*lad+11*luft];
      if(luft>0)[f,p]=A.satt(f,p,1,48+16*luft,1);}}
  // Letar runt sig efter vanten: blicken och kroppen åt båda hållen, bakåt mot backen, ner på tassen.
  if(t>s(19)+0.9&&t<s(21)){const K=[[s(19)+1.0,0,0,0],[s(19)+1.5,-0.5,-19,2],[s(19)+2.3,0.5,19,0],[s(19)+3.1,0.35,14,-13],[s(19)+3.8,-0.5,-18,10],[s(20)+0.15,0,0,14],[s(20)+1.5,-0.3,-16,4],[s(20)+2.2,0.3,16,12]];
    let i=K.findLastIndex(k=>k[0]<=t);if(i>=0){const c=K[i],o=K[Math.max(0,i-1)],u=e(t,c[0],c[0]+0.4),q=j=>lerp(o[j],c[j],u);p.rikt=q(1);f={...f,titt:[q(2),q(3)]};p.luta=(p.luta||0)+6*q(1);p.strack=(p.strack||0)+0.025*Math.sin(Math.PI*u);p.oron=[-5*Math.sin(Math.PI*u),-5*Math.sin(Math.PI*u)];}}
  // Blicken följer kritan när den ritar; öronen spetsas och kroppen gungar lite.
  for(const [name,a,b,x,y] of [['pulka',10,11,19,-4],['pall',34,35,19,0],['mugg',53,54,17,2],['mat',66,67,17,9]]){const k=gate(t,s(a)+0.3,m(b)-0.15);
    if(k>0){f={...f,titt:[lerp(f.titt?.[0]||0,x+3*Math.sin(t*2.1),k),lerp(f.titt?.[1]||0,y+4*Math.sin(t*1.7),k)]};p.rikt=lerp(p.rikt||0,0.28,k);p.strack=(p.strack||0)+0.012*k*Math.sin(t*3.1);p.oron=[-5*k,-5*k+2*k*Math.sin(t*2.6)];}}
  // Ivrig: gungar på tå när pulkan nämns; kikar ner för backen innan åkningen.
  {const k=gate(t,m(7)+0.2,s(8)-0.05);if(k>0){const h=Math.abs(Math.sin((t-m(7))*5.2));p.strack=(p.strack||0)+0.035*k*h;p.oron=[-5*k*h,-5*k*h];}}
  {const k=gate(t,m(15)+0.5,s(16)+0.1);if(k>0){f={...f,titt:[lerp(f.titt?.[0]||0,20,k),lerp(f.titt?.[1]||0,11,k)]};p.luta=(p.luta||0)+3.2*k;p.oron=[-6*k,-6*k];p.strack=(p.strack||0)+0.02*k;}}
  // Letar med blicken i trädet (rad 26), och studsar till när vanten syns.
  {const k=gate(t,m(26),s(27));if(k>0)f={...f,titt:[lerp(f.titt?.[0]||0,16+5*Math.sin((t-s(26))*1.9),k),lerp(f.titt?.[1]||0,-8-7*Math.sin((t-s(26))*1.3),k)]};}
  {const k=gate(t,m(27)+0.15,m(27)+0.75);p.strack=(p.strack||0)+0.05*k;if(k>0)p.oron=[-9*k,-9*k];}
  // Snön: tittar upp, ryggar till när den landar, tittar på nosen, skakar av sig.
  {const upp=gate(t,SNO.glid-0.1,SNO.traff+0.05),rygg=gate(t,SNO.traff-0.02,SNO.traff+0.42),nos=gate(t,SNO.traff+0.40,SNO.skak+0.1),sk=gate(t,SNO.skak-0.05,SNO.skak+1.2);
    if(upp>0){f={...f,titt:[lerp(f.titt?.[0]||0,15,upp),lerp(f.titt?.[1]||0,-15,upp)]};p.strack=(p.strack||0)+0.02*upp;p.oron=[-6*upp,-6*upp];}
    if(rygg>0){f={...f,lock:[0.85*rygg,0.85*rygg],bryn:rygg,brynY:[6*rygg,6*rygg]};p.strack=(p.strack||0)-0.06*rygg;p.bred=(p.bred||0)+0.03*rygg;p.luta=(p.luta||0)-4*rygg;p.oron=[20*rygg,20*rygg];}
    if(nos>0&&rygg<0.5)f={...f,titt:[lerp(f.titt?.[0]||0,0,nos),lerp(f.titt?.[1]||0,15,nos)]};
    if(sk>0){const v=Math.sin((t-SNO.skak)*17);p.luta=(p.luta||0)+5.5*sk*v;p.skak=[(p.skak?.[0]||0)+0.7*sk*v,(p.skak?.[1]||0)+0.5*sk*v];p.oron=[14*sk*Math.sin((t-SNO.skak)*17-0.9),-14*sk*Math.sin((t-SNO.skak)*17-0.9)];f={...f,lock:[0.75*sk,0.75*sk],titt:[0,0]};}}
  // Reaktionsslag i pausen efter repliken: glädjehopp, hängande öron, huttrande.
  for(const i of JIPPI){const k=gate(t,sv(i)-0.05,sv(i)+1.25);if(k>0){for(const a of [0,1])[f,p]=A.satt(f,p,a,30,k);const h=jippi(t,i);p.strack=(p.strack||0)+0.05*h-0.03*k*(1-h);p.oron=[-8*h,-8*h];}}
  for(const i of [8,20,31]){const k=gate(t,sv(i)-0.05,sv(i)+1.2);if(k>0){p.strack=(p.strack||0)-0.03*k;p.oron=[(p.oron?.[0]||0)+9*k,(p.oron?.[1]||0)+9*k];if(i!==31)f={...f,titt:[lerp(f.titt?.[0]||0,i===20?18:8,k),lerp(f.titt?.[1]||0,14,k)]};}}
  {const k=gate(t,sv(21)-0.05,sv(21)+1.1);if(k>0){p.luta=(p.luta||0)+1.3*k*Math.sin((t-s(21))*24);p.bred=(p.bred||0)-0.02*k;}}
  {const k=gate(t,sv(62)-0.05,sv(62)+1.5);if(k>0)p.luta=(p.luta||0)+2.2*k*Math.sin((t-sv(62))*4.2);}
  // Blicken går först. Kaninen samlar kroppen bakåt och sjunker lite före avstampet.
  const ladd=gate(t,rideA-0.80,rideA+0.20),fart=gate(t,rideA+0.1,rideB-0.35);
  if(ladd>0){p.sank=(p.sank||0)+18*ladd;p.strack=(p.strack||0)-0.045*ladd;p.bred=(p.bred||0)+0.028*ladd;p.luta=(p.luta||0)-3.8*ladd;p.oron=[6*ladd,6*ladd];f.titt=[20,10];}
  if(fart>0){p.luta=(p.luta||0)+2.1*fart;p.oron=[-7*fart,-5*fart];f.titt=[18,2];}
  const stopp=gate(t,rideB-0.12,rideB+0.55);p.luta=(p.luta||0)-2.5*Math.sin(Math.PI*e(t,rideB-0.12,rideB+0.55))*stopp;
  if(t>rideA-2.1&&t<rideA-0.7){const g=GUNG(t)/0.016;p.luta=(p.luta||0)-4.5*g;p.strack=(p.strack||0)-0.02*Math.abs(g);p.oron=[6*g,6*g];f={...f,titt:[18,8]};}
  {const u=hoppK(t),land=gate(t,lose+HOPP-0.05,lose+HOPP+0.40);p.strack=(p.strack||0)+0.05*Math.sin(Math.PI*u)-0.06*land;p.bred=(p.bred||0)+0.03*land;if(u>0||land>0)p.oron=[12*Math.sin(Math.PI*u)-10*land,12*Math.sin(Math.PI*u)-10*land];}
  const knyck=gate(t,lose-0.38,lose+0.65);if(knyck>0){p.luta=(p.luta||0)+2.4*Math.sin((t-lose)*7)*knyck;f=L.blanda(f,'forvanad',0.6*knyck);}
  // Väntelivet (tyngden, blicken) står still medan tassen griper vanten, så att axeln inte glider under greppet.
  const live=L.vila(f,p,t),still=Math.max(gate(t,VT.reach0-0.3,VT.pull1+0.3),gate(t,AV.ner-0.1,AV.upp+0.2));f=still>0?L.blanda(live[0],f,still):live[0];p=still>0?L.blandaPose(live[1],p,still):live[1];
  if(still>0)f={...f,luta:(f.luta||0)*(1-still)};p.strack=(p.strack||0)+0.006*Math.sin(t*2.4);
  // Liv: kroppen vaggar, ett öra rycker då och då, svansen viftar (inte när tassen griper, åker eller håller muggen).
  {const fri=(1-still)*(1-gate(t,rideA-2.2,s(19)))*(1-gate(t,KT.in0-0.2,KT.back+0.2));
    p.luta=(p.luta||0)+1.1*fri*Math.sin(t*1.15)*Math.cos(t*0.37);p.svans=(p.svans||0)+9*fri*Math.sin(t*5.5)*gate((t+0.8)%5.2,0,1.6);
    const ora=gate(t%3.7,0.4,1.0),i=Math.floor(t/3.7)%2,o=[...(p.oron||[0,0])];o[i]+=9*fri*ora*Math.sin((t%3.7-0.4)*10);p.oron=o;}
  return [f,p];
}
function pose(t){const r=rad(t),u=e(t,r.s,r.s+0.25),now=rawPose(t);if(r.s>0&&u<1){const old=rawPose(r.s-0.001);return [renaOgon(BL,L.blanda(old[0],now[0],u),t),L.blandaPose(old[1],now[1],u)];}return [renaOgon(BL,now[0],t),now[1]];}
function hand(n){const el=[...G.querySelectorAll(':scope > g > .arm-'+n)].find(el=>el.getAttribute('opacity')!=='0');
  const root=G.getCTM(),mt=DOMMatrix.fromMatrix(root).inverse().multiply(DOMMatrix.fromMatrix(el.getCTM()));
  const p=mt.transformPoint(new DOMPoint(...L.HAND[n]));return fig2varld([p.x,p.y]);}


// ---- Kontakt i riggen: allt räknas i kroppsgruppens (KROPP) koordinater, där armarna och muggen ligger ----
const CTM=el=>DOMMatrix.fromMatrix(el.getCTM());
const iP=el=>CTM(KROPP).inverse().multiply(CTM(el));                    // elementets ruta → KROPP
const elM=el=>DOMMatrix.fromMatrix(el.transform.baseVal.consolidate()?.matrix??new DOMMatrix());
const matris=M=>`matrix(${M.a} ${M.b} ${M.c} ${M.d} ${M.e} ${M.f})`;
const lage=(x,y,v,sk,px,py)=>new DOMMatrix().translate(x,y).rotate(v).scale(sk).translate(-px,-py);
const PIV=[224,592];                                                     // muddens mitt i vantbilden
const avlas=M=>{const q=M.transformPoint(new DOMPoint(...PIV));return {x:q.x,y:q.y,v:Math.atan2(M.b,M.a)*180/Math.PI,sk:Math.hypot(M.a,M.b)};};
const blandaLage=(a,b,u)=>{let dv=((b.v-a.v)%360+540)%360-180;return {x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u),v:a.v+dv*u,sk:lerp(a.sk,b.sk,u)};};
const sattLage=(el,g,L0)=>el.setAttribute('transform',matris(iP(g).inverse().multiply(lage(L0.x,L0.y,L0.v,L0.sk,...PIV))));
const armGrupper=n=>[...KROPP.querySelectorAll(':scope > .arm-'+n)];
const synligArm=n=>armGrupper(n).find(g=>g.getAttribute('opacity')!=='0')||armGrupper(n)[0];
const iKROPP=([x,y])=>CTM(KROPP).inverse().multiply(CTM(G)).transformPoint(new DOMPoint(x,y));
const tillRigg=q=>CTM(G).inverse().multiply(CTM(KROPP)).transformPoint(new DOMPoint(q.x??q[0],q.y??q[1]));
// En punkt i världen sedd från kameran, lagd i figurens plan → KROPP-koordinater (så att tassen och saken möts i bild).
function iBild(W){kanin.updateMatrixWorld(true);const z=kanin.position.z,c=cam.position,u=(z-c.z)/(W.z-c.z),q=c.clone().add(W.clone().sub(c).multiplyScalar(u)),l=kanin.worldToLocal(q);
  return iKROPP([512+l.x/E,FOT-l.y/E]);}
const tassP=n=>{const g=synligArm(n);return iP(g).transformPoint(new DOMPoint(...L.HAND[n]));};
const tassVarld=n=>{const q=tillRigg(tassP(n));return fig2varld([q.x,q.y]);};
const bildPx=W=>{const q=W.clone().project(cam);return [(q.x+1)*480,(1-q.y)*270];};
function nollstallVantar(){for(const {el,t} of VANTBILD){el.setAttribute('transform',t);el.setAttribute('display','inline');}
  G.querySelectorAll('.vante-hall-r').forEach(el=>el.setAttribute('display','none'));
  G.querySelectorAll('.vante-armbild').forEach(el=>el.removeAttribute('opacity'));}

// Högerarmen mot vanten: höjden räknas från axeln till muddens mitt i bild, och det sista (några px) läggs på som förskjutning
// av armen bakom kroppen, så att tassen ligger exakt på mudden när den griper.
const MUDD=0.066*(685-592)/685, MUDD_KVIST=v3(KVIST.x,KVIST.y-MUDD,KVIST.z);
let MUDD_HOJD=HOLDH,DRAG0=[0,0];
function armHoger(t,f,p){
  let k=0,h=HOLDH,ratt=0;
  if(t>=VT.reach0&&t<VT.on0+0.4){
    const sh=iP(synligArm('r')).transformPoint(new DOMPoint(...L.RIGG['arm-r'])),mal=iBild(MUDD_KVIST);
    MUDD_HOJD=Math.atan2(sh.y-mal.y,mal.x-sh.x)*180/Math.PI;
    if(t<VT.pull0){k=e(t,VT.reach0,VT.grip);h=MUDD_HOJD;ratt=k;}
    else if(t<VT.pull1){const u=e(t,VT.pull0,VT.pull1);k=1;h=lerp(MUDD_HOJD,HOLDH,u);ratt=1-u;
      // förskjutningen från greppet tonas bort medan armen drar vanten till sig (inte mot kvisten)
      L.rita(G,...A.satt(f,p,1,MUDD_HOJD,1));const q=tassP('r');DRAG0=[mal.x-q.x,mal.y-q.y];}
    else if(t<VT.on0)k=1;
    else k=1-e(t,VT.on0,VT.onA);
  }
  if(k<=0)return null;
  const [f2,p2]=A.satt(f,p,1,h,k);L.rita(G,f2,p2);
  let fel=0;
  if(ratt>0){const mal=iBild(MUDD_KVIST),q=tassP('r'),[dx,dy]=t<VT.pull0?[mal.x-q.x,mal.y-q.y]:DRAG0,d=Math.hypot(dx,dy),m=Math.min(1,40/Math.max(d,1e-6))*ratt;
    for(const g of armGrupper('r'))g.setAttribute('transform',`translate(${dx*m} ${dy*m}) ${g.getAttribute('transform')}`);
    const q2=tassP('r');fel=t<VT.pull0?Math.hypot(mal.x-q2.x,mal.y-q2.y):0;}
  return {k:+k.toFixed(3),hojd:+h.toFixed(1),mudd_hojd:+MUDD_HOJD.toFixed(1),restfel_px:+fel.toFixed(2)};
}

// Vanten: på kvisten → i tassen (världskortet följer tassen i bild ut mot figurens plan) → i riggen bakom tassen → på tassen.
const sving=t=>t<VT.pull0?0:7*Math.sin(2*Math.PI*1.3*(t-VT.pull0))*Math.exp(-1.6*(t-VT.pull0))+3*Math.sin(2*Math.PI*1.1*(t-s(45)))*gate(t,s(45),s(45)+2.4);
function vanten(t){
  nollstallVantar();
  const ut=t>=lose&&t<VT.onB;G.querySelectorAll('.vante-r').forEach(el=>el.setAttribute('display',ut?'none':'inline'));
  VANTE.m.visible=t>=lose&&t<VT.pull1;VANTE.m.rotation.x=0;
  const info={lage:t<lose?'på':t<land?'flyger':t<VT.grip?'kvist':t<VT.pull0?'grepp':t<VT.pull1?'dras':t<VT.onA?'hålls':t<VT.onB?'vänds':t<VT.on1?'träs':'på'};
  if(t>=lose&&t<land){const u=e(t,lose,land);VANTE.m.position.copy(FLY_START.clone().lerp(KVIST,u));VANTE.m.position.y+=Math.sin(Math.PI*u)*0.065;VANTE.m.rotation.z=Math.PI*u;}
  else if(t>=land&&t<VT.pull0){VANTE.m.position.copy(KVIST);VANTE.m.rotation.z=Math.PI;}
  else if(t>=VT.pull0&&t<VT.pull1){
    // Mudden följer tassen längs kamerans stråle, från kvistens djup fram till precis bakom figurens plan.
    const u=e(t,VT.pull0,VT.pull1),hw=tassVarld('r'),c=cam.position,zz=lerp(KVIST.z,kanin.position.z-0.004,u),q=c.clone().add(hw.clone().sub(c).multiplyScalar((zz-c.z)/(hw.z-c.z)));
    VANTE.m.rotation.z=Math.PI+sving(t)*Math.PI/180;VANTE.m.position.set(0,0,0);VANTE.m.updateMatrixWorld(true);
    const off=VANTE.m.localToWorld(v3(0,MUDD,0));VANTE.m.position.copy(q.sub(off));
    const a=bildPx(VANTE.m.localToWorld(v3(0,MUDD,0))),b=bildPx(hw);info.tass_mudd_px=+Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(2);
  }
  if(t>=lose&&t<VT.pull0&&t>=VT.reach0){VANTE.m.updateMatrixWorld(true);const a=bildPx(VANTE.m.localToWorld(v3(0,MUDD,0))),b=bildPx(tassVarld('r'));info.tass_mudd_px=+Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(2);}
  if(t>=VT.pull1&&t<VT.onB){
    for(const g of armGrupper('r')){const held=g.querySelector('.vante-hall-r'),worn=g.querySelector('.vante-r'),paw=iP(g).transformPoint(new DOMPoint(...L.HAND.r));
      const hang={x:paw.x,y:paw.y,v:180-sving(t),sk:0.26};let L0=hang;
      if(t>=VT.onA){const W=avlas(iP(g).multiply(elM(worn))),D=110,fore={...W,x:W.x+D*Math.sin(W.v*Math.PI/180),y:W.y-D*Math.cos(W.v*Math.PI/180)};
        L0=blandaLage(hang,fore,e(t,VT.onA,VT.onB));}
      held.setAttribute('display','inline');sattLage(held,g,L0);}
  }
  if(t>=VT.onB&&t<VT.on1){const D=110*(1-e(t,VT.onB,VT.on1));
    for(const g of armGrupper('r')){const worn=g.querySelector('.vante-r'),W=avlas(iP(g).multiply(elM(worn)));
      sattLage(worn,g,{...W,x:W.x+D*Math.sin(W.v*Math.PI/180),y:W.y-D*Math.cos(W.v*Math.PI/180)});}
  }
  vantarAv(t);
  return info;
}
U.VANTPAR.forEach(k=>Object.assign(k.m.material,{emissiveMap:k.m.material.map,emissive:new THREE.Color(0.3,0.3,0.3)}));   // samma ljus som på figuren
let AVSTART=null;   // vantarnas lägen på tassarna när de släpper (fylls i före starten)
function vantarAv(t){U.VANTPAR.forEach((k,i)=>{const n='lr'[i],a=AV.a[i];k.m.visible=t>=a&&!!AVSTART;
  if(t<a)return;G.querySelectorAll('.vante-'+n).forEach(el=>el.setAttribute('display','none'));
  if(!AVSTART)return;const u=Math.min(1,(t-a)/AV.fall),ux=e(u,0,1),uy=u*u,S0=AVSTART[i],M=vantMal(i);
  k.m.position.set(lerp(S0.p.x,M.p.x,ux),lerp(S0.p.y,M.p.y,uy),lerp(S0.p.z,M.p.z,ux));k.y=k.m.position.y;k.m.rotation.set(0,0,lerp(S0.v,M.v,ux));
  if(t>=STANG){const u=FALL.e(k,t,1);k.y=lerp(SIDA,M.p.y,u);vik(k,u);}   // ner i snön när boken stängs, annars sticker mudden genom pärmen
});}
// på sätets ändar, liggande med mudden inåt (samma håll som på tassen, så att vanten inte slår runt)
function vantMal(i){const sg=i?1:-1,pp=pulkaPos(rideB+1);return {p:v3(pp.x+U.SITS.x+sg*0.084,pp.y+U.SITS.y+0.020,pp.z+0.024),v:-sg*Math.PI/2};}
function matVantar(){kanin.position.copy(bodyPos(AV.a[0]));kanin.rotation.z=0;L.rita(G,...pose(AV.a[0]-0.02));nollstallVantar();
  AVSTART=['l','r'].map(n=>{const g=synligArm(n),el=g.querySelector('.vante-'+n),M=iP(g).multiply(elM(el)),W=(x,y)=>{const q=tillRigg(M.transformPoint(new DOMPoint(x,y)));return fig2varld([q.x,q.y]);};
    const bot=W(224,685),top=W(224,0);bot.z+=0.004;return {p:bot,v:Math.atan2(-(top.x-bot.x),top.y-bot.y)};});}

// Muggen mellan tassarna. lyft 0 framför magen, 0,5 under hakan (blåsa), 1 vid munnen (klunken).
const KSK=(MUGGH/E)/KOPP.h;
// Muggkortets fot på pulkans säte, mitt framför kaninen (samma plats när den ritas och när den ställs tillbaka).
const MUGG_SITS=v3(SEAT_END[0]+(KOPP.w/2-KOPP.mitt[0])*KSK*E,pulkaPos(rideB+1).y+U.SITS.y,SEAT_END[2]+0.012);
const MUGG_KROPP=MUGG_SITS.clone().add(v3((KOPP.mitt[0]-KOPP.w/2)*KSK*E,(KOPP.h-KOPP.mitt[1])*KSK*E,0));
function lyft(t){if(t<s(60))return 0;const tl=t-s(61),r=(a,b)=>e(tl,a,b);
  const l=t<s(61)?0.5*e(t,s(60)+0.1,s(60)+0.8):0.5+0.5*r(0.3,1.2)*(1-r(2.3,3.1));return l*(1-e(t,s(63)+0.05,s(63)+0.9));}
function koppMitt(t){const mun=iP(G.querySelector('.munnen')||G.querySelector('.drag')).transformPoint(new DOMPoint(...(L.HAND.mun||[512,466])));
  return {x:mun.x,y:mun.y+lerp(178,84,lyft(t))};}
function koppen(t){
  const kopp=G.querySelector('.kopp-rigg');kopp.setAttribute('display','none');G.querySelectorAll('.fika-arm').forEach(g=>g.setAttribute('display','none'));
  if(t<KT.in0||t>=KT.back)return null;
  const sits=iBild(MUGG_KROPP),hall=koppMitt(t),bar=e(t,KT.close+0.1,KT.close+0.9)*(1-e(t,KT.rel0-0.9,KT.rel0));
  const C={x:lerp(sits.x,hall.x,bar),y:lerp(sits.y,hall.y,bar)};
  const oppen=1-e(t,KT.g1,KT.close)+e(t,KT.rel0,KT.ut0),w=e(t,KT.in0,KT.g0)*(1-e(t,KT.out0,KT.back-0.02)),info={oppen:+oppen.toFixed(2),lyft:+lyft(t).toFixed(2),bar:+bar.toFixed(2)};
  const iRigg=t>=KT.r0&&t<KT.r1;
  if(iRigg){kopp.setAttribute('display','inline');kopp.setAttribute('transform',matris(lage(C.x,C.y,0,KSK,...KOPP.mitt)));
    kopp.querySelector('.choklad-anga').setAttribute('opacity',String((0.5+0.15*Math.sin(t*1.3))*(1-e(t,s(63),s(64)))));
    MUGG.m.visible=false;
    // Bytet mellan kortet och riggen sker när muggen står på sätet: samma plats i bild.
    if(bar===0){const q=tillRigg(C),a=bildPx(kanin.localToWorld(v3((q.x-512)*E,(FOT-q.y)*E,0))),b=bildPx(MUGG_KROPP);info.kort_rigg_px=+Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(2);}
  }
  // Riggens målade armar framför magen: tassen på muggens sida, roten tonad in i kroppen. Nere på sätet kommer armen uppifrån,
  // med muggen lyft pekar armbågen lite ner.
  // Fika-armen tar över riggens arm i samma bildruta och samma läge, och glider sedan till muggens sida (och tillbaka).
  {const o=26*oppen,LEN=170;
    ['l','r'].forEach(n=>{const sg=n==='l'?-1:1,g=G.querySelector('.fika-'+n),H=[C.x+sg*(KOPP.kropp+10+o),C.y+lerp(10,26,bar)],dy=lerp(-105,34,bar),dx=sg*Math.sqrt(LEN*LEN-dy*dy);
      const h0=L.HAND[n],r0=n==='l'?[270,540]:[740,540],v0=Math.atan2(r0[1]-h0[1],r0[0]-h0[0]),v=Math.atan2(dy,dx);
      const R=iP(synligArm(n)),rh=R.transformPoint(new DOMPoint(...h0)),L0=blandaLage({x:rh.x,y:rh.y,v:Math.atan2(R.b,R.a)*180/Math.PI,sk:1},{x:H[0],y:H[1],v:(v-v0)*180/Math.PI,sk:1},w);
      const M=lage(L0.x,L0.y,L0.v,1,...h0),q=M.transformPoint(new DOMPoint(...h0));
      g.setAttribute('display','inline');g.setAttribute('transform',matris(M));
      info[n==='l'?'vanster_fel':'hoger_fel']=+Math.hypot(q.x-H[0],q.y-H[1]).toFixed(2);});
    for(const n of ['l','r'])for(const g of armGrupper(n))g.querySelector('.vante-armbild')?.setAttribute('opacity','0');
  }
  return info;
}

// Kritan kommer fram när Malin säger hej då till den (rad 74), nickar mot kaninen och flyger ut uppe till höger igen.
const KHEJ=[m(74)-0.35,m(74)+0.4,s(75)-0.45,s(75)+0.25];
function kritanHej(t){if(t<KHEJ[0]||t>KHEJ[3])return '';
  const [x,y]=KR.skarm(v3(0.25,SIDA+0.30,0.37)),i=e(t,KHEJ[0],KHEJ[1]),ut=e(t,KHEJ[2],KHEJ[3]),k=Math.max(1-i,ut),n=gate(t,KHEJ[1],KHEJ[2]+0.1);
  return kritaBild(lerp(x,2150,k)+8*Math.sin(t*1.9),lerp(y,40,k)-70*Math.sin(Math.PI*k)+14*n*Math.abs(Math.sin((t-KHEJ[1])*4.4)),{s:KRITAN.SKALA_SCEN*1.25,v:KRITAN.VINKEL_VANTAR+11*n*Math.sin((t-KHEJ[1])*4.4*2)});}

async function bildruta(t){
  FALL.parm(t);for(const k of FAST)stall(k,FALL.e(k,t));TRAD.m.rotation.z=tradSkak(t);
  RAMP.scale.y=e(t,OPPNA+0.5,OPPNA+1.4)*(1-e(t,STANG+0.4,STANG+0.9));RAMP.visible=RAMP.scale.y>0.004;   // platt backe blir svart (normalerna går sönder)
  MOLN.forEach(o=>{o.m.position.x=o.x+0.025*Math.sin(t*0.06+o.n*2);});
  const luft=pulkaLuft(t),pp=luft?luft.p:pulkaPos(t);PULKA.m.position.copy(pp);PULKA.y=pp.y;PULKA.m.visible=t>=DRAW.pulka.fyll[1]-0.1;
  vik(PULKA,FALL.e(PULKA,t,1)); PULKA.m.rotation.z=luft?luft.v:t<rideB?pulkaV(t):0;PULKA.m.scale.x=PULKA.m.scale.y=luft?luft.sk:1;
  U.BACKEN.tracks.forEach(track=>track.geometry.setDrawRange(0,Math.round(110*rideProgress((t-rideA)/(rideB-rideA)))));
  {const g=bump(ord(75),ord(75)+0.9,t,0.2);PULKA.m.material.emissive.setScalar(0.18*g);}   // "pulkan" (2/12): lyser upp, kaninen sitter kvar på den
  if(PULKA.flik){PULKA.flik.visible=PULKA.m.visible&&t<STANG&&!luft&&Math.abs(PULKA.m.rotation.z)<0.06;PULKA.flik.position.set(pp.x,pp.y+0.001,pp.z+0.007);}
  for(const name of ['pall','mugg','mat']){const D=DRAW[name],K=D.k;K.m.visible=t>D.fyll[1]-0.05;vik(K,FALL.e(K,t,1));
    if(K.flik)K.flik.visible=K.m.visible&&t<STANG;}
  // Under ritandet ligger hjälpsakens målplan redan på rätt ställe, men kortet syns först vid fyllningen.
  PALL.m.position.set(PALLX,SIDA,PALLZ);
  {const u=e(t,...MUGGFLYG);MUGG.m.position.copy(MUGGLUFT).lerp(MUGG_SITS,u);MUGG.m.position.y+=0.07*Math.sin(Math.PI*u)+0.004*Math.sin(t*2.2)*(1-u);}
  if(t>=STANG)MUGG.m.position.y=lerp(SIDA,MUGG_SITS.y,FALL.e(MUGG,t,1));
  MUGG.m.visible=t>=DRAW.mugg.fyll[1]-0.05;
  if(MUGG.flik)MUGG.flik.visible=false;   // muggen står på pulkan, inte i snön
  MAT.m.rotation.x=t<s(67)?0:-Math.PI/2;MAT.m.position.y=SIDA+0.003;MAT.m.rotation.z=0;
  if(t>=STANG)vik(MAT,FALL.e(MAT,t,1));

  kanin.position.copy(bodyPos(t));for(const i of JIPPI)kanin.position.y+=0.026*jippi(t,i);FIG.y=kanin.position.y;vik(FIG,FALL.e(FIG,t,1));kanin.visible=t>=FIG.upp;
  const sitter=(t>s(14)&&t<s(19)+0.1)||t>sitFika;
  kanin.rotation.z=sitter&&t<rideB?pulkaV(t):0;
  const [f,p]=pose(t);L.rita(G,f,p);
  if(sitter&&t<STANG){
    // Scenlokal kontakt för baktassarna. Riggens original är orört.
    const k=t<s(20)?e(t,s(14)+0.8,s(14)+1.1)*(1-e(t,s(19)-0.1,s(19)+0.1)):e(t,sitFika,sitFika+0.3);
    PULKA.m.updateMatrixWorld(true);kanin.updateMatrixWorld(true);
    for(const {n,sula,x} of FOTANKARE){
      const target=kanin.worldToLocal(PULKA.m.localToWorld(v3(U.SITS.x+x,U.SITS.y+0.001,0.025))),rigTarget=new DOMPoint(512+target.x/E,FOT-target.y/E);
      for(const leg of G.querySelectorAll('.leg-'+n)){
        const parent=DOMMatrix.fromMatrix(leg.parentElement.getCTM()).inverse(),toParent=parent.multiply(DOMMatrix.fromMatrix(G.getCTM())),goal=toParent.transformPoint(rigTarget),foot=parent.multiply(DOMMatrix.fromMatrix(leg.getCTM())).transformPoint(new DOMPoint(...sula));
        leg.setAttribute('transform',`translate(${(goal.x-foot.x)*k} ${(goal.y-foot.y)*k}) ${leg.getAttribute('transform')}`);
      }
    }
  }
  const armInfo=armHoger(t,f,p);
  const vanteInfo=vanten(t);
  const koppInfo=koppen(t);
  const {glid:sn0,fall:snF,traff:sn1,skak:sn2}=SNO,sn3=sn2+0.45;
  BITAR.forEach(b=>{b.visible=false;});TUSS.m.visible=t>=sn0&&t<sn3;
  const nq=tillRigg(iP(G.querySelector('.munnen')||G.querySelector('.drag')).transformPoint(new DOMPoint(512,452))),nose=fig2varld([nq.x,nq.y]);
  {let sx=0.8,sy=0.8;const P=TUSS.m.position;
    if(t<snF){const u=(t-sn0)/(snF-sn0);P.copy(SNO_A).lerp(SNO_B,u*u);sx=sy=1.15*e(t,sn0,sn0+0.35);sy*=0.8;}
    else if(t<sn1){const u=(t-snF)/(sn1-snF);P.set(lerp(SNO_B.x,nose.x,u),lerp(SNO_B.y,nose.y,u*u),lerp(SNO_B.z,nose.z+0.02,Math.min(1,u*4)));sx=1.0;sy=1.2;}
    else{const l=t-sn1,q=Math.exp(-5*l)*Math.cos(l*15),b=1-e(t,sn2+0.05,sn3);P.copy(nose);P.z+=0.006;P.x+=0.012*Math.sin((t-sn2)*17)*gate(t,sn2,sn3);sx=0.92*(1+0.30*q)*b;sy=0.92*(1-0.30*q)*b;}
    TUSS.m.scale.set(Math.max(0.001,sx),Math.max(0.001,sy),1);
    yr(t,VT.pull0+0.45,KVIST,8,0.06,0.03);yr(t,sn1,nose,10,0.075,0.05);yr(t,sn2+0.12,nose,7,0.12,0.06);yr(t,sn2+0.55,nose,14,0.13,0.05);}
  FLAKES.forEach(({f,x,z,fas})=>{const u=((t+fas)%10)/10;f.visible=t>OPPNA+1.2&&t<STANG;f.position.set(x+0.02*Math.sin(t*0.3+fas),SIDA+(1-u)*0.95,z);f.material.opacity=0.7*Math.min(1,u*12,(1-u)*12);});
  STEAM.forEach((st,i)=>{st.visible=MUGG.m.visible&&t>=m(55)&&t<KT.r0;st.position.set(MUGG.m.position.x+(i-0.5)*0.018,MUGG.m.position.y+MUGGH,MUGG.m.position.z+0.005);st.material.opacity=0.45+0.12*Math.sin(t*1.4+i);});
  await drawBird(t);await FIG.textur(t);
  DOF.fokus(KAM.aktiv(t));scen.updateMatrixWorld(true);
  let ov=KR.rita(t);if(t>=m(27)&&t<m(27)+1.1)ov+=KR.glimt(t,m(27),KVIST,45,3);
  ov+=kritanHej(t)+KR.glimt(t,ord(72),birdEnd.clone().add(v3(0.01,0.105,0)),70,3)+KR.glimt(t,ord(73),v3(TRX,SIDA+0.55,0.13),110,4)+KR.glimt(t,ord(75),v3(0.11,SIDA+0.09,0.40),90,4);
  $('ov').innerHTML=ov;DOF.komp.render();
  const sulor=[];
  if(sitter&&t<STANG)for(const {n,sula,x} of FOTANKARE){
    const el=G.querySelector('.leg-'+n),mt=DOMMatrix.fromMatrix(G.getCTM()).inverse().multiply(DOMMatrix.fromMatrix(el.getCTM())),q=mt.transformPoint(new DOMPoint(...sula)),foot=fig2varld([q.x,q.y]);
    PULKA.m.updateMatrixWorld(true);const local=PULKA.m.worldToLocal(foot.clone());sulor.push({fot:n,fel:local.y-U.SITS.y-0.001,sidfel:local.x-U.SITS.x-x});
  }
  const h=hand('r');
  window.KONTAKT={t,rad:rad(t).id,vante:vanteInfo,arm:armInfo,kopp:koppInfo,fot:kanin.position.toArray(),pulka:pp.toArray(),tass:h.toArray(),kvist:KVIST.toArray(),avstand:h.distanceTo(KVIST),sulor,
    uttryck:{ogon:f.ogonS,mun:f.mun,bryn:f.bryn,kawaii:f.kawaii,glad:f.glad}};
}

satt(PARM[1]);scen.updateMatrixWorld(true);
const SIKTE = [[25.81, 0.43, 1.3], [35.56, 0.43, 1.3], [37.64, 0.3, 1.7], [39.75, 0.46, 2.6], [54.17, 0.46, 2.6], [56.41, 0.34, 2.2]];
const KAM=kamera(cam,VY,{ sikte: SIKTE,fovGlid:true,blur:n=>['vante','fika','mugg','mat','kanin1','krona','nara1','fagel','nosa','vantar','klunk','matfagel','hejdanara'].includes(n)?0.005:0.002}),{glid}=KAM;
KAM.oppning(0,s(3)+1.0,'in');
// Kameran följer berättelsen: in mot ansiktet i reaktionerna, med pulkan ner för backen, ut när något nytt ska synas (Sanna 30/11).
for(const [t,d,name] of [
  [s(5)-0.6,1.4,'kulle'],[m(6)+0.2,1.7,'kanin1'],[s(9),1.4,'rita1'],[s(13)-0.1,1.5,'pulka'],[s(15)+0.2,1.6,'krona'],
  [rideA+0.75,3.2,'bana'],[s(19)+1.0,1.5,'nara1'],[m(23)+0.5,1.4,'fagel'],[s(25),1.4,'trad'],[s(26),1.2,'uppslag'],[s(27),1.6,'vante'],
  [s(28)+0.2,1.4,'trad'],[s(29),1.2,'strack'],[s(32),1.5,'pall'],[s(37)+0.5,1.5,'pallnara'],[m(42)+0.3,1.4,'nosa'],[s(45)-0.1,1.1,'pall'],
  [s(46)-0.3,1.4,'vantar'],[s(49)+0.2,1.4,'uppslag'],[s(51)-0.1,1.4,'mat'],[MUGGFLYG[0]-0.2,1.6,'mugg'],[s(60)+0.1,1.5,'klunk'],[s(64)-0.2,1.5,'mat'],
  [s(67)+2.1,1.5,'matfagel'],[s(68)-0.2,1.4,'uppslag'],[s(69)-0.1,1.3,'hejdanara'],[s(71)-0.1,1.3,'hejda'],
  [s(72)-0.1,1.2,'matfagel'],[s(73)-0.1,1.2,'tradnara'],[s(74)-0.1,1.2,'kritahej'],[s(75)-0.1,1.2,'hejda'],[s(76)-0.1,1.2,'hejdanara']])glid(t,d,name);
KAM.slutet(S('slut'),insida);
// DE: Mamas bok har tyska hälsningar (DE_FIL i uppslag.js), starkare än de engelska: samma största ljudstyrka som dem (ebur128 M, 2026-12-15)
const DEV = { 'kanin-hej-4': 0.91, 'kanin-hejda-2': 0.75, 'kanin-ny-hej-2': 0.86 }, deVol = f => DE ? DEV[f.split('/').pop()] ?? 1 : 1;
const VOL=f=>/kanin/.test(f)?1.2*deVol(f):/fagel-pip/.test(f)?0.65:/glitter/.test(f)?0.55:0.7;
kanin.position.copy(bodyPos(lose-0.001));kanin.rotation.z=pulkaV(lose-0.001);L.rita(G,...pose(lose-0.001));const FLY_START=hand('r').clone();
matVantar();
window.PROV={ride:[rideA,rideB],vante:[lose,land],vt:VT,kt:KT,pall:[s(38),s(42)],fika:[s(60),s(63)],fagelmat:[s(66),s(68)],hopp:lose+HOPP,anslag:[rideA-2.0,rideA],sno:SNO,uttryck:FACE_CUES.map(([t,namn])=>({t,namn})),status:'Runda 5 – pulkan vilar på snön, vantarna framför kroppen vid muggen, samma muggfärg'};
window.RIDE_SAMPLE=t=>pulkaPos(t).toArray();
starta(RD,KAM.plan(DURATION),bildruta,{rost:ROSTMAPP,vol:VOL,matta:MATTA,RIT:KR.RIT});
