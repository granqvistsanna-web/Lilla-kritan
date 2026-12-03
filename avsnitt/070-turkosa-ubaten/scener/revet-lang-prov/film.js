// 070 prov "revet-lang-prov": kit.js resa() i utsnitt B (z 2,4, lite högre) och C (z 3,2), med bubblan med något i, snäckan och sjöhästen.
function bild1(S) {
  const z = S < 34 ? RESA_Z : NARA_Z, u = resaLage(S), [fx, fy] = fonsterMitt(u);
  const mitt = S < 34 ? fragaBubbla(fx + 330, fy - 40, 120, 'snacka', S) : '';
  resa(S, { z, alma: ALMA(S, [[0, 'glad'], [34, 'jatteglad']]), mitt });
  if (S >= 34) { sjohast(F(), fx + 330, fy, 260, S); snacka(F(), fx - 280, fy + 250, 150, S); }
}
kor({ fran: 30, till: 38, bilder: [[30, bild1]] });
