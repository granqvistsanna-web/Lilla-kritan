//! Lila dinons uttryck och pose rad för rad: disaFP(t, r, gang) i scener/boken/boken.js och v2 (manus-v2-forslag.md), med vinka (boken.js), steg (verktyg/rigg-motor.js,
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
    let s5 = s("05");
    // 05 (v2): hon landar, hoppar till lite av ägget (stora ögon), ler och vinkar
    if t < s("06") { x.min("forvanad", x.i(s5 + 0.65, s5 + 1.15, 0.12)); x.min("jatteglad", x.i(s5 + 1.1, s5 + 4.0, 0.25)); vinka(&mut x.p, t - s5 - 1.25, 2.6, false); }
    else if id == "06" { let nos = x.i(s("06") + 0.1, s("06") + 0.95, 0.2); x.posen("nar", nos, json!({ "armar": [0, 40] })); x.min("nyfiken", 1.); x.titt(14., 8., nos);
        let svar = me("06") + 0.2; x.min("jatteglad", x.i(svar, svar + 1.3, 0.2)); x.nick(t - svar); }
    // 07 (v2): ägget stannar vid kanten och vickar; hon skyndar dit och fångar det
    else if id == "07" { x.min("forvanad", mjuk((tl - 0.55) / 0.2)); x.titt(12., 4., mjuk((tl - 0.6) / 0.3)); x.posen("nar", x.i(rull[1] + 0.35, r.s + r.d + 0.6, 0.25), json!({ "armar": [0, 40] })); }
    // 07b: hon tar upp ägget, kramar det och andas ut
    else if id == "07b" { x.min("forvanad", 1. - mjuk((tl - 0.2) / 0.3)); x.posen("nar", 1. - mjuk((tl - 0.1) / 0.4), json!({ "armar": [0, 40] }));
        x.posen("ner", x.i(ta[0] - 0.15, ta[0] + 0.45, 0.15), n.clone()); x.posen("magen", mjuk((t - ta[0] - 0.3) / 0.25), json!({ "upp": 0.4 }));
        let puh = x.i(r.s + 1.0, r.s + 2.3, 0.35); x.min("jatteglad", x.i(r.s + 0.95, r.s + r.d + 0.3, 0.3)); x.p.strack -= 0.025 * puh; x.p.luta -= 1.5 * puh; }
    else if id == "08" { x.posen("magen", 1., json!({ "upp": 0.4 })); x.min("nyfiken", 1.);
        let o = mjuk((t - ms("08") - 0.5) / 0.4); x.titt(12. * ((t - ms("08")) * 1.3).sin(), -6., o); x.p.rikt += 0.35 * o * ((t - ms("08")) * 1.3).sin(); }
    else if id == "09" { if t < ned[1] + 0.1 { x.posen("magen", 1. - mjuk((t - ned[0] - 0.2) / 0.3), json!({ "upp": 0.4 })); } x.posen("ner", x.i(ned[0], ned[1] + 0.1, 0.15), n.clone()); }
    // 10 (v2): tån i vattnet, kallt: hon ryser och skakar foten
    else if id == "10" { let tan = x.i(s("10") + 0.1, s("10") + 0.95, 0.2); x.posen("hoger", tan, json!({ "ben": [0, -30], "luta": -1.5 })); x.min("forvanad", x.i(s("10") + 0.35, s("10") + 1.7, 0.2));
        let ryser = x.i(s("10") + 0.95, s("10") + 1.65, 0.12);
        x.p.ben[1] += 14. * ryser * (2. * PI * 7. * tl).sin(); x.p.luta += 1.6 * ryser * (2. * PI * 9. * tl).sin(); x.p.strack -= 0.015 * ryser;
        x.min("nyfiken", mjuk((tl - 1.7) / 0.4)); x.titt(12., 6., tan); x.p.luta += 3. * mjuk((tl - 1.7) / 0.4); }
    else if id == "11" { x.min("nyfiken", 1.); x.titt(14., -6., x.i(s("11") + 0.3, s("11") + 3.7, 0.25)); }
    else if id == "12" { x.min("jatteglad", mjuk((tl - 0.1) / 0.3)); x.titt(12., -4., 0.6); }
    // 13 (v2): skutt av glädje, sedan provar hon bron med foten (två knack), nickar och går tillbaka till ägget
    else if id == "13" { x.min("jatteglad", 1. - x.i(r.s + 1.5, r.s + 2.9, 0.3) * 0.7); x.posen("hurra", x.i(s("13"), s("13") + 0.9, 0.15), n.clone());
        let tapp = |c: f64| bump(c - 0.13, c + 0.13, t, 0.08); let fot = x.i(r.s + 1.55, r.s + 2.85, 0.2);
        x.posen("hoger", fot, json!({ "ben": [0, -26], "luta": -1 })); x.p.ben[1] += 14. * (tapp(r.s + 2.05) + tapp(r.s + 2.6)); x.min("nyfiken", fot); x.titt(12., 8., fot);
        let svar = r.s + 2.9; x.nick(t - svar); }
    else if id == "14" || id == "14b" || (id == "15" && t < putt[1] + 0.1) { x.min("glad", 1.); x.titt(12., 8., 0.8);
        // 14b: ägget vickar mot kanten, hon sträcker sig fram och fångar det i sista stund
        let (q0, f) = (td.paus[0], x.i(td.paus[0] + 0.55, td.paus[0] + 1.35, 0.15));
        x.posen("nar", x.i(putt[0] - 0.2, putt[1] + 0.1, 0.3), json!({ "armar": [0, 34.0 + 34. * f], "upp": -0.3 })); x.p.luta += 3. * f;
        x.min("forvanad", x.i(q0 + 0.15, q0 + 1.1, 0.15)); x.min("jatteglad", x.i(q0 + 1.15, q0 + 2.6, 0.3)); }
    else if id == "15" { x.posen("nar", x.i(lyft[0] - 0.15, lyft[1] + 0.2, 0.25), json!({ "armar": [0, 92] })); x.titt(14., -4., 1.); x.min("jatteglad", mjuk((t - lyft[1]) / 0.3)); }
    else if id == "16" { x.min("jatteglad", 1.); x.titt(14., 0., 1.); }
    else if id == "17" { x.min("nyfiken", 1.); x.titt(14., 2., 1.); }
    // 18 (v2): hon går fram till ägget och lägger örat mot det
    else if id == "18" { x.min("nyfiken", 1.); x.titt(14., 4., 1.); x.posen("lyssnar", mjuk((tl - 1.2) / 0.5), json!({ "luta": 3.5 })); }
    // 18b: sprickan får henne att rycka till, sedan tittar hon nyfiket på hålet och ögat
    else if id == "18b" { x.posen("lyssnar", 1. - mjuk((tl - 0.2) / 0.35), json!({ "luta": 3.5 })); x.min("forvanad", x.i(r.s + 0.2, r.s + 1.1, 0.15));
        x.min("nyfiken", mjuk((tl - 1.0) / 0.3)); x.titt(14., 4., 1.); }
    // 19: ungen sträcker på sig och piper, hon studsar bakåt (seg) och ler
    else if id == "19" || id == "20" { x.min("jatteglad", mjuk((t - klack[if id == "19" { CS } else { TVA }][1] - 0.2) / 0.3) * (1. - x.i(r.s + 0.9, r.s + 1.35, 0.1) * 0.6)); x.titt(14., 2., 1.);
        if id == "19" { x.min("forvanad", x.i(r.s + 0.9, r.s + 1.4, 0.12)); } }
    // 21–21b: hon lutar sig fram och lyssnar, hukar och väntar före vågen, studsar till vid varje ägg som kläcks, och sist hurra och ett hopp
    else if id == "21" { x.min("forvanad", mjuk((tl - 0.1) / 0.2)); x.titt(14., 0., 1.); x.posen("lyssnar", mjuk((tl - 0.3) / 0.5), json!({ "luta": 2 })); x.posen("huka", 0.6 * mjuk((tl - r.d + 0.7) / 0.5), n.clone()); }
    else if id == "21b" { let v: Vec<f64> = td.vag.iter().map(|&q| klack[q][1]).collect(); let mut glad: f64 = 0.;
        x.min("forvanad", 1. - mjuk((t - v[0]) / 0.25)); x.posen("huka", 0.6 * (1. - mjuk((t - v[0] + 0.15) / 0.3)), n.clone());
        for (j, &h) in v.iter().enumerate() { glad = glad.max(mjuk((t - h) / 0.25) * (0.55 + 0.25 * j as f64)); x.posen("strack", 0.6 * bump(h, h + 0.45, t, 0.15), n.clone()); }
        x.min("jatteglad", glad.min(1.)); x.titt(9. + 7. * mjuk((t - v[0]) / (v[v.len() - 1] - v[0] + 0.01)), 2., 1.); x.posen("hurra", x.i(r.s + 2.9, r.s + 3.75, 0.15), n.clone()); }
    else if id == "22" { x.min("jatteglad", mjuk((tl - 0.4) / 0.3)); x.titt(10., 10., mjuk((tl - 0.5) / 0.4)); }
    else if id == "23" || id == "24a" || id == "24b" { x.min("glad", 1.); x.min("jatteglad", x.i(td.tal[4] + 0.2, s("25"), 0.25)); x.titt(12., 10., 1.); }
    else if id == "25" { x.min("jatteglad", 0.8); }
    // 25b (v2): de små trycker sig mot henne; i pausen skakar hon lite på huvudet
    else if id == "25b" { x.min("glad", 1.); x.titt(12., 8., 1.); let sk = me("25b") + 0.2; let k = x.i(sk, sk + 1.3, 0.25);
        x.p.skak[0] += 0.45 * k * (2. * PI * 2.2 * (t - sk)).sin(); x.min("fnissig", k); }
    // 25c: hon klappar den närmaste ungen
    else if id == "25c" { let k = x.i(r.s + 0.1, r.s + 1.8, 0.25); x.min("jatteglad", 1.); x.titt(14., 10., 1.);
        x.posen("nar", k, json!({ "armar": [0, 52], "upp": -0.4 })); x.p.armar[1] += 9. * k * (2. * PI * 2.4 * tl).sin(); }
    // 26a: de små gapar; i gisspausen tittar hon åt vänster, åt höger och rycker på axlarna
    else if id == "26a" { x.min("glad", 1.); x.titt(12., 8., 1.); let p0 = me("26a") + 0.2;
        let (v, h, ry) = (x.i(p0, p0 + 0.8, 0.2), x.i(p0 + 0.9, p0 + 1.7, 0.2), x.i(p0 + 1.8, p0 + 2.7, 0.2));
        x.titt(-14., 0., v); x.p.rikt -= 0.35 * v; x.titt(14., 0., h); x.p.rikt += 0.35 * h; x.min("tanker", v.max(h));
        x.posen("hurra", 0.32 * ry, json!({ "strack": 0.0 })); x.min("nyfiken", ry); }
    // 26b: hon hämtar stenen, visar den för de små; de vill inte ha den, hon lägger ner den
    else if id == "26b" { x.min("glad", 1.); let (u, n2) = (td.sten_upp, td.sten_ner);
        x.posen("ner", x.i(u[0] - 0.1, u[1] + 0.1, 0.15), n.clone()); x.posen("nar", x.i(u[0] - 0.1, u[1] + 0.05, 0.15), json!({ "armar": [0, 60] }));
        x.posen("magen", mjuk((t - u[1] + 0.05) / 0.25) * (1. - mjuk((t - r.s - 2.15) / 0.3)), json!({ "upp": 0.3 }));
        let visa = x.i(r.s + 2.2, n2[0] + 0.1, 0.3); x.posen("nar", visa, json!({ "armar": [0, 50], "upp": -0.3 })); x.titt(14., 8., 1.);
        x.min("jatteglad", x.i(r.s + 1.45, r.s + 2.6, 0.3)); x.min("forvanad", x.i(r.s + 3.0, r.s + 3.9, 0.2)); x.min("nyfiken", x.i(r.s + 3.9, n2[1], 0.3));
        x.posen("ner", x.i(n2[0] - 0.1, n2[1] + 0.2, 0.15), n.clone()); }
    // 26c: hon tittar upp mot bladen i palmen och pekar
    else if id == "26c" { x.min("glad", 1.); let upp = mjuk((tl - 0.1) / 0.4); x.posen("upp", upp, n.clone()); x.titt(12., -12., upp); x.min("jatteglad", mjuk((tl - 0.9) / 0.4));
        let (f, p) = l.satt(&x.f, &x.p, 1, 62., x.i(r.s + 0.55, r.s + r.d + 0.3, 0.3)); x.f = f; x.p = p; }
    // 26d: hon sträcker sig och skuttar två gånger, når inte
    else if id == "26d" { x.min("glad", 1.); x.posen("upp", 1. - mjuk((tl - 2.0) / 0.4), n.clone()); x.titt(12., -12., 1. - mjuk((tl - 2.0) / 0.4));
        x.posen("strack", x.i(r.s + 0.1, r.s + 2.0, 0.25), n.clone()); x.min("nyfiken", mjuk((tl - 1.9) / 0.3)); }
    // 26e: hon sätter sig och tittar sig omkring; 26f: dunsarna, hon tittar åt höger och reser sig
    else if id == "26e" || (id == "26f" && tl < 0.9) { let sitt = if id == "26e" { mjuk((tl - 0.1) / 0.5) } else { 1. - mjuk((tl - 0.45) / 0.45) }; x.posen("sitter", sitt, n.clone());
        x.min("nyfiken", 1.); let o = if id == "26e" { x.i(r.s + 0.5, r.s + r.d + 0.5, 0.3) } else { 1. - mjuk((tl - 0.3) / 0.3) }; let w = (t * 1.6).sin();
        x.titt(12. * w, 0., o); x.p.rikt += 0.3 * w * o; if id == "26f" { x.min("forvanad", mjuk((tl - 0.35) / 0.2)); x.titt(14., -4., mjuk((tl - 0.4) / 0.3)); } }
    else if id == "26f" { x.min("forvanad", 1. - mjuk((tl - 1.6) / 0.4)); x.min("nyfiken", mjuk((tl - 1.6) / 0.4)); x.titt(14., -4., 1.); }
    else if id == "26g" { x.min("forvanad", x.i(r.s + 0.5, r.s + 1.8, 0.2)); x.min("jatteglad", mjuk((tl - 1.8) / 0.4)); x.titt(14., -6., 1.); }
    else if id == "26h" || id == "26i" { x.min("jatteglad", 1.); x.posen("upp", 0.6, n.clone()); x.titt(14., -10., 1.); }
    else if id == "26j" { x.min("jatteglad", 1.); x.titt(14., 8., 1.); }
    // 26k: mamma puffar henne med nosen: hon lutar sig åt sidan, skuttar till (seg) och är jätteglad
    else if id == "26k" { x.min("glad", 1.); x.titt(14., -6., 1.); let puff = x.i(r.s + 0.85, r.s + 1.35, 0.1); x.p.luta -= 3. * puff; x.min("forvanad", puff);
        x.min("jatteglad", mjuk((tl - 1.3) / 0.3)); }
    else if id == "27" { x.min("glad", 1.); x.titt(12., 6., 1.); }
    else if ["28", "29", "30", "31", "31b"].contains(&id) { x.min("glad", 1.); x.titt(12., 4., 1.); }
    else if id == "32" { x.min("jatteglad", x.i(s("32") + 0.2, s("32") + 5.0, 0.25)); vinka(&mut x.p, t - s("32") - 0.3, 4.3, true); }
    else if id == "33" { x.min("jatteglad", 1.); vinka(&mut x.p, t - s("33") - 1.0, 3.4, true); }
    // gången: riktningsposen och stegen (steg i verktyg/rigg-motor.js, stegLuta 4), aldrig speglad
    if let Some(g) = gang.filter(|g| g.k > 0.01) {
        let f = (g.fas * 2.4 * PI).sin() * g.k;
        x.p.ben = [16. * f, 16. * f]; x.p.ben_y = [-40. * (-f).max(0.), -40. * f.max(0.)]; x.p.lyft = -f.abs() * 12.;
        x.p.luta += 4. * f * 0.5; x.p.rikt += 0.35 * g.rikt * g.k;
    }
    // v2 (Sanna 0:41): när hon bär ägget i famnen ligger båda armarna framför, runt ägget, med tassarna på det
    let famn = mjuk((t - ta[1] + 0.15) / 0.15) * (1. - mjuk((t - ned[0] + 0.05) / 0.15));
    if famn > 0.001 { x.p.fram = [famn, famn]; x.p.klapp = 165. * famn; x.p.arm_y += 40. * famn; x.p.armar = [x.p.armar[0] * (1. - famn), x.p.armar[1] * (1. - famn)]; }
    if x.p.armar[0].max(x.p.armar[1]) > 25. { x.p.vink = 1.; }   // den lyfta armen sitter kvar i kroppen
    (l.rena_ogon(&x.f, t), x.p)
}
