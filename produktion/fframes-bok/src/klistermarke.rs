//! Klistermärkena ur verktyg/klistermarke.js (skillen klistermarken), bara det 072 använder: siffrorna (1–4) på sitt ord
//! (siffror() i boken.js: klistermarke(t, { x, y, d, t0, t1, siffra, tilt, ritFran })), med standardvärdena för resten
//! (ljust gyllene platta, brun kritlinje, gung och gnistor på, ritSek 0,4). Ger SVG i skärmens px (#ov, 1920 × 1080).
//! Siffran ritas med kritan_ritar::mat (draget mjukat och mätt som i webbläsaren) och ritfart; siffrorna 1–3 är ett drag var,
//! fyran två som ritas efter varandra (ritBanas glidning mellan strecken behövs inte). Inga bilder behövs.
use crate::kritan_ritar::{mat, ritfart};
use fframes::{Svgr, svgr};

// MARKE-talen (godkända, ändras i klistermarke.js först)
const R: f64 = 80.;                    // märkets egna enheter (diameter 160)
const KANT_BAS: f64 = 3.;              // vit kant i bild = 3 px + 1 % av märkets höjd
const KANT_ANDEL: f64 = 0.01;
const VAG: f64 = 2.;                   // kantens handklippta vågighet
const SKIVA: &str = "#F6DC94";
const SKUGGA: &str = "rgba(70,45,20,0.22)";
const SKUGGA_XY: [f64; 2] = [3.4, 5.7];
const SKUGGA_BLUR: f64 = 2.;
const LINJE: &str = "#6B3F1D";
const BRED: f64 = 10.;
const ANDEL: f64 = 0.64;
const FALL: f64 = 0.18;
const FALL_PX: f64 = 46.;
const RIT: f64 = 0.4;
const UT: f64 = 0.3;

/// MARKE_SIFFROR 1–4 (1–3 godkända, samma banor som 063 och 065; 4 ur klistermarke.js, två streck), i en 100 × 140-ruta; mitt = siffrans mitt i x
fn siffran(n: u8) -> (&'static [&'static str], f64) {
    match n {
        1 => (&["M30 38 L56 14 L56 128"], 43.),
        2 => (&["M20 46 C20 6 88 4 86 46 C84 78 40 96 18 128 L90 128"], 54.),
        3 => (&["M22 26 C44 4 90 12 82 44 C77 64 52 68 44 68 C62 68 92 76 86 102 C80 136 30 136 16 112"], 53.),
        4 => (&["M62 14 L16 92 L88 92", "M64 52 L64 130"], 52.),   // 091 räknar fordonen (Sanna 2026-12-18 3:34 "use stickers for numbers counting")
        _ => panic!("klistermarke: siffran {n} är inte porterad (bara 1–4)"),
    }
}

/// Ett märke som 072 ger det. x, y: mitten i px när det sitter, d: diametern i px (med vita kanten), t0: ordet (landar),
/// t1: borta (tonas ut de sista 0,3 s), siffra 1–3, tilt: grader, rit_fran: siffran ritas från t0 + rit_fran
#[derive(Clone, Copy, Debug)]
pub struct Marke { pub x: f64, pub y: f64, pub d: f64, pub t0: f64, pub t1: f64, pub siffra: u8, pub tilt: f64, pub rit_fran: f64 }

fn kl(x: f64) -> f64 { x.clamp(0., 1.) }
/// JS (+v).toFixed(2)
fn f(v: f64) -> String { format!("{:.2}", (v * 100.).round() / 100.) }
/// JS +v.toPrecision(4)
fn p4(v: f64) -> f64 { if v == 0. { return 0.; } let m = 10f64.powf(3. - v.abs().log10().floor()); (v * m).round() / m }

struct Slag { dy: f64, rot: f64, sx: f64, sy: f64 }
/// markeSlag (013:s slagUpp): faller in ovanifrån och krymper till rätt storlek, landar, trycks ihop, vickar till och lugnar sig
fn slag(q: f64) -> Slag {
    if q < 0. {
        let k = kl(1. + q / FALL);
        return Slag { dy: -FALL_PX * (1. - k * k), rot: 10. * (1. - k), sx: 1.15 - 0.15 * k, sy: 1.15 - 0.15 * k };
    }
    let s = (-q * 9.).exp() * (q * 28.).cos();
    Slag { dy: 0., rot: 5. * (-q * 6.).exp() * (q * 26.).sin(), sx: 1. + 0.12 * s, sy: 1. - 0.14 * s }
}
/// markePoppa (013:s poppa): gnistorna växer fort, står en stund och krymper bort (L sekunder)
fn poppa(q: f64, l: f64) -> f64 {
    if !(0. ..=l).contains(&q) { 0. }
    else if q < 0.08 { 1.15 * q / 0.08 }
    else if q < 0.16 { 1.15 - 0.15 * (q - 0.08) / 0.08 }
    else { let k = kl((q - l + 0.12) / 0.12); 1. - k * k * (3. - 2. * k) }
}
fn stj(x: f64, y: f64, r: f64) -> String {
    let c = r * 0.16;
    format!("M{x} {} Q{} {} {} {y} Q{} {} {x} {} Q{} {} {} {y} Q{} {} {x} {} Z",
        y - r, x + c, y - c, x + r, x + c, y + c, y + r, x - c, y + c, x - r, x - c, y - c, y - r)
}
/// ramp ur kritan-ritar.js: mjuk start och mjukt slut på strecket
fn ramp(u: f64, r: f64) -> f64 {
    let u = kl(u); let v = 1. / (1. - r);
    if u < r { v * u * u / (2. * r) } else if u > 1. - r { 1. - v * (1. - u) * (1. - u) / (2. * r) } else { v * (u - r / 2.) }
}

/// Siffran som ritBana(drag, k, { t, attr }) för ett drag: strecket fram till k i vaxkritan (kritKorn); w = linjens bredd
/// Flera drag ritas efter varandra (fyran): k delas på dragen efter längden
fn siffra_linje<'a>(drag: &[&str], n: u8, k: f64, t: f64, w: f64) -> Svgr<'a> {
    let (m, [x0, y0, x1, y1]) = mat(&drag.iter().map(|d| d.to_string()).collect::<Vec<_>>());
    let lt: f64 = m.iter().map(|d| d.l).sum();
    let u = ramp(k, (0.3 / (lt / 300.)).max(0.12).min(0.45));
    if u <= 0. { return Svgr::empty(); }
    let mut fore = 0.;
    let streck: Vec<Svgr<'a>> = m.iter().map(|dr| { let l = dr.l; let ui = if m.len() == 1 { u } else { kl((u * lt - fore) / l) }; fore += l;
        if ui <= 0. { return Svgr::empty(); }
        let off: f64 = format!("{:.4}", 1. - ui).parse().unwrap();
        svgr!(<path d={dr.d.clone()} fill="none" stroke={LINJE} stroke-width={f(w)} stroke-linecap="round" stroke-linejoin="round"
            stroke-dasharray={format!("{l} {l}")} stroke-dashoffset={off * l} />) }).collect();
    let (p, q, sd) = (2. * w, 14. / w, 1 + (t * 6.).floor() as i64 % 97);
    let id = format!("mk-korn{n}-{}", sd - 1);
    svgr!(<g>
        <defs>
            <filter id={id.clone()} filterUnits="userSpaceOnUse" x={format!("{:.1}", x0 - p)} y={format!("{:.1}", y0 - p)}
                width={format!("{:.1}", x1 - x0 + 2. * p)} height={format!("{:.1}", y1 - y0 + 2. * p)} color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency={p4(0.08 * q).to_string()} numOctaves="2" seed={sd} result="b" />
                <feDisplacementMap in="SourceGraphic" in2="b" scale={p4(2.5 / q).to_string()} xChannelSelector="R" yChannelSelector="G" result="d" />
                <feTurbulence type="fractalNoise" baseFrequency={format!("{} {}", p4(0.22 * q), p4(0.5 * q))} numOctaves="3" seed={sd + 50} result="k" />
                <feColorMatrix in="k" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.15" result="m" />
                <feComposite in="d" in2="m" operator="in" />
            </filter>
        </defs>
        <g filter={format!("url(#{id})")}>{streck}</g>
    </g>)
}

/// klistermarke(t, märket): SVG i skärmens px, tom före fallet och efter t1
pub fn klistermarke<'a>(t: f64, mk: &Marke) -> Svgr<'a> {
    let &Marke { x, y, d, t0, t1, siffra, tilt, rit_fran } = mk;
    let q = t - t0;
    if q < -FALL || t > t1 { return Svgr::empty(); }
    let (s, op) = (d / (2. * R), kl((t1 - t) / UT));
    let mut u = slag(q);
    if q > 0. { let g = (1.9 * t + x * 0.01).sin(); u.rot += 1.2 * g; u.dy += 3. * g; }   // lugnt gung, inte i takt med något
    let kant = (KANT_BAS + KANT_ANDEL * d) / s;   // i märkets enheter
    let (drag, mitt) = siffran(siffra);
    let k = 2. * R * ANDEL / 140.;
    let w: f64 = f(BRED / k).parse().unwrap();   // linjens bredd som JS läser den ur attr
    let inne_tr = format!("scale({}) translate({} -70)", f(k), -mitt);
    let linje = siffra_linje(drag, siffra, ritfart((q - rit_fran) / RIT), t, w);
    let tr = format!("translate({} {}) rotate({}) scale({}) translate(0 {R}) scale({} {}) translate(0 {})",
        f(x), f(y + u.dy * s), f(tilt + u.rot), f(s), f(u.sx), f(u.sy), -R);
    let marke = svgr!(<g opacity={f(op)} transform={tr}>
        <defs>
            <filter id="mk-kant" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" />
                <feDisplacementMap in="SourceGraphic" scale={VAG} />
            </filter>
            <filter id="mk-skugga" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={SKUGGA_BLUR} /></filter>
        </defs>
        <circle cx={SKUGGA_XY[0]} cy={SKUGGA_XY[1]} r={R} fill={SKUGGA} filter="url(#mk-skugga)" />
        <circle r={R} fill="#fff" filter="url(#mk-kant)" />
        <circle r={f(R - kant)} fill={SKIVA} />
        <g transform={inne_tr}>{linje}</g>
    </g>);
    // tre gnistor snett runt märket när det landar (013)
    let mut gn: Vec<Svgr<'a>> = vec![];
    if (0. ..0.5).contains(&q) {
        let (p, rr) = (poppa(q, 0.5), d / 2.);
        for (j, (a, b)) in [(-1., -1.), (1., -0.6), (0.8, 1.)].into_iter().enumerate() {
            let (gx, gy, r) = (x + a * (rr + 22. * s), y + b * (rr + 10. * s), 16. * s * p);
            if r > 0.5 {
                let tr = format!("rotate({} {} {})", j * 20, f(gx), f(gy));
                gn.push(svgr!(<g transform={tr} opacity={f(op)}>
                    <path d={stj(gx, gy, r)} fill="#F2C94C" stroke="#fff" stroke-width={f(3. + 0.16 * r)} stroke-linejoin="round" paint-order="stroke" />
                    <path d={stj(gx, gy, r * 0.5)} fill="#FFF7D6" />
                </g>));
            }
        }
    }
    svgr!(<g>{marke}{gn}</g>)
}

/// Ett färgmärke utan siffra (092: färgklickarna, klistermarke(t, { x, y, d, t0, skiva, tilt, gnistor }) utan siffra):
/// den vita kanten runt en platta i färgen `skiva`. x, y och d får ändras medan det sitter (092: stort först, sedan litet i raden),
/// t1 = borta (tonas ut de sista 0,3 s). gnistor: de tre gnistorna när det landar.
#[allow(clippy::too_many_arguments)]
pub fn skiva<'a>(t: f64, x: f64, y: f64, d: f64, t0: f64, t1: f64, farg: &str, tilt: f64, gnistor: bool) -> Svgr<'a> {
    skiva_bild(t, x, y, d, t0, t1, farg, tilt, gnistor, None)
}
/// Ett märke med en bild på plattan (109: ordens märken, klistermarke(t, { …, bild }) med MARKE.BILD = `andel` av plattans bredd):
/// `bild` = (bilden, andel); bilden är kvadratisk (hb 1). Utan bild som `skiva`.
#[allow(clippy::too_many_arguments)]
pub fn skiva_bild<'a>(t: f64, x: f64, y: f64, d: f64, t0: f64, t1: f64, farg: &str, tilt: f64, gnistor: bool, bild: Option<(&fframes::media::ImageData<'_>, f64)>) -> Svgr<'a> {
    let q = t - t0;
    if q < -FALL || t > t1 { return Svgr::empty(); }
    let (s, op) = (d / (2. * R), kl((t1 - t) / UT));
    let mut u = slag(q);
    if q > 0. { let g = (1.9 * t + x * 0.01).sin(); u.rot += 1.2 * g; u.dy += 3. * g; }
    let kant = (KANT_BAS + KANT_ANDEL * d) / s;
    let tr = format!("translate({} {}) rotate({}) scale({}) translate(0 {R}) scale({} {}) translate(0 {})",
        f(x), f(y + u.dy * s), f(tilt + u.rot), f(s), f(u.sx), f(u.sy), -R);
    let inne = match bild { Some((im, andel)) => { let b = 2. * (R - kant) * andel; svgr!(<image href={im.href()} x={f(-b / 2.)} y={f(-b / 2.)} width={f(b)} height={f(b)} />) }, None => Svgr::empty() };
    let marke = svgr!(<g opacity={f(op)} transform={tr}>
        <defs>
            <filter id="mk-kant" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" />
                <feDisplacementMap in="SourceGraphic" scale={VAG} />
            </filter>
            <filter id="mk-skugga" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={SKUGGA_BLUR} /></filter>
        </defs>
        <circle cx={SKUGGA_XY[0]} cy={SKUGGA_XY[1]} r={R} fill={SKUGGA} filter="url(#mk-skugga)" />
        <circle r={R} fill="#fff" filter="url(#mk-kant)" />
        <circle r={f(R - kant)} fill={farg.to_string()} />
        {inne}
    </g>);
    let mut gn: Vec<Svgr<'a>> = vec![];
    if gnistor && (0. ..0.5).contains(&q) {
        let (p, rr) = (poppa(q, 0.5), d / 2.);
        for (j, (a, b)) in [(-1., -1.), (1., -0.6), (0.8, 1.)].into_iter().enumerate() {
            let (gx, gy, r) = (x + a * (rr + 22. * s), y + b * (rr + 10. * s), 16. * s * p);
            if r > 0.5 {
                let tr = format!("rotate({} {} {})", j * 20, f(gx), f(gy));
                gn.push(svgr!(<g transform={tr} opacity={f(op)}>
                    <path d={stj(gx, gy, r)} fill="#F2C94C" stroke="#fff" stroke-width={f(3. + 0.16 * r)} stroke-linejoin="round" paint-order="stroke" />
                    <path d={stj(gx, gy, r * 0.5)} fill="#FFF7D6" />
                </g>));
            }
        }
    }
    svgr!(<g>{marke}{gn}</g>)
}
