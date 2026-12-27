//! Washingtons saker (130, PLATS=washington): pannkakan med sirapen som rinner, lönnlövet med en gyllene droppe på skaftet, och trädet med hål där den lilla tvättbjörnen kryper in och somnar.
//! Repliker: avsnitt/130-bussen-till-washington/rost-3-fika.txt. Längderna: ../../stopp/src/washington_rader.rs. Bilderna: ../../stopp/klipp-washington.py.
use crate::{bump, fonster, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{washington::{gar, vila, Djur, TVATTEN}, washington_matt::*, washington_rader::*, Stopp, StoppFilm};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "washington-pannkaka-fika.png", kontur: include_str!("../data/form-washington-pannkaka-kontur.json"), wh: PANNKAKA_WH, s: 720. / PANNKAKA_WH[0], mitt: [1230., 510.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 405.], linje: "hsl(26 70% 22%)", rit: 4.4, vanta: [430., -290.], liv: Liv::Sirap, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "washington-lonnlov-fika.png", kontur: include_str!("../data/form-washington-lonnlov-kontur.json"), wh: LONNLOV_WH, s: 660. / LONNLOV_WH[1], mitt: [1230., 455.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [560., 410.], linje: "hsl(140 45% 18%)", rit: 5.0, vanta: [430., -260.], liv: Liv::Droppe, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "washington-haltrad-fika.png", kontur: include_str!("../data/form-washington-haltrad-kontur.json"), wh: HALTRADET_WH, s: 800. / HALTRADET_WH[1], mitt: [1235., 510.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [580., 420.], linje: "hsl(24 50% 18%)", rit: 5.2, vanta: [430., -300.], liv: Liv::Hal, fraga: R35, namn: R36, fakta: R37 },
];
/// en punkt i sakens bild (andelar) → plattans px
fn punkt(k: &Sak, p: [f64; 2]) -> [f64; 2] { [k.mitt[0] + k.s * k.wh[0] * (p[0] - 0.5), k.mitt[1] + k.s * k.wh[1] * (p[1] - 0.5)] }
/// sirapen: en pöl under smörklicken och rinnlar ner längs kanten, var och en i sin egen takt. SIRAP: pölens mitt och radier (andelar av bilden)
pub fn sirap<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[0]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let [cx, cy] = punkt(k, [SIRAP[0], SIRAP[1]]); let ut = mjuk(u / 1.1); let (rx, ry) = (SIRAP[2] * w * (0.35 + 0.65 * ut), SIRAP[3] * h * (0.45 + 0.55 * ut));
    // (x från mitten i andelar av radien, längd i andelar av bildens höjd, bredd, start)
    let rinn: [(f64, f64, f64, f64); 4] = [(-0.62, 0.36, 40., 0.7), (-0.16, 0.56, 48., 0.5), (0.36, 0.27, 38., 0.95), (0.74, 0.45, 42., 0.8)];
    let en = |dv: f64, farg: &str, op: f64| -> Svgr<'a> { let r: Vec<Svgr<'a>> = rinn.iter().map(|&(x, l, b, t0)| { let v = mjuk((u - t0) / 2.6); if v <= 0. { return Svgr::empty(); } let y0 = cy + ry * (1. - x * x).sqrt() * 0.7; let y1 = y0 + l * h * v; let b = (b - dv) * (0.7 + 0.3 * v);
            fframes::svgr!(<g><path d={format!("M{:.1} {y0:.1} L{:.1} {y1:.1}", cx + x * rx, cx + x * rx)} stroke={farg.to_string()} stroke-width={b} stroke-linecap="round" fill="none" /><ellipse cx={cx + x * rx} cy={y1} rx={0.6 * b} ry={0.68 * b} fill={farg.to_string()} /></g>) }).collect();
        fframes::svgr!(<g opacity={op}><ellipse cx={cx} cy={cy} rx={rx - 0.5 * dv} ry={ry - 0.5 * dv} fill={farg.to_string()} />{r}</g>) };
    fframes::svgr!(<g>{en(0., "#A9561B", 1.)}{en(8., "#D07F28", 1.)}{en(27., "#E9A548", 0.6)}</g>)
}
/// smöret ligger ovanpå sirapen: en kopia av bilden, klippt runt klicken. SMOR: klickens ruta i andelar av bilden
pub fn smor<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    if t <= liv { return Svgr::empty(); } ctx.get_image("washington-smor.png").map(|im| { let k = &SAKER[0]; let [x, y] = punkt(k, [SMOR[0], SMOR[1]]); fframes::svgr!(<image href={im.href()} x={x} y={y + 5. * mjuk((t - liv) / 1.5)} width={SMOR[2] * k.s * k.wh[0]} height={SMOR[3] * k.s * k.wh[1]} preserveAspectRatio="none" />) }).into()
}
/// droppen är tung nog och faller så här långt efter `liv`; Malin säger 34 när den landat
pub const FALLER: f64 = 1.25;
const FALL: f64 = 0.42;
/// en gyllene droppe växer på skaftets spets, faller och blir en liten pöl. Sedan en till
pub fn droppe<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[1]; let [x, y0] = punkt(k, SKAFT); let golv = 884.; let droppen = |y: f64, r: f64| { let d = |r: f64| format!("M{x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1} Z", y - 1.9 * r, x + 1.35 * r, y - 0.35 * r, x + 1.05 * r, y + r, y + r, x - 1.05 * r, y + r, x - 1.35 * r, y - 0.35 * r, y - 1.9 * r);
        fframes::svgr!(<g><path d={d(r)} fill="#E0912C" /><path d={d(0.72 * r)} fill="#F4B84F" /><ellipse cx={x - 0.32 * r} cy={y - 0.05 * r} rx={0.16 * r} ry={0.28 * r} fill="#FFF3CF" /></g>) };
    let varv: Vec<Svgr<'a>> = [0., 2.5].iter().map(|&a| { let u = t - liv - a; if u <= 0. { return Svgr::empty(); }
        if u < FALLER { let v = mjuk(u / FALLER); return droppen(y0 + 34. * v, 29. * v.max(0.05)); }
        let v = (u - FALLER) / FALL; if v < 1. { return droppen(y0 + 34. + (golv - y0 - 34.) * v * v, 29.); } Svgr::empty() }).collect();
    let pol = [0., 2.5].iter().map(|a| mjuk((t - liv - a - FALLER - FALL) / 0.35)).sum::<f64>(); let r = 46. * pol.sqrt() * (1. + 0.25 * bump(t, liv + FALLER + FALL, 0.4));
    fframes::svgr!(<g>{if pol > 0. { fframes::svgr!(<g><ellipse cx={x} cy={golv} rx={r} ry={0.24 * r} fill="#E0912C" /><ellipse cx={x} cy={golv - 1.5} rx={0.78 * r} ry={0.16 * r} fill="#F4B84F" /></g>) } else { Svgr::empty() }}{varv}</g>)
}
/// tvättbjörnen går fram till stammen, klättrar upp till hålet, kryper in och lägger sig; Malin säger 37 när den ligger
const GAR: f64 = 1.0;
const KLATTRAR: f64 = 1.35;
const LAGGER: f64 = GAR + KLATTRAR;
pub const FRAMME: f64 = LAGGER + 0.75;
/// den lilla tvättbjörnen i återblickens storlek
pub fn bjornen() -> StoppFilm { StoppFilm::new(Stopp { djur: "tvattliten", ..TVATTEN }, None) }
pub fn halet<'a>(b: Option<&StoppFilm>, t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[2]; let [cx, cy] = punkt(k, [HALET[0], HALET[1]]); let (rx, ry) = (HALET[2] * k.s * k.wh[0], HALET[3] * k.s * k.wh[1]); let mark = k.mitt[1] + 0.5 * k.s * k.wh[1] - 8.;
    // in genom öppningen: det av kroppen som är ovanför hålets mitt syns bara i hålet, det nedanför är utanför, framför stammen
    let s = 1.9 * ry / 1000.; let somnar = mjuk((u - LAGGER + 0.05) / 0.3);
    let vaken = if somnar >= 1. { Svgr::empty() } else { b.map(|f| { let g = mjuk(u / GAR); let v = ((u - GAR + 0.1) / KLATTRAR).clamp(0., 1.); let upp = mjuk(v); let (x, y) = (cx + 40. + 520. * (1. - g) - 40. * upp + 0.32 * ry * upp, mark + (cy + 0.35 * ry - mark) * upp); let vrid = 74. * mjuk(v / 0.3);
        let mut p = vila(Djur::Tvatt, t); let gang = fonster(u, 0., LAGGER, 0.25); gar(&mut p, 1.7 * u, gang); p.v.push(("svans", 14. * mjuk(v / 0.3))); let syns = mjuk(u / 0.3);
        fframes::svgr!(<g opacity={syns * (1. - somnar)} transform={format!("translate({x:.1} {:.1}) rotate({vrid:.2}) scale({s:.4}) translate({} {})", y - 5. * (PI * 2. * 1.7 * u).sin().abs() * gang, -TVATT_FOT[0], -TVATT_FOT[1])}>{f.wa_fri(1., [-1., 12.], false, &p, ctx)}</g>) }).unwrap_or_else(Svgr::empty) };
    let sover = if somnar <= 0. { Svgr::empty() } else { let sb = 1.72 * rx; let andas = 1. + 0.02 * (TAU * u / 3.4).sin(); let q = sb / TVATT_SOVER_WH[0]; ctx.get_image("washington-tvatt-sover.png").map(|im| fframes::svgr!(<image href={im.href()} opacity={somnar} transform={format!("translate({cx:.1} {:.1}) scale({q:.4} {:.4}) translate({:.1} {:.1})", cy + 0.80 * ry + 8. * (1. - mjuk((u - LAGGER) / 0.5)), q * andas, -TVATT_SOVER_WH[0] / 2., -TVATT_SOVER_WH[1])} width={TVATT_SOVER_WH[0]} height={TVATT_SOVER_WH[1]} />)).unwrap_or_else(Svgr::empty) };
    fframes::svgr!(<g><clipPath id="hal-in"><path d={format!("M{:.1} {cy:.1} A{rx:.1} {ry:.1} 0 0 1 {:.1} {cy:.1} L2600 {cy:.1} L2600 1100 L0 1100 L0 {cy:.1} Z", cx - rx, cx + rx)} /></clipPath><clipPath id="hal-i"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath><g clip-path="url(#hal-in)">{vaken}</g><g clip-path="url(#hal-i)">{sover}</g></g>)
}
