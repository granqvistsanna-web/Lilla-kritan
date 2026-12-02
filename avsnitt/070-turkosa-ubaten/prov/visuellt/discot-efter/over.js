// Prov ur granskning-visuellt.md (förslag 2): väggen och golvet i olika valörer, så att dansarna och den turkosa bubblan lyfter.
// ?v=mork (standard): djup havsturkos vägg som Blåa (012), golvet kvar. ?v=ljus: ljus mint vägg och mättat golv som Lila och Röda.
const V = new URLSearchParams(location.search).get('v') || 'mork', k = document.getElementById('kamera');
document.querySelector('svg defs').insertAdjacentHTML('beforeend', `<clipPath id="golvet"><rect y="691" width="1920" height="400"/></clipPath>
  <linearGradient id="morkvagg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F7E86"/><stop offset=".7" stop-color="#5A9CA2"/><stop offset="1" stop-color="#8CC4C2"/></linearGradient>`);
const lager = V === 'ljus'
  ? `<rect width="1920" height="691" fill="#D8F6F1" opacity=".6" clip-path="url(#vaggen)"/><rect y="691" width="1920" height="400" fill="#6CB8AE" style="mix-blend-mode:multiply"/>`
  : `<rect width="1920" height="691" fill="url(#morkvagg)" style="mix-blend-mode:multiply" clip-path="url(#vaggen)"/>`;
k.querySelector('image').insertAdjacentHTML('afterend', lager);
// såpbubblan: lite tydligare turkos kant (var .26 och .55)
const st = document.querySelectorAll('#sapa stop'); st[2].setAttribute('stop-opacity', '.42'); st[3].setAttribute('stop-opacity', '.75');
