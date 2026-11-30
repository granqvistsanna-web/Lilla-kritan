// Browserkontroll av scenens ljudreferenser, determinism, fotkontakt och fartkurva.
import {createServer} from 'node:http';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {dirname,resolve,extname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {homedir} from 'node:os';
const EP=resolve(dirname(fileURLToPath(import.meta.url)),'..'),ROOT=resolve(EP,'../..');
const {chromium}=await import(process.env.PLAYWRIGHT_MJS??join(homedir(),'.claude/skills/launch-video/scripts/node_modules/playwright/index.mjs'));
const types={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg'};
const server=createServer(async(req,res)=>{try{const path=join(ROOT,decodeURIComponent(new URL(req.url,'http://x').pathname));res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(await readFile(path));}catch{res.writeHead(404);res.end();}}).listen(0);
const browser=await chromium.launch({args:[`--use-angle=${process.env.KRITA_GL||'metal'}`,'--enable-gpu','--ignore-gpu-blocklist']});
try{
  const page=await browser.newPage({viewport:{width:960,height:540}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.goto(`http://localhost:${server.address().port}/avsnitt/066-kaninen-och-vanten-i-boken/scener/boken/index.html?snabb`,{waitUntil:'networkidle'});
  await page.waitForFunction(()=>window.ready);await page.evaluate(()=>window.ready);
  const data=await page.evaluate(()=>({duration:DURATION,prov:PROV,ljud:LJUD,
    klader:[...document.querySelectorAll('#figurer image')].map(el=>el.getAttribute('href')).filter(src=>/overall|stovel|byxa/.test(src))}));
  const missing=data.ljud.filter(a=>!existsSync(join(ROOT,a.fil))).map(a=>a.fil);
  const [a,b]=data.prov.ride,times=[a-0.6,a-0.1,a+0.35,a+1.3,data.prov.vante[0],b,b+0.5,data.prov.pall[0]+1.3,data.prov.vt.grip,data.prov.vt.on1,data.prov.kt.close+0.5,data.prov.fika[0]+1.1];
  const out=join(EP,'scener/boken/stills/qa-runda5');await mkdir(out,{recursive:true});
  const frames=[];
  for(const [i,t]of times.entries()){
    await page.evaluate(t=>window.seek(t),t);frames.push(await page.evaluate(()=>window.KONTAKT));
    await page.screenshot({path:join(out,`${String(i+1).padStart(2,'0')}.jpg`),type:'jpeg',quality:90});
  }
  const t=a+2,first=await page.evaluate(async t=>{await window.seek(t);return window.KONTAKT;},t);
  await page.evaluate(t=>window.seek(t),data.duration-2);
  const second=await page.evaluate(async t=>{await window.seek(t);return window.KONTAKT;},t);
  const deterministic=JSON.stringify(first)===JSON.stringify(second);
  const curve=await page.evaluate(({a,b})=>{const dt=0.001,sample=t=>window.RIDE_SAMPLE(t)[0];return {
    launchJump:Math.abs(sample(a+dt)-sample(a-dt)),stopJump:Math.abs(sample(b+dt)-sample(b-dt)),
    launchSpeed:(sample(a+dt)-sample(a-dt))/(2*dt),middleSpeed:(sample(a+2.3+dt)-sample(a+2.3-dt))/(2*dt),
    stopSpeed:(sample(b+dt)-sample(b-dt))/(2*dt)};},{a,b});
  // Kontakt med 6 prov/s: tassen på vantens mudd från greppet tills vanten är i riggen, och båda vantarna mot muggens sidor
  // (mitt på muddens mitt ±10 px från muggens kant när de är slutna).
  const tät=(a,b)=>Array.from({length:Math.round((b-a)*6)+1},(_,i)=>a+i/6);
  const V=data.prov.vt,K=data.prov.kt,vante=[],kopp=[];
  for(const t of tät(V.grip,V.pull1-0.01)){await page.evaluate(t=>window.seek(t),t);const k=await page.evaluate(()=>window.KONTAKT);vante.push({t:+t.toFixed(2),lage:k.vante.lage,px:k.vante.tass_mudd_px});}
  for(const t of [...tät(K.close,K.close+2),...tät(K.rel0-1,K.rel0)]){await page.evaluate(t=>window.seek(t),t);const k=await page.evaluate(()=>window.KONTAKT);kopp.push({t:+t.toFixed(2),...k.kopp});}
  // Muggen flyttar sig inte själv: kortet på sätet och muggen i tassarna ska ligga på samma plats i bild när de byts.
  const byte=[];for(const t of [...tät(K.g1,K.close+0.1),...tät(K.rel0,K.ut0-0.01)]){await page.evaluate(t=>window.seek(t),t);const k=await page.evaluate(()=>window.KONTAKT);if(k.kopp?.kort_rigg_px!=null)byte.push(k.kopp.kort_rigg_px);}
  const byteMax=byte.length?Math.max(...byte):99;
  const vanteMax=Math.max(...vante.filter(v=>v.lage!=='hålls').map(v=>v.px??99)),koppMax=Math.max(...kopp.filter(k=>k.oppen===0).map(k=>Math.max(Math.abs(k.vanster_fel),Math.abs(k.hoger_fel))));
  const contact=frames.flatMap(f=>f.sulor).map(s=>Math.abs(s.fel));
  const sideways=frames.flatMap(f=>f.sulor).map(s=>Math.abs(s.sidfel));
  const result={lage:'pass',version:data.prov.status,klader_som_ska_vara_borta:data.klader,langd:data.duration,forra_langden:283.0442,akning:b-a,anslag:data.prov.anslag,
    uttrycksbyten:data.prov.uttryck.length,webblasarfel:errors,saknade_ljud:missing,deterministisk:deterministic,
    max_sulfel:Math.max(0,...contact),vante_tass_max_px:vanteMax,kopp_kort_rigg_max_px:byteMax,kopp_vantar_max_fel:koppMax,vante_prov:vante,kopp_prov:kopp,max_sidfel:Math.max(0,...sideways),fartkurva:curve,bilder:frames};
  if(errors.length||missing.length||data.klader.length||!deterministic||!Number.isFinite(result.max_sulfel)||!Number.isFinite(result.max_sidfel)||result.max_sulfel>0.004||result.max_sidfel>0.004||curve.launchJump>0.002||curve.stopJump>0.002||!(vanteMax<=4)||!(koppMax<=2)||!(byteMax<=3))result.lage='revise';
  await writeFile(join(EP,'prov/qa-runda5.json'),JSON.stringify(result,null,2));
  console.log(JSON.stringify({...result,bilder:frames.length}));
  if(result.lage!=='pass')process.exitCode=1;
}finally{await browser.close();server.close();}
