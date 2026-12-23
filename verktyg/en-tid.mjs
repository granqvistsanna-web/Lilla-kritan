// Tidskarta för en engelsk version av en färdig film (2026-12-23): bilden är en ren funktion av tiden, så den engelska filmen ritar den svenska
// bilden vid en omräknad tid. Shannys repliker börjar där Malins börjar; är de längre går bilden lite långsammare fram till nästa ljud eller replik.
// Den svenska filmen rörs inte. Används av 098, Dinoland 1 (?en) och 104 (punkterna till Rust och Python).
//   node verktyg/en-tid.mjs <ut.json> <röstmapp-en> <svensk röstmapp> [fler svenska mappar …]   -> { namn: [svensk längd, engelsk längd] }
// tidskarta(malin, ljud): malin = [{ t, sv, en, ord: [[svensk s, engelsk s], …] }], ljud = [t, …] (läten och effekter som inte ska krocka med repliken)
export function tidskarta(malin, ljud = [], { efterLjud = 0.25, efterRad = 0.8 } = {}) {
  const P = [[0, 0]], M = [...malin].sort((a, b) => a.t - b.t);   // P: [svensk tid, engelsk tid]
  const fram = t => { const i = Math.max(0, P.findLastIndex(p => p[0] <= t)), [a, b] = P[i], q = P[i + 1]; return q ? b + (t - a) * (q[1] - b) / (q[0] - a) : b + t - a; };
  const satt = (t, e) => { if (t > P.at(-1)[0] + 1e-6) P.push([t, Math.max(e, P.at(-1)[1] + (t - P.at(-1)[0]) * 0.5)]); };
  M.forEach((m, i) => { const e0 = fram(m.t), slut = m.t + m.sv, nasta = M[i + 1]?.t ?? Infinity; satt(m.t, e0);
    for (const [s, e] of m.ord ?? []) satt(m.t + s, e0 + e);
    const g = Math.min(nasta, ...ljud.filter(t => t >= slut - 0.05));
    for (const [B, luft] of [[g, g === nasta ? efterRad : efterLjud], [nasta, efterRad]]) if (B < Infinity && B > P.at(-1)[0]) {
      const behov = e0 + m.en + Math.min(Math.max(B - slut, B === nasta ? 0.35 : 0.1), luft); if (behov > fram(B)) satt(B, behov); else if (B === g) satt(B, fram(B)); }
    if (nasta === Infinity && g === Infinity && m.en > m.sv) satt(slut, e0 + m.en); });
  const till = e => { const i = Math.max(0, P.findLastIndex(p => p[1] <= e)), [a, b] = P[i], q = P[i + 1]; return q ? a + (e - b) * (q[0] - a) / (q[1] - b) : a + e - b; };
  return { P, fram, till };
}
// sidan i webbläsaren: seek, DURATION och LJUD räknas om. rad(fil) -> { sv, en, fil, ord } för en replik, annars undefined
export function engelska(rad, val) {
  const L = window.LJUD, D = window.DURATION, seek = window.seek, R = L.map(c => rad(c.fil));
  const K = tidskarta(L.flatMap((c, i) => R[i] ? [{ t: c.t, ...R[i] }] : []), L.flatMap((c, i) => R[i] || c.loop || c.langd > 3 ? [] : [c.t]), val);
  window.seek = e => seek(K.till(e)); window.DURATION = K.fram(D); window.EN_KARTA = K.P;
  window.LJUD = L.map((c, i) => ({ ...c, t: K.fram(c.t), ...(R[i] && { fil: R[i].fil }), ...(c.langd != null && { langd: K.fram(c.t + c.langd) - K.fram(c.t) }) }));
  const sakta = K.P.slice(1).map((p, i) => [K.P[i][0], (p[0] - K.P[i][0]) / (p[1] - K.P[i][1])]).filter(x => x[1] < 0.75);
  window.TIDER = { ...window.TIDER, en: { langd: [D, window.DURATION], sakta: sakta.map(x => x.map(v => +v.toFixed(2))), rader: window.LJUD.flatMap((c, i) => R[i] ? [[c.fil.split('/').pop(), +c.t.toFixed(2), +(c.t + R[i].en).toFixed(2)]] : []) } };
}
if (globalThis.process?.argv[1]?.endsWith('en-tid.mjs')) {
  const { readdirSync, existsSync, writeFileSync } = await import('node:fs'), { execFileSync } = await import('node:child_process');
  const [ut, en, ...sv] = process.argv.slice(2), langd = f => +(+execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' })).toFixed(3), J = {}, saknas = [];
  for (const f of readdirSync(en).filter(f => f.endsWith('.m4a')).sort()) { const s = sv.map(d => `${d}/${f}`).find(existsSync); if (!s) saknas.push(f); else J[f.slice(0, -4)] = [langd(s), langd(`${en}/${f}`)]; }
  writeFileSync(ut, JSON.stringify(J, null, 0).replace(/\],/g, '],\n') + '\n'); console.log(ut, Object.keys(J).length, 'repliker', saknas.length ? 'utan svensk fil: ' + saknas.join(' ') : '');
}
