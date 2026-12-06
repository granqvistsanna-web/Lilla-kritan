// Körs i sidan. Textur som sitter PÅ varje sak och följer med när den rör sig (filtret ligger på sakens egen form, i sakens egna mått).
// window.lkTextur(variant) läggs på efter varje seek (049 bygger om sina figurer varje bildruta); redan märkta saker hoppas över.
(() => {
  const NS = 'http://www.w3.org/2000/svg'; let n = 0;
  const defs = () => document.querySelector('svg defs') ?? document.querySelector('svg').insertBefore(document.createElementNS(NS, 'defs'), document.querySelector('svg').firstChild);
  // Varje filter får SourceGraphic och ger tillbaka samma form (alfa oförändrad) med textur. e = enhet: ca 1 px i bild i sakens mått.
  const VAR = {
    // 1 Kritdrag: långa sneda vaxdrag, mest ljusare (pappret lyser igenom), som i den målade bilen. Bara på platta kodritade saker.
    kritdrag: (e, seed) => `
      <feTurbulence type="fractalNoise" baseFrequency="${0.012 / e} ${0.16 / e}" numOctaves="2" seed="${seed}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2.6 0 0 0 -1.25" result="ljus"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 1.05" result="mork"/>
      <feComponentTransfer in="ljus" result="l2"><feFuncA type="linear" slope="0.16"/></feComponentTransfer>
      <feComponentTransfer in="mork" result="m2"><feFuncA type="linear" slope="0.10"/></feComponentTransfer>
      <feMerge result="t"><feMergeNode in="SourceGraphic"/><feMergeNode in="l2"/><feMergeNode in="m2"/></feMerge>
      <feComposite in="t" in2="SourceGraphic" operator="in"/>`,
    // 2 Krittryck: inget korn alls. Stora mjuka fält där kritan tryckt lite hårdare eller lösare, och en svagt mörkare kant längst ner.
    krittryck: (e, seed) => `
      <feTurbulence type="fractalNoise" baseFrequency="${0.008 / e} ${0.02 / e}" numOctaves="2" seed="${seed}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0.42 0 0 0 0.29  0.42 0 0 0 0.29  0.42 0 0 0 0.29  0 0 0 0 1" result="gra"/>
      <feBlend in="gra" in2="SourceGraphic" mode="soft-light" result="b"/>
      <feOffset in="SourceAlpha" dy="${-5 * e}" result="upp"/>
      <feComposite in="SourceAlpha" in2="upp" operator="out" result="nedkant"/>
      <feGaussianBlur in="nedkant" stdDeviation="${2.2 * e}" result="nk"/>
      <feComponentTransfer in="nk" result="nk2"><feFuncA type="linear" slope="0.2"/></feComponentTransfer>
      <feMerge result="t"><feMergeNode in="b"/><feMergeNode in="nk2"/></feMerge>
      <feComposite in="t" in2="SourceGraphic" operator="in"/>`,
    // 3 Kritkant: mitten är orörd och platt. Bara närmast kanten nöts färgen lite ljusare och kornigare, som när kritan inte når ända ut.
    kritkant: (e, seed) => `
      <feGaussianBlur in="SourceAlpha" stdDeviation="${7 * e}" result="mj"/>
      <feComponentTransfer in="mj" result="inre"><feFuncA type="linear" slope="2.2" intercept="-1.0"/></feComponentTransfer>
      <feComposite in="SourceAlpha" in2="inre" operator="out" result="ring"/>
      <feTurbulence type="fractalNoise" baseFrequency="${0.05 / e} ${0.22 / e}" numOctaves="2" seed="${seed}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  3 0 0 0 -1.2" result="ljus"/>
      <feComposite in="ljus" in2="ring" operator="in" result="lr"/>
      <feComponentTransfer in="lr" result="l2"><feFuncA type="linear" slope="0.55"/></feComponentTransfer>
      <feMerge result="t"><feMergeNode in="SourceGraphic"/><feMergeNode in="l2"/></feMerge>
      <feComposite in="t" in2="SourceGraphic" operator="in"/>`,
  };
  // Lägger filtret på el. Dragen lutar: filtret sitter på en vriden grupp runt om, saken vrids tillbaka inuti.
  function lagg(el, variant, e, lut = -32) {
    if (el.dataset.tx) return; el.dataset.tx = 1;
    const ytter = document.createElementNS(NS, 'g'), inre = document.createElementNS(NS, 'g');
    el.replaceWith(ytter); ytter.append(inre); inre.append(el);
    ytter.setAttribute('transform', `rotate(${lut})`); inre.setAttribute('transform', `rotate(${-lut})`);
    const b = ytter.getBBox(), p = 40 * e, id = 'tx' + n++, f = document.createElementNS(NS, 'filter');
    f.id = id; f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
    f.setAttribute('x', b.x - p); f.setAttribute('y', b.y - p); f.setAttribute('width', b.width + 2 * p); f.setAttribute('height', b.height + 2 * p);
    f.innerHTML = VAR[variant](e, 3 + (n * 7) % 40); defs().append(f); ytter.setAttribute('filter', `url(#${id})`);
  }
  window.lkTextur = (variant, mal) => { if (!variant) return;
    for (const [css, e] of mal) document.querySelectorAll(css).forEach(el => lagg(el, variant, e)); };
})();
