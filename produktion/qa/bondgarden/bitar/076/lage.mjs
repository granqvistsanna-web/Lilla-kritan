import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { join, extname } from 'node:path'; import { homedir } from 'node:os';
const ROT='/Users/sannagranqvist/Documents/Lilla-kritan', { chromium } = await import(join(homedir(), '.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const TYP={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg'};
const srv=createServer(async(q,r)=>{try{const f=join(ROT,decodeURIComponent(new URL(q.url,'http://x').pathname)),d=await readFile(f);r.writeHead(200,{'Content-Type':TYP[extname(f)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0);
const E='avsnitt/076-leoparden-halsar-pa-djuren-i-boken/', b=await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']});
const F=[[79.2,84],[99,113],[152.8,163],[180,188],[216,222],[262,274],[330,336]], sid=[];
for (const d of ['.qa-fore/scener/boken','scener/boken']) { const p=await b.newPage({viewport:{width:480,height:270}}); p.setDefaultTimeout(180000);
  await p.goto(`http://localhost:${srv.address().port}/${E}${d}/index.html?snabb`,{waitUntil:'networkidle'}); await p.waitForFunction(()=>window.ready); await p.evaluate(()=>window.ready); sid.push(p); }
const las=(p,t)=>p.evaluate(async t=>{await window.seek(t);const{scen,cam}=window.QA3D,u={cam:[...cam.matrixWorld.elements,cam.fov]};let i=0;scen.updateMatrixWorld(true);
  scen.traverse(o=>{i++;let v=o.visible;for(let q=o.parent;q&&v;q=q.parent)v=q.visible;if(o.isMesh)u[i+':'+(o.name||o.parent?.name||'')]=v?[...o.matrixWorld.elements,o.material?.opacity??1]:[]});return u},t);
for(const[a,z]of F){let s=null;const ut=[];for(let t=a;t<=z+1e-6;t+=0.1){const[x,y]=await Promise.all(sid.map(p=>las(p,+t.toFixed(3))));const n=Object.keys(x).filter(k=>!y[k]||x[k].length!==y[k].length||x[k].some((v,i)=>Math.abs(v-y[k][i])>2e-4));
  if(n.length)ut.push(t.toFixed(1)+(n.includes('cam')?'K':'')+n.length)}console.log(a+'–'+z+':',ut.join(' ')||'lika')}
await b.close();srv.close();
