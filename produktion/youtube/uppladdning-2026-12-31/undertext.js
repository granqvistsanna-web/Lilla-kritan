// Undertexter i Studio, en video i taget: navigera till https://studio.youtube.com/video/<id>/translations (hel sidladdning),
// klistra sedan in detta med rätt K. Kräver servern (serve/<K>.srt och serve/forsta.json med första repliken per fil).
// 31/12: "Ladda upp manuellt" lägger filen på "Engelska", inte "Engelska (USA)", så filen läggs i stället i redigeraren
// för videons eget språk (Redigera undertext, sedan menyn med tre prickar, Ladda upp fil). Byt inte video med pushState:
// sidan kan visa den förra videon. Mała Kredka har den äldre sidan (rader med Lägg till / Kopiera och redigera); skriptet klarar båda.
const K='0211-de',LANG='Tyska';
const n=s=>(s||'').replace(/\s+/g,' ').trim(),W=ms=>new Promise(r=>setTimeout(r,ms)),V=e=>!!e&&e.offsetParent!==null;
const till=async(f,ms,m)=>{for(let t=0;t<ms;t+=300){const r=f();if(r)return r;await W(300)}throw new Error('timeout '+m)};
const btn=t=>[...document.querySelectorAll('ytcp-button, button')].find(b=>V(b)&&n(b.innerText)===t);
const item=t=>[...document.querySelectorAll('tp-yt-paper-item, .first-item')].find(e=>V(e)&&n(e.innerText)===t);
let inp=null;const oc=HTMLInputElement.prototype.click;HTMLInputElement.prototype.click=function(){if(this.type==='file'){inp=this;return}return oc.call(this)};
const want=(await fetch('http://127.0.0.1:8775/forsta.json',{cache:'no-store'}).then(r=>r.json()))[K];
const row=()=>[...document.querySelectorAll('ytgn-video-translation-row')].find(e=>/\(videospråk\)/.test(e.innerText));
const hov=e=>{for(const x of [e,...e.querySelectorAll('#row-container, #cell-container, td, tr')])for(const t of ['pointerenter','pointerover','mouseenter','mouseover','mousemove'])x.dispatchEvent(new MouseEvent(t,{bubbles:t!=='mouseenter'&&t!=='pointerenter',view:window}))};
const more=async()=>{(await till(()=>document.querySelector('#more-actions-menu'),6000,'more')).click();await W(1000)};
await till(()=>btn('Redigera undertext')||btn('Lägg till språk'),15000,'page');await W(2500);
let how;
if(btn('Redigera undertext')){how='ny';for(let i=0;i<4&&!V(document.querySelector('#more-actions-menu'))&&!item('Ladda upp fil');i++){btn('Redigera undertext')?.click();await W(4000)}if(!item('Ladda upp fil')){how='ny-meny';await more()}}
else{if(!row()){btn('Lägg till språk').click();(await till(()=>item(LANG),6000,'lang')).click();await till(row,8000,'row')}await W(500);
 const b=await till(()=>{hov(row());return row().querySelector('#captions-add, #captions-edit')},8000,'rowbtn');const lab=n(b.innerText||b.getAttribute('aria-label')||b.getAttribute('tooltip-label'));
 if(b.id==='captions-add'){how='gammal';b.click();await till(()=>item('Ladda upp fil'),10000,'luf0')}
 else{how='gammal-'+lab;b.click();if(lab!=='Redigera'){(await till(()=>btn('Fortsätt'),6000,'overwrite')).click()}await W(3500);await more()}}
(await till(()=>item('Ladda upp fil'),6000,'luf')).click();
(await till(()=>btn('Fortsätt'),6000,'fortsatt')).click();await till(()=>inp,6000,'input');const a=await fetch('http://127.0.0.1:8775/'+K+'.srt',{cache:'no-store'}).then(r=>r.arrayBuffer());const dt=new DataTransfer();dt.items.add(new File([a],K+'.srt',{type:'application/x-subrip'}));inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
const first=await till(()=>{const v=[...document.querySelectorAll('textarea')].filter(V)[0]?.value;return v===want&&v},10000,'text '+K);
(await till(()=>{const b=btn('Publicera');return b&&!b.hasAttribute('disabled')&&b.getAttribute('aria-disabled')!=='true'&&b},8000,'publicera')).click();await W(6000);
K+' '+how+' | '+first+' | '+(n(document.body.innerText).match(/[^.]{0,30}undertexter har publicerats/)?.[0]||[...document.querySelectorAll('ytgn-video-translation-row')].map(e=>n(e.innerText)).join(' ## '))
