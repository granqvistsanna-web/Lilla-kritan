//! Lila dinon som stand-in för hjälten. Gången bygger på 099:s dinogång (ror::gang: tyngden, lutningen, huvudet och svansen
//! efter), men benen sätts här så att foten som står på marken går bakåt i exakt samma fart som kroppen går framåt:
//! fötterna glider aldrig mot marken. Hon går lika långt som fötterna tar henne (`fart`), och kameran följer.
use crate::rorelser as ror;
use kritan::rigg::{Ansikte, Pose, mjuk};
use std::f64::consts::PI;

/// benets längd, höften till fotsulan (riggpx): RIGG_BEN y 836/831, fötterna 921
pub const BEN: f64 = 87.;
/// stövelns mitt ligger bara ca 39 riggpx under höften (mätt i bild 18/12: med hävarmen 87 gled ståfoten med 55 % av
/// kroppens fart, för ögat följer stöveln, inte sulans punkt rakt under höften). Vinkeln räknas mot den hävarmen
pub const L_VIS: f64 = 39.;
/// stövelns mitt går ±A riggpx fram och tillbaka (ca ±34° i höften), TAKT varv per sekund (ett varv = två steg)
pub const A: f64 = 22.;
pub const TAKT: f64 = 1.4;
/// hennes fart i m/s vid full gång (k = 1): ståfoten går 2A bakåt på ett halvt varv
pub fn fart(enhet: f64) -> f64 { 4. * A * TAKT * enhet }

/// fotens läge framåt (riggpx) och lyft (0–1) vid fasen (varv). 0–0,5 står den på marken och går jämnt från +A till −A
fn fot(fas: f64) -> (f64, f64) {
    let f = fas.rem_euclid(1.);
    if f < 0.5 { (A * (1. - 4. * f), 0.) } else { let u = (f - 0.5) / 0.5; (-A + 2. * A * mjuk(u), (PI * u).sin()) }
}

/// gången åt höger med styrkan k (0–1). Fasen räknas i varv från gångens start
pub fn ga(f: &mut Ansikte, p: &mut Pose, fas: f64, k: f64) {
    if k < 0.001 { return; }
    let (ben0, beny0, lyft0) = (p.ben, p.ben_y, p.lyft);
    ror::gang(f, p, fas, k, 1.);
    let dl = p.lyft - lyft0;   // kroppen åker upp och ner i gången: benen hålls kvar på marken
    p.ben = ben0; p.ben_y = beny0;
    for i in 0..2 {
        // vänster fot står på marken när fasen är 0–0,5 (ror::gang lyfter vänster fot när sin(2πfas) < 0)
        let (dx, lyft) = fot(fas + if i == 0 { 0. } else { 0.5 });
        let v = (dx * k / L_VIS).clamp(-0.95, 0.95).asin().to_degrees();
        // rita(): ben 0 vrids med +grader (foten åt vänster), ben 1 med −grader; + framåt = åt höger
        p.ben[i] += if i == 0 { -v } else { v };
        p.ben_y[i] += -dl - k * 30. * lyft;
    }
}
