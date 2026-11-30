// 069: måtten och platserna (utan three, så att node kan läsa rader.mjs)
export const BOK = 2.5, FH = 0.33, FOT = 925, TOPP = 80, E = FH / (FOT - TOPP);   // E: riggens px → världen
export const SKK = 0.849 * E;                       // skottkärrans px → världen (måtten ur grind 2)
export const TASS = 356 * E;                        // övre tassens spets i knuffposen, till vänster om rävens mitt
export const GREPP = TASS + 912 * SKK;              // kärrans vänsterkant → rävens mitt när tassen ligger på skaftet
export const TRADX = { rott: 0.12, gult: 0.58, gront: 1.04 }, TRADZ = { rott: -0.06, gult: -0.13, gront: -0.06 }, TRADH = { rott: 0.6, gult: 0.58, gront: 0.6 }, STAM = { rott: 0.062, gult: 0.049, gront: 0.036 };   // höjd och stammens halva bredd vid tassarna
export const vidTrad = n => [TRADX[n] + STAM[n] + TASS, TRADZ[n] + 0.06];      // räven, tassarna på stammens kant
export const karraTrad = n => [vidTrad(n)[0] - GREPP, TRADZ[n] + 0.1];   // kärran: skaften vid tassarna, baljan under kronans vänsterkant
export const FRAMME = [-0.04, 0.12];                // räven när kärran är framme
export const HOG1 = [-1.2, 0.3], IG = [-1.0, 0.34], HOG2 = [-0.78, 0.36], IGH = 0.135, AH = 162 * E;
export const KRATTA = [-0.7, 0.5], KRH = 693 * E, KARRA = [0.62, 0.2];   // där kritan ritar (kärran: vid det gröna trädet)
