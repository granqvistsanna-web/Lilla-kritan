// Klistras in i Studios sida (javascript_tool) en gång per kanal, i ett { }-block. Kanalen läses ur sidan (lk.ch): kontrollera den i svaret.
// 31/12: filerna läses som arrayBuffer (blob-läsning gav "Failed to fetch" när disken var nästan full).
// 26/12: klarar också engelska, svenska, december och shorts (utan miniatyr, taggar, spellista). Bara syntaxen är testad: kör en film ensam först.
// lk.b() tar spellistorna ur JSON-filen (pl); för de 15 från 25/12 skickas de med: lk.b(['Bajki w książeczce'])
const CH=document.querySelector('#entity-name').innerText.replace(/\s+/g,' ').trim();
const B='http://127.0.0.1:8775/',W=ms=>new Promise(r=>setTimeout(r,ms)),n=s=>(s||'').replace(/\s+/g,' ').trim(),V=e=>!!e&&e.offsetParent!==null;
const till=async(f,ms,m)=>{for(let t=0;t<ms;t+=300){const r=f();if(r)return r;await W(300)}throw new Error('timeout '+m)};
const D=()=>document.querySelector('ytcp-uploads-dialog');
window.lk={log:{},ch:CH,
// a: öppna dialogen och ladda upp filen
async a(K){
  if(n(document.querySelector('#entity-name')?.innerText)!==CH)throw new Error('channel');
  const c=[...document.querySelectorAll('ytcp-button')].find(b=>V(b)&&n(b.innerText)==='Stäng');if(c){c.click();await W(1500)}
  if(V(D()?.querySelector('#textbox')))throw new Error('old dialog open');
  [...document.querySelectorAll('button[aria-label=Skapa]')].find(V).click();await W(900);
  (await till(()=>[...document.querySelectorAll('tp-yt-paper-item')].find(e=>V(e)&&/^Ladda upp video/.test(n(e.innerText))),5000,'menu')).click();
  const i=await till(()=>D()?.querySelector('input[type=file][name=Filedata], ytcp-uploads-file-picker input[type=file]'),8000,'picker');
  const j=await fetch(B+K+'.json').then(r=>r.json());const b=await new Blob([await fetch(B+K+'.mp4',{cache:'no-store'}).then(r=>r.arrayBuffer())]);
  if(b.size!==j.size)throw new Error('size');
  const dt=new DataTransfer();dt.items.add(new File([b],K+'.mp4',{type:'video/mp4'}));i.files=dt.files;i.dispatchEvent(new Event('change',{bubbles:true}));
  await till(()=>D()?.querySelectorAll('#textbox').length>=2&&V(D().querySelector('#textbox')),20000,'form');lk.cur=K;lk.j=j;await W(2500);
  if(/uppladdningsgräns|24 timmar/.test(D().innerText))throw new Error('DAILY LIMIT');return K+' started'},
// b: text, miniatyr, barn, taggar, spellistor (P), språk; slutar med datumfältet markerat
async b(P=lk.j.pl||[]){
  const d=D(),j=lk.j,K=lk.cur,short=!j.thumbsize;await till(()=>n(d.querySelector('#textbox').innerText)===K.replace(/-/g,' '),8000,'autotitle');await W(800);
  const [t,s]=d.querySelectorAll('#textbox');
  for(const [e,v] of [[t,j.title],[s,j.desc]]){e.focus();document.execCommand('selectAll');document.execCommand('insertText',false,v);await W(500)}
  if(!short){const p=await new Blob([await fetch(B+K+'.png',{cache:'no-store'}).then(r=>r.arrayBuffer())]);if(p.size!==j.thumbsize)throw new Error('thumb');
  const dt=new DataTransfer();dt.items.add(new File([p],K+'.png',{type:'image/png'}));const f=d.querySelector('#file-loader');f.files=dt.files;f.dispatchEvent(new Event('change',{bubbles:true}));}
  if(!short)await till(()=>[...d.querySelectorAll('ytcp-thumbnail-uploader img, ytcp-thumbnail-editor img, ytcp-video-thumbnail-editor img')].some(i=>/^data:image|ytimg\.com/.test(i.src)),12000,'thumb shown');
  d.querySelector('[name=VIDEO_MADE_FOR_KIDS_MFK]').click();d.querySelector('#toggle-button').click();
  const g=await till(()=>d.querySelector('input[aria-label=Taggar]'),6000,'tags');await W(500);if(j.tags){g.focus();document.execCommand('insertText',false,j.tags+',');await W(800)}
  let on=[];if(P.length){d.querySelector('ytcp-text-dropdown-trigger').click();
  const pd=await till(()=>{const x=document.querySelector('ytcp-playlist-dialog');return V(x?.querySelector('label'))&&x},8000,'pl');await W(2500);
  const all=[...pd.querySelectorAll('label')];
  for(const l of all){const c=l.querySelector('ytcp-checkbox-lit');if(P.includes(n(l.innerText))&&!c.checked){c.click();await W(300)}}
  on=all.filter(l=>l.querySelector('ytcp-checkbox-lit').checked).map(l=>n(l.innerText));
  if(on.length!==P.length)throw new Error('playlists '+on+' / '+all.map(l=>n(l.innerText)));
  [...pd.querySelectorAll('ytcp-button')].find(b=>n(b.innerText)==='Klart').click();await W(900)}
  const li=d.querySelector('#language-input');(li.querySelector('ytcp-dropdown-trigger')||li).click();const L=K.slice(-2);
  const LN={de:/^Tyska$/,pl:/^Polska$/,sv:/^Svenska$/,en:/^Engelska \(USA\)$/}[L];(await till(()=>[...document.querySelectorAll('tp-yt-paper-item')].find(e=>V(e)&&LN.test(n(e.innerText))),6000,'lang')).click();await W(900);
  const r={t:n(t.innerText)===n(j.title),s:n(s.innerText)===n(j.desc),tags:d.querySelectorAll('ytcp-chip').length===(j.tags?j.tags.split(',').length:0),kids:d.querySelector('[name=VIDEO_MADE_FOR_KIDS_MFK]').getAttribute('aria-checked')==='true',lang:{de:/Tyska/,pl:/Polska/,sv:/Svenska/,en:/Engelska \(USA\)/}[L].test(li.innerText)};
  if(Object.values(r).includes(false))throw new Error(JSON.stringify(r));
  d.querySelector('#step-badge-3').click();await till(()=>V(d.querySelector('#second-container-expand-button')),8000,'vis');await W(500);
  d.querySelector('#second-container-expand-button').click();await W(1000);d.querySelector('#datepicker-trigger').click();
  const q=await till(()=>{const x=document.querySelector('ytcp-date-picker input');return V(x)&&x},6000,'date');q.focus();q.click();q.select();return on.join('+')+' ok'},
// t: markera tidsfältet
async t(){const i=D().querySelector('ytcp-datetime-picker input');i.focus();i.click();i.select();return i.value},
// c: kontrollera datum och tid mot JSON-filen, schemalägg, ge länken
async c(){const d=D(),j=lk.j,m={'01':'jan.','02':'feb.','03':'mars','12':'dec.'};const w=+j.date.slice(8)+' '+m[j.date.slice(5,7)]+' '+j.date.slice(0,4);
  const got=[n(d.querySelector('#datepicker-trigger').innerText),d.querySelector('ytcp-datetime-picker input').value];
  if(got[0]!==w||got[1]!==j.time)throw new Error('want '+w+' got '+got);
  const u=await till(()=>[...d.querySelectorAll('a')].map(a=>a.href).find(h=>/youtu\.be|\/shorts\//.test(h)),20000,'link');
  await till(()=>!/Laddar upp/.test(d.querySelector('ytcp-video-upload-progress')?.innerText||''),60000,'upload');
  if(!u)throw new Error('no link');d.querySelector('#done-button').click();lk.log[lk.cur]=[u,...got];return JSON.stringify([lk.cur,u,got])},
// e: vänta på bekräftelsen
async e(){await till(()=>{const ok=[...document.querySelectorAll('ytcp-button')].find(b=>V(b)&&n(b.innerText)==='OK');if(ok){ok.click();setTimeout(()=>D()?.querySelector('#done-button')?.click(),900)}return /ställs in som offentlig/.test(document.body.innerText)},27000,'confirm');
  return lk.cur+' '+document.body.innerText.match(/ställs in som\s+offentlig[^\n]*/)?.[0]}};
'ok'
