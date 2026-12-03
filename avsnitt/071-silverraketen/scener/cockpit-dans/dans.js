// 071: katten dansar inne i raketen under samlingen (Sanna 2026-12-03 2:32: "stickers center no planet or rocket with cat",
// "some other shot of inside rocket with cat dancing to song"). Samma cockpit som 03d (../cockpit/scen.js), alla lampor tända.
// Hela samlingen i ny sångtid 135,4–149,6; satt-ihop klipper in bitar av den i slutet där klippen till fönstren låg.
// Dansen som discot (lk-figur 3c): tyngden på slaget, huvudet 0,22 slag efter, armarna turas om att åka upp över panelen.
const D0 = 135.4, D1 = 149.6, NP = 0.54671, NB0 = 88.5553;   // takten mätt i discot (samma tagning)
window.DURATION = D1 - D0; window.SANG = [D0, D1]; window.LJUD = [];
const G = y => Math.sin(Math.PI / 2 * Math.cos(Math.PI * y));
function dansKatt() {
  const L = F.L, x = (NU - NB0) / NP, s = G(x), e = G(x - 0.22), ner = (1 + Math.cos(2 * Math.PI * x)) / 2;
  const c = ((x % 4) + 4) % 4, hv = Math.sin(Math.PI / 2 * c) ** 2 * (c < 2 ? 1 : 0), vv = c >= 2 ? Math.sin(Math.PI / 2 * (c - 2)) ** 2 : 0;   // höger arm upp i två slag, sedan vänster
  const f = ans(L, 'glad', 'jatteglad', ((x % 8) + 8) % 8 >= 5 ? 1 : 0);   // hårt byte: aldrig halva ögon
  F.rita({ ...f, titt: [6 * e, -4] }, pos(L, { x: 26 * s, luta: 4 * s, rikt: 0.12 * e, lyft: -14 * (1 - ner), strack: -0.02 * ner, bred: 0.014 * ner, armar: [-40 + 125 * vv, -40 + 125 * hv] }, liv(0.6)), false);
  FT.vis(false); medaljPa(F, 2 * G(x - 0.4));   // halsbandet från månen
}
let STALLD = false;
window.seek = t => {
  if (!STALLD) { F.stall(900, 930, 0.95); STALLD = true; }   // lite högre än i 03d: halsbandet och armarna syns över panelen
  NU = Math.min(D0 + t, D1 - 0.001);
  panel(); dansKatt();
  const x = (NU - NB0) / NP, p = Math.exp(-6 * (((x % 1) + 1) % 1));
  kamera(1.06 + 0.006 * p, 960, 540);   // halvnära, en liten puls på slaget
  $('over').innerHTML = `<rect width="1920" height="1080" fill="#FFB27A" opacity="0.07" style="mix-blend-mode:soft-light"/><rect width="1920" height="1080" fill="url(#vinjettc)" opacity="0.13"/>`;
  boil(NU); window.kant?.uppdatera();
};
