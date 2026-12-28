//! Washingtons saker (130, PLATS=washington): pannkakan med sirapen som rinner, den gula skolbussen med barn i fönstren, och raketen som lyfter lite, med månen (Sanna 28/12).
//! Repliker: avsnitt/130-bussen-till-washington/rost-3-fika.txt. Längderna: ../../stopp/src/washington_rader.rs. Bilderna: ../../stopp/klipp-washington.py.
use crate::{fonster, mjuk, Liv, Sak};
use fframes::{FFramesContext, Svgr};
use kresa_stopp::{washington_matt::*, washington_rader::*};
use std::f64::consts::{PI, TAU};

/// 24 paus, 25 vill du fika, 39 nu åker vi
pub const LANGD: [f64; 3] = [R24, R25, R39];
pub const SAKER: [Sak; 3] = [
    Sak { bild: "washington-pannkaka-fika.png", kontur: include_str!("../data/form-washington-pannkaka-kontur.json"), wh: PANNKAKA_WH, s: 720. / PANNKAKA_WH[0], mitt: [1230., 510.],
        botten: "#3FB6AC", platta: "#66CBC2", plr: [570., 405.], linje: "hsl(26 70% 22%)", rit: 4.4, vanta: [430., -290.], liv: Liv::Sirap, fraga: R29, namn: R30, fakta: R31 },
    Sak { bild: "washington-skolbuss-fika.png", kontur: include_str!("../data/form-washington-skolbuss-kontur.json"), wh: SKOLBUSS_WH, s: 1090. / SKOLBUSS_WH[0], mitt: [1272., 490.],
        botten: "#A78BD9", platta: "#BCA5E6", plr: [585., 325.], linje: "hsl(28 65% 20%)", rit: 6.0, vanta: [430., -290.], liv: Liv::Skolbuss, fraga: R32, namn: R33, fakta: R34 },
    Sak { bild: "washington-raket-fika.png", kontur: include_str!("../data/form-washington-raket-kontur.json"), wh: RAKET_WH, s: 720. / RAKET_WH[1], mitt: [1230., 515.],
        botten: "#6CB8EE", platta: "#8CCBF5", plr: [580., 420.], linje: "hsl(215 45% 24%)", rit: 5.6, vanta: [430., -300.], liv: Liv::Raket, fraga: R35, namn: R36, fakta: R37 },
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
/// skolbussen: barnen tittar upp i fönstren ett efter ett, och bussen skumpar som när den kör. Malin säger 34 när alla är uppe
pub const INNE: f64 = 1.0;
/// så mycket bussen skumpar (px), u: s sedan `liv`
pub fn skump(u: f64) -> f64 { -7. * (PI * 2.1 * u).sin().abs() * fonster(u, INNE - 0.1, INNE + 3.2, 0.4) }
/// skuggan under bussen, bakom den
pub fn bussens_skugga<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let k = &SAKER[1]; let [x, y] = punkt(k, [0.5, 0.985]); fframes::svgr!(<ellipse cx={x} cy={y} rx={0.47 * k.s * k.wh[0]} ry="15" fill="#4A3A78" opacity={0.34 * mjuk((t - liv + 1.2) / 0.5)} />)
}
pub fn barnen<'a>(t: f64, liv: f64, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
    let u = t - liv; if u <= 0. { return Svgr::empty(); } let k = &SAKER[1]; let (w, h) = (k.s * k.wh[0], k.s * k.wh[1]); let dy = skump(u);
    let r: Vec<Svgr<'a>> = RUTOR.iter().enumerate().map(|(i, &[x0, y0, x1, y1])| { let v = (u - 0.1 * i as f64) / 0.42; if v <= 0. { return Svgr::empty(); }
        let ([ax, ay], [bx, by]) = (punkt(k, [x0, y0]), punkt(k, [x1, y1])); let ner = (by - ay) * (1. - mjuk(v)) + 4. + 2.5 * (1. - (TAU * 1.05 * u + i as f64).cos()) * fonster(u, INNE, INNE + 3.2, 0.4); let id = format!("bussruta{i}");
        ctx.get_image("washington-skolbuss-barn.png").map(|im| fframes::svgr!(<g transform={format!("translate(0 {dy:.2})")}><clipPath id={id.clone()}><rect x={ax} y={ay} width={bx - ax} height={by - ay} rx="5" /></clipPath><g clip-path={format!("url(#{id})")}>
            <image href={im.href()} x={k.mitt[0] - w / 2.} y={k.mitt[1] - h / 2. + ner} width={w} height={h} preserveAspectRatio="none" /></g></g>)).into() }).collect();
    fframes::svgr!(<g>{r}</g>)
}
/// raketen lyfter lite när Malin säger 37, står i luften en stund och landar igen
pub const TANDS: f64 = 0.55;
const LYFT: f64 = 74.;
fn uppe(u: f64) -> f64 { mjuk((u - TANDS - 0.25) / 0.9) - mjuk((u - TANDS - 2.0) / 0.9) }
pub fn lyfter(u: f64) -> f64 { -LYFT * uppe(u) }
/// månen uppe till höger, röken på marken och elden under raketen: allt bakom raketen
pub fn elden<'a>(t: f64, liv: f64) -> Svgr<'a> {
    let u = t - liv; let k = &SAKER[2]; let [x, mark] = punkt(k, [0.5, 1.]); let [_, dysa] = punkt(k, [0.5, DYSA]); let y = dysa + lyfter(u);
    let skugga = fframes::svgr!(<ellipse cx={x} cy={mark - 2.} rx={0.42 * k.s * k.wh[0] * (1. - 0.25 * uppe(u))} ry="13" fill="#2B5E8A" opacity={(0.32 - 0.12 * uppe(u)) * mjuk((u + 1.2) / 0.5)} />);
    if u <= 0. { return skugga; }
    let m = mjuk(u / 0.6); let (mx, my, mr) = (1640., 205., 78. * (0.8 + 0.2 * m));
    let mane = fframes::svgr!(<g opacity={m}><circle cx={mx} cy={my} r={mr} fill="#F7EDC6" /><circle cx={mx + 0.10 * mr} cy={my + 0.08 * mr} r={0.86 * mr} fill="#FBF4D9" /><circle cx={mx - 0.36 * mr} cy={my - 0.24 * mr} r={0.19 * mr} fill="#EADDAA" /><circle cx={mx + 0.32 * mr} cy={my + 0.10 * mr} r={0.25 * mr} fill="#EADDAA" /><circle cx={mx - 0.14 * mr} cy={my + 0.46 * mr} r={0.14 * mr} fill="#EADDAA" /></g>);
    let eld = fonster(u, TANDS, TANDS + 2.7, 0.25); let fl = 1. + 0.10 * (TAU * 3.1 * u).sin() + 0.05 * (TAU * 5.3 * u).sin();
    let laga = |b: f64, l: f64, f: &str| -> Svgr<'a> { fframes::svgr!(<path d={format!("M{:.1} {y:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {:.1} {y:.1} Z", x - 0.72 * b, x - 1.25 * b, y + 0.42 * l, x - 0.4 * b, y + 0.75 * l, y + l, x + 0.4 * b, y + 0.75 * l, x + 1.25 * b, y + 0.42 * l, x + 0.72 * b)} fill={f.to_string()} />) };
    let langd = (40. + 118. * uppe(u)) * fl; let lagor = if eld <= 0. { Svgr::empty() } else { fframes::svgr!(<g opacity={eld}>{laga(50., langd, "#F08A34")}{laga(32., 0.66 * langd, "#FBD25A")}</g>) };
    // mjuka rökmoln som väller ut åt sidorna längs marken och tonar bort
    let rok: Vec<Svgr<'a>> = (0..14).map(|i| { let f = i as f64; let v = (u - TANDS - 0.17 * f) / 1.7; if !(0. ..1.).contains(&v) { return Svgr::empty(); } let sp = if i % 2 == 0 { 1. } else { -1. }; let r = (22. + 40. * v) * (1. + 0.25 * (2.4 * f).sin());
        fframes::svgr!(<ellipse cx={x + sp * (30. + 235. * (1. - (1. - v).powi(2)))} cy={mark - 0.62 * r} rx={r} ry={0.80 * r} fill="#F4F8FB" opacity={0.85 * mjuk(v / 0.15) * (1. - mjuk((v - 0.45) / 0.55))} />) }).collect();
    fframes::svgr!(<g>{mane}{skugga}{lagor}{rok}</g>)
}
