// 078: måtten och platserna (utan three, så att node kan läsa rader.mjs). fot = figurens fot [x, z] i boken
export const BOK = 2.5, FH = 0.33, FOT = 925, TOPP = 80, E = FH / (FOT - TOPP);   // E: rävens rigg-px → världen
export const Y = 0.075;                                   // sidans ovansida
export const PB = 0.43 / 914, GREPP = [477, 812];         // paraplyets px → världen (duken 0,43 bred, Sanna 13/12 "too large"), greppet i bilden
export const TASS = [(140 - 512) * E, (925 - 458) * E];   // vänstra tassens spets när armen är uppe (grind 2, P1)
export const LUT = -0.12;                                 // paraplyet lutar in över räven
export const MUSH = 0.115, IGH = 0.15;                    // musens och igelkottens höjd
export const HEM = [-0.2, 0.25];                          // räven med paraplyet
export const KOJA = [0.76, 0.02], KOJH = 0.6;             // kojans mitt, höjden
export const UNDER = { mus: [HEM[0] + 0.0, HEM[1] + 0.09], ig: [HEM[0] - 0.265, HEM[1] + 0.05], igNara: [HEM[0] - 0.15, HEM[1] + 0.05] };   // under paraplyet
export const INNE = { mus: [KOJA[0] + 0.02, 0.15], ig: [KOJA[0] - 0.165, 0.11], rav: [KOJA[0] + 0.0, 0.045] };
export const UTE = { rav: [0.12, 0.42], mus: [-0.09, 0.5], ig: [-0.3, 0.44] };
