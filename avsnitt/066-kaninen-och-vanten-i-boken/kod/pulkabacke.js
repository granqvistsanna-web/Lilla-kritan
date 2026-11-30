// En bred, rundad snökulle som är en del av marken, med uppgång till vänster och en längre åksida.
// Ingen plan rampfront: höjden går mjukt till noll runt hela foten.
import * as THREE from 'three';
import { duk,kritYta,tex,SIDA } from '/produktion/three-rum/popupbok/bok-parm.js';
export const XLEFT=-1.64,X0=-0.98,X1=0.03,Z=0.35,DJUP=1.10,H=0.60,BUMP_X=-0.34,XFOT=-0.24;   // foten och bulan slutar före pulkans bakdel på stopplatsen (−0,08 − 0,156)
const ease=u=>(u=Math.max(0,Math.min(1,u)),u*u*(3-2*u));
export function backeY(x){
  const base=x<X0?H*ease((x-XLEFT)/(X0-XLEFT)):H*(1-ease((x-X0)/(XFOT-X0)));
  const b=Math.max(0,1-Math.abs((x-BUMP_X)/0.10));
  return base+0.026*(0.5-0.5*Math.cos(Math.PI*b));
}
export function ytaY(x,z=0){const cross=Math.max(0,Math.cos(Math.PI*z/DJUP));return backeY(x)*cross*cross;}
// Pulkan är stel: medarna (BAK…FRAM från kortets mitt, uppmätta i bilden) vilar på ytan, och ingen del av dem går under den.
const BAK=-0.156,FRAM=0.121;
export function pulkaLage(x){
  let v=0;for(let i=0;i<6;i++){const c=Math.cos(v);v=Math.atan((backeY(x+FRAM*c)-backeY(x+BAK*c))/((FRAM-BAK)*c));}
  let y=-1;for(let i=0;i<=40;i++){const d=BAK+(FRAM-BAK)*i/40;y=Math.max(y,backeY(x+d*Math.cos(v))-d*Math.sin(v));}
  return {y,v};
}
export function skapaPulkabacke(scen){
  const g=new THREE.Group();g.position.set(0,SIDA+0.001,Z);scen.add(g);
  const C=duk(1536,960),ctx=C.getContext('2d');kritYta(ctx,C.width,C.height,'#F1F6FB','#FFFFFF','#D5E3EF',1.7);
  // Samma snöton som sidan, och en fjädermjuk övergång vid den rundade kullens fot.
  const data=ctx.getImageData(0,0,C.width,C.height);
  for(let y=0;y<C.height;y++)for(let x=0;x<C.width;x++){
    const u=x/(C.width-1),v=y/(C.height-1),a=ease(Math.min(u,1-u)/0.09)*ease(Math.min(v,1-v)/0.15);
    data.data[(y*C.width+x)*4+3]=Math.round(255*a);
  }
  ctx.putImageData(data,0,0);
  const nx=110,nz=42,positions=[],uv=[],idx=[];
  for(let iz=0;iz<=nz;iz++)for(let ix=0;ix<=nx;ix++){
    const u=ix/nx,v=iz/nz,x=XLEFT+(X1-XLEFT)*u,z=(v-0.5)*DJUP;
    positions.push(x,ytaY(x,z)+0.001,z);uv.push(u,v);
    if(ix<nx&&iz<nz){const a=iz*(nx+1)+ix,b=a+nx+1;idx.push(a,b,a+1,a+1,b,b+1);}
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
  const top=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tex(C),transparent:true,alphaTest:0.025,depthWrite:false,side:THREE.DoubleSide}));
  top.receiveShadow=true;g.add(top);
  const tracks=[-0.038,0.038].map(z=>{
    const p=Array.from({length:110},(_,i)=>{const x=-0.84+0.82*i/109;return new THREE.Vector3(x,ytaY(x,z)+0.0035,z);});
    const geo=new THREE.BufferGeometry().setFromPoints(p);geo.setDrawRange(0,0);
    const line=new THREE.Line(geo,new THREE.LineBasicMaterial({color:'#9AB9D4',transparent:true,opacity:0.29}));line.renderOrder=2;g.add(line);return line;
  });
  return {g,tracks,front:top};
}
