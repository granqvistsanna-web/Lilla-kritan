// Scenen till hjältebilderna, i miniatyrens egna px (1280 × 720).
(async () => {
const Q = new URLSearchParams(location.search), B = Q.has('b'), $ = id => document.getElementById(id);
const M = '/avsnitt/113-borsta-tanderna-i-tva-minuter/fframes/media/';
const TUNN = /\/(?:cut[^/]*)\/((?:lage|zebbe|allie)-(?!nos)[\w-]+\.png)$/;   // delarna som filmen har med tunnare vit kant

// väggen ur badrumsbilden (1376 × 768): bara kakel, inget golv i A
const vagg = (x, y, s) => { $('rum').innerHTML = `<image href="${M}badrummet-v1.jpeg" width="1376" height="768" transform="translate(${x} ${y}) scale(${s})"/><rect width="1280" height="720" fill="url(#ljus)"/>`; };

async function djur(L, x, y, s, f, p) {
  const g = L.figur(x, y, s, $('figurer'));
  for (const im of g.querySelectorAll('image')) { const m = im.getAttribute('href').match(TUNN);
    if (m && (await fetch(M + m[1], { method: 'HEAD' })).ok) im.setAttribute('href', M + m[1]); }
  L.rita(g, f, p);
  // mjuk skugga på väggen bakom kroppen
  const k = g.querySelector('.kropp > image').cloneNode(), sk = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  sk.setAttribute('transform', `translate(14 18) ${g.getAttribute('transform')}`); sk.setAttribute('filter', 'url(#mjuk)'); sk.setAttribute('opacity', '.28');
  k.setAttribute('style', 'filter:brightness(0)'); sk.append(k); $('figurer').insertBefore(sk, g);
  return g;
}
const bubbla = ([x, y, r]) => `<g fill="none" stroke="#fff" stroke-linecap="round" opacity=".75"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".12" stroke-width="3"/><path d="M${x - r * .6} ${y - r * .15} A${r * .62} ${r * .62} 0 0 1 ${x - r * .1} ${y - r * .6}" stroke-width="3.5"/></g>`;

const lejon = await v2rigg('lejonet-lage', 'premium-v3');
if (!B) {   // A: lejonet nära, borsten på övre raden, tänderna till höger är redan vita och de till vänster är kvar
  vagg(-560, -120, 1.5);
  const f = { ...lejon.param('gapar'), titt: [1, 1], mun: [70, 50, .72, 467], tander: [0, 0, 1, 1, 0, 0, 1, 1] };
  const p = { ...lejon.blandaPose('neutral', 'borstar', 1), hand: 0, borstX: -.38, borstY: -.7, skum: .8 };
  await djur(lejon, 885, 972, 1.09, f, p);
  $('over').innerHTML = [[1222, 92, 22], [1246, 158, 11]].map(bubbla).join('')
    + '<path d="M0 -24 Q3 -3 24 0 Q3 3 0 24 Q-3 3 -24 0 Q-3 -3 0 -24Z" fill="#fff" stroke="#6fc3ee" stroke-width="3" stroke-linejoin="round" transform="translate(964 474) scale(.85)"/>';
} else {   // B: alla tre med vita tandleenden, lejonet främst med borsten i tassen
  vagg(-380, -395, 1.47);
  const zebra = await v2rigg('zebran-zebbe'), alli = await v2rigg('alligatorn-allie');
  const le = L => ({ ...L.param('flinar'), glad: [0, 0], armar: [-8, -8] }), lugn = L => L.blandaPose('neutral', 'neutral', 1);
  await djur(zebra, 690, 580, .6, { ...le(zebra), armar: [-48, -8] }, lugn(zebra));
  await djur(alli, 1058, 580, .6, le(alli), lugn(alli));
  await djur(lejon, 872, 835, .6, le(lejon), { ...lejon.blandaPose('neutral', 'borstar', 1), hand: 0, borstX: -.9, borstNer: 102 });
}
document.body.dataset.klar = 1;
})();
