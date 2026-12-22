// Huvudkoll: hur mycket dinornas huvuden vrids och flyttas mellan två bildrutor. node huvudkoll.mjs ut.json 200,210 && uv run --with numpy python huvudkoll.py ut.json x (högst ca 30 s film åt gången)
import { createServer } from 'node:http'; import { readFile, writeFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const ROT='/Users/sannagranqvist/Documents/Lilla-kritan', TYP={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg'};
const s=createServer(async(q,r)=>{try{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);let d=await readFile(join(ROT,p));if(p.endsWith('stenar-till-frukten/index.html')){let x=d.toString();const i=x.lastIndexOf('</script>');d=x.slice(0,i)+'\nwindow.HDBG={hoppFilm,hel,BEN,LILLA,kam,r,THREE,HT,A3,FL,NY3,INTRO:4.2,SL3,ATA3,GLAD3,NAR3,UPP3,nosen,lillaNos};\n'+x.slice(i);}
r.writeHead(200,{'Content-Type':TYP[extname(p)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0);
const b=await chromium.launch({args:['--use-angle=metal','--enable-gpu']});
const del=async(a,e)=>{const p=await (await b.newContext()).newPage();p.on('pageerror',e=>console.error('SIDFEL',e.message));p.setDefaultTimeout(150000);await p.goto(`http://localhost:${s.address().port}/produktion/da2/stenar-till-frukten/index.html?snabb&film=hel&lang&kritig`,{waitUntil:'networkidle'});await p.waitForFunction(()=>window.ready&&window.HDBG,null,{polling:200});
 return p.evaluate(async([a,e])=>{const D=window.HDBG,q=new D.THREE.Quaternion(),v=new D.THREE.Vector3(),ut=[];D.r.render=()=>{};
 for(let i=a;i<e;i++){const t=i/30-D.INTRO;if(t<0)continue;await D.hoppFilm(t);D.hel.updateMatrixWorld?.(true);const o=[i/30];
  for(const B of [D.BEN,D.LILLA.B]){const h=B.head;h.updateWorldMatrix(true,false);h.getWorldQuaternion(q);h.getWorldPosition(v);const V=new D.THREE.Vector3().copy(v).project(D.kam);o.push(q.toArray(),v.toArray(),[V.x*960+960,540-V.y*540]);}
  const n=D.nosen().project(D.kam),l=D.lillaNos().project(D.kam);o.push([n.x*960+960,540-n.y*540],[l.x*960+960,540-l.y*540],D.kam.position.toArray());ut.push(o);}
 return {ut,k:{INTRO:D.INTRO,A:D.A3.T,SL3:D.SL3,ATA3:D.ATA3,GLAD3:D.GLAD3,NAR3:D.NAR3,UPP3:D.UPP3,FL0:D.FL.T0,NY:JSON.parse(JSON.stringify(D.NY3)),HT:D.HT.map(h=>h.slice(0,4))}};},[a,e]);};
const [A,E]=(process.argv[3]??'0,223.6').split(',').map(x=>Math.round(x*30)),n=1,R=await Promise.all(Array.from({length:n},(_,i)=>del(Math.round(A+(E-A)*i/n),Math.round(A+(E-A)*(i+1)/n))));
await writeFile(process.argv[2],JSON.stringify({ut:R.flatMap(x=>x.ut),k:R[0].k}));await b.close();s.close();
