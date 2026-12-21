// 101 manus 5 som film (Sanna 20/12: "build manus 5 as film in rust"): 29 bilder ur scenplanen i ../manus-5.md, var och en ett fast
// kameraläge (A–F, samma uppställning som akvarellbilderna i scenprov.sh) med rörelsen ur utkast 5:s tidslinje (manus 4) från t0,
// renderad med Rust-programmet (SCEN=…, SCEN_KAMT låser kameran), ihopklippt med raka klipp och Brages repliker ur var-ar-mamma-5.
// Det som är "nytt" i scenplanen (ploppet ur busken, sovposen, gäspen, bladen som skakar) står än så länge med närmaste rörelse som finns.
// node avsnitt/101-var-ar-mamma/utkast-5/manus5.mjs [--kontroll] [--ark] [--hel]   (kör genom verktyg/rendera-plats.sh)
//   --ark: en bild mitt i varje bild → film/manus5/ark.jpg     --hel: 1920×1080 i stället för utkast (960×540)
import { existsSync, mkdirSync, writeFileSync, rmSync, readdirSync, renameSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
const HÄR = new URL('./', import.meta.url).pathname, ROT = new URL('../../../', import.meta.url).pathname;
const BIN = ROT + 'target-rust/release/var-ar-mamma101-u5', UT = HÄR + '../film/manus5/';
const RÖST = ROT + 'assets/ljud/roster/var-ar-mamma-5/', EFF = ROT + 'assets/ljud/effekter/', MU = ROT + 'assets/ljud/musik/dino/';
const ARK = process.argv.includes('--ark'), HEL = process.argv.includes('--hel');

// Sanna 20/12: "the video makes no sense let make it more simple", "too many cuts and bg's change", "smaller puddle and dinos can walk
// in puddle", "add nice light effect to sky a bit haze and fireflies": EN äng hela filmen (dalen med vattenfallet, busken, trädet,
// ormbunksväggen och en liten pöl vid dinons fötter), sedd vid (V) och nära på dinon (N). Figurerna står still i en pose (SCEN_FRYS)
// och blinkar och andas; bara två bilder har rörelse (trollsländan och leken). Ljuset, diset och eldflugorna: LUFT=1.
const ÄNG = { SCEN: 'c', AKVARELL: '1', AKVDINO: '1', LUFT: '1',   // AKVDINO: tagning 2 på alla fyra (Sanna 20/12: "Yes, in the film")
  SCEN_AKV: '150', SCEN_BUSKE: '1.4,-5.0,1.5', SCEN_TRAD: '5.8,4.6,5.8' };
  // ormbunksväggen borttagen (Sanna 20/12: "the ormbunkar look bad remove please"), pölen också (Sanna 21/12: "the dino standing
  // in water is distracting", "please remove")
const LÄGE = {
  V: { ...ÄNG, SCEN_KAM: '1.05,1.2,1.5,1.3,0.1' },
  N: { ...ÄNG, SCEN_KAM: '4.0,0.7,0,0.15,0.3,-4', SCEN_FIG: '2' },
};
const FX = (n, i = 1) => `${n}/${n}-${i}`;
const ENSAM = '0,1,3,4', INGEN = '0,1,2,3,4';
// [läge, t0 i utkast 5:s tidslinje, frys (posen står kvar) eller null (rörelsen går), extra flaggor, innehåll]
// innehållet i ordning: replik ('01-…'), paus i s (tal) eller effekt [fil, vol] som börjar där tiden står
const BILDER = [
  ['V', 86, 86, { SCEN_DOLJ: INGEN }, [1.0, '01-for-lange-sedan', 1.0, [FX('prassel-buske'), 0.35], 0.3, '02-busken', 0.6]],
  ['V', 45, 45, { SCEN_DOLJ: ENSAM }, [[FX('pop'), 0.4], 0.3, '03-liten-dino', 0.8, [FX('steg-stor'), 0.4], 0.6, [FX('steg-stor'), 0.4], 0.3, '04-tunga-steg', 0.6]],
  ['V', 45, 45, { SCEN_DOLJ: '1,3,4' }, [0.4, '05-det-ar-mamma', 0.5, [FX('triceratops-tugg'), 0.3], '06-hogst-upp', 0.8]],
  ['V', 45, 45, { SCEN_DOLJ: '1' }, [[FX('pop'), 0.3], 0.3, [FX('pop'), 0.3], 0.2, '07-syskonen', 0.6, '08-vattenfallet', 0.8]],
  ['N', 49.9, null, {}, [0.3, '09-vad-ar-det', 0.4, [FX('trollslanda-surr'), 0.35], '10-trollslanda', 0.8]],
  ['V', 55.4, null, { SCEN_DOLJ: '1' }, [0.4, [FX('hopp-mjuk'), 0.4], '11-vad-den-hoppar', 0.6, '12-leker-och-leker', 1.0]],
  // dinon sätter sig, huvudet sjunker och ögonen sluts medan den vilar ögonen, sedan sover den sittande i en närmare bild (Sanna 21/12:
  // "maybe just sit down and hang head with eyes closed to sleep"). SCEN_LIGG: start, slut, rullning, halsens krök, huvudets rullning,
  // hakan ner, lutning bakåt, lår, has, frambenens motvridning
  // lägger sig ihoprullad på sidan som Meshys Cat-Sleep, ansiktet mot oss (elfte talet, vridning; Sanna 21/12: "i like laying down", valde kattsömnen); huvudet kröks in mot kroppen (sjätte talet 0,6, "curve head in towards body")
  ['N', 86, 86, { SCEN_LIGG: '86.5,89.3,0,0,0,0.6,0,0,0,0,2.0', SCEN_KAM: '3.6,0.7,0,0.0,0.3,-4' }, [0.4, '13-vila-ogonen', 0.9]],
  ['N', 86, 86, { SCEN_SOV: '1', SCEN_LIGG: '0,0.01,0,0,0,0.6,0,0,0,0,2.0', SCEN_KAM: '4.4,0.7,0,-0.1,0.3,-4' }, [0.6, '14-somnade', 2.4]],
  ['V', 86, 86, { SCEN_DOLJ: ENSAM }, [0.6, '15-alldeles-tyst', 0.6, '16-var-ar-mamma', 0.8, [FX('mamma-svar-langt'), 0.4], 0.2, '17-det-ar-mamma-2', 0.5,
    [FX('glimt'), 0.3], '18-dit-ska-dinon', 0.6, '19-vagen', 0.4, [FX('triceratops-steg'), 0.45], [FX('prassel-buske'), 0.3], '20-nagot-dunsar', 0.8, '21-nasta-gang', 2.5]],
];

// kontrollen (Sanna 20/12: "consider a test"): filmen följer manus 5. Varje replik 01–21 en gång och i ordning, varje fil finns,
// och replikerna läggs efter varandra (de kan aldrig gå över varandra)
const REPLIKER = readdirSync(RÖST).filter(f => /^\d\d-.*\.m4a$/.test(f)).sort().map(f => f.slice(0, -4));
const langd = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);
const fel = [];
const rep = BILDER.flatMap(b => b[4].filter(x => typeof x === 'string'));
if (rep.join() !== REPLIKER.join()) fel.push(`replikerna följer inte manus 5: ${rep.join(' ')}`);
for (const [l, , , , inn] of BILDER) {
  if (!LÄGE[l]) fel.push(`okänt läge ${l}`);
  for (const x of inn) if (Array.isArray(x) && !existsSync(EFF + x[0] + '.m4a')) fel.push(`effekten ${x[0]} saknas`);
}
if (fel.length) { console.log('KONTROLL:\n  ' + fel.join('\n  ')); process.exit(1); }
console.log(`kontroll: ${BILDER.length} bilder, 21 repliker i ordning, inga överlapp`);
if (process.argv.includes('--kontroll')) process.exit(0);

mkdirSync(UT + 'bitar', { recursive: true });
let t = 0; const plan = BILDER.map(([l, t0, frys, extra, inn], i) => {
  let u = 0; const rep = [], fx = [];
  for (const x of inn) {
    if (typeof x === 'number') u += x;
    else if (typeof x === 'string') { rep.push([x, u]); u += langd(RÖST + x + '.m4a'); }
    else fx.push([x[0], u, x[1]]);
  }
  const b = { n: i + 1, l, t0, d: +u.toFixed(2), rep, fx, extra: { ...extra, ...(frys != null ? { SCEN_FRYS: String(frys) } : {}) }, t }; t += b.d; return b;
});
const LANGD = t;
const env = b => ({ ...process.env, ...LÄGE[b.l], SCEN_KAMT: String(b.extra.SCEN_FRYS ?? b.t0), ...b.extra });

if (ARK) {
  const filer = [];
  for (const b of plan) {
    const d = UT + 'ark-' + b.n; rmSync(d, { recursive: true, force: true }); mkdirSync(d, { recursive: true });
    const r = spawnSync(BIN, ['frame', `${(b.t0 + b.d / 2).toFixed(2)}s`, '-o', d], { env: env(b), cwd: HÄR, encoding: 'utf8' });
    const png = readdirSync(d).find(f => f.endsWith('.png'));
    if (!png) { console.log(`fel i bild ${b.n}: ${r.stderr.slice(-300)}`); continue; }
    renameSync(d + '/' + png, UT + `ark-${String(b.n).padStart(2, '0')}.png`); rmSync(d, { recursive: true });
    filer.push(UT + `ark-${String(b.n).padStart(2, '0')}.png`);
  }
  execFileSync('python3', ['-c', `
import sys; from PIL import Image, ImageDraw, ImageFont
fs = sys.argv[1:]; W, H = 480, 270; k = 5
o = Image.new('RGB', (W * k, H * ((len(fs) + k - 1) // k)), 'white'); dr = ImageDraw.Draw(o)
f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 22)
for i, p in enumerate(fs):
    x, y = (i % k) * W, (i // k) * H; o.paste(Image.open(p).convert('RGB').resize((W, H)), (x, y))
    dr.rectangle((x, y, x + 46, y + 30), fill='white'); dr.text((x + 6, y + 3), p[-6:-4], fill='black', font=f)
o.save('${UT}ark.jpg', quality=85)`, ...filer]);
  console.log(`klar: ${UT}ark.jpg`); process.exit(0);
}

// bilderna: en Rust-rendering per bild (kameran låst, lägets flaggor), sparade så att bara ändrade bilder görs om
const lista = [];
for (const b of plan) {
  const namn = `v2-${String(b.n).padStart(2, '0')}-${b.l}-${b.t0}-${b.d}-${Object.values(b.extra).join('_').replace(/,/g, '.')}${HEL ? '-hel' : ''}.mp4`;
  const fil = UT + 'bitar/' + namn;
  if (!existsSync(fil)) {
    const tmp = fil.replace('.mp4', '-tmp.mp4');
    const r = spawnSync(BIN, ['render', ...(HEL ? [] : ['--draft']), `${b.t0}s..${(b.t0 + b.d).toFixed(3)}s`, '-o', tmp], { env: env(b), cwd: HÄR, encoding: 'utf8' });
    if (!existsSync(tmp)) { console.log(`fel i bild ${b.n}: ${r.stderr.slice(-400)}`); process.exit(1); }
    renameSync(tmp, fil); console.log(`bild ${b.n} (${b.l}) klar`);
  }
  lista.push(`file '${fil}'`);
}
writeFileSync(UT + 'lista.txt', lista.join('\n') + '\n');
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', UT + 'lista.txt', '-an', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', UT + 'bild.mp4']);

// ljudet: Brage (till -19 LUFS, som ljud.mjs), effekterna, naturmattan och dinomusiken (svagt, ../musik.md)
const ljud = [];
const LUFS = f => 10 ** ((-19 - parseFloat(/I:\s+([-0-9.]+) LUFS\s*\n\s*Threshold/.exec(spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20);
const TOPP = f => 10 ** ((-6 - parseFloat(/max_volume: ([-0-9.]+)/.exec(spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr)[1])) / 20);
const med = (f, s, v, x) => existsSync(f) ? ljud.push([f, s, v, x]) : console.log('saknas: ' + f.replace(ROT, ''));
const matta = EFF + 'dino-natur/dino-natur-1.m4a', ml = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', matta]);
for (let s = 0; s < LANGD; s += ml) med(matta, s, 0.07 * TOPP(matta));
for (const b of plan) {
  for (const [r, o] of b.rep) med(RÖST + r + '.m4a', b.t + o, LUFS(RÖST + r + '.m4a'));
  for (const [f, o, v] of b.fx) if (existsSync(EFF + f + '.m4a')) med(EFF + f + '.m4a', b.t + o, v * TOPP(EFF + f + '.m4a')); else console.log('saknas: ' + f);
}
const start = n => plan[n - 1].t;
med(MU + 'dino-jingel-b.m4a', 0, 0.08);
med(MU + 'dino-badd.m4a', start(2), 0.05, { in: 3, langd: start(8) - start(2), fade: 3 });   // tyst när dinon sover och vaknar
med(MU + 'dino-slut.m4a', LANGD - 9, 0.11);
const fil = ljud.map(([, s, v, x], i) => `[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo,${x?.in ? `afade=t=in:d=${x.in},` : ''}${x?.langd ? `atrim=0:${x.langd},afade=t=out:st=${x.langd - x.fade}:d=${x.fade},` : ''}volume=${v.toFixed(4)},adelay=${Math.round(s * 1000)}:all=1[a${i}]`).join(';')
  + ';' + ljud.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ljud.length}:normalize=0,alimiter=limit=0.84:level=false,afade=t=out:st=${LANGD - 1.5}:d=1.5,atrim=0:${LANGD}[ut]`;
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...ljud.flatMap(([f]) => ['-i', f]), '-filter_complex', fil, '-map', '[ut]', '-c:a', 'aac', '-b:a', '192k', UT + 'ljud.m4a']);
const FILM = HÄR + `../film/manus5-utkast-2${HEL ? '' : '-snabb'}.mp4`;
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', UT + 'bild.mp4', '-i', UT + 'ljud.m4a', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', FILM]);
console.log(`klar: ${FILM} (${LANGD.toFixed(1)} s, ${plan.length} bilder, ${ljud.length} ljud)`);
