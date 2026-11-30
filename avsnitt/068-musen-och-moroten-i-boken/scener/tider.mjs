// en tid per rad till stillbilderna i grind 6a: 0,3 s efter repliken, eller mitt i det som händer (EGEN, s in i raden)
import { RADER, L } from '../storyboard/rader.mjs';
const EGEN = { '01': 1.2, '02': 3.2, '04': 7.5, '06': 4.3, '08': 3.2, '10': 2.55, '11': 2.9, '12': 4.05, '13': 1.3, '15': 5.8, '17': 4.2, '18': 1.3, '22': 5.5, '22b': 2, '25': 5, '28': 1.9, '30': 2.8, '36': 3.2, '37': 3.2, '40': 2.1, '43': 2.4, '47': 1.0 };
let s = 0; console.log(RADER.map(r => { const m = r.malin[0], t = s + (EGEN[r.id] ?? (m ? Math.min(r.d - 0.2, m[1] + L(m[0]) + 0.3) : r.d / 2)); s += r.d; return t.toFixed(2); }).join(' '));
