// Klistermärken i Lilla Kritan (skillen klistermarken): en siffra, en bokstav eller en sak på ett runt klistermärke som slås upp på sitt ord.
// Förlagor: märket och rörelsen från 013 Röda sångens disco (dekal(), slagUpp(); som 005:s), siffran i krita från 063 Hösten i boken
// (Sanna 2026-11-28: "make numbers in stickers look better", "look at stickers from disco scene red song – animation and design visual").
// Kräver verktyg/kritan-ritar.js (ritBana, ritfart) före den här filen. Ger SVG-strängar i skärmens px (#ov 1920 × 1080 eller en 2D-scen).
//
//   klistermarke(t, { x, y, d, t0, t1, siffra | drag + mitt | bild + hb, skiva, linje, tilt, gung, gnistor })
//   Utseendet: 063 (vit kant enligt vita-kanter runt en ljust gyllene platta, mjuk skugga, siffran i krita); rörelsen: 013:s disco.
//     x, y    märkets mitt i px när det sitter      d  märkets diameter i px (med den vita kanten)
//     t0      ordet: märket landar och fastnar (faller in 0,18 s före), siffran/bokstaven ritas 0,4 s från t0
//     t1      borta: allt tonas ut de sista 0,3 s
//     siffra  '1', '2' eller '3' (färdiga banor, 063)      bokstav  'A'–'E' (färdiga banor, MARKE_BOKSTAVER)
//     drag    egna banor i en 100 × 140-ruta (bokstav, annan siffra), mitt = banornas mitt i x
//     bild    en urklippt sak (url) i stället för linjen; hb = höjd/bredd (standard 1)
//     skiva   plattans färg innanför den vita kanten: standard ljust gyllene (063), får följa avsnittets färger (013 '#FCE4E2')
//     ritFran, ritSek  bokstaven/siffran ritas från t0 + ritFran under ritSek s (standard 0 och 0,4)   ut  {} får ut.spets: linjens ände i px
//     tilt    grader, varje märke lite snett (013: −5, 4, −4, 5)          gung  lugnt gung medan det sitter (013: ja)
//     gnistor tre små gula gnistor runt märket när det landar (standard ja)
//
// Siffrorna nedan är godkända. Ändra dem här, inte i avsnitten.

const MARKE = {
  R: 80,                                            // märkets egna enheter (diameter 160)
  KANT_BAS: 3, KANT_ANDEL: 0.01,                    // vit kant i bild = 3 px + 1 % av märkets höjd, som alla klistermärken (vita-kanter; Sanna 28/11 "add rim to the sticker")
  VAG: 2,                                           // kantens lätt handklippta vågighet (feDisplacementMap, i märkets enheter)
  SKIVA: '#F6DC94',                                 // ljust gyllene platta (063); får följa avsnittets färger, den vita kanten är alltid kvar
  SKUGGA: 'rgba(70,45,20,0.22)', SKUGGA_XY: [3.4, 5.7], SKUGGA_BLUR: 2,   // mjuk skugga snett nedåt höger (063)
  LINJE: '#6B3F1D', BRED: 10,                       // siffrans/bokstavens kritlinje, i märkets enheter (063: 1,5 × KRITAN.BRED = 18 px på ett 290 px-märke)
  ANDEL: 0.64, BILD: 0.8,                           // siffran ca 64 % av märket, en sak ca 80 % av plattan
  FALL: 0.18, FALL_PX: 46, RIT: 0.4, UT: 0.3,       // sekunder; FALL_PX i skärmens px vid 160 px märke
};

const MARKE_SIFFROR = {   // samma banor som 063 och 065, i en 100 × 140-ruta; mitt = siffrans mitt i x
  1: { drag: ['M30 38 L56 14 L56 128'], mitt: 43 },
  2: { drag: ['M20 46 C20 6 88 4 86 46 C84 78 40 96 18 128 L90 128'], mitt: 54 },
  3: { drag: ['M22 26 C44 4 90 12 82 44 C77 64 52 68 44 68 C62 68 92 76 86 102 C80 136 30 136 16 112'], mitt: 53 },
  4: { drag: ['M62 14 L16 92 L88 92', 'M64 52 L64 130'], mitt: 52 },   // räkna-shorten Snögubbens knappar, 2026-12-05 (inte godkänd än)
  5: { drag: ['M80 16 L34 16 L27 64 C46 50 88 56 86 94 C84 134 34 138 16 112'], mitt: 51 },   // räkna-shorten Snögubbens knappar, 2026-12-05 (inte godkänd än)
  6: { drag: ['M74 16 C40 20 18 60 20 96 C22 126 44 134 58 132 C80 130 88 110 86 94 C84 74 66 64 50 66 C34 68 22 82 20 96'], mitt: 53 },   // 076 räkna djuren, 2026-12-09 (inte godkänd än)
  7: { drag: ['M18 18 L84 16 C66 48 52 88 42 128'], mitt: 51 },   // format/rakna.md, prov 2026-12-05 (inte godkänd än)
  8: { drag: ['M52 68 C24 64 24 16 52 14 C80 16 80 64 52 68 C18 72 18 130 52 130 C86 130 86 72 52 68'], mitt: 52 },   // 095 Fruktsallad, 2026-12-17 (inte godkänd än)
  9: { drag: ['M80 50 C78 22 62 14 48 14 C26 16 18 34 20 50 C22 70 40 80 56 76 C70 72 80 62 80 50 C80 90 66 120 30 128'], mitt: 50 },   // 095 (inte godkänd än)
  10: { drag: ['M10 42 L30 24 L30 120', 'M76 24 C54 24 50 56 50 72 C50 92 54 120 76 120 C98 120 102 92 102 72 C102 52 98 24 76 24'], mitt: 56 },   // 095 (inte godkänd än): två siffror, lite bredare
};

const MARKE_BOKSTAVER = {   // versaler i samma 100 × 140-ruta, raka kritdrag (Gissa teckningen A–E, 2026-11-28)
  A: { drag: ['M14 132 L50 10 L86 132', 'M30 84 L70 84'], mitt: 50 },
  B: { drag: ['M24 10 L24 130', 'M24 10 C70 6 86 22 84 40 C82 62 60 70 26 70 C74 68 92 82 90 102 C88 126 64 132 24 130'], mitt: 55 },
  C: { drag: ['M86 34 C76 10 52 6 38 12 C14 22 10 54 12 76 C14 112 34 132 56 132 C72 132 84 122 88 106'], mitt: 50 },
  D: { drag: ['M22 10 L22 130', 'M22 10 C70 8 90 40 90 70 C90 104 68 130 22 130'], mitt: 56 },
  E: { drag: ['M84 10 L22 10 L22 130 L84 130', 'M22 70 L72 70'], mitt: 53 },
  // F–Ö: 074 A till Ö (prov 2026-12-05, inte godkända än). Å, Ä och Ö har ett lägre A/O så att ringen och prickarna får plats
  F: { drag: ['M24 10 L24 130', 'M24 10 L84 10', 'M24 68 L70 68'], mitt: 54 },
  G: { drag: ['M86 34 C76 10 52 6 38 12 C14 22 10 54 12 76 C14 112 34 132 56 132 C76 132 88 116 88 92 L88 80 L60 80'], mitt: 50 },
  H: { drag: ['M20 10 L20 130', 'M80 10 L80 130', 'M20 70 L80 70'], mitt: 50 },
  I: { drag: ['M32 10 L68 10', 'M50 10 L50 130', 'M32 130 L68 130'], mitt: 50 },
  J: { drag: ['M72 10 L72 96 C72 124 58 132 44 132 C30 132 20 122 16 108'], mitt: 45 },
  K: { drag: ['M22 10 L22 130', 'M82 10 L22 82', 'M44 58 L86 130'], mitt: 54 },
  L: { drag: ['M26 10 L26 130 L84 130'], mitt: 55 },
  M: { drag: ['M12 130 L18 10 L50 86 L82 10 L88 130'], mitt: 50 },
  N: { drag: ['M18 130 L18 10 L82 130 L82 10'], mitt: 50 },
  O: { drag: ['M50 10 C20 10 10 44 10 70 C10 100 22 132 50 132 C78 132 90 100 90 70 C90 42 80 10 50 10'], mitt: 50 },
  P: { drag: ['M24 10 L24 130', 'M24 10 C70 6 88 22 86 42 C84 64 62 72 24 72'], mitt: 55 },
  Q: { drag: ['M50 10 C20 10 10 44 10 70 C10 100 22 132 50 132 C78 132 90 100 90 70 C90 42 80 10 50 10', 'M60 100 L92 136'], mitt: 51 },
  R: { drag: ['M24 10 L24 130', 'M24 10 C70 6 88 22 86 42 C84 64 62 72 24 72', 'M50 72 L86 130'], mitt: 55 },
  S: { drag: ['M84 28 C76 8 44 4 28 16 C12 30 18 56 44 66 C70 76 88 88 84 110 C80 132 40 138 16 116'], mitt: 50 },
  T: { drag: ['M14 10 L86 10', 'M50 10 L50 130'], mitt: 50 },
  U: { drag: ['M18 10 L18 92 C18 120 32 132 50 132 C68 132 82 120 82 92 L82 10'], mitt: 50 },
  V: { drag: ['M12 10 L50 130 L88 10'], mitt: 50 },
  W: { drag: ['M4 10 L26 130 L50 46 L74 130 L96 10'], mitt: 50 },
  X: { drag: ['M16 10 L84 130', 'M84 10 L16 130'], mitt: 50 },
  Y: { drag: ['M14 10 L50 70 L86 10', 'M50 70 L50 130'], mitt: 50 },
  Z: { drag: ['M16 10 L84 10 L16 130 L84 130'], mitt: 50 },
  'Å': { drag: ['M50 0 C60 0 65 7 65 15 C65 23 60 30 50 30 C40 30 35 23 35 15 C35 7 40 0 50 0', 'M16 134 L50 42 L84 134', 'M30 100 L70 100'], mitt: 50 },
  'Ä': { drag: ['M16 132 L50 36 L84 132', 'M30 96 L70 96', 'M34 12 L35 15', 'M65 12 L66 15'], mitt: 50 },
  'Ö': { drag: ['M50 36 C24 36 14 62 14 84 C14 110 26 134 50 134 C74 134 86 110 86 84 C86 60 76 36 50 36', 'M34 12 L35 15', 'M65 12 L66 15'], mitt: 50 },
};

const _mk01 = x => Math.max(0, Math.min(1, x));

// 013:s slagUpp: faller in ovanifrån och krymper till rätt storlek, landar och trycks ihop mot underkanten, vickar till och lugnar sig
function markeSlag(q) {
  if (q < 0) { const k = _mk01(1 + q / MARKE.FALL); return { dy: -MARKE.FALL_PX * (1 - k * k), rot: 10 * (1 - k), sx: 1.15 - 0.15 * k, sy: 1.15 - 0.15 * k }; }
  const s = Math.exp(-q * 9) * Math.cos(q * 28);
  return { dy: 0, rot: 5 * Math.exp(-q * 6) * Math.sin(q * 26), sx: 1 + 0.12 * s, sy: 1 - 0.14 * s };
}
// 013:s poppa: gnistorna växer fort, står en stund och krymper bort (L sekunder)
const markePoppa = (q, L = 0.5) => q < 0 || q > L ? 0 : q < 0.08 ? 1.15 * q / 0.08 : q < 0.16 ? 1.15 - 0.15 * (q - 0.08) / 0.08 : 1 - (k => k * k * (3 - 2 * k))(_mk01((q - L + 0.12) / 0.12));
const _stj = (x, y, r) => `M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`;

const MARKE_DEFS = `<filter id="mk-kant" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="${MARKE.VAG}"/></filter>`
  + `<filter id="mk-skugga" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${MARKE.SKUGGA_BLUR}"/></filter>`;

function klistermarke(t, { x, y, d, t0, t1 = Infinity, siffra, bokstav, drag, mitt = 50, ritFran = 0, ritSek = MARKE.RIT, ut = null, bild, hb = 1, skiva = MARKE.SKIVA, linje = MARKE.LINJE, tilt = 0, gung = true, gnistor = true }) {
  const q = t - t0;
  if (q < -MARKE.FALL || t > t1) return '';
  const { R } = MARKE, s = d / (2 * R), op = _mk01((t1 - t) / MARKE.UT), u = markeSlag(q), f = v => (+v).toFixed(2);
  if (gung && q > 0) { u.rot += 1.2 * Math.sin(1.9 * t + x * 0.01); u.dy += 3 * Math.sin(1.9 * t + x * 0.01); }   // lugnt gung, inte i takt med något
  const KANT = (MARKE.KANT_BAS + MARKE.KANT_ANDEL * d) / s;   // i märkets enheter
  if (siffra) ({ drag, mitt } = MARKE_SIFFROR[siffra]);
  if (bokstav) ({ drag, mitt } = MARKE_BOKSTAVER[bokstav]);
  let inne = '';
  if (bild) { const b = 2 * (R - KANT) * MARKE.BILD / Math.max(1, hb), h = b * hb;
    inne = `<image href="${bild}" x="${f(-b / 2)}" y="${f(-h / 2)}" width="${f(b)}" height="${f(h)}"/>`; }
  else if (drag) { const k = 2 * R * MARKE.ANDEL / 140;   // linjen ritas streck för streck i kritans vaxkrita (ritBana)
    inne = `<g transform="scale(${f(k)}) translate(${-mitt} -70)">`
      + (rb => {   // ut.spets: linjens ände i skärmens px, så att kritan kan rita bokstaven (Gissa A–E); gung och studs räknas inte
        if (ut) { const lx = k * (rb.spets[0] - mitt), ly = R + (k * (rb.spets[1] - 70) - R) * u.sy, a = (tilt + u.rot) * Math.PI / 180, px = s * lx * u.sx, py = s * ly;
          ut.spets = [x + px * Math.cos(a) - py * Math.sin(a), y + u.dy * s + px * Math.sin(a) + py * Math.cos(a)]; }
        return rb.html; })(ritBana(drag, ritfart((q - ritFran) / ritSek), { t, attr: `fill="none" stroke="${linje}" stroke-width="${f(MARKE.BRED / k)}" stroke-linecap="round" stroke-linejoin="round"` })) + '</g>'; }
  let h = `<g opacity="${f(op)}" transform="translate(${f(x)} ${f(y + u.dy * s)}) rotate(${f(tilt + u.rot)}) scale(${f(s)}) translate(0 ${R}) scale(${f(u.sx)} ${f(u.sy)}) translate(0 ${-R})">`
    + `<defs>${MARKE_DEFS}</defs>`
    + `<circle cx="${MARKE.SKUGGA_XY[0]}" cy="${MARKE.SKUGGA_XY[1]}" r="${R}" fill="${MARKE.SKUGGA}" filter="url(#mk-skugga)"/>`
    + `<circle r="${R}" fill="#fff" filter="url(#mk-kant)"/><circle r="${f(R - KANT)}" fill="${skiva}"/>${inne}</g>`;
  if (gnistor && q >= 0 && q < 0.5) { const p = markePoppa(q), rr = d / 2;   // tre gnistor snett runt märket (013)
    [[-1, -1], [1, -0.6], [0.8, 1]].forEach(([a, b], j) => { const gx = x + a * (rr + 22 * s), gy = y + b * (rr + 10 * s), r = 16 * s * p;
      if (r > 0.5) h += `<g transform="rotate(${j * 20} ${f(gx)} ${f(gy)})" opacity="${f(op)}"><path d="${_stj(gx, gy, r)}" fill="#F2C94C" stroke="#fff" stroke-width="${f(3 + 0.16 * r)}" stroke-linejoin="round" paint-order="stroke"/><path d="${_stj(gx, gy, r * 0.5)}" fill="#FFF7D6"/></g>`; }); }
  return h;
}

if (typeof window !== 'undefined') Object.assign(window, { MARKE, MARKE_SIFFROR, MARKE_BOKSTAVER, klistermarke, markeSlag, markePoppa });
