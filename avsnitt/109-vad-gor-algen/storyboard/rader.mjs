// 109 Vad gör älgen?: animatikens rader (grind 5). En rad per replik i manus.md, plus titeln (00), svaren (…s) och vandringarna.
//   d längd i s · malin [[replikens nr, s in]] · ljud [[fil under assets/ljud/effekter/ utan .m4a, s in, vol (toppen jämnad), { langd }]]
//   vyer [[s in, stillbild]]: lager = bilder ur riggarna (sida + kod, se bygg.mjs) eller saker, kam/folj + z = kameran, marken = klistermärken i skärmens px.
// Världen: marken på y 900, fötterna i lagrets x. En plats per sak, långt isär på samma papper.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
export const ROSTMAPP = 'vad-gor-algen';
export const MUSIK = { fil: 'assets/ljud/musik/gissa-ljudet/glad/gissa-glad-plockig.m4a', vol: 0.12 };
export const ROST = readFileSync(HÄR + '../rost.txt', 'utf8').trim().split('\n').map(l => { const [, n, s] = /^(\S+)\s+(?:\[[^\]]*\]\s*)?(.+)$/.exec(l);
  return [n, +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${ROT}assets/ljud/roster/${ROSTMAPP}/${n}.m4a`]), s]; });
const L = nr => ROST.find(r => r[0].startsWith(nr + '-'))[1];
// ---- figurerna ----
const S = { apple: 2600, kana: 6400, gunga: 10200, sand: 13600, slut: 17400 }, K = 1.5;   // platserna · K rutschkanans skala (älgen är 0,5 i riggens rutschkana, 0,75 annars)
const alg = (kod, x, o = {}) => ({ n: 'a', sida: 'alg', kod, x, ...o }), kanin = (kod, x, o = {}) => ({ n: 'k', sida: 'kanin', kod, x, ...o });
const min = (u, k = 1, mer = '') => `{...blanda('neutral','${u}',${k})${mer}}`, st = (u, pose = 'neutral', mer = '', k = 1) => `[${min(u, k)},{...blandaPose('neutral','${pose}',1)${mer}}]`;
const ser = `[{...param('glad'),titt:[12,1]},P({rikt:0.55})]`, serOver = `[{...param('overraskad'),titt:[11,0]},P({rikt:0.4})]`;
const steg = (i, r = 1, f = '') => `(([f,p])=>[{...f,titt:[${6 * r},0]${f}},p])(steg(${(0.21 + 0.417 * i).toFixed(3)},1,${r}))`;
const vink = (u = 'glad') => `ARMROR.vinka(param('${u}'),P(),0.19)`;
const apple = (t, o = {}) => ({ n: 'a', sida: 'apple', kod: `ROR.apple(${t})`, x: S.apple, spegel: true, ...o });   // speglad: äpplet ligger framför älgen när den kommer från vänster
const kana = (t, f = '') => ({ n: 'a', sida: 'kana', kod: `@${t}${f}`, x: S.kana, s: K }), gunga = (t, f = '') => ({ n: 'a', sida: 'gunga', kod: `@${t}${f}`, x: S.gunga });
const ligg = (t, f = '') => alg(f ? `(([f,p])=>[{...f,${f}},p])(ROR.lagga(${t}))` : `ROR.lagga(${t})`, S.slut);
const tomKana = kana(0, 'tom'), tomGunga = gunga(0, 'tom');
// sandlådan: hela bilden bakom, sandhögen framför fötterna och bladet
const LADA = 1.42, R = '/assets/rekvisita/', sandlada = { bild: R + 'sandlada/cut/sandlada.png', x: S.sand, y: 912 + (1024 - 696) * LADA, w: 1024 * LADA, h: 1024 * LADA };
const hog = (x, w = 520) => ({ bild: '/avsnitt/103-vad-gor-djuren-i-boken/fframes/media/sandhog.png', x, y: 628, w, h: w * 0.24 }), SANDY = 585;
const korn = (x, y) => ({ svg: Array.from({ length: 9 }, (_, i) => { const a = -0.3 - i * 0.28, r = 95 * (0.5 + ((i * 0.618) % 1) * 0.7); return `<circle cx="${x + Math.cos(a) * r * 1.3}" cy="${y + Math.sin(a) * r}" r="${7 + (i % 3) * 3}" fill="#E8C77E" stroke="#FFFDF6" stroke-width="2"/>`; }).join('') });
// kaninen gräver: spaden i höger tass, bladet ner i sandhögen
const grav = (u, h, rot, mer = '') => `(()=>{const g=window.FIG;g.querySelectorAll('.egen').forEach(e=>e.remove());const [f,p]=ARMROR.satt(${min(u)},{...blandaPose('neutral','huka',0.5)${mer}},1,${h}),[x,y]=ARMROR.tass('r',${h});
  g.querySelector('.kropp').parentNode.insertAdjacentHTML('beforeend','<image class="egen" href="/assets/rekvisita/spade-rod/cut/spade-rod-tunn.png" width="1024" height="1024" transform="translate('+(x+6)+' '+(y+4)+') rotate(${rot}) scale(0.36) translate(-512 -150)"/>');return [f,p];})()`;
const rent = kod => `(()=>{window.FIG.querySelectorAll('.egen').forEach(e=>e.remove());return ${kod};})()`;
const kGrav = (i, u = 'glad') => kanin(i % 2 ? grav(u, 2, -28) : grav(u, -24, -8), S.sand + 180, { y: SANDY });
const kStar = (u = 'glad', pose = 'neutral', x = S.sand + 180, y = SANDY, mer = '') => kanin(rent(st(u, pose, mer)), x, { y });
const aGrav = i => ({ n: 'a', sida: 'spade', kod: `ROR.grava(${[1.2, 2.35][i % 2]})`, x: S.sand - 375, y: SANDY - 24 });
const sand = (...l) => [sandlada, ...l];
// ---- kameran ---- z zoom, foten på skärmens y (standard 930)
const kam = (x, z = 1, fot = 930) => ({ kam: { x, y: 900 - (fot - 540) / z, z } });
const m = (ord, x = 1440, y = 235, d = 340, t = 0.3) => ({ ord, x, y, d, t });
const HEL = 0.78;
// stillbilder med jämna mellanrum: fn(i) ger bilden, från s till slut
const var_ = (fran, till, d, fn) => { const ut = []; for (let i = 0, t = fran; t < till - 0.05; i++, t += d) ut.push([+t.toFixed(3), fn(i)]); return ut; };
// går från x0 till x1: två stegbilder om vartannat, kameran följer
const ga = (x0, x1, fran, till, o = {}) => { const d = o.d || 0.417, n = Math.ceil((till - fran - 0.05) / d); return var_(fran, till, d, i => { const x = x0 + (x1 - x0) * (n > 1 ? i / (n - 1) : 1); return { lager: [...(o.bak || []), alg(steg(i, Math.sign(x1 - x0), o.f || ''), x), ...(o.fram || [])], utom: o.utom, ...kam(o.kx ?? x + (o.dx ?? 160), o.z || 1) }; }); };
const UK = [[S.kana - 1250, S.kana + 1250]], UG = [[S.gunga - 800, S.gunga + 800]], US = [[S.sand - 700, S.sand + 700]];   // inga tuvor bakom sakerna
const steglj = (fran, till, v = 0.22, d = 0.417) => var_(fran, till, d, i => i).map(([t, i]) => [`steg/steg-${1 + i % 4}`, t, v]);
// ---- slingans delar ----
const FRAGA = 0.6, GISS = 2.5, qd = nr => FRAGA + L(nr) + GISS;
const ordd = (nr, in_ = 0.2, ut = 0.9) => in_ + L(nr) + ut, md = nr => 0.4 + L(nr) + 0.9, ud = nr => 0.5 + L(nr) + 1.0;
const rad = (id, d, bild, vyer, malin = [], ljud = [], visa) => ({ id, d: +d.toFixed(3), bild, vyer, malin, ljud, visa });
const POPV = 0.32;
// "Jag vet! Går!": märket landar när ordet börjar (o = ordets start i filen)
const ordrad = (nr, ord, o, bild, vy, ljud = [], mx) => { const t = 0.2 + o; return rad(nr, ordd(nr), `${bild}. Märket *${ord}*`, [[0, vy], [t, { ...vy, marken: [m(ord, ...(mx || []), ...(mx ? [] : []))].map(q => ({ ...q, t: 0.02 })) }], [t + 0.16, { ...vy, marken: [m(ord, ...(mx || []))] }]], [[nr, 0.2]], [['pop/pop-2', t, ord === 'gäspar' ? 0.18 : POPV], ...ljud], 2); };

export const MARKEN = {
  'går': { skiva: '#F6DC94', tilt: -5, bild: { lager: [alg(steg(0), 0)], ...{ kam: { x: 0, y: 590, z: 1.3 } } } },
  'äter': { skiva: '#F7C9B8', tilt: 4, bild: { lager: [apple(6.2, { x: 0 })], kam: { x: 0, y: 560, z: 1.45 } } },
  'klättrar': { skiva: '#BFE0D2', tilt: -4, bild: { lager: [kana(3.55)], folj: 'a', z: 1.12, dy: 40 } },
  'åker': { skiva: '#BFD9EE', tilt: 5, bild: { lager: [kana(10.0)], folj: 'a', z: 1.05 } },
  'gungar': { skiva: '#F6DC94', tilt: -4, bild: { lager: [gunga(7.75)], folj: 'a', z: 1.15 } },
  'gräver': { skiva: '#BFD9EE', tilt: 4, bild: { lager: [kanin(grav('glad', -24, -8), 0, { y: 900 }), { bild: '/avsnitt/103-vad-gor-djuren-i-boken/fframes/media/sandhog.png', x: 10, y: 960, w: 620, h: 150 }], kam: { x: 20, y: 600, z: 1.3 } } },
  'hoppar': { skiva: '#F7C9B8', tilt: -5, bild: { lager: [alg('ROR.gladhopp(1.35)', 0)], folj: 'a', z: 1.2 } },
  'gäspar': { skiva: '#BFE0D2', tilt: 4, bild: { lager: [alg(gasp(1, 1), 0)], kam: { x: 0, y: 560, z: 1.45 } } },
  'sover': { skiva: '#D5CDE8', tilt: -3, bild: { lager: [ligg(6.5)], folj: 'a', z: 1.3, dy: -10 } },
};
// gäspningen (ny liten rörelse): munnen öppen, ögonen kniper, handen mot mulen (armen ur äpplets väg till munnen)
function gasp(k, hand) { const f = `{...blanda('glad','somnig',1),lock:[0,0],sov:${k > 0.5 ? 1 : 0},ogonY:-3,streck:0,mun:[${(12 + 12 * k).toFixed(0)},${(10 + 20 * k).toFixed(0)},0,472],oron:[14,14]}`;
  return hand ? `(()=>{const p=ROR.apple(4.5)[1];return [{...${f},armar:NEUTRAL.armar},{...p,armar:[-146,0],klapp:128,armY:-58,sakBett:0,sakMun:0,strack:0.03,upp:0.25}]})()` : `[{...${f},armar:[4,4]},P({strack:${0.04 * k},upp:${0.3 * k}})]`; }

const F = (u, mer = '') => `({...f,...${min(u)},armar:f.armar${mer}})`;   // nytt ansikte på en scenbild (kana, gunga)
const KH = { kam: { x: S.kana - 180, y: 350, z: 0.64 } }, KF = (z = 0.95, dx = 160) => ({ folj: 'a', z, dx });   // helbild på rutschkanan
const GH = { kam: { x: S.gunga, y: 420, z: 0.92 } }, GN = { kam: { x: S.gunga - 10, y: 500, z: 1.2 } };
const SH = { ...kam(S.sand, 0.8, 960) }, SN = { kam: { x: S.sand + 180, y: 420, z: 1.2 } }, SB = { kam: { x: S.sand - 30, y: 440, z: 0.95 } };
const hoppA = t => alg(`ROR.gladhopp(${t})`, S.sand + 1250), hoppK = t => kanin(rent(`ROR.hoppa(${t})`), S.sand + 1890), HK = { ...kam(S.sand + 1550, 0.82, 960) };
const kStarU = (kod) => kanin(rent(kod), S.sand + 1890);

export const RADER = [
  rad('00', 3.2, 'Tomt papper. Titeln står på papperet', [[0, { ...kam(-700) }], [0.3, { titel: 'Vad gör älgen?', ...kam(-700) }], [2.8, { ...kam(-700) }]], [], [['glimt/glimt-1', 0.3, 0.3]], 1),
  rad('01', 2.2 + L('01') + 1, 'Älgen går in från vänster, stannar och vinkar', [...ga(-1150, 0, 0, 2.0, { kx: 0 }), [2.0, { lager: [alg(st('glad'), 0)], ...kam(0) }], [3.95, { lager: [alg(vink('jatteglad'), 0)], ...kam(0) }], [5.2, { lager: [alg(vink(), 0)], ...kam(0) }]], [['01', 2.2]], [...steglj(0, 2.0), ['brum-glad/brum-glad-2', 5.0, 0.3]], 6),
  rad('02', 0.4 + L('02') + 1.1, 'Halvnära, älgen ser klurig ut', [[0, { lager: [alg('ROR.klurig(2.6)', 0)], ...kam(0, 1.25, 1035) }]], [['02', 0.4]]),
  // 1 går
  rad('03', qd('03'), 'Älgen går åt höger, kameran följer, tuvorna glider förbi. Gisspaus', ga(0, 1150, 0, qd('03')), [['03', FRAGA]], steglj(0, qd('03')), 3),
  ordrad('04', 'går', 0.86, 'Helbild', { lager: [alg(steg(0), 1230)], ...kam(1330, HEL) }, steglj(0, 2.6)),
  rad('05', md('05'), 'Närbild klövarna', var_(0, md('05'), 0.417, i => ({ lager: [alg(steg(i), 1290 + 60 * i)], ...kam(1290 + 60 * i, 2.9, 900) })), [['05', 0.4]], steglj(0, md('05'))),
  rad('06', ud('06'), 'Långsamma, höga steg', var_(0, ud('06'), 0.85, i => ({ lager: [alg(steg(i), 1620 + 70 * i)], ...kam(1720 + 70 * i) })), [['06', 0.5]], steglj(0.1, ud('06'), 0.25, 0.85)),
  rad('06s', 4.0, 'Svar: älgen är mallig. Den ser äpplet och går dit', [[0, { lager: [alg('ROR.mallig(2)', 1850)], ...kam(1950) }], [1.5, { lager: [alg(ser, 1850), appelPaMarken()], ...kam(2150) }], ...ga(1850, S.apple - 60, 2.2, 4.0, { fram: [appelPaMarken()], dx: 180 })], [], [['brum-glad/brum-glad-4', 0.3, 0.3], ...steglj(2.2, 4)], 1),
  // 2 äter
  rad('07', qd('07'), 'Älgen plockar upp äpplet och tar en tugga. Gisspaus', [[0, 1.2], [0.7, 2.9], [1.3, 4.5], [1.7, 5.0], [2.6, 5.9], [3.4, 6.7]].map(([s, t]) => [s, { lager: [apple(t)], ...kam(S.apple) }]), [['07', FRAGA]], [['bett-saftigt/bett-saftigt-1', 1.6, 0.35], ['mums/mums-6', 2.4, 0.3]], 2),
  ordrad('08', 'äter', 0.89, 'Halvnära', { lager: [apple(6.7)], ...kam(S.apple + 60, 0.95) }),
  rad('09', md('09'), 'Närbild mulen, en tugga till', [[0, { lager: [apple(9.0)], kam: { x: S.apple, y: 500, z: 2 } }], [0.7, { lager: [apple(9.5)], kam: { x: S.apple, y: 500, z: 2 } }], [1.6, { lager: [apple(10.6)], kam: { x: S.apple, y: 500, z: 2 } }]], [['09', 0.4]], [['bett-saftigt/bett-saftigt-2', 0.15, 0.35], ['mums/mums-5', 1.6, 0.25]]),
  rad('10', ud('10'), 'Älgen håller fram äpplet', [[0, { lager: [apple(11.6)], ...kam(S.apple) }], [1.6, { lager: [apple(12.3)], ...kam(S.apple) }]], [['10', 0.5]], [['mums/mums-7', 2.2, 0.28]]),
  rad('10s', 4.6, 'Svar: älgen klappar sig på magen, nöjd. Den ser rutschkanan och går dit', [[0, { lager: [alg(st('mallig', 'magen'), S.apple)], ...kam(S.apple) }], [1.8, { lager: [alg(ser, S.apple)], ...kam(S.apple + 150) }], ...ga(4350, S.kana - 1150, 2.4, 4.6, { bak: [tomKana], utom: UK, dx: 420 })], [], [['brum-gullig/brum-gullig-4', 0.2, 0.32], ...steglj(2.4, 4.6)], 6),
  // 3 klättrar
  rad('11', qd('11'), 'Helbild. Älgen klättrar på stegen, pinne för pinne. Gisspaus', var_(0, qd('11'), 0.55, i => ({ lager: [kana((0.7 + 0.33 * i).toFixed(2))], utom: UK, ...(i < 3 ? KH : KF(0.95, 220)) })), [['11', FRAGA]], var_(0.4, 4.2, 1.1, i => i).map(([t, i]) => [`tra-knarr/tra-knarr-${1 + i % 2}`, t, 0.18]), 5),
  rad('12', 0.3 + L('12') + 0.8, 'Älgen stannar på stegen och tittar på barnet', [[0, { lager: [kana(3.35, F('neutral', ',titt:[0,0]'))], utom: UK, folj: 'a', z: 1, dx: 120 }]], [['12', 0.3]]),
  rad('13', 1.3 + L('13') + 1.3, 'Älgen är skeptisk, vaggar nej och fnissar', [[0, { lager: [kana(3.35, F('skeptisk'))], utom: UK, folj: 'a', z: 1.15, dx: 100 }], [1.2 + L('13') + 0.2, { lager: [kana(3.35, F('fnissig'))], utom: UK, folj: 'a', z: 1.15, dx: 100 }]], [['13', 1.3]], [['brum-fniss/brum-fniss-1', 1.2 + L('13') + 0.2, 0.3]]),
  rad('14', 0.4 + L('14') + 1.1, 'Den klättrar vidare. Märket *klättrar*', [[0, { lager: [kana(3.6)], utom: UK, ...KH }], [0.42, { lager: [kana(3.8)], utom: UK, ...KH, marken: [{ ...m('klättrar', 1040, 200), t: 0.02 }] }], [0.58, { lager: [kana(3.8)], utom: UK, ...KH, marken: [m('klättrar', 1040, 200)] }]], [['14', 0.4]], [['pop/pop-2', 0.42, POPV], ['tra-knarr/tra-knarr-1', 0, 0.18]], 2),
  rad('15', md('15'), 'Närbild klövarna på pinnarna', [3.95, 4.15, 4.35, 4.6].map((t, i) => [i * 0.65, { lager: [kana(t)], utom: UK, folj: 'a', z: 1.7, dy: 130 }]), [['15', 0.4]], [['tra-knarr/tra-knarr-2', 0.3, 0.2], ['tra-knarr/tra-knarr-1', 1.5, 0.2]]),
  rad('16', ud('16') + 0.4, 'Kameran följer älgen upp till toppen', [4.8, 5.1, 5.4, 5.7, 6.1].map((t, i) => [i * 0.5, { lager: [kana(t, i === 4 ? F('jatteglad') : '')], utom: UK, folj: 'a', z: 1, dx: 120 }]), [['16', 0.5]], [['tra-knarr/tra-knarr-2', 0.4, 0.18], ['brum-gullig/brum-gullig-2b', 2.1, 0.3]], 4),
  // 4 åker
  rad('17', qd('17') + 0.4, 'Älgen sätter sig och åker ner, klövarna först. Gisspaus medan den sitter nere och ler', [[0, 8.4], [0.5, 9.3], [0.85, 9.75], [1.2, 10.1], [1.6, 10.5], [2.1, 11.3]].map(([s, t]) => [s, { lager: [kana(t)], utom: UK, ...KF(0.9, 60) }]), [['17', FRAGA]], [['wiii/wiii-1', 0.45, 0.3], ['landa-mjuk/landa-mjuk-2', 2.1, 0.3]], 3),
  ordrad('18', 'åker', 0.89, 'Helbild', { lager: [kana(11.3)], utom: UK, ...KH }, [], [960, 220]),
  rad('19', md('19'), 'Halvnära, älgen sitter kvar nere', [[0, { lager: [kana(11.3, F('glad'))], utom: UK, folj: 'a', z: 1.15, dx: -60, dy: -30 }]], [['19', 0.4]]),
  rad('20', ud('20') + 1.0, 'Älgen reser sig, ser tillbaka mot stegen och går åt vänster dit', [[0, { lager: [kana(13.2)], utom: UK, ...KH }], ...ga(S.kana + 700, S.kana - 1150, 0.7, ud('20') + 1.0, { bak: [tomKana], utom: UK, kx: S.kana - 180, z: 0.62 }).map(([t, v]) => [t, { ...v, ...KH }])], [['20', 0.5]], steglj(0.7, 4.1), 4),
  rad('21', 3.7, 'Klipp: älgen på toppen, åker en gång till', [[0, 8.4], [0.6, 9.3], [0.95, 9.75], [1.3, 10.1], [1.7, 10.5], [2.2, 11.3]].map(([s, t]) => [s, { lager: [kana(t)], utom: UK, ...KF(0.9, 60) }]), [['21', 1.0]], [['wiii/wiii-2', 0.5, 0.28], ['landa-mjuk/landa-mjuk-4', 2.2, 0.3]], 3),
  rad('21s', 5.6, 'Svar: glada hoppet. Den ser gungan och går dit', [[0, 0.7], [0.4, 1.35], [0.95, 1.9], [1.3, 2.6], [1.8, 3.6]].map(([s, t]) => [s, { lager: [alg(`ROR.gladhopp(${t})`, S.kana + 1700)], ...kam(S.kana + 1700, 0.9, 960) }]).concat([[2.5, { lager: [alg(ser, S.kana + 1700)], ...kam(S.kana + 1850, 0.9) }]], ga(S.gunga - 1600, S.gunga - 960, 3.2, 5.6, { bak: [tomGunga], utom: UG, dx: 520, z: 0.92 })), [], [['hopp-mjuk/hopp-mjuk-1', 0.3, 0.3], ['brum-glad/brum-glad-2', 0.5, 0.3], ['landa-mjuk/landa-mjuk-1', 1.0, 0.3], ...steglj(3.2, 5.6)], 1),
  // 5 gungar
  rad('22', qd('22'), 'Helbild. Älgen gungar, klövarna sticker ut. Gisspaus', var_(0, qd('22'), 0.65, i => ({ lager: [gunga((2.55 + 0.65 * i).toFixed(2))], utom: UG, ...GH })), [['22', FRAGA]], [['gung-knarr/gung-knarr-1', 0.2, 0.2], ['gung-knarr/gung-knarr-1', 2.8, 0.2]], 4),
  ordrad('23', 'gungar', 0.85, 'Helbild', { lager: [gunga(5.15)], utom: UG, kam: { ...GH.kam, x: S.gunga + 130 } }, [['gung-knarr/gung-knarr-1', 1.3, 0.18]], [1700, 230]),
  rad('24', md('24'), 'Halvnära', [5.15, 5.8, 6.45, 7.1].map((t, i) => [i * 0.65, { lager: [gunga(t)], utom: UG, ...GN }]), [['24', 0.4]], [['gung-knarr/gung-knarr-1', 0.6, 0.18]]),
  rad('25', ud('25') + 0.4, 'Gungan går högre, öronen släpar efter', [7.75, 8.4, 9.05, 9.7, 10.35].map((t, i) => [i * 0.65, { lager: [gunga(t)], utom: UG, ...GH }]), [['25', 0.5]], [['gung-knarr/gung-knarr-1', 0.1, 0.22], ['brum-fniss/brum-fniss-2', 2.0, 0.28]]),
  rad('25s', 5.2, 'Svar: älgen fnissar. Den hör något till höger, blir överraskad och går dit', [[0, { lager: [gunga(0, F('fnissig'))], utom: UG, ...GN }], [1.6, { lager: [gunga(0, F('overraskad', ',titt:[11,0]'))], utom: UG, ...GN }], ...ga(S.sand - 1900, S.sand - 1080, 3.0, 5.2, { bak: [sandlada, kGrav(0), hog(S.sand + 210)], utom: US, dx: 640, z: 0.8 })], [], [['brum-fniss/brum-fniss-1', 0.2, 0.28], ['sand/sand-1', 1.4, 0.25], ...steglj(3.0, 5.2)], 1),
  // 6 gräver
  rad('26', 0.7 + L('26') + 1.2, 'Kaninen sitter i sanden och gräver. Älgen stannar i kanten', [[0, { lager: sand(alg(serOver, S.sand - 960), kGrav(1), hog(S.sand + 210)), utom: US, ...kam(S.sand - 330, 0.78, 960) }], [2.3, { lager: sand(alg(vink(), S.sand - 960), kStar('jatteglad'), hog(S.sand + 210)), utom: US, ...kam(S.sand - 330, 0.78, 960) }]], [['26', 0.7]], [['kanin-gullig/kanin-gullig-2', 3.4, 0.3]], 1),
  rad('27', qd('27'), 'Halvnära kaninen, den gräver. Gisspaus', var_(0, qd('27'), 0.65, i => ({ lager: sand(kGrav(i), hog(S.sand + 210), ...(i % 2 ? [korn(S.sand + 410, 470)] : [])), utom: US, ...SN })), [['27', FRAGA]], [['grav/grav-1', 0.1, 0.25], ['sand/sand-2', 2.3, 0.25]], 1),
  rad('28', 0.3 + L('28') + 0.8, 'Kaninen stannar med spaden i luften', [[0, { lager: sand(kanin(grav('nyfiken', 18, -40), S.sand + 180, { y: SANDY }), hog(S.sand + 210)), utom: US, ...SN }]], [['28', 0.3]]),
  rad('29', 1.2 + L('29') + 1.3, 'Kaninen ruskar på öronen, älgen fnissar', [[0, { lager: sand(kanin(grav('nyfiken', -20, -10, ',oron:[26,-10],skak:[-0.8,-0.6]'), S.sand + 180, { y: SANDY }), hog(S.sand + 210)), utom: US, ...SN }], [0.55, { lager: sand(kanin(grav('nyfiken', -20, -10, ',oron:[-10,26],skak:[0.8,0.6]'), S.sand + 180, { y: SANDY }), hog(S.sand + 210)), utom: US, ...SN }], [1.2 + L('29') + 0.1, { lager: sand(alg(st('fnissig', 'magen'), S.sand - 960), kGrav(0, 'jatteglad'), hog(S.sand + 210)), utom: US, ...kam(S.sand - 330, 0.78, 960) }]], [['29', 1.2]], [['kanin-gullig/kanin-gullig-3b', 0.2, 0.28], ['brum-fniss/brum-fniss-1', 1.3 + L('29'), 0.28]], 2),
  rad('30', 0.4 + L('30') + 1.1, 'Kaninen gräver vidare. Märket *gräver*', [[0, { lager: sand(kGrav(0), hog(S.sand + 210)), utom: US, ...SH }], [0.42, { lager: sand(kGrav(1), hog(S.sand + 210), korn(S.sand + 410, 470)), utom: US, ...SH, marken: [{ ...m('gräver', 640, 250), t: 0.02 }] }], [0.58, { lager: sand(kGrav(1), hog(S.sand + 210), korn(S.sand + 410, 470)), utom: US, ...SH, marken: [m('gräver', 640, 250)] }]], [['30', 0.4]], [['pop/pop-2', 0.42, POPV], ['grav/grav-1', 0, 0.22]], 2),
  rad('31', md('31'), 'Närbild spaden och sanden', var_(0, md('31'), 0.65, i => ({ lager: sand(kGrav(i), hog(S.sand + 210), ...(i % 2 ? [korn(S.sand + 410, 470)] : [])), utom: US, kam: { x: S.sand + 300, y: 470, z: 2 } })), [['31', 0.4]], [['sand/sand-3', 0.2, 0.28]], 1),
  rad('32', ud('32') + 0.5, 'Älgen gräver bredvid i sandlådan', var_(0, ud('32') + 0.5, 0.75, i => ({ lager: sand(aGrav(i), kStar('glad'), hog(S.sand + 210), hog(S.sand - 335, 620)), utom: US, ...SB })), [['32', 0.5 + 0.3]], [['grav/grav-1', 0.2, 0.25], ['grav/grav-1', 2.2, 0.2]]),
  rad('33', ud('33') + 0.4, 'Helbild, båda gräver i takt', var_(0, ud('33') + 0.4, 0.75, i => ({ lager: sand(aGrav(i), kGrav(i), hog(S.sand + 210), hog(S.sand - 335, 620), ...(i % 2 ? [korn(S.sand + 410, 470)] : [])), utom: US, ...SH })), [['33', 0.5]], [['grav/grav-1', 0.1, 0.22], ['sand/sand-4', 1.6, 0.25]], 1),
  rad('33s', 2.0, 'Svar: de tittar på varandra och ler', [[0, { lager: sand(alg(`[{...param('jatteglad'),titt:[9,0]},P({rikt:0.5})]`, S.sand - 390, { y: SANDY }), kanin(rent(`[{...param('jatteglad'),titt:[-9,0]},P({rikt:-0.5})]`), S.sand + 180, { y: SANDY })), utom: US, ...SB }]], [], [['brum-gullig/brum-gullig-2b', 0.2, 0.28], ['kanin-gullig/kanin-gullig-3b', 0.9, 0.25]]),
  // 7 hoppar
  rad('34', qd('34'), 'Båda står bredvid sandlådan. Älgen hoppar. Gisspaus', var_(0, qd('34'), 0.5, i => ({ lager: [hoppA([0.6, 1.35, 1.95, 1.35, 1.95, 2.6, 1.35, 1.95, 1.35, 1.95][i % 10]), kStarU(st('glad', 'neutral', ',rikt:-0.4'))], ...HK })), [['34', FRAGA]], [0.4, 1.4, 2.9, 3.9].flatMap((t, i) => [[`hopp-mjuk/hopp-mjuk-${i + 1}`, t, 0.3], [`landa-mjuk/landa-mjuk-${i + 1}`, t + 0.5, 0.28]]), 1),
  ordrad('35', 'hoppar', 0.87, 'Helbild', { lager: [hoppA(1.35), kStarU(st('jatteglad', 'neutral', ',rikt:-0.4'))], ...HK }, [['landa-mjuk/landa-mjuk-5', 0.4, 0.26]], [1620, 220, 300]),
  rad('36', md('36'), 'Närbild klövarna som lämnar marken', var_(0, md('36'), 0.5, i => ({ lager: [hoppA(i % 2 ? 1.35 : 1.95)], ...kam(S.sand + 1250, 2.6, 920) })), [['36', 0.4]], [['hopp-mjuk/hopp-mjuk-5', 0.5, 0.3], ['landa-mjuk/landa-mjuk-6', 1.0, 0.28], ['hopp-mjuk/hopp-mjuk-6', 1.5, 0.3]], 1),
  rad('37', ud('37') + 0.3, 'Båda hoppar, lugnt och i takt', var_(0, ud('37') + 0.3, 0.55, i => ({ lager: [hoppA(i % 2 ? 1.35 : 1.95), i % 2 ? kanin(rent(`[param('jatteglad'),P({lyft:-170,ben:[16,16],armar:[45,45]})]`), S.sand + 1890) : kStarU(st('jatteglad', 'huka'))], ...HK })), [['37', 0.5]], [0.55, 1.65, 2.75].flatMap((t, i) => [[`hopp-mjuk/hopp-mjuk-${i + 1}`, t, 0.3], [`landa-mjuk/landa-mjuk-${i + 3}`, t + 0.5, 0.28]]), 1),
  rad('38', 0.8 + L('38') + 3.0, 'Kaninen och älgen vinkar. Kaninen stannar kvar, älgen går vidare åt höger', [[0, { lager: [alg(vink(), S.sand + 1250), kStarU(vink('jatteglad'))], ...HK }], ...ga(S.sand + 2450, S.sand + 3150, 0.8 + L('38') + 0.9, 0.8 + L('38') + 3.0)], [['38', 0.8]], [['kanin-gullig/kanin-gullig-2', 0.8 + L('38') + 0.1, 0.28], ...steglj(0.8 + L('38') + 0.9, 0.8 + L('38') + 3)]),
  // 8 gäspar
  rad('39', 0.9 + qd('39'), 'Älgen går långsammare, stannar och gäspar stort. Gisspaus, en gäspning till', [...ga(S.slut - 160, S.slut, 0, 0.9, { d: 0.45 }), [0.9, { lager: [alg(gasp(0.4), S.slut)], ...kam(S.slut) }], [1.3, { lager: [alg(gasp(1), S.slut)], ...kam(S.slut) }], [2.5, { lager: [alg(st('somnig'), S.slut)], ...kam(S.slut) }], [3.3, { lager: [alg(gasp(1), S.slut)], ...kam(S.slut) }], [4.6, { lager: [alg(st('somnig'), S.slut)], ...kam(S.slut) }]], [['39', 0.9 + FRAGA + 0.4]], [['steg/steg-1', 0, 0.2], ['steg/steg-2', 0.45, 0.2], ['gaspning/gaspning-2', 0.95, 0.3], ['gaspning/gaspning-2', 3.2, 0.28]], 3),
  ordrad('40', 'gäspar', 0.84, 'Halvnära', { lager: [alg(gasp(1), S.slut)], ...kam(S.slut + 60, 0.95) }),
  rad('41', md('41'), 'Närbild mulen, handen framför', [[0, { lager: [alg(gasp(1, 1), S.slut)], kam: { x: S.slut, y: 490, z: 1.9 } }]], [['41', 0.4]], [['gaspning/gaspning-2', 1.5, 0.22]]),
  rad('42', ud('42'), 'Tunga ögonlock, älgen sjunker ihop lite', [[0, { lager: [alg(st('somnig', 'huka'), S.slut)], ...kam(S.slut) }]], [['42', 0.5]], [['brum-gullig/brum-gullig-4b', 1.9, 0.22]]),
  // 9 sover
  rad('43', 1.4 + qd('43'), 'Älgen lägger sig på sidan med huvudet på armen och blundar. Gisspaus', [[0, 1.7], [0.7, 2.4], [1.4, 6.5]].map(([s, t]) => [s, { lager: [ligg(t)], ...kam(S.slut) }]), [['43', 1.4 + FRAGA]], [['lagga-sig/lagga-sig-1', 0.3, 0.2]], 2),
  rad('44', 0.3 + L('44') + 0.9, 'Halvnära, älgen ligger stilla', [[0, { lager: [ligg(6.5)], folj: 'a', z: 1.2, dy: -60 }]], [['44', 0.3]]),
  rad('45', 1.7 + L('45') + 0.8, 'Älgen svarar med en snarkning, ett öra rycker', [[0, { lager: [ligg(6.5)], folj: 'a', z: 1.2, dy: -60 }], [0.9, { lager: [ligg(6.5, 'oron:[26,10]')], folj: 'a', z: 1.2, dy: -60 }], [1.3, { lager: [ligg(6.5)], folj: 'a', z: 1.2, dy: -60 }]], [['45', 1.7]], [['snark-katt/snark-katt-1', 0.1, 0.22, { langd: 1.6 }]], 1),
  rad('46', 0.4 + L('46') + 1.3, 'Märket *sover* faller in mjukt', [[0, { lager: [ligg(6.5)], ...kam(S.slut) }], [0.5, { lager: [ligg(6.5)], ...kam(S.slut), marken: [m('sover', 1400, 260)] }]], [['46', 0.4]], [['pop/pop-3', 0.42, 0.16]], 1),
  rad('47', md('47') + 0.4, 'Närbild ansiktet, lugna andetag', [[0, { lager: [ligg(6.5)], folj: 'a', z: 1.8, dx: -130 }]], [['47', 0.4]], [['snark-katt/snark-katt-1', 1.4, 0.16, { langd: 1.7 }]]),
  rad('48', 0.5 + L('48') + 1.6, 'Helbild', [[0, { lager: [ligg(6.5)], ...kam(S.slut, HEL) }]], [['48', 0.5]]),
  ...arket(),
  rad('59', 0.9 + L('59') + 2.6, 'Kameran glider ner till älgen som sover', [[0, { lager: [ligg(6.5)], ...kam(S.slut, HEL) }]], [['59', 0.9]], [['snark-katt/snark-katt-1', 0.9 + L('59') + 0.3, 0.14, { langd: 1.8 }]]),
];
// äpplet på marken innan älgen har tagit det (samma storlek som i handen)
function appelPaMarken() { const s = 0.19 * 0.75; return { bild: R + 'applet-rott/cut/applet-rott-v3-tunn.png', x: S.apple + 271, y: 900 + 30 * s, w: 729 * s, h: 836 * s }; }
// klistermärkesarket: fem över fyra på tomt papper; ett i taget studsar till på sitt ord
function arket() { const ord = Object.keys(MARKEN), plats = ord.map((o, i) => i < 5 ? { ord: o, x: 960 + (i - 2) * 350, y: 300, d: 300 } : { ord: o, x: 960 + (i - 6.5) * 350, y: 760, d: 300 });
  const ark = (n, stor) => ({ tomt: true, marken: plats.slice(0, n).map((q, i) => ({ ...q, d: i === stor ? 372 : q.d })).sort((a, c) => a.d - c.d) });
  const lj = ['steg/steg-2', 'bett-saftigt/bett-saftigt-1', 'tra-knarr/tra-knarr-1', 'wiii/wiii-3', 'gung-knarr/gung-knarr-1', 'sand/sand-2', 'hopp-mjuk/hopp-mjuk-2', 'gaspning/gaspning-2', 'snark-katt/snark-katt-1'];
  return [rad('49', 3.9, 'Kameran glider upp till tomt papper. Nio märken faller in i två rader', [[0, { tomt: true }], ...ord.map((_, i) => [0.5 + 0.22 * i, ark(i + 1)])], [['49', 2.6]], [['glimt/glimt-2', 0.1, 0.25], ...ord.map((_, i) => [`pop/pop-${1 + i % 4}`, 0.5 + 0.22 * i, 0.2])], 9),
    ...ord.map((o, i) => rad(String(50 + i), i > 6 ? 2.8 : 2.4, `Märket *${o}* studsar till på sitt ord`, [[0, ark(9)], [0.3, ark(9, i)], [1.2, ark(9)]], [[String(50 + i), 0.3]], [[lj[i], 0.35 + L(String(50 + i)), i === 8 ? 0.13 : 0.17, { langd: 1.4 }]], 1))]; }
