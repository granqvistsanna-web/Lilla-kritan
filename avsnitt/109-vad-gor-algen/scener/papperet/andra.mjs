// 109, grind 6: det filmen ändrar i animatikens rader. { radens id: { d, malin } }
//   d      raden behöver längre tid för en riktig rörelse (gå in i bild, plocka upp äpplet, gå till nästa sak, hoppa av rutschkanan)
//   malin  repliken flyttas ([[replikens nr, s in]]), så att hon talar efter det som händer
// Ljuden till rörelserna (steg, hopp, tuggor, knarr) står bredvid rörelserna i alg.js (LJ och EFFEKTER).
export const ANDRA = {
  '01': { d: 6.5 },    // går in lugnt (3,3 s), vinkar klart
  '06s': { d: 6.8 },   // mallig, ser äpplet, går dit på riktigt
  '07': { d: 5.6 },    // plockar upp äpplet och hinner ta tuggan före gisspausens slut
  '10s': { d: 7.5 },   // klappar magen, ser rutschkanan, går hela vägen fram till stegen (1 346 px, utan klipp)
  '21s': { d: 7.7 },   // reser sig och hoppar av, glada hoppet, går hela vägen mot gungan (utan klipp)
  '25s': { d: 7.1 },   // gungan stannar, fnissar, hör kaninen, går till sandlådan
  '39': { d: 5.6, malin: [['39', 2.5]] },   // stannar, gäspar klart, sedan frågan och en gäspning till
};
// musiken: som i Kritans ABC (0,52 × 0,4 i scenen); animatikens 0,12 hördes knappt under Malin (Sanna 2026-12-24: "consider adding nice bg music")
export const MUSIKVOL = 0.2;
