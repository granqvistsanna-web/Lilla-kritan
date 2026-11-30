// Kör från repots rot. Samlar saknade filer, sidfel, nyckelbilder och verkliga repliklängder.
import {createServer} from 'node:http';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {resolve,join,extname} from 'node:path';
import {homedir} from 'node:os';
const {chromium}=await import(join(homedir(),'.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const root=process.cwd(),base='produktion/youtube/alfabet/abc-h-recept-3';
const out=join(root,base,'granskning/scen');await mkdir(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.m4a':'audio/mp4'};
const missing=[],errors=[];
const server=createServer(async(req,res)=>{try{const p=join(root,decodeURIComponent(new URL(req.url,'http://x').pathname));const data=await readFile(p);res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(data);}catch{missing.push(req.url);res.writeHead(404);res.end();}}).listen(0);
const browser=await chromium.launch(),page=await browser.newPage({viewport:{width:1280,height:720}});
try{
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://localhost:${server.address().port}/${base}/index.html`,{waitUntil:'networkidle'});
 await page.waitForFunction(()=>window.ready);
 const result=await page.evaluate(()=>({langd:window.DURATION,tider:window.H_TIDER,status:window.H_STATUS,ljud:window.LJUD}));
 const t=result.tider;
 const samples=[['intro',9],['hund-skiss',t.hund-4],['hunden',t.hund+2],['grisen',t.gris+1],['hatten',t.hatt+2],['hatt-pa',t.hattPa+1],['humlan',t.humla+2],['landning',t.landning+1],['hattvick',t.vick+0.65],['lek',t.lek+12],['disco',t.disco+9],['slut',result.langd-3]];
 for(const [name,time]of samples){await page.evaluate(t=>window.seek(t),time);await page.screenshot({path:join(out,`${name}.png`)});}
 result.saknadeFiler=[...new Set(missing)];result.sidfel=errors;result.bilder=samples;
 const speech=result.ljud.filter(x=>x.tal&&!x.fil.includes('platshallare')).map(x=>({tid:x.t,text:x.tal,fil:x.fil}));
 result.repliker=speech;delete result.ljud;
 await writeFile(join(out,'rapport.json'),JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({langd:result.langd,tider:t,saknade:result.saknadeFiler,sidfel:errors,bilder:out},null,2));
 if(errors.length||missing.length)process.exitCode=1;
}finally{await browser.close();server.close();}
