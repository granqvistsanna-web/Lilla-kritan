//! 091: tankebubblan (rad 05–07: hunden tänker på en lekplats, bilderna kommer på orden), telefonen som kritan ritar till hunden
//! (t1–t2) och ringsignalens streck (t3, r2–r4). Allt ritas i överlägget (1920 × 1080), ovanpå 3D-bilden.
//! Sanna 2026-12-18 0:26 "a bubble of dog dreaming and then calls fordon on telefon", 0:27 "kritan ritar en telefon till hunden".
use crate::tider::{Tider, k01, lerp, reser};
use fframes::{FFramesContext, Svgr};
use kritan::rigg::mjuk;
use std::f64::consts::PI;

fn f1(x: f64) -> String { format!("{x:.1}") }

/// molnets mitt i bild och bulorna (dx, dy, r)
pub const MOLN: [f64; 2] = [1240., 345.];
const BULOR: [(f64, f64, f64); 9] = [(0., 10., 215.), (-250., -45., 150.), (-95., -135., 165.), (110., -125., 160.), (275., -30., 150.), (235., 110., 135.), (50., 150., 150.), (-150., 135., 145.), (-305., 60., 120.)];
/// bilderna i molnet: (kontur, bild, bredd, höjd i filen, mitt dx, dy, bredd i bild)
const BILDER: [(&str, &str, f64, f64, f64, f64, f64); 2] = [
    ("drom-sandlada-kontur.png", "drom-sandlada.png", 618., 243., -208., 84., 272.),
    ("drom-rutsch-kontur.png", "drom-rutsch.png", 932., 579., 138., -12., 404.)];

/// när molnet kommer och går, när konturerna tecknas och när bilderna kommer (på orden "sandlåda" och "rutschkana" i rad 06)
pub struct Drom { pub puff: [f64; 3], pub ut: f64, pub kontur: [f64; 2], pub bild: [f64; 2] }
impl Drom {
    pub fn ny(td: &Tider) -> Self { let (a, b) = (td.s("05"), td.s("06"));
        Drom { puff: [a + 0.3, a + 0.55, a + 0.8], ut: td.s("07") + 0.05, kontur: [a + 1.25, a + 1.7], bild: td.drom_ord().map(|w| b + w) } }
    /// bildens mitt i bild (för glimtarna)
    pub fn mitt(&self, i: usize) -> [f64; 2] { [MOLN[0] + BILDER[i].4, MOLN[1] + BILDER[i].5] }
}

/// tankebubblan: tre små puffar från hundens huvud (`huvud`, i bild) upp till ett moln med det han tänker på
pub fn bubbla<'a>(ctx: &FFramesContext<'a, '_>, d: &Drom, t: f64, huvud: [f64; 2]) -> Svgr<'a> {
    if t < d.puff[0] || t > d.ut + 0.45 { return Svgr::empty(); }
    let gung = 6. * (2. * PI * t / 3.4).sin();
    let (cx, cy) = (MOLN[0], MOLN[1] + gung);
    let mut ut: Vec<Svgr<'a>> = vec![];
    // puffarna: en båge från huvudet till molnets nedre vänstra kant
    let mal = [cx - 330., cy + 185.];
    for (i, (u, r)) in [(0.14, 15.), (0.44, 24.), (0.78, 34.)].into_iter().enumerate() {
        let k = reser((t - d.puff[i] + if i == 2 { 0.1 } else { 0. }) / 0.3) * (1. - mjuk((t - d.ut - 0.05 * (2 - i) as f64) / 0.18));
        if k <= 0.01 { continue; }
        let (x, y) = (lerp(huvud[0], mal[0], u) - 26. * (PI * u).sin(), lerp(huvud[1], mal[1], u) + 3. * (t * 1.7 + i as f64).sin());
        ut.push(fframes::svgr!(<g><circle cx={f1(x)} cy={f1(y + 5.)} r={f1(r * k + 4.)} fill="rgba(70,50,30,0.13)" />
            <circle cx={f1(x)} cy={f1(y)} r={f1(r * k + 4.)} fill="#D5E6EE" /><circle cx={f1(x)} cy={f1(y)} r={f1(r * k)} fill="#FFFDF6" /></g>));
    }
    // molnet: poppar fram, andas lugnt, poppar bort
    let bort = k01((t - d.ut) / 0.22);
    let ks = reser((t - d.puff[2]) / 0.45) * (1. + 0.1 * (PI * bort).sin()) * (1. - mjuk(bort));
    if ks > 0.01 {
        let bula = |dr: f64, dy: f64, fill: &'static str| -> Vec<Svgr<'a>> { BULOR.iter().enumerate().map(|(i, &(x, y, r))| {
            let r = r + 4. * (t * 0.9 + 1.7 * i as f64).sin() + dr;
            fframes::svgr!(<circle cx={f1(x)} cy={f1(y + dy)} r={f1(r)} fill={fill} />) }).collect() };
        let mut inne: Vec<Svgr<'a>> = vec![];
        for (i, &(kontur, bild, w, h, dx, dy, bredd)) in BILDER.iter().enumerate() {
            let s = bredd / w;
            let (ko, bi) = (mjuk((t - d.kontur[i]) / 0.5), t - d.bild[i]);
            let lagg = |fil: &str, k: f64, op: f64| -> Svgr<'a> { match ctx.get_image(fil) {
                Some(im) if op > 0.01 => fframes::svgr!(<image href={im.href()} width={w} height={h} opacity={format!("{op:.3}")}
                    transform={format!("translate({} {}) scale({:.4}) translate({} {})", f1(dx), f1(dy), s * k, f1(-w / 2.), f1(-h / 2.))} />),
                _ => Svgr::empty() } };
            inne.push(lagg(kontur, 0.9 + 0.1 * ko, 0.85 * ko * (1. - k01(bi / 0.25))));
            if bi > 0. { inne.push(lagg(bild, reser(bi / 0.4).max(0.01), k01(bi / 0.12))); }
        }
        ut.push(fframes::svgr!(<g transform={format!("translate({} {}) scale({:.4})", f1(cx), f1(cy), ks)}>
            <g>{bula(6., 14., "rgba(70,50,30,0.13)")}</g><g>{bula(5., 0., "#D5E6EE")}</g><g>{bula(0., 0., "#FFFDF6")}</g>{inne}</g>));
    }
    fframes::svgr!(<g>{ut}</g>)
}

// ---- telefonen ----
pub const TEL_W: f64 = 360.;
pub const TEL_H: f64 = 600.;
/// telefonens synliga ruta i media/telefon.png (telefon.py)
pub const TEL_RUTA: [f64; 4] = [56., 4., 248., 572.];
/// strecken kritan ritar: konturen med antennen, skärmen och de sex knapparna (px i telefon.png)
pub fn tel_drag() -> Vec<String> {
    let mut v = vec![
        "M118 112 L198 112 L198 62 Q190 40 198 26 Q216 8 234 26 Q242 40 234 62 L234 112 L242 112 Q290 112 290 160 L290 512 Q290 560 242 560 L118 560 Q70 560 70 512 L70 160 Q70 112 118 112".to_string(),
        "M118 152 L242 152 Q262 152 262 172 L262 252 Q262 272 242 272 L118 272 Q98 272 98 252 L98 172 Q98 152 118 152".to_string()];
    for (cx, cy) in [(135., 334.), (225., 334.), (135., 414.), (225., 414.), (135., 494.), (225., 494.)] { let r = 29.;
        v.push(format!("M{} {cy} Q{} {} {cx} {} Q{} {} {} {cy} Q{} {} {cx} {} Q{} {} {} {cy}", cx - r, cx - r, cy - r, cy - r, cx + r, cy - r, cx + r, cx + r, cy + r, cy + r, cx - r, cy + r, cx - r)); }
    v
}
/// telefonen som bild i överlägget: mitten i (x, y), s px i bild per px i filen, lutad v grader
pub fn telefon<'a>(ctx: &FFramesContext<'a, '_>, [x, y]: [f64; 2], s: f64, v: f64) -> Svgr<'a> {
    match ctx.get_image("telefon.png") {
        Some(im) => fframes::svgr!(<image href={im.href()} width={TEL_W} height={TEL_H}
            transform={format!("translate({} {}) rotate({v:.2}) scale({s:.4}) translate({} {})", f1(x), f1(y), -TEL_W / 2., -TEL_H / 2.)} />),
        None => Svgr::empty() }
}

/// ringsignalen: tre små bågar som pulserar ut från telefonens topp (p i bild, s = storlek, e = sekunder sedan tonen började)
pub fn ringer<'a>(p: [f64; 2], s: f64, e: f64) -> Svgr<'a> {
    if !(0. ..1.0).contains(&e) { return Svgr::empty(); }
    let ut: Vec<Svgr<'a>> = (0..3).map(|i| { let op = (2. * PI * (e * 2.2 - 0.16 * i as f64)).sin().max(0.) * (1. - mjuk((e - 0.8) / 0.2));
        let r = s * (30. + 20. * i as f64); let (a0, a1) = (-80f64.to_radians(), -12f64.to_radians());
        let d = format!("M{} {} A{r:.1} {r:.1} 0 0 1 {} {}", f1(p[0] + r * a0.cos()), f1(p[1] + r * a0.sin()), f1(p[0] + r * a1.cos()), f1(p[1] + r * a1.sin()));
        fframes::svgr!(<g opacity={format!("{op:.3}")}><path d={d.clone()} fill="none" stroke="rgba(58,42,32,0.28)" stroke-width={f1(11. * s)} stroke-linecap="round" />
            <path d={d} fill="none" stroke="#FFFDF6" stroke-width={f1(6.5 * s)} stroke-linecap="round" /></g>) }).collect();
    fframes::svgr!(<g>{ut}</g>)
}
