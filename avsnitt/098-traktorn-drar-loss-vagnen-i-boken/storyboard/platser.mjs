// 098: platserna i världen (x, z), delade av varlden.js (three.js), rader.mjs (Node) och kort.html (samma tal står där).
export const VAGN = [-0.38, 0.15];       // vagnens mitt; bakhjulet (vänster) står i lerpölen
export const POL = [-0.5, 0.16, 0.46];   // lerpölen [x, z, bredd]
export const HAST = [0.02, 0.15];        // hästen framför vagnen, dragen
export const HASTSIDA = [-0.74, -0.06];  // hästen kliver åt sidan, på gräset bakom vagnen: rep, vagn och traktor är fria
export const TRAK = [0.24, 0.13];        // traktorn framför vagnen, repet kort (Sanna 2026-12-17: "make rope shorter so tractor is closer to cart"); traktorn är 1,15 × större (2026-12-18), lika långt rep
export const TRAKIN = 0.29;              // först (rad 10–11) stannar den så här mycket längre till höger, framför hästen; backar närmare på rad 12 när hästen gått undan
export const PUFF = [0.3, -2.3, 0.52];  // avgaspuffarna bakom den närmaste kullen [x, z, höjd]
export const STALL = [2.75, -0.75];      // stallet, längst till höger
export const HEM = 1.25;                 // så långt åker ekipaget på hemvägen (rad 23)
