// Klipp bara visningen till färgytans kontur: originalbildens pixlar är oförändrade.
// Motorn lägger sedan den gemensamma vita kanten runt hela saken, utan dubbla kanter.
export async function visa(g, B) {
  await gissa.kor(g);
  const NS = 'http://www.w3.org/2000/svg', defs = document.querySelector('svg defs');
  const s = 1024 / Math.max(B.w, B.h), ox = (1024 - B.w * s) / 2, oy = (1024 - B.h * s) / 2;
  const klipp = document.createElementNS(NS, 'clipPath'), bana = document.createElementNS(NS, 'path');
  klipp.id = 'bildens-fargyta';
  bana.setAttribute('d', B.siluett);
  bana.setAttribute('transform', `translate(${ox} ${oy}) scale(${s})`);
  klipp.append(bana); defs.append(klipp);
  document.querySelector('#ritning image').setAttribute('clip-path', 'url(#bildens-fargyta)');
}
