// En liten uppfällbar snöbacke: målad pappersfront och en verklig ovansida för pulkans medar.
import * as THREE from 'three';
import { duk,kritYta,tex,SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
import { djup } from '/produktion/three-rum/popupbok/uppslag.js';
export const X0=-1.02,X1=-0.16,Z=0.35,DJUP=0.25,H=0.20;
export function backeY(x){const u=Math.max(0,Math.min(1,(x-X0)/(X1-X0)));return H*(1-u*u*(3-2*u));}
export function backeLutning(x){const d=0.005;return Math.atan2(backeY(x+d)-backeY(x-d),2*d);}
export function skapaPulkabacke(scen){
  const g=new THREE.Group();g.position.set(0,SIDA+0.001,Z);scen.add(g);
  const C=duk(1280,420),ctx=C.getContext('2d'),grain=duk(1280,420);kritYta(grain.getContext('2d'),1280,420,'#F0F5FA','#FFFFFF','#D5E2EF',2.0);
  const pts=Array.from({length:65},(_,i)=>{const x=X0+(X1-X0)*i/64;return [(x-X0)/(X1-X0)*1250+15,402-backeY(x)/0.22*380];});
  function profile(){ctx.beginPath();ctx.moveTo(pts[0][0],402);for(const [x,y] of pts)ctx.lineTo(x,y);ctx.lineTo(1265,402);ctx.closePath();}
  ctx.fillStyle='#FFFFFF';profile();ctx.strokeStyle='#FFFFFF';ctx.lineWidth=14;ctx.lineJoin='round';ctx.stroke();ctx.fill();
  ctx.save();profile();ctx.clip();ctx.drawImage(grain,0,0);ctx.globalAlpha=0.5;ctx.strokeStyle='#BDD2E7';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y+9):ctx.moveTo(x,y+9));ctx.stroke();ctx.restore();
  const map=tex(C),frontGeo=new THREE.PlaneGeometry((X1-X0)*1280/1250,0.22*420/380),front=new THREE.Mesh(frontGeo,new THREE.MeshLambertMaterial({map,alphaTest:0.5,side:THREE.DoubleSide}));
  front.position.set((X0+X1)/2,0.22*420/380/2-0.010,DJUP/2+0.001);front.castShadow=true;front.customDepthMaterial=djup(map);g.add(front);
  const positions=[],uv=[],idx=[];for(let i=0;i<=64;i++){const u=i/64,x=X0+(X1-X0)*u,y=backeY(x)+0.002;positions.push(x,y,-DJUP/2,x,y,DJUP/2);uv.push(u,0,u,1);if(i<64){const n=2*i;idx.push(n,n+1,n+2,n+1,n+3,n+2);}}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const top=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex(grain),side:THREE.DoubleSide}));top.receiveShadow=true;g.add(top);
  // Medspåren växer fram bakom pulkan när den åker, en tunn linje per med.
  const tracks=[-0.038,0.038].map(z=>{const p=Array.from({length:90},(_,i)=>{const x=-0.84+0.82*i/89;return new THREE.Vector3(x,backeY(x)+0.004,z);});
    const geo=new THREE.BufferGeometry().setFromPoints(p);geo.setDrawRange(0,0);const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color:'#9AB9D4',transparent:true,opacity:0.32}));g.add(line);return line;});
  return {g,tracks,front};
}
