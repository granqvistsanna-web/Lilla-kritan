// Glidkoll: hittar fötter som glider och kroppar som snurrar på stället. node glidkoll.mjs ut.json 200,215 && uv run --with numpy python glidkoll.py ut.json (tider i filmen, 15 bilder/s; kör ca 60 s film åt gången, flera samtidigt)
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT='/Users/sannagranqvist/Documents/Lilla-kritan', TYP={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg'};
const s=createServer(async(q,r)=>{try{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);let d=await readFile(join(ROT,p));if(p.endsWith('stenar-till-frukten/index.html')){let x=d.toString();const i=x.lastIndexOf('</script>');d=x.slice(0,i)+'\nwindow.HDBG={hoppFilm,hel,BEN,BENEN,LILLA,kam,r,THREE,HT,A3,FL,NY3,INTRO:4.2};\n'+x.slice(i);}
r.writeHead(200,{'Content-Type':TYP[extname(p)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0);
const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu']});
const p=await (await b.newContext()).newPage();p.on('pageerror',e=>console.error('SIDFEL',e.message));p.setDefaultTimeout(600000);await p.goto(`http://localhost:${s.address().port}/produktion/da2/stenar-till-frukten/index.html?snabb&film=hel&lang&kritig`,{waitUntil:'networkidle',timeout:300000});await p.waitForFunction(()=>window.ready&&window.HDBG,null,{polling:200});
const [A,E]=(process.argv[3]??'0,223.6').split(',').map(x=>Math.round(x*15));let ut=[],k;
for(let i0=A;i0<E;i0+=150){const R=await p.evaluate(async([a,e])=>{const D=window.HDBG,v=new D.THREE.Vector3(),ut=[];D.r.render=()=>{};const W=o=>{o.updateWorldMatrix(true,false);return o.getWorldPosition(new D.THREE.Vector3())};
 for(let i=a;i<e;i++){const t=i/15-D.INTRO;if(t<0)continue;await D.hoppFilm(t);D.hel.updateMatrixWorld(true);
  const J=(bs)=>bs.map(b=>{const q=W(b),s=q.clone().project(D.kam);return [q.x,q.y,q.z,s.x,s.y]});
  ut.push({t:i/15,ry:D.hel.rotation.y,rf:J(D.BENEN.map(x=>D.BEN[x[2]])),rh:J([D.BEN.head]),lv:D.LILLA.grp.visible,ly:D.LILLA.grp.rotation.y,lf:J(D.LILLA.BEN_L.map(x=>D.LILLA.B[x[2]])),lh:J([D.LILLA.B.neck1]),kam:D.kam.position.toArray()});}
 return {ut,k:{A:D.A3.T,FL0:D.FL.T0,NY:JSON.parse(JSON.stringify(D.NY3)),HT:D.HT.map(h=>h.slice(0,4))}};},[i0,Math.min(E,i0+150)]);ut.push(...R.ut);k=R.k;}
await writeFile(process.argv[2],JSON.stringify({ut,k}));await b.close();s.close();
