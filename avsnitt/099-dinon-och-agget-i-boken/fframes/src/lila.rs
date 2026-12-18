//! Lila dinons uttryck och pose rad för rad: disaFP(t, r, gang) i scener/boken/boken.js, med vinka (boken.js), steg (verktyg/rigg-motor.js,
//! det disaFP använder: ben, benY, lyft, luta) och posen(), som bara blandar nycklarna som POSER[n] och mer har (som i JS).
use crate::tider::*;
use kritan::rader::{Rad, bump};
use kritan::rigg::{Ansikte, Pose, Rigg, mjuk};
use serde_json::{Value, json};
use std::f64::consts::PI;

/// vinkar som storyboardens d-hej: armen bakom kroppen men högt, 1 sväng/s
fn vinka(p: &mut Pose, tl: f64, d: f64, stor: bool) {
    if tl < 0. || tl > d { return; }
    let upp = mjuk((tl / 0.45).min((d - tl) / 0.45));
    let s = (2. * PI * (tl - 0.35).max(0.)).sin();
    p.armar[0] += upp * (if stor { 86. } else { 80. } + 10. * s);
    p.luta += upp * (1.2 + 0.8 * s);
}

pub struct Fp<'r> { pub l: &'r Rigg, pub f: Ansikte, pub p: Pose, t: f64 }

impl Fp<'_> {
    /// min(n, k): uttrycket n blandat in med k (jätteglad och sover mjukare)
    fn min(&mut self, n: &str, k: f64) {
        if k > 0.001 { let k = if n == "jatteglad" || n == "sover" { mjuk(k * 2. - 0.5) } else { k }; self.f = self.l.blanda(&self.f, &self.l.uttryck(n), k); }
    }
    fn titt(&mut self, x: f64, y: f64, k: f64) { self.f.titt = [lerp(self.f.titt[0], x, k), lerp(self.f.titt[1], y, k)]; }
    /// posen(n, k, mer): bara nycklarna i { ...POSER[n], ...mer } blandas mot sina värden
    fn posen(&mut self, n: &str, k: f64, mer: Value) {
        let mut q = self.l.d["POSER"][n].as_object().cloned().unwrap_or_default();
        if let Some(m) = mer.as_object() { for (a, b) in m { q.insert(a.clone(), b.clone()); } }
        let mut p = serde_json::to_value(&self.p).unwrap();
        let o = p.as_object_mut().unwrap();
        for (nyck, v) in q { if nyck == "namn" { continue; } let Some(gl) = o.get_mut(&nyck) else { continue };
            *gl = match &v {
                Value::Array(w) => Value::Array(w.iter().enumerate().map(|(j, w)| json!(lerp(gl.get(j).and_then(Value::as_f64).unwrap_or(0.), w.as_f64().unwrap_or(0.), k))).collect()),
                _ => json!(lerp(gl.as_f64().unwrap_or(0.), v.as_f64().unwrap_or(0.), k)),
            };
        }
        self.p = serde_json::from_value(p).unwrap();
    }
    fn nick(&mut self, tl: f64) { let (f, p) = self.l.nick(&self.f, &self.p, tl); self.f = f; self.p = p; }
    fn i(&self, a: f64, b: f64, r: f64) -> f64 { bump(a, b, self.t, r) }
}

/// disaFP(t, r, gang): [ansiktet, posen]
pub fn disa_fp(td: &Tider, l: &Rigg, t: f64, r: &Rad, gang: Option<Gang>) -> (Ansikte, Pose) {
    let (s, ms, me) = (|id: &str| td.s(id), |id: &str| td.ms(id), |id: &str| td.me(id));
    let (id, tl) = (r.id.as_str(), t - r.s);
    let f = l.blanda(&l.uttryck("neutral"), &l.uttryck("glad"), 0.6);
    let (f, mut p) = l.vila(&f, &l.pose0(), t);
    p.strack += 0.006 * (2. * PI * t / 3.2).sin();
    let mut x = Fp { l, f, p, t };
    let n = Value::Null;
    let (rull, ta, ned, putt, lyft, klack) = (td.rull, td.ta, td.ned, td.putt, td.lyft, td.klack);
    let (mb, mc) = (s("26b"), s("26c"));
    if t < s("06") { x.min("jatteglad", x.i(s("05") + 0.5, s("05") + 3.6, 0.25)); vinka(&mut x.p, t - s("05") - 0.65, 2.6, false); }
    else if id == "06" { let nos = x.i(s("06") + 0.1, s("06") + 0.95, 0.2); x.posen("nar", nos, json!({ "armar": [0, 40] })); x.min("nyfiken", 1.); x.titt(14., 8., nos);
        let svar = me("06") + 0.2; x.min("jatteglad", x.i(svar, svar + 1.3, 0.2)); x.nick(t - svar); }
    else if id == "07" { x.min("forvanad", mjuk((tl - 0.55) / 0.2)); x.titt(12., 4., mjuk((tl - 0.6) / 0.3)); x.posen("nar", x.i(rull[1] - 0.25, r.s + r.d + 0.6, 0.25), json!({ "armar": [0, 40] })); }
    else if id == "08" { x.posen("ner", x.i(ta[0] - 0.15, ta[0] + 0.45, 0.15), n.clone()); x.posen("magen", mjuk((t - ta[0] - 0.3) / 0.25), json!({ "upp": 0.4 })); x.min("nyfiken", 1.);
        let o = mjuk((t - ms("08") - 0.5) / 0.4); x.titt(12. * ((t - ms("08")) * 1.3).sin(), -6., o); x.p.rikt += 0.35 * o * ((t - ms("08")) * 1.3).sin(); }
    else if id == "09" { if t < ned[1] + 0.1 { x.posen("magen", 1. - mjuk((t - ned[0] - 0.2) / 0.3), json!({ "upp": 0.4 })); } x.posen("ner", x.i(ned[0], ned[1] + 0.1, 0.15), n.clone()); }
    else if id == "10" { let tan = x.i(s("10") + 0.1, s("10") + 0.95, 0.2); x.posen("hoger", tan, json!({ "ben": [0, -30], "luta": -1.5 })); x.min("forvanad", x.i(s("10") + 0.35, s("10") + 1.4, 0.2));
        x.min("nyfiken", mjuk((tl - 1.2) / 0.4)); x.titt(12., 6., tan); x.p.luta += 3. * mjuk((tl - 1.2) / 0.4); }
    else if id == "11" { x.min("nyfiken", 1.); x.titt(14., -6., x.i(s("11") + 0.3, s("11") + 3.7, 0.25)); }
    else if id == "12" { x.min("jatteglad", mjuk((tl - 0.1) / 0.3)); x.titt(12., -4., 0.6); }
    else if id == "13" { x.min("jatteglad", 1.); x.posen("hurra", x.i(s("13"), s("13") + 0.9, 0.15), n.clone()); }
    else if id == "14" || (id == "15" && t < putt[1] + 0.1) { x.min("glad", 1.); x.titt(12., 8., 0.8); x.posen("nar", x.i(putt[0] - 0.2, putt[1] + 0.1, 0.3), json!({ "armar": [0, 34], "upp": -0.3 })); }
    else if id == "15" { x.posen("nar", x.i(lyft[0] - 0.15, lyft[1] + 0.2, 0.25), json!({ "armar": [0, 92] })); x.titt(14., -4., 1.); x.min("jatteglad", mjuk((t - lyft[1]) / 0.3)); }
    else if id == "16" { x.min("jatteglad", 1.); x.titt(14., 0., 1.); }
    else if id == "17" { x.min("nyfiken", 1.); x.titt(14., 2., 1.); }
    else if id == "18" { x.min("nyfiken", 1.); x.titt(14., 4., 1.); x.posen("lyssnar", mjuk((tl - 0.4) / 0.6), json!({ "luta": 2.5 })); }
    else if id == "19" || id == "20" { x.min("jatteglad", mjuk((t - klack[if id == "19" { CS } else { TVA }][1] - 0.2) / 0.3)); x.titt(14., 2., 1.);
        if id == "19" { x.posen("lyssnar", 1. - mjuk(tl / 0.6), json!({ "luta": 2.5 })); } }
    // 21–21b: hon lutar sig fram och lyssnar, hukar och väntar före vågen, studsar till vid varje ägg som kläcks, och sist hurra och ett hopp
    else if id == "21" { x.min("forvanad", mjuk((tl - 0.1) / 0.2)); x.titt(14., 0., 1.); x.posen("lyssnar", mjuk((tl - 0.3) / 0.5), json!({ "luta": 2 })); x.posen("huka", 0.6 * mjuk((tl - r.d + 0.7) / 0.5), n.clone()); }
    else if id == "21b" { let v: Vec<f64> = td.vag.iter().map(|&q| klack[q][1]).collect(); let mut glad: f64 = 0.;
        x.min("forvanad", 1. - mjuk((t - v[0]) / 0.25)); x.posen("huka", 0.6 * (1. - mjuk((t - v[0] + 0.15) / 0.3)), n.clone());
        for (j, &h) in v.iter().enumerate() { glad = glad.max(mjuk((t - h) / 0.25) * (0.55 + 0.25 * j as f64)); x.posen("strack", 0.6 * bump(h, h + 0.45, t, 0.15), n.clone()); }
        x.min("jatteglad", glad.min(1.)); x.titt(9. + 7. * mjuk((t - v[0]) / (v[v.len() - 1] - v[0] + 0.01)), 2., 1.); x.posen("hurra", x.i(r.s + 2.9, r.s + 3.75, 0.15), n.clone()); }
    else if id == "22" { x.min("jatteglad", mjuk((tl - 0.4) / 0.3)); x.titt(10., 10., mjuk((tl - 0.5) / 0.4)); }
    else if id == "23" || id == "24a" || id == "24b" { x.min("glad", 1.); x.min("jatteglad", x.i(td.tal[4] + 0.2, s("25"), 0.25)); x.titt(12., 10., 1.); }
    else if id == "25" || id == "26" { x.min("jatteglad", 0.8); }
    else if id == "26a" { x.min("glad", 1.); x.titt(12., 6., 1.); let svar = me("26a") + 0.2; x.min("jatteglad", x.i(svar, svar + 1.4, 0.2)); x.nick(t - svar); }
    else if id == "26b" || (id == "26c" && t < td.lagg[1]) { x.min("glad", 1.); x.posen("nar", x.i(mb + 0.95, mb + 1.7, 0.2), json!({ "armar": [0, 70] })); x.titt(14., -6., x.i(mb + 0.95, mb + 1.7, 0.25));
        x.posen("stolt", 0.6 * mjuk((t - td.plock - 0.15) / 0.3) * (1. - mjuk((t - td.lagg[0]) / 0.3)), json!({ "armar": [30, 30] })); x.min("jatteglad", x.i(mb + 2.6, td.lagg[0], 0.3));
        x.posen("ner", x.i(td.lagg[0] - 0.05, td.lagg[1] + 0.1, 0.2), n.clone()); x.posen("huka", 0.5 * x.i(td.lagg[0] - 0.05, td.lagg[1] + 0.1, 0.2), n.clone()); }
    else if id == "26c" { x.min("glad", 1.); x.min("jatteglad", mjuk((t - td.atit[0] - 0.2) / 0.4)); x.titt(12., 10., 1.); }
    else if id == "26d" { x.min("jatteglad", 1.); x.titt(12., 6., 1.); x.posen("magen", x.i(s("26d") + 0.2, r.s + r.d + 0.3, 0.25), n.clone()); }
    else if id == "27" { x.min("glad", 1.); x.titt(12., 6., 1.); let svar = me("27") + 0.2; x.min("jatteglad", x.i(svar, svar + 1.4, 0.2)); x.nick(t - svar); }
    else if ["28", "29", "30", "31"].contains(&id) { x.min("glad", 1.); x.titt(12., 4., 1.); }
    else if id == "32" { x.min("jatteglad", x.i(s("32") + 0.2, s("32") + 5.0, 0.25)); vinka(&mut x.p, t - s("32") - 0.3, 4.3, true); }
    else if id == "33" { x.min("jatteglad", 1.); vinka(&mut x.p, t - s("33") - 1.0, 3.4, true); }
    let _ = mc;
    // gången: riktningsposen och stegen (steg i verktyg/rigg-motor.js, stegLuta 4), aldrig speglad
    if let Some(g) = gang.filter(|g| g.k > 0.01) {
        let f = (g.fas * 2.4 * PI).sin() * g.k;
        x.p.ben = [16. * f, 16. * f]; x.p.ben_y = [-40. * (-f).max(0.), -40. * f.max(0.)]; x.p.lyft = -f.abs() * 12.;
        x.p.luta += 4. * f * 0.5; x.p.rikt += 0.35 * g.rikt * g.k;
    }
    if x.p.armar[0].max(x.p.armar[1]) > 25. { x.p.vink = 1.; }   // den lyfta armen sitter kvar i kroppen
    (l.rena_ogon(&x.f, t), x.p)
}
