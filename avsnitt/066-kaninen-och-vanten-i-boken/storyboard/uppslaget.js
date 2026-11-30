// 066: en layout för både storyboard och rörelseprov. Delade bokfiler ändras inte.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skapaBok, skrivbord, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, ruta, lad, bredare, mark, kortmotor, PARM, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { kaltTrad, sittplats } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';
import { granSno, kulleSno, frost } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';

import { skapaPulkabacke } from '../kod/pulkabacke.js';
export { backeY } from '../kod/pulkabacke.js';

export const MUGGH = 0.062;   // muggen ryms mellan vantarna framför bröstet
export const FH = 0.34, TR = { x: 0.754, z: 0.10, h: 0.78 };
// Pallen står nära trädets djup, så att tassen når vanten från det övre steget (kontakten mäts i boken.js).
export const PALLX = 0.3365, PALLZ = 0.17, PALLSTEG = [[-0.0783, 0.1013], [0.0662, 0.185]];
export const PLATS = { start: [-1.35, 0.30], stopp: [-0.08, 0.35], trad: [0.42, 0.20], steg1: [0.2955, 0.20], steg2: [0.4025, 0.20] };
export const SRC = {
  pulka: '/assets/rekvisita/pulka/cut/pulka-utan-snore.png',
  pall: '/assets/rekvisita/pall/cut/pall-tunn.png',
  mugg: '/assets/rekvisita/muggen/cut/muggen.png',
  vante: '/assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-1.png',
};
export const KVIST = v3(TR.x + (118 - 400) * TR.h / 1000, SIDA + (1000 - 548) * TR.h / 1000, TR.z + 0.016);

// Stigen genom snön (Sanna 30/11 "undvika att allt är helt vitt"): ritad i markens egen bild, ljus sandton med mjuk snökant.
// [x, z, halv bredd] framifrån och bakåt: förbi trädet och in bakom kullarna, fri från pulkans stopplats och fågelmaten.
const STIG=[[0.24,1.25,0.125],[0.52,0.90,0.110],[0.54,0.56,0.095],[0.30,0.26,0.080],[0.15,0.02,0.066],[0.27,-0.22,0.055],[0.20,-0.50,0.046],[0.24,-0.75,0.040]];
function stig(c){
  const W=c.width,H=c.height,U=W/3.9,x=c.getContext('2d'),P=[];
  const cr=(a,b,c,d,u)=>0.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u),at=i=>STIG[Math.max(0,Math.min(STIG.length-1,i))];
  for(let i=0;i<STIG.length-1;i++)for(let j=0;j<60;j++){const q=[0,1,2].map(n=>cr(at(i-1)[n],at(i)[n],at(i+1)[n],at(i+2)[n],j/60));P.push({x:(q[0]+1.95)*U,y:(q[1]-0.03+1.13)/2.26*H,r:q[2]*U,n:i*60+j});}
  const form=(y,d)=>{for(const p of P){const r=p.r*(1+0.07*Math.sin(p.n*0.31)+0.05*Math.sin(p.n*0.83+1))+d;y.beginPath();y.ellipse(p.x,p.y,r,r*(H/2.26)/U*0.72,0,0,7);y.fill();}};
  const lager=(f,d,blur)=>{const m=duk(W,H),y=m.getContext('2d');form(y,d);y.globalCompositeOperation='source-in';
    if(Array.isArray(f)){const k=duk(W,H);kritYta(k.getContext('2d'),W,H,...f,1.6);y.drawImage(k,0,0);}else{y.fillStyle=f;y.fillRect(0,0,W,H);}x.save();x.beginPath();x.roundRect(30,30,W-60,H-60,70);x.clip();x.filter=`blur(${blur}px)`;x.drawImage(m,0,0);x.restore();};
  lager('#FFFFFF',0.018*U,3);lager('#B9CBE0',0.006*U,2);lager(['#D2C8BD','#E0D8CE','#BDB1A3'],-0.006*U,2);
  return c;
}

export async function byggUppslaget(scen) {
  const P = '/produktion/three-rum/popupbok/bilder/';
  const [pulkaI, pallI, muggI, vanteI, himmel, moln1, moln2, bakI, framI] = await Promise.all([
    ...Object.values(SRC), P + 'himmel.png', P + 'moln-stor.png', P + 'moln-liten.png', P + 'kulle-bak.png', P + 'kulle-fram.png',
  ].map(bild));
  skrivbord(scen);
  const { insida, satt } = await skapaBok(scen, { farg: '#3F7FC4', figur: pulkaI, doodles: true, oppna: PARM, storlek: 1.7 });
  const motor = kortmotor(scen, insida, { kskugga: ['40,50,70', 0.36, 0.14], mjuk: true });
  const { kort, platt, pa } = motor;
  // Samma kullebilder och snöbehandling som 064, maskade till originalets alfa.
  const snoKulle=i=>{const c=kulleSno(i,1),x=c.getContext('2d');x.globalCompositeOperation='destination-in';x.drawImage(i,0,0);return tex(trim(c));};
  const BAK=[kort(bredare(snoKulle(bakI),6.2),0.66,0,-0.62),kort(bredare(snoKulle(framI),8.2),0.49,0.05,-0.49)];
  BAK.forEach(k => { k.m.receiveShadow = false; });
  const winterSky=frost(himmel),wx=winterSky.getContext('2d');wx.globalCompositeOperation='source-atop';wx.globalAlpha=0.35;wx.fillStyle='#F2F6FA';wx.fillRect(0,0,winterSky.width,winterSky.height);
  pa(bredare(tex(trim(winterSky)),1.8),2.40,0,1.21,0.004,4.6);
  const MOLN = [[moln1, 0.20, -0.62, 0.92], [moln2, 0.15, 0.72, 0.92]].map(([i, h, x, y], n) => ({ m: pa(tex(trim(i)), h, x, y, 0.016 + n * 0.008), x, n }));
  const MARKEN = platt(tex(stig(mark('#F7F9FC', '#FFFFFF', '#DCE6F2'))), 3.9, 0, 0.03, 2.26, SIDA + 0.0004);
  Object.assign(MARKEN.material,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});   // stigen flimrade mot boksidan (Sanna 30/11); skuggorna ligger på −2
  const TRAD = kort(tex(kaltTrad({ sno: 1 })), TR.h, TR.x, TR.z);
  TRAD.m.receiveShadow = false;

  const BACKEN=skapaPulkabacke(scen),RAMP=BACKEN.g;
  const [drivaI,stenI,granI]=await Promise.all(['/assets/bakgrunder/julskogen-saker/snodriva.png','/assets/bakgrunder/skogen-gron-saker/sten.png','/assets/bakgrunder/skogen-gron-saker/gran.png'].map(bild));
  const snowStone=duk(stenI.width,stenI.height),sx=snowStone.getContext('2d');sx.drawImage(stenI,0,0);sx.globalCompositeOperation='source-atop';sx.fillStyle='#F0F6FC';sx.beginPath();sx.ellipse(stenI.width*0.50,stenI.height*0.15,stenI.width*0.40,stenI.height*0.22,-0.05,0,Math.PI*2);sx.fill();
  const tussI=await bild('/assets/rekvisita/snotuss/cut/snotuss.png');
  const VINTERKORT=[kort(tex(trim(drivaI)),0.12,-1.30,0.62),kort(tex(trim(drivaI)),0.085,-0.74,0.60),kort(tex(trim(tussI)),0.06,-0.40,0.575),kort(tex(trim(drivaI)),0.12,0.88,0.56),kort(tex(trim(drivaI)),0.11,-0.12,-0.10),kort(tex(trim(tussI)),0.065,-0.02,0.0),kort(tex(trim(snowStone)),0.14,1.02,0.28)];
  // 064:s stora granar på snön bakom backen och till höger. Inga på backen eller åsen (Sanna 30/11).
  const granT=tex(trim(granSno(granI,1)));
  VINTERKORT.push(...[[-1.46,-0.10,0.74],[-1.70,-0.22,0.62],[-0.52,-0.20,0.68],[-0.28,-0.34,0.54],[1.22,-0.24,0.72],[1.48,-0.34,0.58]].map(([x,z,h])=>kort(granT,h,x,z)));
  const sunI=await bild(P+'sol-bok.png'),sunC=duk(sunI.width,sunI.height),sunX=sunC.getContext('2d');sunX.drawImage(sunI,0,0);
  sunX.fillStyle='#563923';for(const x of [420,604]){sunX.beginPath();sunX.ellipse(x,462,15,21,0,0,7);sunX.fill();sunX.fillStyle='#fff';sunX.beginPath();sunX.arc(x-4,456,5,0,7);sunX.fill();sunX.fillStyle='#563923';}sunX.strokeStyle='#754B24';sunX.lineWidth=10;sunX.lineCap='round';sunX.beginPath();sunX.arc(512,498,45,0.15*Math.PI,0.85*Math.PI);sunX.stroke();
  const SOLEN=pa(tex(trim(sunC)),0.24,0.06,0.82,0.012); // högt på himlen, fri från molnen (Sanna 30/11)
  const PULKA = kort(tex(trim(pulkaI)),0.105,-1.06,0.35),pr=ruta(pulkaI),ps=PULKA.h/pr.h;
  const SITS={x:(421-(pr.ox+pr.w/2))*ps,y:(pr.oy+pr.h-243)*ps};
  const PALL = kort(tex(trim(pallI)),0.2025,PALLX,PALLZ);
  const CH = duk(muggI.width,muggI.height), cx=CH.getContext('2d'); cx.drawImage(muggI,0,0);
  cx.fillStyle='#76513D'; cx.beginPath(); cx.ellipse(304,78,249,33,0,0,Math.PI*2); cx.fill();
  cx.strokeStyle='#AE7A52'; cx.lineWidth=7; cx.beginPath(); cx.ellipse(304,78,222,22,0.02,0.1,2.8); cx.stroke();
  const MUGG = kort(tex(trim(CH)),MUGGH,-0.28,0.39);
  Object.assign(MUGG.m.material,{emissiveMap:MUGG.m.material.map,emissive:new THREE.Color(0.3,0.3,0.3)});   // samma ljus som figurkortet, så att färgen inte skiftar i bytet
  const VANTE = kort(tex(trim(vanteI)),0.066,KVIST.x,KVIST.z,{y:KVIST.y,flik:false});

  const VANTPAR = ['l','r'].map(() => null); for (const i of [0,1]) VANTPAR[i] = kort(tex(trim(await bild(`/assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-${i?1:2}.png`))), 0.066, 0, 0.36, {flik:false});   // av före fikat
  // Fågelmat är små frön, ritade i samma kod som övriga små effekter. Inget nytt bildoriginal.
  const FC=duk(512,320), fx=FC.getContext('2d');
  const seeds=Array.from({length:15},(_,i)=>[90+(i*83%330),115+(i*47%105),12+(i%3)*2,6+(i%2)*2,(i*0.73)%3]);
  for(const [x,y,rx,ry,a] of seeds){fx.fillStyle='#FFFFFF';fx.beginPath();fx.ellipse(x,y,rx+4,ry+4,a,0,Math.PI*2);fx.fill();fx.fillStyle=iColor(x);fx.beginPath();fx.ellipse(x,y,rx,ry,a,0,Math.PI*2);fx.fill();}
  function iColor(x){return x%3<1?'#76513D':'#B98950';}
  const MAT = kort(tex(trim(FC)),0.043,0.26,0.39,{flik:false});
  const DRAW = {
    pulka:{k:PULKA,src:SRC.pulka,r:ruta(pulkaI),json:'/assets/rekvisita/pulka/cut/pulka-utan-snore-kontur.json'},
    pall:{k:PALL,src:SRC.pall,r:ruta(pallI),json:'/assets/rekvisita/pall/cut/pall-tunn-kontur.json'},
    mugg:{k:MUGG,src:CH.toDataURL(),r:ruta(CH),json:'/avsnitt/066-kaninen-och-vanten-i-boken/kod/mugg-kontur.json'},
    mat:{k:MAT,src:FC.toDataURL(),r:ruta(FC),drag:['M82 175 Q220 70 422 150 Q457 216 292 229 Q120 242 82 175 Z','M120 174 L165 151 M205 192 L249 165 M295 143 L335 161 M350 197 L385 177']},
  };
  // Nära vyer: punkten (x, y, z) i bildens mitt, d meter från kameran.
  const nara=(x,y,d,z=0.37,vx=0.03)=>()=>[v3(x+vx*d,y+0.16*d,z+d),v3(x,y,z),30];
  const VY = {
    kulle:nara(-1.36,0.60,1.45,0.37,-0.16), rita1:nara(-1.10,0.72,1.15,0.37,-0.28), kanin1:nara(-1.36,0.70,0.95,0.37,-0.30), pulka:nara(-1.05,0.69,1.15,0.37,-0.26), krona:nara(-1.00,0.69,0.95,0.37,-0.18), bana:nara(0.22,0.33,1.30,0.30), nara1:nara(0.25,0.26,0.85),
    fagel:()=>{const f=fagelPlats();return nara(f.x,f.y+0.05,0.70,f.z)();}, strack:nara(0.44,0.31,1.05,0.20), pallnara:nara(0.40,0.40,1.05,0.20),
    nosa:nara(0.44,0.49,0.74,0.20), vantar:nara(0.17,0.26,0.80), klunk:nara(-0.04,0.33,0.62), mugg:nara(-0.03,0.27,0.74), matfagel:nara(0.13,0.23,1.00), hejdanara:nara(0.08,0.27,0.82),
    in:()=>[v3(0.03,0.95,2.36),v3(0,0.36,-0.1),34],
    uppslag:()=>[v3(0.06,0.78,2.10),v3(0.03,0.42,-0.05),34],
    start:()=>[v3(-1.18,0.74,1.88),v3(-0.82,0.51,0.30),33],
    ak:()=>[v3(-0.60,0.74,2.10),v3(-0.43,0.46,0.27),35],
    trad:()=>[v3(0.54,0.74,1.66),v3(0.50,0.38,0.10),31],
    vante:nara(0.60,0.47,0.66,0.116), tradnara:nara(0.70,0.50,0.95,0.10), kritahej:nara(0.08,0.34,1.05),
    pall:()=>[v3(0.42,0.82,1.46),v3(0.40,0.36,0.25),34],
    fika:()=>[v3(-0.01,0.60,1.11),v3(-0.04,0.27,0.35),32],
    mat:()=>[v3(0.18,0.69,1.49),v3(0.14,0.27,0.33),34],
    hejda:()=>[v3(-0.03,0.60,1.12),v3(-0.04,0.29,0.35),32],
  };
  const fagelPlats=(i=1)=>{const p=sittplats(i,1);return v3(TR.x+(p.x-400)*TR.h/1000,SIDA+(1000-p.y)*TR.h/1000,TR.z+0.02);};
  return { ...motor, insida, satt, BAK, MOLN, TRAD, RAMP, BACKEN, VINTERKORT, SOLEN, SITS, PULKA, PALL, MUGG, VANTE, VANTPAR, MAT, DRAW, VY, muggBild:CH.toDataURL(), muggI,
    fagelFot:fagelPlats };
}
