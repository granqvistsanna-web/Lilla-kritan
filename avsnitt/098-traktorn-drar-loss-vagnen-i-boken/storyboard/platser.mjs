// 098: platserna på sidan, delade av uppslaget.js (three.js), rader.mjs (Node) och kort.html (samma tal står där).
// platserna på sidan (x, z). Vägen går över sidan i z ca 0,1–0,2 (075:s vagen()), mitten ca 0,14 vid x −0,4 och 0,12 vid x 0,2
export const VAGN = [-0.38, 0.15];      // vagnens mitt; bakhjulet (vänster) står i lerpölen
export const POL = [-0.5, 0.155, 0.34];  // lerpölen [x, z, bredd]
export const HAST = [0.0, 0.15];         // hästen framför vagnen, dragen
export const HASTSIDA = [0.06, -0.06];   // hästen kliver åt sidan, på gräset mellan vägen och staketet
export const TRAK = [0.46, 0.13];        // traktorn stannar framför vagnen
export const KANIN = [0.1, 0.2];         // kaninen på vägen mellan traktorn och vagnen (knyter repet)
export const PUFF = [0.32, -0.52, 0.24]; // avgaspuffarna bakom kullen [x, z, höjd över sidan]
