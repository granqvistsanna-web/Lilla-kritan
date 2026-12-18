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

/// bygghjälmen: vit papperskant, gul kupa med skuggad nederkant, kam och två åsar, en rundad skärm och glans, och en mörkare
/// kritlinje runt formerna som sakerna har. Den kastar en svag skugga på pannan (Sanna 2026-12-18 0:12 "improve hat on dog head").
pub fn hjalm<'a>() -> Svgr<'a> {
    const KUPA: &str = "M338 290 C338 188 414 144 512 144 C610 144 686 188 686 290 Z";
    const SKARM: &str = "M294 282 H730 A17 17 0 0 1 744 302 Q512 352 280 302 A17 17 0 0 1 294 282 Z";
    fframes::svgr!(<g>
        <ellipse cx="512" cy="330" rx="205" ry="26" fill="#7A4A12" opacity="0.2" />
        <path d={format!("{KUPA} {SKARM}")} fill="#FFFDF6" stroke="#FFFDF6" stroke-width="24" stroke-linejoin="round" />
        <path d={KUPA} fill="#F7C83C" />
        <path d="M338 290 C338 262 343 238 352 218 Q512 266 672 218 C681 238 686 262 686 290 Z" fill="#EDB12C" opacity="0.6" />
        <path d="M488 150 Q512 140 536 150 L540 286 L484 286 Z" fill="#E9A82A" />
        <path d="M416 170 Q392 222 388 284 M608 170 Q632 222 636 284" fill="none" stroke="#E3A126" stroke-width="11" stroke-linecap="round" opacity="0.85" />
        <path d={KUPA} fill="none" stroke="#D48F1D" stroke-width="7" stroke-linejoin="round" />
        <path d={SKARM} fill="#F2B62F" stroke="#D48F1D" stroke-width="7" stroke-linejoin="round" />
        <path d="M312 297 Q512 322 712 297" fill="none" stroke="#FBD667" stroke-width="9" stroke-linecap="round" opacity="0.9" />
        <path d="M372 252 Q382 204 432 176" fill="none" stroke="#FFF3BF" stroke-width="14" stroke-linecap="round" opacity="0.85" />
        <circle cx="366" cy="272" r="7" fill="#FFF3BF" opacity="0.85" />
    </g>)
}

/// armUpp: armen i upp till grad (bakom kroppen), blandat med k
fn arm_upp(f: &Ansikte, mut p: Pose, i: usize, k: f64, grad: f64) -> Pose { p.armar[i] = lerp(p.armar[i], grad - f.armar[i], k); p.fram[i] *= 1. - k; p }
fn vinkar(f: &Ansikte, p: Pose, tl: f64, d: f64, i: usize, grad: f64) -> Pose {
    if tl < 0. || tl > d { return p; }
    let k = mjuk((tl / 0.5).min((d - tl) / 0.5)); let s = (2. * PI * 1.3 * (tl - 0.25).max(0.)).sin();
    let mut p = arm_upp(f, p, i, k, grad + 13. * s); p.luta += if i == 1 { -1. } else { 1. } * k * (2. + 2. * s); p
}

/// Hundens ansikte och pose i t, och telefonen när han håller den: Some((mitten i riggens px, lutning i grader))
pub fn hunden(rg: &Rigg, td: &Tider, t: f64, gang: Option<Gang>) -> (Ansikte, Pose, Option<([f64; 2], f64)>) {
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
            else if id == "35" {   // leker i sanden: armarna i otakt, sanden yr (tider::tussa), små hopp
                let k = bump(r.s + 0.3, slut(id) - 0.1, t, 0.25); let s = (2. * PI * 1.25 * (tl - 0.5)).sin();
                p = arm_upp(&f, p, 0, k, 78. + 22. * s); p = arm_upp(&f, p, 1, k, 78. - 22. * s);
                p.lyft += -14. * k * s.abs(); p.luta += 3. * k * s; min(&mut f, "jatteglad", k); }
            else { p = vinkar(&f, p, if id == "03" { t - td.in_[1] + 0.1 } else { tl - m0 }, if id == "42" { 3.0 } else { 2.6 }, 0, if id == "42" { 110. } else { 86. }); }
        }
        // glad: han strålar till (blundar) när raden börjar och när Malin säger sin replik, annars öppna glada ögon
        "glad" => { let m = td.m(id); let k = match id { "06" => [2.21, 3.09].iter().map(|w| bump(r.s + w + 0.05, r.s + w + 0.75, t, 0.15)).fold(0., f64::max),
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
        "ringer" => { let kn = if id == "t3" { m0 + td.ln(id) + 0.3 } else { 0.55 }; let prat = bump(r.s + kn + 1.1, r.s + kn + 2.0, t, 0.15);
            p = arm_upp(&f, p, 1, 1., 125. + 3. * (t * 5.).sin() * prat); p.arm_y = -30.; tel = Some((TEL_ORA, -12.));
            p.luta += 4.; blick(&mut f, 7., -2., 1. - prat); min(&mut f, "nyfiken", 0.7 * (1. - prat)); min(&mut f, "jatteglad", prat);
            p.lyft += -9. * prat * (2. * PI * 2.4 * (tl - kn)).sin().abs(); }
        // han ser på när fordonet jobbar (tysta rader)
        "star" if ["13", "13b", "g5", "20"].contains(&id) => {
            p.rikt = -0.28; blick(&mut f, -11., 3., 1.); min(&mut f, "nyfiken", 0.5);
            let klart = match id { "13" => td.tagen[0][2] + 0.25, "13b" => td.tagen[1][2] + 0.25, "g5" => td.land, _ => td.sand_in[0] + 0.3 };
            min(&mut f, "jatteglad", bump(klart, klart + 1.0, t, 0.15)); p.lyft += hopp(klart, 20.); }
        _ => {}
    }
    match id {
        // bilderna kommer i bubblan på orden: han tittar upp och blir glad
        "06" => { blick(&mut f, 9., -9., 1.); p.upp = 0.8; p.lyft += hopp(r.s + 4.17, 22.); }
        "07" => { let k = 1. - mjuk(tl / 0.6); blick(&mut f, 9., -9., k); p.upp = 0.8 * k; }
        // telefonen är klar: han tittar på den, sträcker fram tassen när den hoppar till honom och håller upp den
        "t2" => { let (ut, har) = (mjuk((tl - 3.75) / 0.3), mjuk((tl - TEL_HOPP - TEL_FLYG) / 0.25)); p.rikt = 0.3 * (1. - har); blick(&mut f, 11., 1., 1. - har);
            p = arm_upp(&f, p, 1, ut, lerp(62., 104., har)); if tl >= TEL_HOPP + TEL_FLYG { tel = Some((tel_i_rigg(104.), -6.)); } p.lyft += hopp(r.s + TEL_HOPP + TEL_FLYG, 16.); }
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
