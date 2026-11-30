// Pulkabacken som papper i pop-up-boken: ett böjt snöark att åka på, med en klippt kritkulle fram (samma snö som 064:s kullar).
import * as THREE from 'three';
import { duk,kritYta,tex,SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
export const XLEFT=-1.92,XV=-1.38,X0=-1.09,X1=0.03,Z=0.35,DJUP=0.32,H=0.45,BUMP_X=-0.34,XFOT=-0.24;   // foten och bulan slutar före pulkans bakdel på stopplatsen (−0,08 − 0,156)
const ease=u=>(u=Math.max(0,Math.min(1,u)),u*u*(3-2*u));
export function backeY(x){
  const base=x<XV?H*ease((x-XLEFT)/(XV-XLEFT)):x<X0?H:H*(1-ease((x-X0)/(XFOT-X0)));
  const b=Math.max(0,1-Math.abs((x-BUMP_X)/0.09));
  return base+0.035*(0.5-0.5*Math.cos(Math.PI*b));
}

// Pulkan är stel: medarna (BAK…FRAM från kortets mitt, uppmätta i bilden) vilar på ytan, och ingen del av dem går under den.
const BAK=-0.156,FRAM=0.121;
export function pulkaLage(x){
  let v=0;for(let i=0;i<6;i++){const c=Math.cos(v);v=Math.atan((backeY(x+FRAM*c)-backeY(x+BAK*c))/((FRAM-BAK)*c));}
  let y=-1;for(let i=0;i<=40;i++){const d=BAK+(FRAM-BAK)*i/40;y=Math.max(y,backeY(x+d*Math.cos(v))-d*Math.sin(v));}
  return {y,v};
}
export function skapaPulkabacke(scen){
  const g=new THREE.Group();g.position.set(0,SIDA+0.001,Z);scen.add(g);
  const krita=(w,h,f)=>{const c=duk(w,h);kritYta(c.getContext('2d'),w,h,...f,1.2);return c;};
  const F=DJUP/2,n=160,xs=Array.from({length:n+1},(_,i)=>XLEFT+(XFOT-XLEFT)*i/n);
  // arket: böjt efter backen, vitt
  const pos=[],uv=[],idx=[];
  xs.forEach((x,i)=>{for(const k of [0,1]){pos.push(x,backeY(x)+0.001,k?F:-F);uv.push(i/n,1-k);}
    if(i<n){const a=i*2;idx.push(a,a+1,a+2,a+2,a+1,a+3);}});
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const top=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex(krita(1536,400,['#F7F9FC','#FFFFFF','#E4ECF6'])),side:THREE.DoubleSide}));
  top.receiveShadow=true;g.add(top);
  // framsidan: urklippt kulle med ljusblå nederdel, kritbågar och vit kant, som 064:s kullar
  const PX=1100,W=Math.round((XFOT-XLEFT)*PX),HH=Math.round((H+0.03)*PX),C=duk(W,HH),c=C.getContext('2d');
  const form=d=>{c.beginPath();c.moveTo(0,HH);xs.forEach(x=>c.lineTo((x-XLEFT)*PX,HH-backeY(x)*PX+d));c.lineTo(W,HH);c.closePath();};
  form(0);c.fillStyle='#FFFFFF';c.fill();
  const yta=krita(W,HH,['#F1F6FC','#FFFFFF','#DCE7F3']),y=yta.getContext('2d'),gr=y.createLinearGradient(0,0,0,HH);
  gr.addColorStop(0,'rgba(191,211,234,0.08)');gr.addColorStop(0.55,'rgba(180,204,232,0.24)');gr.addColorStop(1,'rgba(165,193,224,0.46)');y.fillStyle=gr;y.fillRect(0,0,W,HH);
  y.strokeStyle='rgba(255,255,255,0.75)';y.lineWidth=9;y.lineCap='round';
  for(const [a,b,d] of [[-1.72,-1.48,52],[-1.66,-1.54,92],[-1.00,-0.58,56],[-0.88,-0.64,98]]){y.beginPath();for(let i=0;i<=30;i++){const x=a+(b-a)*i/30;y[i?'lineTo':'moveTo']((x-XLEFT)*PX,HH-backeY(x)*PX+d);}y.stroke();}
  c.save();form(13);c.clip();c.drawImage(yta,0,0);c.restore();
  const fg=new THREE.PlaneGeometry(XFOT-XLEFT,HH/PX);fg.translate((XFOT+XLEFT)/2,HH/PX/2,F);
  const front=new THREE.Mesh(fg,new THREE.MeshLambertMaterial({map:tex(C),alphaTest:0.5,side:THREE.DoubleSide}));front.castShadow=true;g.add(front);
  // medspåren på arket
  const tracks=[-0.038,0.038].map(z=>{
    const p=Array.from({length:110},(_,i)=>{const x=-1.06+1.04*i/109;return new THREE.Vector3(x,backeY(x)+0.0035,z);});
    const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(p),new THREE.LineBasicMaterial({color:'#9AB9D4',transparent:true,opacity:0.4}));
    line.geometry.setDrawRange(0,0);line.renderOrder=2;g.add(line);return line;
  });
  return {g,tracks,front};
}
