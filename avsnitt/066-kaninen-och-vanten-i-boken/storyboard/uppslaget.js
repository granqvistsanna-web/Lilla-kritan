// 066: en layout för både storyboard och rörelseprov. Delade bokfiler ändras inte.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skapaBok, skrivbord, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, ruta, lad, bredare, mark, kortmotor, PARM, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { kaltTrad, sittplats } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';
import { granSno, kulleSno, frost } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';

import { skapaPulkabacke } from '../kod/pulkabacke.js';
export { backeY } from '../kod/pulkabacke.js';

export const FH = 0.34, TR = { x: 0.72, z: 0.10, h: 0.66 };
// Pallen står nära trädets djup, så att tassen når vanten från det övre steget (kontakten mäts i boken.js).
export const PALLX = 0.3535, PALLZ = 0.17, PALLSTEG = [[-0.058, 0.075], [0.049, 0.137]];
export const PLATS = { start: [-1.01, 0.30], stopp: [-0.08, 0.35], trad: [0.42, 0.20], steg1: [0.2955, 0.20], steg2: [0.4025, 0.20] };
export const SRC = {
  pulka: '/assets/rekvisita/pulka/cut/pulka-utan-snore.png',
  pall: '/assets/rekvisita/pall/cut/pall-tunn.png',
  mugg: '/assets/rekvisita/muggen/cut/muggen.png',
  vante: '/assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-1.png',
};
export const KVIST = v3(TR.x + (118 - 400) * TR.h / 1000, SIDA + (1000 - 548) * TR.h / 1000, TR.z + 0.016);

export async function byggUppslaget(scen) {
  const P = '/produktion/three-rum/popupbok/bilder/';
  const [pulkaI, pallI, muggI, vanteI, himmel, moln1, moln2, bakI, framI] = await Promise.all([
    ...Object.values(SRC), P + 'himmel.png', P + 'moln-stor.png', P + 'moln-liten.png', P + 'kulle-bak.png', P + 'kulle-fram.png',
  ].map(bild));
  skrivbord(scen);
  const { insida, satt } = await skapaBok(scen, { farg: '#3F7FC4', figur: pulkaI, doodles: true, oppna: PARM, storlek: 1.55 });
  const motor = kortmotor(scen, insida, { kskugga: ['78,109,143', 0.32, 0.12], mjuk: true });
  const { kort, platt, pa } = motor;
  // Samma kullebilder och snöbehandling som 064, maskade till originalets alfa.
  const snoKulle=i=>{const c=kulleSno(i,1),x=c.getContext('2d');x.globalCompositeOperation='destination-in';x.drawImage(i,0,0);return tex(trim(c));};
  const BAK=[kort(bredare(snoKulle(bakI),8.4),0.42,0,-0.60),kort(bredare(snoKulle(framI),10.2),0.32,0.05,-0.47)];
  BAK.forEach(k => { k.m.receiveShadow = false; });
  const winterSky=frost(himmel),wx=winterSky.getContext('2d');wx.globalCompositeOperation='source-atop';wx.globalAlpha=0.35;wx.fillStyle='#F2F6FA';wx.fillRect(0,0,winterSky.width,winterSky.height);
  pa(bredare(tex(trim(winterSky)),1.8),2.30,0,1.16,0.004,4.2);
  const MOLN = [[moln1, 0.20, -0.73, 1.06], [moln2, 0.13, 0.70, 1.27]].map(([i, h, x, y], n) => ({ m: pa(tex(trim(i)), h, x, y, 0.016 + n * 0.008), x, n }));
  platt(tex(mark('#E7EFF7', '#F8FCFF', '#D4E1EF')), 3.58, 0, 0.03, 2.26, SIDA + 0.0004);
  const TRAD = kort(tex(kaltTrad({ sno: 1 })), TR.h, TR.x, TR.z);
  TRAD.m.receiveShadow = false;

  const BACKEN=skapaPulkabacke(scen),RAMP=BACKEN.g;
  const [drivaI,stenI,granI]=await Promise.all(['/assets/bakgrunder/julskogen-saker/snodriva.png','/assets/bakgrunder/skogen-gron-saker/sten.png','/assets/bakgrunder/skogen-gron-saker/gran.png'].map(bild));
  const snowStone=duk(stenI.width,stenI.height),sx=snowStone.getContext('2d');sx.drawImage(stenI,0,0);sx.globalCompositeOperation='source-atop';sx.fillStyle='#F0F6FC';sx.beginPath();sx.ellipse(stenI.width*0.50,stenI.height*0.15,stenI.width*0.40,stenI.height*0.22,-0.05,0,Math.PI*2);sx.fill();
  const tussI=await bild('/assets/rekvisita/snotuss/cut/snotuss.png');
  const VINTERKORT=[kort(tex(trim(drivaI)),0.13,-0.98,0.54),kort(tex(trim(drivaI)),0.12,0.88,0.56),kort(tex(trim(drivaI)),0.11,-0.12,-0.10),kort(tex(trim(tussI)),0.065,0.20,-0.03),kort(tex(trim(snowStone)),0.085,-0.60,0.76),kort(tex(trim(snowStone)),0.065,1.00,0.30)];
  // Små vinterträd bakom åsen, med samma kritmålade gran som 064.
  const BGTRAD=[[-1.52,-0.59,0.22],[-1.27,-0.57,0.29],[-1.02,-0.60,0.19],[-0.77,-0.57,0.26],[-0.52,-0.59,0.32],[-0.26,-0.60,0.20],[0.10,-0.58,0.25],[0.37,-0.60,0.19],[0.66,-0.57,0.30],[0.98,-0.58,0.24],[1.25,-0.60,0.20],[1.49,-0.57,0.29]].map(([x,z,h],i)=>{const c=granSno(granI,1),cx=c.getContext('2d');cx.globalCompositeOperation='source-atop';cx.globalAlpha=0.40;cx.fillStyle='#D4E4ED';cx.fillRect(0,0,c.width,c.height);const ridge=BAK[0],ri=ridge.m.material.map.image,col=Math.max(0,Math.min(ri.width-1,Math.round(((x-ridge.x)/ridge.w+0.5)*ri.width))),rd=ri.getContext('2d').getImageData(col,0,1,ri.height).data;let y0=0;while(y0<ri.height&&rd[y0*4+3]<128)y0++;const rootY=ridge.y+ridge.h*(1-y0/ri.height)-0.012;const k=kort(tex(trim(c)),h,x,z,{y:rootY,flik:false});k.m.castShadow=false;return k;});
  VINTERKORT.push(...BGTRAD);
  const sunI=await bild(P+'sol-bok.png'),sunC=duk(sunI.width,sunI.height),sunX=sunC.getContext('2d');sunX.drawImage(sunI,0,0);
  sunX.fillStyle='#563923';for(const x of [420,604]){sunX.beginPath();sunX.ellipse(x,462,15,21,0,0,7);sunX.fill();sunX.fillStyle='#fff';sunX.beginPath();sunX.arc(x-4,456,5,0,7);sunX.fill();sunX.fillStyle='#563923';}sunX.strokeStyle='#754B24';sunX.lineWidth=10;sunX.lineCap='round';sunX.beginPath();sunX.arc(512,498,45,0.15*Math.PI,0.85*Math.PI);sunX.stroke();
  const SOLEN=pa(tex(trim(sunC)),0.24,-0.18,0.42,0.012); // låg vintersol, fri från molnen
  const PULKA = kort(tex(trim(pulkaI)),0.105,-0.84,0.35),pr=ruta(pulkaI),ps=PULKA.h/pr.h;
  const SITS={x:(421-(pr.ox+pr.w/2))*ps,y:(pr.oy+pr.h-243)*ps};
  const PALL = kort(tex(trim(pallI)),0.15,PALLX,PALLZ);
  const CH = duk(muggI.width,muggI.height), cx=CH.getContext('2d'); cx.drawImage(muggI,0,0);
  cx.fillStyle='#76513D'; cx.beginPath(); cx.ellipse(304,78,249,33,0,0,Math.PI*2); cx.fill();
  cx.strokeStyle='#AE7A52'; cx.lineWidth=7; cx.beginPath(); cx.ellipse(304,78,222,22,0.02,0.1,2.8); cx.stroke();
  const MUGG = kort(tex(trim(CH)),0.075,-0.28,0.39);
  Object.assign(MUGG.m.material,{emissiveMap:MUGG.m.material.map,emissive:new THREE.Color(0.3,0.3,0.3)});   // samma ljus som figurkortet, så att färgen inte skiftar i bytet
  const VANTE = kort(tex(trim(vanteI)),0.066,KVIST.x,KVIST.z,{y:KVIST.y,flik:false});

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
  const VY = {
    in:()=>[v3(0.03,1.08,2.26),v3(0,0.34,-0.07),34],
    uppslag:()=>[v3(0.06,1.06,2.24),v3(0.04,0.31,-0.03),34],
    start:()=>[v3(-0.49,1.35,2.05),v3(-0.53,0.65,0.29),34],
    ak:()=>[v3(-0.23,1.29,2.25),v3(-0.32,0.53,0.27),34],
    trad:()=>[v3(0.78,0.76,1.40),v3(0.68,0.40,0.10),30],
    vante:()=>[v3(0.56,0.64,1.04),v3(KVIST.x,KVIST.y-0.012,KVIST.z),30],
    pall:()=>[v3(0.45,0.79,1.40),v3(0.43,0.32,0.25),34],
    fika:()=>[v3(-0.01,0.60,1.11),v3(-0.04,0.27,0.35),32],
    mat:()=>[v3(0.18,0.69,1.49),v3(0.14,0.27,0.33),34],
    hejda:()=>[v3(-0.03,0.60,1.12),v3(-0.04,0.29,0.35),32],
  };
  return { ...motor, insida, satt, BAK, MOLN, TRAD, RAMP, BACKEN, VINTERKORT, SOLEN, SITS, PULKA, PALL, MUGG, VANTE, MAT, DRAW, VY, muggBild:CH.toDataURL(), muggI,
    fagelFot:(i=1)=>{const p=sittplats(i,1);return v3(TR.x+(p.x-400)*TR.h/1000,SIDA+(1000-p.y)*TR.h/1000,TR.z+0.02);} };
}
