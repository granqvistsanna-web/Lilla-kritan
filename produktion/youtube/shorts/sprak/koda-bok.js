// KOPIA av produktion/three-rum/koda-i-sidan.js för sprak/render-bok.mjs (2026-12-26). Enda skillnaden: rutorna skickas var 60:e (varje nyckelruta) i stället för var 300:e, så att lite går förlorat om webbläsaren kraschar.
// Kodar filmen inne i sidan (LK_KODA=1 node render.mjs …): lagren läggs ihop på en canvas och kodas till H.264 i Macens hårdvara (WebCodecs), utan en skärmbild per ruta.
// 6–15 ms per ruta i stället för 50–59 (Dinoland, mätt 2026-12-24, produktion/da2/fframes-logg.md).
// Sidan får bestå av canvas, svg och stillastående div:ar direkt i body (vinjett, papper); annat stoppar renderingen. Var 10:e sekund jämförs rutan med en riktig skärmbild.
// fast = { nr: png-dataurl } för div:arna (render.mjs tar dem en gång). Kräver window.__skarm() -> png-dataurl. Kodade bitar POST:as till /koda i tidsordning.
export async function koda({ fast, n0, n1, fps, bitrate }) {
  const W = innerWidth, H = innerHeight, ut = document.createElement('canvas'); ut.width = W; ut.height = H; const g = ut.getContext('2d');
  const dataurl = async u => { const s = await fetch(u); if (!s.ok) throw new Error(`koda: ${u} ${s.status}`); const b = await s.blob(); return new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); };
  const bild = async u => { const im = new Image(); im.src = u; await im.decode(); return im; };
  const syns = (e, c) => c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0 && e.getBoundingClientRect().width > 0;

  // typsnittet (Fredoka från Google) måste ligga i svg:n när den ritas som bild
  let typsnitt = '';
  for (const l of document.querySelectorAll('link[href*="fonts.googleapis"]')) for (const x of (await (await fetch(l.href)).text()).split('@font-face').slice(1)) if (/U\+0000-00FF/.test(x)) {
    const u = x.match(/url\((https[^)]+)\)/)[1]; typsnitt += '@font-face' + x.replace(u, await dataurl(u)); }
  const inbaddat = {};
  const svgBild = async e => {
    let h = e.innerHTML;
    for (const [, u] of h.matchAll(/href="([^"#][^"]*)"/g)) if (!u.startsWith('data:')) inbaddat[u] ??= await dataurl(new URL(u, document.baseURI));
    h = h.replace(/href="([^"#][^"]*)"/g, (m, u) => inbaddat[u] ? `href="${inbaddat[u]}"` : m);
    const u = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="${e.getAttribute('viewBox') || `0 0 ${W} ${H}`}">${h.includes('<text') ? `<style>${typsnitt}</style>` : ''}${h}</svg>`], { type: 'image/svg+xml' }));
    try { return await bild(u); } finally { URL.revokeObjectURL(u); } };

  const lager = [];
  for (const e of document.body.children) { const c = getComputedStyle(e);
    if (['SCRIPT', 'STYLE', 'LINK'].includes(e.tagName)) continue;
    if (e.tagName === 'CANVAS') lager.push({ e, c, kalla: () => e, filter: true });
    else if (e.tagName === 'svg') lager.push({ e, c, kalla: () => e.innerHTML ? svgBild(e) : null, filter: true });
    else if (fast[e.dataset.koda]) { const im = await bild(fast[e.dataset.koda]); lager.push({ e, c, kalla: () => im }); }   // bilden har redan sin opacitet och oskärpa
    else if (syns(e, c)) throw new Error(`koda: kan inte lägga på <${e.tagName}>, rendera utan LK_KODA`); }
  lager.sort((a, b) => (+a.c.zIndex || 0) - (+b.c.zIndex || 0));
  const rita = async () => { g.fillStyle = getComputedStyle(document.body).backgroundColor; g.fillRect(0, 0, W, H);
    for (const { e, c, kalla, filter } of lager) { if (!syns(e, c)) continue; const k = await kalla(); if (!k) continue;
      g.save(); g.globalCompositeOperation = c.mixBlendMode === 'normal' ? 'source-over' : c.mixBlendMode; if (filter) { g.filter = c.filter; g.globalAlpha = +c.opacity; }
      g.drawImage(k, 0, 0, W, H); g.restore(); } };

  const prov = document.createElement('canvas'); prov.width = W; prov.height = H; const pg = prov.getContext('2d', { willReadFrequently: true });
  const punkter = k => { pg.drawImage(k, 0, 0); return pg.getImageData(0, 0, W, H).data; };
  let varst = 0;
  const jamfor = async t => { const a = punkter(ut), b = punkter(await bild(await window.__skarm())); let s = 0, fel = 0;
    for (let i = 0; i < a.length; i += 4) { const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); s += d; if (d > 16) fel++; }
    const medel = s / (W * H), andel = 100 * fel / (W * H); varst = Math.max(varst, medel);
    if (medel > 3 || andel > 0.3) throw new Error(`koda: bilden skiljer sig från sidan vid ${t.toFixed(1)} s (medel ${medel.toFixed(2)}/255, ${andel.toFixed(2)} % av punkterna), rendera utan LK_KODA`); };

  const inst = { codec: 'avc1.640028', width: W, height: H, bitrate, framerate: fps, hardwareAcceleration: 'prefer-hardware', avc: { format: 'annexb' } };
  if (!(await VideoEncoder.isConfigSupported(inst)).supported) throw new Error('koda: ingen H.264-kodare i webbläsaren, rendera utan LK_KODA');
  const del = []; let fel; const skicka = async () => { const s = await fetch('/koda', { method: 'POST', body: new Blob(del.splice(0)) });   // splice före await: kodaren lägger till rutor under tiden
    if (!s.ok) throw new Error('koda: servern tog inte emot'); };
  const enc = new VideoEncoder({ output: c => { const u = new Uint8Array(c.byteLength); c.copyTo(u); del.push(u); }, error: e => { fel = e; } });
  enc.configure(inst);
  for (let f = n0; f < n1; f++) { const i = f - n0;
    await window.seek(f / fps); await rita(); if (i % (10 * fps) === 0 || f === n1 - 1) await jamfor(f / fps);
    if (fel) throw fel;
    const v = new VideoFrame(ut, { alpha: 'discard', timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) }); enc.encode(v, { keyFrame: i % (2 * fps) === 0 }); v.close();
    while (!fel && enc.encodeQueueSize > 4) await new Promise(r => setTimeout(r, 1));
    if (i % (2 * fps) === 2 * fps - 1) { await enc.flush(); if (fel) throw fel; await skicka(); } }
  await enc.flush(); enc.close(); if (fel) throw fel; await skicka(); return varst;
}
