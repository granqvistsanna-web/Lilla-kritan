// 097: scenens rader är storyboardens (../../storyboard/rader.mjs). Enda skillnaden: stängningen (rad 39) är SLUTET.langd, 3,05 s
// (som 062–065 och 093), för att ingen figur skuttar in framför boken efteråt (090/091:s 7,75 s). Rörelsens ljud läggs i boken.js (EXTRA).
export * from '../../storyboard/rader.mjs';
import { RADER as SB } from '../../storyboard/rader.mjs';
export const RADER = SB.map(r => r.id === '39' ? { ...r, d: 3.05 } : r);
