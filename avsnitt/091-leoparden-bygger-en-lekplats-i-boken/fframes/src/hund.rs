//! Hundens skådespel rad för rad (boken.js leoparden(t, r)): vila, gången, vinkar, pekar mot fordonen, nickar, jordklumpen på hjälmen
//! och gisspauserna. Hjälmen (bygghjälmen i kod) läggs sist i kroppen genom hugo::Tillagg.
use crate::tider::{Gang, Tider, k01, lerp};
use fframes::Svgr;
use kritan::rader::bump;
use kritan::rigg::{Ansikte, Pose, Rigg, StegTal, mjuk};
use std::f64::consts::PI;

/// figurKort { fot: 923, topp: 140 }; 0,30 (förut 0,34): hunden var högre än rutschkanan och grävskopan
pub const HOJD: f64 = 0.30;
pub const ENHET: f64 = HOJD / (kritan::hugo::FOTTER - kritan::hugo::TOPP);
const STEG: StegTal = StegTal { luta: 4., boj: true };   // Hugos RORELSE (prövat mot JS i prov/hugo)

/// bygghjälmen ur Flow (Sanna 2026-12-18 0:14 "make better hat in flow, generate dog with hat and use with rig"): hunden med hjälm
/// (Nano Banana, `assets/karaktarer/hunden-hugo/premium/original/hugo-hjalm-flow.jpg`) ligger i riggens px, så hjälmen klipps ut
/// där den sitter (media/hugo-hjalm.png, rutan 364–653 × 121–331) med vit kant bara där bakgrunden var. Ingen extra skugga: bilden har sin egen.
pub fn hjalm<'a>(ctx: &fframes::FFramesContext<'a, '_>) -> Svgr<'a> {
    match ctx.get_image("hugo-hjalm.png") {
        Some(im) => fframes::svgr!(<image href={im.href()} x="364" y="121" width="289" height="210" />),
        None => Svgr::empty() }
}

/// armUpp: armen i upp till grad (bakom kroppen), blandat med k
fn arm_upp(f: &Ansikte, mut p: Pose, i: usize, k: f64, grad: f64) -> Pose { p.armar[i] = lerp(p.armar[i], grad - f.armar[i], k); p.fram[i] *= 1. - k; p }
fn vinkar(f: &Ansikte, p: Pose, tl: f64, d: f64, i: usize, grad: f64) -> Pose {
    if tl < 0. || tl > d { return p; }
    let k = mjuk((tl / 0.5).min((d - tl) / 0.5)); let s = (2. * PI * 1.3 * (tl - 0.25).max(0.)).sin();
    let mut p = arm_upp(f, p, i, k, grad + 13. * s); p.luta += if i == 1 { -1. } else { 1. } * k * (2. + 2. * s); p
}

/// Hundens ansikte och pose i t, och telefonen när han håller den: Some((mitten i riggens px, lutning i grader, Some(opacitet) när den är bakom ryggen i armens lager))
pub fn hunden(rg: &Rigg, td: &Tider, t: f64, gang: Option<Gang>) -> (Ansikte, Pose, Option<([f64; 2], f64, Option<f64>)>) {
    let i = td.rad_i(t); let r = &td.rad[i]; let id = r.id.as_str(); let tl = t - r.s;
    let n = td.leo(i).map_or("glad".to_string(), |l| l.namn);
    let m0 = r.malin.first().map_or(0.3, |m| m.1);
    let slut = |id: &str| td.slut(id);
    let mut f = rg.uttryck("glad");
    let mut p = rg.pose0(); p.armar = [0., 0.]; p.fram = [0., 0.]; p.oron = [0., 0.];
    (f, p) = rg.vila(&f, &p, t);
    p.armar = p.armar.map(|v| v - 22.); p.luta += 1.2 * (t * 2. * PI / 2.6).sin();
    let mut tel = None;
    let blick = |f: &mut Ansikte, x: f64, y: f64, k: f64| { f.titt = [lerp(f.titt[0], x, k), lerp(f.titt[1], y, k)]; };
    let min = |f: &mut Ansikte, m: &str, k: f64| { let k = if m == "jatteglad" || m == "sover" { mjuk(k * 2. - 0.5) } else { k }; *f = rg.blanda(f, &rg.uttryck(m), k); };
    // ett litet lugnt hopp (px i riggen) som börjar i a
    let hopp = |a: f64, h: f64| -h * (PI * k01((t - a) / 0.42)).sin();
    if let Some(g) = gang.filter(|g| g.k > 0.01) {
        let (_, ps) = rg.steg(g.fas, 1.1 * g.k, g.dir * g.k, (g.fas * 5.).sin(), &STEG);
        p.ben = ps.ben; p.ben_y = ps.ben_y; p.lyft = ps.lyft; p.luta += ps.luta * 0.5; p.rikt = 0.35 * g.dir * g.k;
        p.armar = [0, 1].map(|j| lerp(p.armar[j], ps.armar[j], g.k * 0.7));
    }
    let k_ = td.klump;
    match n.as_str() {
        "hej" => {
            if ["11", "19", "29", "g4"].contains(&id) { let k = bump(r.s + 0.2, slut(id) - 0.2, t, 0.3); p = arm_upp(&f, p, 1, k, 92.); min(&mut f, "jatteglad", 0.5 * k); blick(&mut f, -10., 3., k); }
            else if id == "35" {   // gräver i sanden: tassarna skyfflar växelvis (92–128°, utanför GOM så tassarna syns), sanden kastas
                // över kanten i varje tag (tider::tussa, toppen var 0,4 s från 0,7), en liten nick ner i varje tag, tittar ner i sanden,
                // strålar till på fnisset (0,5 och 1,5) (Sanna 2026-12-18 3:38 "improve animation INSIDE sandlåda")
                let k = bump(r.s + 0.25, slut(id) - 0.1, t, 0.25); let s = (2. * PI * 1.25 * (tl - 0.5)).sin();
                p = arm_upp(&f, p, 0, k, 110. + 18. * s); p = arm_upp(&f, p, 1, k, 110. - 18. * s);
                let tag = (2. * PI * 2.5 * (tl - 0.5)).cos();   // ner när en tass är nere, upp när den kastar
                p.lyft += -6. * k * (0.5 - 0.5 * tag); p.sank += 8. * k * (0.5 + 0.5 * tag); p.luta += 5. * k * s;
                blick(&mut f, 3. * s, 7., k); min(&mut f, "jatteglad", [0.5, 1.5].iter().map(|w| bump(r.s + w, r.s + w + 0.6, t, 0.12)).fold(0., f64::max));
                p.oron = p.oron.map(|v| v + 0.5 * k * s.abs()); }
            else { p = vinkar(&f, p, if id == "03" { t - td.in_[1] + 0.1 } else { tl - m0 }, if id == "42" { 3.0 } else { 2.6 }, 0, if id == "42" { 110. } else { 86. }); }
        }
        // glad: han strålar till (blundar) när raden börjar och när Malin säger sin replik, annars öppna glada ögon
        "glad" => { let m = td.m(id); let k = match id { "06" => td.drom_ord().iter().map(|w| bump(r.s + w + 0.05, r.s + w + 0.75, t, 0.15)).fold(0., f64::max),
                "t2" => bump(r.s + 0.2, r.s + 1.4, t, 0.2).max(bump(r.s + TEL_HOPP + TEL_FLYG, slut(id), t, 0.15)),
                _ => bump(r.s + 0.2, (r.s + 1.5).min(slut(id)), t, 0.2).max(if r.malin.is_empty() { 0. } else { bump(m, (m + 1.3).min(slut(id)), t, 0.2) }) };
            min(&mut f, "jatteglad", k); if id == "04" || id == "38" { (f, p) = rg.nick(&f, &p, t - td.m(id) - td.ln(id) - 0.1); } }
        "oj" => { let k = mjuk((t - k_[1]) / 0.15); let fnn = bump(k_[1] + 1.6, k_[3], t, 0.2);
            min(&mut f, "forvanad", k * (1. - fnn)); min(&mut f, "jatteglad", fnn); blick(&mut f, 0., -8., k * (1. - fnn));
            p.luta += 8. * ((t - k_[2]) * 2. * PI * 3.).sin() * bump(k_[2], k_[3], t, 0.08); }
        "undrar" => { min(&mut f, "nyfiken", 1.); p.luta += 5.; if id == "23" { blick(&mut f, 9., 4., 1.); } }
        "vand" | "ga" => { let k = mjuk((tl - 0.4) / 0.4); let s = if n == "vand" { -1. } else { 1. };
            p.rikt = 0.35 * s * k; blick(&mut f, 12. * s, 0., k); min(&mut f, "nyfiken", k); p.oron = p.oron.map(|v| v + 0.4 * k); }
        // tankebubblan: han tittar upp på den
        "tanker" => { let k = mjuk((tl - 0.25) / 0.5); min(&mut f, "nyfiken", 0.8 * k); blick(&mut f, 9., -9., k); p.upp = 0.8 * k; p.luta += 3. * k; }
        // kritan ritar telefonen bredvid honom
        "tittar" => { let k = mjuk((tl - 0.6) / 0.5); p.rikt = 0.3 * k; blick(&mut f, 11., 1., k); min(&mut f, "nyfiken", k); p.oron = p.oron.map(|v| v + 0.4 * k); }
        // han ringer: telefonen mot örat, trycker (kn), tonen går fram och han pratar
        // efter samtalet lägger han telefonen bakom ryggen, och i r2–r4 tar han fram den därifrån (Sanna 2026-12-18 0:54 "put away phone behind back")
        "ringer" => { let kn = if id == "t3" { m0 + td.ln(id) + 0.3 } else { 0.55 }; let prat = bump(r.s + kn + 1.1, r.s + kn + 2.0, t, 0.15);
            let bort = mjuk((t - slut(id) + 0.75) / 0.55).max(if id == "t3" { 0. } else { 1. - mjuk(tl / 0.45) });
            let grad = lerp(125., BAK_GRAD, bort);
            p = arm_upp(&f, p, 1, 1., grad + 3. * (t * 5.).sin() * prat); p.arm_y = -30. * (1. - bort);
            tel = Some(if grad > 100. { let k = (125. - grad) / 25.; let q = tel_i_rigg(grad);
                ([lerp(TEL_ORA[0], q[0], k), lerp(TEL_ORA[1], q[1], k)], lerp(-12., -6., k), None) } else { let k = (100. - grad) / (100. - BAK_GRAD);
                // telefonen är större än kroppen döljer: den tonas bort medan den glider in bakom ryggen
                ([lerp(TEL_ARM[0], BAK[0], k), lerp(TEL_ARM[1], BAK[1], k)], lerp(-6., 30., k), Some(1. - mjuk((k - 0.25) / 0.6))) });
            p.luta += 4.; blick(&mut f, 7., -2., 1. - prat); min(&mut f, "nyfiken", 0.7 * (1. - prat)); min(&mut f, "jatteglad", prat);
            p.lyft += -9. * prat * (2. * PI * 2.4 * (tl - kn)).sin().abs(); }
        // han ser på när fordonet jobbar (tysta rader)
        "star" if ["13", "13b", "14", "g5", "20"].contains(&id) => {
            p.rikt = -0.28; blick(&mut f, -11., 3., 1.); min(&mut f, "nyfiken", 0.5);
            let klart = match id { "13" => td.tagen[0][2] + 0.25, "13b" => td.tagen[1][2] + 0.25, "14" => td.tagen[2][2] + 0.25, "g5" => td.land, _ => td.sand_in[0] + 0.3 };
            min(&mut f, "jatteglad", bump(klart, klart + 1.0, t, 0.15)); p.lyft += hopp(klart, 20.); }
        _ => {}
    }
    match id {
        // bilderna kommer i bubblan på orden: han tittar upp och blir glad
        "06" => { blick(&mut f, 9., -9., 1.); p.upp = 0.8; p.lyft += hopp(r.s + 4.17, 22.); }
        "07" => { let k = 1. - mjuk(tl / 0.6); blick(&mut f, 9., -9., k); p.upp = 0.8 * k; }
        // telefonen är klar: han tittar på den, sträcker fram tassen när den hoppar till honom och håller upp den
        "t2" => { let (ut, har) = (mjuk((tl - 3.75) / 0.3), mjuk((tl - TEL_HOPP - TEL_FLYG) / 0.25)); p.rikt = 0.3 * (1. - har); blick(&mut f, 11., 1., 1. - har);
            p = arm_upp(&f, p, 1, ut, lerp(62., 104., har)); if tl >= TEL_HOPP + TEL_FLYG { tel = Some((tel_i_rigg(104.), -6., None)); } p.lyft += hopp(r.s + TEL_HOPP + TEL_FLYG, 16.); }
        // rutschkanan: tar sats uppe på plattformen, åker bakåtlutad med tassarna i luften, landar mjukt i sanden
        "34" | "43" => { let [a, b] = if id == "34" { td.ak } else { td.ak2 }; let (sats, u, nere) = (mjuk((tl - 0.15) / 0.5), k01((t - a) / (b - a)), t - b);
            let aker = bump(a, a + 0.62 * (b - a), t, 0.12);
            p = arm_upp(&f, p, 0, sats, 96.); p = arm_upp(&f, p, 1, sats, 96.); min(&mut f, "jatteglad", sats);
            p.sank += 26. * sats * (1. - u) + 16. * aker; p.luta += 15. * aker; p.oron = p.oron.map(|v| v + 1.2 * aker);
            if nere > 0. { let q = (-5. * nere).exp() * (PI * k01(nere / 0.4)).sin(); p.strack -= 0.11 * q; p.bred += 0.08 * q; }
            // i slutet vinkar han ur sanden medan kritringen stängs
            if id == "43" && nere > 0.35 { p = vinkar(&f, p, nere - 0.35, 3.2, 0, 100.); } }
        _ => {}
    }
    if ["09", "g2", "17", "25"].contains(&id) { min(&mut f, "nyfiken", 0.6); blick(&mut f, if id == "09" || id == "g2" { -12. } else { 12. }, -2., 1.); }
    f.glad = f.glad.map(|v| if v > 0.5 { 1. } else { 0. });
    let _ = k01;
    (rg.rena_ogon(&f, t), p, tel)
}

/// rad t2: telefonen hoppar från teckningen till tassen (TEL_HOPP s in i raden, TEL_FLYG s i luften)
pub const TEL_HOPP: f64 = 4.07;
pub const TEL_FLYG: f64 = 0.45;

/// telefonen i höger tass: mitten strax utanför tassen i hugo-arm-r.png (riggens px), storleken mot telefon.png
const TEL_ARM: [f64; 2] = [866., 626.];
/// armen bakom kroppen med telefonen (GOM 26–80°: tassen syns inte)
const BAK_GRAD: f64 = 70.;
/// där telefonen ligger bakom ryggen, i armens px: in mot axeln, bakom kroppen
const BAK: [f64; 2] = [AXEL[0] - 40., AXEL[1] - 10.];
const AXEL: [f64; 2] = [809., 574.];   // hugo.rs RIGG_ARM[1]
pub const TEL_S: f64 = 240. / 572.;
/// mot örat när han ringer: framför öronlappen, tassen (armen i 125°) kommer upp bakom telefonens nedre kant
pub const TEL_ORA: [f64; 2] = [770., 405.];
/// telefonens mitt i riggens px när högerarmen står i `grad` (arm_upp)
pub fn tel_i_rigg(grad: f64) -> [f64; 2] { let a = -grad.to_radians(); let (dx, dy) = (TEL_ARM[0] - AXEL[0], TEL_ARM[1] - AXEL[1]);
    [AXEL[0] + dx * a.cos() - dy * a.sin(), AXEL[1] + dx * a.sin() + dy * a.cos()] }
/// telefonen sist i kroppens grupp (framför kroppen och örat; armen ligger bakom kroppen)
pub fn telefon_i_tassen<'a>(ctx: &fframes::FFramesContext<'a, '_>, [x, y]: [f64; 2], rot: f64) -> Svgr<'a> {
    match ctx.get_image("telefon.png") {
        Some(im) => fframes::svgr!(<image href={im.href()} width="360" height="600"
            transform={format!("translate({x:.1} {y:.1}) rotate({rot:.2}) scale({TEL_S:.4}) translate(-180 -300)")} />),
        None => Svgr::empty() }
}
/// när ringsignalen börjar i en rad där han ringer (rader-v2.mjs: knappen, 0,65 s senare tonen)
pub fn ring_ton(td: &Tider, i: usize) -> Option<f64> {
    let r = &td.rad[i]; if td.leo(i)?.namn != "ringer" { return None; }
    let kn = if r.id == "t3" { r.malin.first().map_or(0.4, |m| m.1) + td.ln(&r.id) + 0.3 } else { 0.55 };
    Some(r.s + kn + 0.65)
}
