// Ligger en replik ovanpå en annan, eller på ett tydligt dinoläte? Räknat ur window.LJUD och filernas längd. Kör: node strip.mjs --js 'window.LJUD' > /tmp/l.json && node ljudkoll.mjs /tmp/l.json
import { readFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process';
const L = JSON.parse(readFileSync(process.argv[2], 'utf8')), C = {}, lg = f => C[f] ??= +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', '../../../' + f]);
const A = L.map(l => ({ ...l, n: l.fil.split('/').at(-1), s: l.t + (l.langd ?? lg(l.fil)) })), M = A.filter(l => l.fil.includes('/rost/')), D = A.filter(l => /^(dinon|lilla|pip-dino)-/.test(l.n) && l.vol > 0.3);
M.forEach((m, i) => { const f = M[i + 1]; if (f && f.t < m.s + 0.2) console.log('REPLIK I REPLIK', m.n, f.n); for (const d of D) { const o = Math.min(m.s, d.s) - Math.max(m.t, d.t); if (o > 0.12) console.log(`läte på replik ${m.n} (${m.t.toFixed(1)}–${m.s.toFixed(1)}): ${d.n} ${d.t.toFixed(1)}–${d.s.toFixed(1)}, ${o.toFixed(2)} s`); } });
console.log(M.length, 'repliker,', D.length, 'läten');
