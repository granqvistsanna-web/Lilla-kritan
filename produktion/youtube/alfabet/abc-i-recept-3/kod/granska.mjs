// Browserkontroll, nyckelbilder, aktiva röstklipp och överlappningar. Kör från repots rot.
import {createServer} from 'node:http';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {join,extname} from 'node:path';
import {homedir} from 'node:os';
const {chromium}=await import(join(homedir(),'.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const root=process.cwd(),base='produktion/youtube/alfabet/abc-i-recept-3';
const out=join(root,base,'granskning/scen');await mkdir(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.m4a':'audio/mp4'};
const missing=[],errors=[],warnings=[];
const server=createServer(async(req,res)=>{try{const p=join(root,decodeURIComponent(new URL(req.url,'http://x').pathname));const data=await readFile(p);res.writeHead(200,{'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(data);}catch{if(!req.url.includes('favicon'))missing.push(req.url);res.writeHead(404);res.end();}}).listen(0);
const browser=await chromium.launch(),page=await browser.newPage({viewport:{width:1280,height:720}});
try{
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='warning')warnings.push(m.text());});
 await page.goto(`http://localhost:${server.address().port}/${base}/index.html`,{waitUntil:'networkidle'});
 await page.waitForFunction(()=>window.ready,{timeout:20000});
 const result=await page.evaluate(()=>({langd:window.DURATION,tider:window.I_TIDER,status:window.I_STATUS,ljud:window.LJUD}));
 const t=result.tider;
 const samples=[['intro',9],['igelkott-skiss',t.igelkott-1],['igelkotten',t.igelkott+2],['pottan',t.potta+1],['isen',t.is+2],['tass',t.tass],['igloo-skiss',t.igloo-2],['igloon',t.igloo+2],['gomd',t.gomd+1],['tittut',t.kika+1],['lek',t.lek+10],['mur',t.disco-24],['disco',t.disco+3],['dans-gul',t.disco+8.2],['gunga',t.disco+10.5],['pyramid',t.disco+19],['dans-lila',t.disco+22.3],['slut',t.disco+25.6],['hejda',result.langd-1.2]];
 for(const [name,time]of samples){await page.evaluate(t=>window.seek(t),time);await page.screenshot({path:join(out,`${name}.png`)});}
 const malin=JSON.parse(await readFile(join(root,base,'malin-klipp.json'),'utf8'));
 const olivia=JSON.parse(await readFile(join(root,base,'olivia-klipp.json'),'utf8'));
 const records=new Map([...malin,...olivia].map(r=>[r.id,r]));
 const speech=result.ljud.filter(x=>x.tal).map(x=>({...x,id:x.fil.split('/').at(-1).replace('.m4a','')}));
 // sången är slutet (30/11): de gamla slutreplikerna och snurr-replikerna spelas inte
 const UTE=new Set(['n-allt-for-idag','n-slut-igelkott','n-slut-is','n-slut-igloo','n-tack-slut','n-isen-snurrar','n-igloon-snurrar']);
 const used=new Set(speech.map(x=>x.id));
 result.oschemalagda=[...records.keys()].filter(x=>!used.has(x)&&!UTE.has(x));
 const overlaps=[];
 speech.sort((a,b)=>a.t-b.t);
 for(let i=0;i<speech.length;i++)for(let j=i+1;j<speech.length;j++){
  const a=speech[i],b=speech[j],end=a.t+(records.get(a.id)?.langd??0);
  if(b.t>=end-.03)break;
  if([a.id,b.id].includes('x-halsar')&&[a.id,b.id].includes('p-hej-da-slut'))continue;
  overlaps.push([a.id,b.id,+(end-b.t).toFixed(3)]);
 }
 result.taloverlapp=overlaps;result.saknadeFiler=[...new Set(missing)];result.sidfel=errors;result.varningar=warnings;result.bilder=samples;
 result.repliker=speech;delete result.ljud;
 await writeFile(join(out,'rapport.json'),JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({langd:result.langd,tider:t,saknade:result.saknadeFiler,sidfel:errors,varningar:warnings,oschemalagda:result.oschemalagda,taloverlapp:overlaps,bilder:out},null,2));
 if(errors.length||missing.length||overlaps.length||result.oschemalagda.length)process.exitCode=1;
}finally{await browser.close();server.close();}
