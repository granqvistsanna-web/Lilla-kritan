// 066: en layout för både storyboard och rörelseprov. Delade bokfiler ändras inte.
import * as THREE from 'three';
import { duk, kritYta, tex, trim, skapaBok, skrivbord, SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { v3, bild, ruta, lad, bredare, mark, kortmotor, PARM, djup } from '/produktion/three-rum/popupbok/uppslag.js';
import { kaltTrad, sittplats } from '/avsnitt/064-vintern-i-boken/prov/trad/trad.js';
import { kulleSno } from '/avsnitt/064-vintern-i-boken/kod/vinter.js';

export const FH = 0.34, TR = { x: 0.72, z: 0.10, h: 0.66 };
export const PLATS = { start: [-1.01, 0.30], stopp: [-0.08, 0.35], trad: [0.37, 0.29], steg1: [0.25, 0.29], steg2: [0.36, 0.29] };
export const SRC = {
  pulka: '/assets/rekvisita/pulka/cut/pulka.png',
  pall: '/assets/rekvisita/pall/cut/pall-tunn.png',
  mugg: '/assets/rekvisita/muggen/cut/muggen.png',
  vante: '/assets/rekvisita/tumvantar-rosa/cut/tumvante-rosa-1.png',
};
export const backeY = x => Math.max(0, Math.min(1, (-0.20 - x) / 0.72)) * 0.18;
export const KVIST = v3(TR.x + (118 - 400) * TR.h / 1000, SIDA + (1000 - 548) * TR.h / 1000, TR.z + 0.016);

export async function byggUppslaget(scen) {
  const P = '/produktion/three-rum/popupbok/bilder/';
  const [pulkaI, pallI, muggI, vanteI, himmel, moln1, moln2, bakI, framI] = await Promise.all([
    ...Object.values(SRC), P + 'himmel.png', P + 'moln-stor.png', P + 'moln-liten.png', P + 'kulle-bak.png', P + 'kulle-fram.png',
  ].map(bild));
  skrivbord(scen);
  const { insida, satt } = await skapaBok(scen, { farg: '#3F7FC4', figur: pulkaI, doodles: true, oppna: PARM, storlek: 1.3 });
  const motor = kortmotor(scen, insida, { kskugga: ['78,109,143', 0.32, 0.12], mjuk: true });
  const { kort, platt, pa } = motor;
  const BAK = [kort(bredare(tex(kulleSno(bakI, 1)), 5.8), 0.42, 0, -0.65),
    kort(bredare(tex(kulleSno(framI, 1)), 6.4), 0.33, 0.08, -0.48)];
  BAK.forEach(k => { k.m.receiveShadow = false; });
  pa(bredare(tex(trim(himmel)), 1.6), 1.95, 0, 1.015, 0.004, 3.2);
  const MOLN = [[moln1, 0.20, -0.73, 1.06], [moln2, 0.13, 0.70, 1.27]].map(([i, h, x, y], n) => ({ m: pa(tex(trim(i)), h, x, y, 0.016 + n * 0.008), x, n }));
  platt(tex(mark('#E7EFF7', '#F8FCFF', '#D4E1EF')), 2.96, 0, 0.03, 1.88, SIDA + 0.0004);
  const TRAD = kort(tex(kaltTrad({ sno: 1 })), TR.h, TR.x, TR.z);
  TRAD.m.receiveShadow = false;

  // En kort, verklig vikbacke. Ovansidan bär medarna; främre sidokortet döljer tomrummet under.
  const c = duk(512, 256); kritYta(c.getContext('2d'), 512, 256, '#E8F0F8', '#FFFFFF', '#D0DFEE', 1.4);
  const rampMat = new THREE.MeshLambertMaterial({ map: tex(c), side: THREE.DoubleSide });
  const RAMP = new THREE.Group(); scen.add(RAMP);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute([-0.92,0.18,-0.12, -0.20,0,-0.12, -0.92,0.18,0.12, -0.20,0,0.12],3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,0,1,1,1],2)); geo.setIndex([0,2,1,1,2,3]); geo.computeVertexNormals();
  const top = new THREE.Mesh(geo,rampMat); top.receiveShadow = true; RAMP.add(top);
  const shape = new THREE.Shape(); shape.moveTo(-0.94,0); shape.lineTo(-0.94,0.18); shape.quadraticCurveTo(-0.92,0.195,-0.89,0.174); shape.lineTo(-0.20,0); shape.closePath();
  const side = new THREE.Mesh(new THREE.ShapeGeometry(shape),rampMat.clone()); side.position.z=0.121; RAMP.add(side);
  const edge = new THREE.Line(new THREE.BufferGeometry().setFromPoints([v3(-0.92,0.182,0.122),v3(-0.20,0.002,0.122)]),new THREE.LineBasicMaterial({color:'#FFFFFF'})); RAMP.add(edge);
  RAMP.position.set(0,SIDA+0.002,0.30);

  const PULKA = kort(tex(trim(pulkaI)),0.105,-0.84,0.35);
  const PALL = kort(tex(trim(pallI)),0.15,0.31,0.29);
  const CH = duk(muggI.width,muggI.height), cx=CH.getContext('2d'); cx.drawImage(muggI,0,0);
  cx.fillStyle='#76513D'; cx.beginPath(); cx.ellipse(304,78,249,33,0,0,Math.PI*2); cx.fill();
  cx.strokeStyle='#AE7A52'; cx.lineWidth=7; cx.beginPath(); cx.ellipse(304,78,222,22,0.02,0.1,2.8); cx.stroke();
  const MUGG = kort(tex(trim(CH)),0.075,-0.28,0.39);
  const VANTE = kort(tex(trim(vanteI)),0.063,KVIST.x,KVIST.z,{y:KVIST.y,flik:false});

  // Fågelmat är små frön, ritade i samma kod som övriga små effekter. Inget nytt bildoriginal.
  const FC=duk(512,320), fx=FC.getContext('2d');
  const seeds=Array.from({length:15},(_,i)=>[90+(i*83%330),115+(i*47%105),12+(i%3)*2,6+(i%2)*2,(i*0.73)%3]);
  for(const [x,y,rx,ry,a] of seeds){fx.fillStyle='#FFFFFF';fx.beginPath();fx.ellipse(x,y,rx+4,ry+4,a,0,Math.PI*2);fx.fill();fx.fillStyle=iColor(x);fx.beginPath();fx.ellipse(x,y,rx,ry,a,0,Math.PI*2);fx.fill();}
  function iColor(x){return x%3<1?'#76513D':'#B98950';}
  const MAT = kort(tex(trim(FC)),0.043,0.26,0.39,{flik:false});
  const DRAW = {
    pulka:{k:PULKA,src:SRC.pulka,r:ruta(pulkaI),json:'/assets/rekvisita/pulka/cut/pulka-kontur.json'},
    pall:{k:PALL,src:SRC.pall,r:ruta(pallI),json:'/assets/rekvisita/pall/cut/pall-tunn-kontur.json'},
    mugg:{k:MUGG,src:CH.toDataURL(),r:ruta(CH),json:'/avsnitt/066-kaninen-och-vanten-i-boken/kod/mugg-kontur.json'},
    mat:{k:MAT,src:FC.toDataURL(),r:ruta(FC),drag:['M82 175 Q220 70 422 150 Q457 216 292 229 Q120 242 82 175 Z','M120 174 L165 151 M205 192 L249 165 M295 143 L335 161 M350 197 L385 177']},
  };
  const VY = {
    in:()=>[v3(0.03,1.08,2.26),v3(0,0.34,-0.07),34],
    uppslag:()=>[v3(0.06,1.06,2.24),v3(0.04,0.31,-0.03),34],
    start:()=>[v3(-0.58,0.74,1.52),v3(-0.60,0.39,0.29),33],
    ak:()=>[v3(-0.24,0.81,1.78),v3(-0.26,0.31,0.27),34],
    trad:()=>[v3(0.57,0.70,1.38),v3(0.50,0.34,0.17),32],
    vante:()=>[v3(0.56,0.64,1.04),v3(KVIST.x,KVIST.y-0.012,KVIST.z),30],
    pall:()=>[v3(0.43,0.67,1.18),v3(0.39,0.25,0.25),32],
    fika:()=>[v3(-0.01,0.60,1.11),v3(-0.04,0.27,0.35),32],
    mat:()=>[v3(0.22,0.55,1.05),v3(0.22,0.16,0.36),30],
    hejda:()=>[v3(-0.03,0.60,1.12),v3(-0.04,0.29,0.35),32],
  };
  return { ...motor, insida, satt, BAK, MOLN, TRAD, RAMP, PULKA, PALL, MUGG, VANTE, MAT, DRAW, VY, muggBild:CH.toDataURL(), muggI,
    fagelFot:(i=1)=>{const p=sittplats(i,1);return v3(TR.x+(p.x-400)*TR.h/1000,SIDA+(1000-p.y)*TR.h/1000,TR.z+0.02);} };
}
