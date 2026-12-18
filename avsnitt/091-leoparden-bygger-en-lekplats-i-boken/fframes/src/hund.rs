//! Hundens skådespel rad för rad (boken.js leoparden(t, r)): vila, gången, vinkar, pekar mot fordonen, nickar, jordklumpen på hjälmen
//! och gisspauserna. Hjälmen (bygghjälmen i kod) läggs sist i kroppen genom hugo::Tillagg.
use crate::tider::{Gang, Tider, k01, lerp};
use fframes::Svgr;
use kritan::rader::bump;
use kritan::rigg::{Ansikte, Pose, Rigg, StegTal, mjuk};
use std::f64::consts::PI;

/// figurKort { fot: 923, topp: 140, hojd: 0.34 }
pub const HOJD: f64 = 0.34;
pub const ENHET: f64 = HOJD / (kritan::hugo::FOTTER - kritan::hugo::TOPP);
const STEG: StegTal = StegTal { luta: 4., boj: true };   // Hugos RORELSE (prövat mot JS i prov/hugo)

/// bygghjälmen (boken.js): vit pappersgräns, gul kupa, mörkare kam, brätte och glans
pub fn hjalm<'a>() -> Svgr<'a> {
    fframes::svgr!(<g>
        <path d="M336 292 C336 196 414 150 512 150 C610 150 688 196 688 292 Z M298 280 H726 A16 16 0 0 1 726 312 H298 A16 16 0 0 1 298 280 Z" fill="#FFFDF6" stroke="#FFFDF6" stroke-width="22" stroke-linejoin="round" />
        <path d="M336 292 C336 196 414 150 512 150 C610 150 688 196 688 292 Z" fill="#F5C33B" />
        <path d="M490 156 Q512 151 534 156 L536 284 L488 284 Z" fill="#E3A42A" />
        <path d="M298 280 H726 A16 16 0 0 1 726 312 H298 A16 16 0 0 1 298 280 Z" fill="#E8A92C" />
        <path d="M376 262 Q386 208 438 180" fill="none" stroke="#FFF0B0" stroke-width="13" stroke-linecap="round" opacity="0.75" />
    </g>)
}

/// armUpp: armen i upp till grad (bakom kroppen), blandat med k
fn arm_upp(f: &Ansikte, mut p: Pose, i: usize, k: f64, grad: f64) -> Pose { p.armar[i] = lerp(p.armar[i], grad - f.armar[i], k); p.fram[i] *= 1. - k; p }
fn vinkar(f: &Ansikte, p: Pose, tl: f64, d: f64, i: usize, grad: f64) -> Pose {
    if tl < 0. || tl > d { return p; }
    let k = mjuk((tl / 0.5).min((d - tl) / 0.5)); let s = (2. * PI * 1.3 * (tl - 0.25).max(0.)).sin();
    let mut p = arm_upp(f, p, i, k, grad + 13. * s); p.luta += if i == 1 { -1. } else { 1. } * k * (2. + 2. * s); p
}

pub fn hunden(rg: &Rigg, td: &Tider, t: f64, gang: Option<Gang>) -> (Ansikte, Pose) {
    let i = td.rad_i(t); let r = &td.rad[i]; let id = r.id.as_str(); let tl = t - r.s;
    let n = td.leo(i).map_or("glad".to_string(), |l| l.namn);
    let m0 = r.malin.first().map_or(0.3, |m| m.1);
    let slut = |id: &str| td.slut(id);
    let mut f = rg.uttryck("glad");
    let mut p = rg.pose0(); p.armar = [0., 0.]; p.fram = [0., 0.]; p.oron = [0., 0.];
    (f, p) = rg.vila(&f, &p, t);
    p.armar = p.armar.map(|v| v - 22.); p.luta += 1.2 * (t * 2. * PI / 2.6).sin();
    let blick = |f: &mut Ansikte, x: f64, y: f64, k: f64| { f.titt = [lerp(f.titt[0], x, k), lerp(f.titt[1], y, k)]; };
    let min = |f: &mut Ansikte, m: &str, k: f64| { let k = if m == "jatteglad" || m == "sover" { mjuk(k * 2. - 0.5) } else { k }; *f = rg.blanda(f, &rg.uttryck(m), k); };
    if let Some(g) = gang.filter(|g| g.k > 0.01) {
        let (_, ps) = rg.steg(g.fas, 1.1 * g.k, g.dir * g.k, (g.fas * 5.).sin(), &STEG);
        p.ben = ps.ben; p.ben_y = ps.ben_y; p.lyft = ps.lyft; p.luta += ps.luta * 0.5; p.rikt = 0.35 * g.dir * g.k;
        p.armar = [0, 1].map(|j| lerp(p.armar[j], ps.armar[j], g.k * 0.7));
    }
    let k_ = td.klump;
    match n.as_str() {
        "hej" => {
            if ["11", "19", "29", "g4"].contains(&id) { let k = bump(r.s + 0.2, slut(id) - 0.2, t, 0.3); p = arm_upp(&f, p, 1, k, 92.); min(&mut f, "jatteglad", 0.5 * k); blick(&mut f, -10., 3., k); }
            else { p = vinkar(&f, p, if id == "03" { t - td.in_[1] + 0.1 } else { tl - m0 }, if id == "42" { 3.0 } else { 2.6 }, 0, if id == "42" { 110. } else { 86. }); }
            if id == "35" { let s = (t * 2. * PI * 2.2).sin() * bump(r.s + 0.5, slut(id) - 0.1, t, 0.2); p.armar = [p.armar[0] + 14. * s, p.armar[1] - 14. * s]; min(&mut f, "jatteglad", 0.8); }
        }
        "glad" => { min(&mut f, "jatteglad", bump(r.s + 0.2, slut(id), t, 0.2)); if id == "04" || id == "38" { (f, p) = rg.nick(&f, &p, t - td.m(id) - td.ln(id) - 0.1); } }
        "oj" => { let k = mjuk((t - k_[1]) / 0.15); let fnn = bump(k_[1] + 1.6, k_[3], t, 0.2);
            min(&mut f, "forvanad", k * (1. - fnn)); min(&mut f, "jatteglad", fnn); blick(&mut f, 0., -8., k * (1. - fnn));
            p.luta += 8. * ((t - k_[2]) * 2. * PI * 3.).sin() * bump(k_[2], k_[3], t, 0.08); }
        "undrar" => { min(&mut f, "nyfiken", 1.); p.luta += 5.; if id == "23" { blick(&mut f, 9., 4., 1.); } }
        "vand" | "ga" => { let k = mjuk((tl - 0.4) / 0.4); let s = if n == "vand" { -1. } else { 1. };
            p.rikt = 0.35 * s * k; blick(&mut f, 12. * s, 0., k); min(&mut f, "nyfiken", k); p.oron = p.oron.map(|v| v + 0.4 * k); }
        _ => {}
    }
    if ["09", "g2", "17", "25"].contains(&id) { min(&mut f, "nyfiken", 0.6); blick(&mut f, if id == "09" || id == "g2" { -12. } else { 12. }, -2., 1.); }
    f.glad = f.glad.map(|v| if v > 0.5 { 1. } else { 0. });
    let _ = k01;
    (rg.rena_ogon(&f, t), p)
}
