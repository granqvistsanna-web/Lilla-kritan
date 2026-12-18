//! Elefantens och kycklingens uttryck och poser per rad (boken.js elefanten(), kycklingen(), hjalp(), reagera(), vink()).
use crate::tider::*;
use kritan::rader::{Rad, bump};
use kritan::rigg::{Ansikte, Pose, Rigg, StegTal, mix, mjuk};
use std::f64::consts::PI;

const STEG: StegTal = StegTal { luta: 4., boj: true };

/// hjalp(L, t, andetag): uttrycket och posen som byggs upp per rad
pub struct H<'r> { pub r: &'r Rigg, pub f: Ansikte, pub p: Pose }

impl<'r> H<'r> {
    pub fn ny(r: &'r Rigg, t: f64, andetag: f64) -> Self {
        let f = r.blanda(&r.neutral(), &r.uttryck("glad"), 0.6);
        let a = (1. - (2. * PI * t / andetag).cos()) / 2.;
        let (f, mut p) = r.vila(&f, &r.pose0(), t);
        p.strack += 0.012 * a; p.bred += 0.006 * a; p.oron = p.oron.map(|o| o - 2. * a);
        H { r, f, p }
    }
    pub fn min(&mut self, n: &str, k: f64) {
        if k > 0.001 { let kk = if n == "jatteglad" || n == "sover" { mjuk(k * 2. - 0.5) } else { k }; self.f = self.r.blanda(&self.f, &self.r.uttryck(n), kk); }
    }
    pub fn titt(&mut self, x: f64, y: f64, k: f64) { self.f.titt = [mix(self.f.titt[0], x, k), mix(self.f.titt[1], y, k)]; }
    /// posen(n, k, mer): POSER[n] (och mer) blandat in fält för fält
    pub fn posen(&mut self, n: &str, k: f64, mer: &[(&str, serde_json::Value)]) {
        if k < 0.001 { return; }
        let mut q = self.r.d["POSER"][n].as_object().cloned().unwrap_or_default();
        for (a, b) in mer { q.insert(a.to_string(), b.clone()); }
        let mut pv = serde_json::to_value(&self.p).unwrap();
        for (nyck, v) in q { if nyck == "namn" { continue; }
            let gammal = pv[&nyck].clone();
            let ny = match &v {
                serde_json::Value::Array(a) => serde_json::Value::from(a.iter().enumerate().map(|(j, w)| mix(gammal[j].as_f64().unwrap_or(0.), w.as_f64().unwrap(), k)).collect::<Vec<_>>()),
                _ => serde_json::Value::from(mix(gammal.as_f64().unwrap_or(0.), v.as_f64().unwrap(), k)),
            };
            pv[&nyck] = ny;
        }
        self.p = serde_json::from_value(pv).unwrap();
    }
    pub fn gang(&mut self, g: Option<Gang>) {
        let Some(g) = g else { return }; if g.k < 0.01 { return; }
        let (_, ps) = self.r.steg(g.fas, g.amp * g.k, g.rikt * g.k, (g.fas * 5.).sin(), &STEG);
        self.p.ben = ps.ben; self.p.ben_y = ps.ben_y; self.p.lyft = ps.lyft; self.p.luta += ps.luta * 0.5; self.p.rikt += 0.35 * g.rikt * g.k;
        // kycklingens gång och spring (Sanna 18/12 "improve chick walking rig and running rig"): vaggar och lyfter vingarna när den tultar,
        // lutar framåt, studsar högre, tar längre steg och flaxar när den springer
        let fi = g.fas * 2.4 * PI; let (f, k) = (fi.sin(), g.k);
        match g.typ {
            Typ::Rusa => {
                self.p.ben = ps.ben.map(|b| b * 1.7); self.p.ben_y = ps.ben_y.map(|b| b * 1.5);
                self.p.lyft -= 14. * f.abs() * k; self.p.luta += 7. * g.rikt * k;
                let flax = (2. * fi).sin(); self.p.armar = self.p.armar.map(|a| a + k * (45. + 30. * flax));
                self.p.strack += 0.025 * f.abs() * k; self.p.bred -= 0.012 * f.abs() * k;
            }
            Typ::Tripp => {
                self.p.luta += 5. * f * k; self.p.lyft -= 4. * f.abs() * k;
                self.p.armar = self.p.armar.map(|a| a + k * (14. + 10. * (2. * fi).sin()));
            }
            _ => {}
        }
    }
    fn nick(&mut self, tl: f64) { let (f, p) = self.r.nick(&self.f, &self.p, tl); self.f = f; self.p = p; }
    /// vink(f, p, tl, d, stor) i uppslag.js
    fn vink(&mut self, tl: f64, d: f64, stor: bool) {
        if tl < 0. || tl > d { return; }
        let upp = mjuk((tl / 0.4).min((d - tl) / 0.4));
        let s = (2. * PI * if stor { 1.5 } else { 1.3 } * tl).sin();
        let (a, b) = if stor { (115., 18.) } else { (100., 14.) };
        self.p.armar[0] += upp * (a + b * s); self.p.fram = [0., self.p.fram[1]]; self.p.luta += upp * (1.5 + 1.2 * s);
    }
    /// reagera(H, t, lista)
    fn reagera(&mut self, t: f64, lista: &[(f64, &str, f64)]) {
        for &(t0, typ, s) in lista {
            let rt = match typ { "studs" => 0.55, "hopp" => 0.5, "tilt" => 1.6, "oj" => 1.0, "oron" => 1.0, "skratt" => 1.2, "nick" => 1.6, _ => 0.9 };
            let u = (t - t0) / rt; if u <= 0. || u >= 1. { continue; }
            let (k, m) = ((PI * u).sin(), bump(0., 1., u, 0.25));
            match typ {
                "studs" => { self.p.strack += 0.03 * k; self.p.bred -= 0.012 * k; self.min("jatteglad", m); }
                "hopp" => { self.p.lyft -= 45. * k; self.p.armar = self.p.armar.map(|a| a + 30. * k); self.min("jatteglad", m); }
                "tilt" => { self.p.luta += 3. * s * m; self.p.boj += 4. * s * m; self.min("nyfiken", 0.8 * m); }
                "oj" => { self.min("forvanad", m); self.p.strack += 0.015 * m; }
                "oron" => { let v = 16. * (2. * PI * 2. * u).sin() * k; self.p.oron = self.p.oron.map(|o| o + v); self.min("jatteglad", m); }
                "skratt" => { self.min("skrattar", m); self.p.strack += 0.012 * (2. * PI * 5. * u).sin() * m; }
                "nick" => self.nick(t - t0),
                _ => { self.p.luta += 2. * (2. * PI * 9. * t).sin() * m; self.min("forvanad", 0.6 * m); }
            }
        }
    }
}

fn forsta_efter(l: &[f64], s: f64) -> f64 { l.iter().copied().find(|&a| a > s).unwrap_or(f64::INFINITY) }
fn andra_efter(l: &[f64], s: f64) -> Option<f64> { l.iter().copied().filter(|&a| a > s).nth(1) }

/// elefanten(t, r, g): uttrycket och posen
pub fn elefanten(r: &Rigg, td: &Tider, t: f64, rad: &Rad, ep: &EPlats) -> (Ansikte, Pose) {
    let mut h = H::ny(r, t, 4.2);
    let (id, tl, re) = (rad.id.as_str(), t - rad.s, rad.s + rad.d);
    let (s, ms) = (|i: &str| td.s(i), |i: &str| td.ms(i));
    if t < s("04") { h.min("jatteglad", i_(s("03") + 0.9, s("04"), t)); h.titt(-4., 0., 1.); h.vink(t - s("03") - 1.15, 2.6, false);
        let st = i_(ms("03") + 4.4, ms("03") + 6.4, t); h.p.armar = h.p.armar.map(|a| a + 75. * st); h.p.strack += 0.06 * st; h.p.bred -= 0.02 * st; h.min("jatteglad", st); }   // "stor": sträcker på sig (086)
    else { match id {
        "04" => { h.titt(-14., 4., mjuk(tl / 0.4)); h.min("glad", 1.); }
        "05" => { h.titt(0., 0., 1.); h.nick(t - forsta_efter(&td.trut, rad.s)); }
        "06" => { h.min("jatteglad", 1.); h.vink(tl - 0.15, rad.d - 0.3, true); }
        "09" | "10" => { h.min("glad", 1.);
            let k = if id == "09" { bump(rad.s - 0.1, re + 0.5, t, 0.3) } else { bump(rad.s - 0.5, rad.s + 0.8, t, 0.3) };
            let v = (2. * PI * 2. * t).sin();
            h.p.oron = [mix(h.p.oron[0], 26. + 22. * v, k), mix(h.p.oron[1], 26. + 22. * (2. * PI * 2. * t + 0.6).sin(), k)];
            h.titt(-10., 2., if id == "10" { 1. } else { 0. }); }
        "11" | "12" => { h.min("nyfiken", 1.); h.titt(-14., 8., 1.); if id == "12" { h.min("jatteglad", mjuk((t - td.glf[1]) / 0.3)); } }
        "13" => { h.min("glad", 1.); h.titt(-12., 6., 1.); }
        "14" | "15" | "16" | "17" => { h.min(if id == "15" { "forvanad" } else { "nyfiken" }, 0.7); h.titt(-12., 4., 1.); }
        "18" => { h.min("nyfiken", 1.); h.titt(-14., 6., 1.); h.nick(t - forsta_efter(&td.trut, rad.s)); }
        "18b" => { h.min("nyfiken", 1.); h.titt(12., 8., 1.); }
        "18c" => { h.min("jatteglad", 1.); h.titt(12., mix(8., 2., mjuk((t - td.egrab[1]) / 0.4)), 1.); h.posen("upp", i_(rad.s, td.egrab[0], t) * 0.5, &[]); }
        "18d" => { h.min("glad", 1.); let k = mjuk((t - ms("18d") - 0.9) / 0.3); h.titt(mix(10., -14., k), mix(2., 8., k), 1.); }
        "19" | "20" => { let b = td.ebett_k(t); h.titt(10., 0., 1.); h.min("glad", 1.); h.min("mums", b); h.p.rikt += 0.6 * b; h.p.luta += 2. * b; h.p.boj += 5. * b;
            if id == "20" { h.min("jatteglad", mjuk((t - td.gone2 - 0.1) / 0.3)); } }
        "21" => { h.min("glad", 1.); h.titt(-12., 2., 1.); }
        "22" | "22b" | "23" | "24" | "24b" => { h.min(if id == "24" { "jatteglad" } else { "glad" }, 1.); h.titt(-14., -2., 1.); }
        "24d" => { h.min("glad", 1.); h.titt(-14., 4., 1.); h.nick(t - forsta_efter(&td.trut, rad.s)); }
        "25" => { h.min("glad", 1.); h.titt(-10., 2., 1.); }
        "26" => { h.posen("upp", mjuk(tl / 0.5) * 0.8, &[]); h.titt(-10., -12., 1.); h.min("nyfiken", 1.); h.nick(t - forsta_efter(&td.trut, rad.s)); }
        "27" => { h.min("forvanad", mjuk((tl - 0.3) / 0.3)); h.titt(-10., mix(-10., 6., mjuk((tl - 2.2) / 0.5)), 1.); h.posen("upp", 1. - mjuk((tl - 2.2) / 0.5), &[]); }
        // v5: den stora rutschkanan (bakom till höger), elefanten åker långsamt och fnissar
        "27b" => { h.min("nyfiken", 1.); h.titt(12., -8., 1.); }
        "27c" => { h.min("jatteglad", 1.); h.titt(12., -6., 1.); }
        "27t" => { h.min("jatteglad", 1.); h.titt(-6., 2., 1.); h.nick(t - forsta_efter(&td.trut, rad.s)); }
        "27d" => { h.min("glad", 1.); let k = mjuk((t - td.ms("27d") - 1.3) / 0.3); h.titt(mix(12., -12., k), mix(-6., 4., k), 1.); }
        "27e" => { h.min("glad", 1.); h.titt(-8., 4., 1.); if t > td.eaken[0].ack[0] && t < td.eaken[0].av[0] { h.min("jatteglad", 1.); } }
        "27f" => { h.min("jatteglad", 1.); h.titt(-10., 4., 1.); h.nick(t - forsta_efter(&td.trut, rad.s)); }
        "27g" => { h.min("glad", 1.); let a = td.aken[2]; h.titt(-14., 4., bump(a.ack[0] - 0.3, a.av[1] + 0.5, t, 0.3));
            if t > td.eaken[1].ack[0] && t < td.eaken[1].av[0] { h.min("jatteglad", 1.); } }
        "31" => { h.min("jatteglad", 1.); h.vink(tl - 1.6, rad.d - 1.9, false); h.titt(-10., 2., 1.); }
        "32" => { h.min("glad", 1.); let v = (2. * PI * 1.6 * t).sin(); h.p.oron = [22. + 14. * v, 22. + 14. * (2. * PI * 1.6 * t + 0.6).sin()]; }
        "33" => { h.min("nyfiken", 1.); h.titt(12., 2., 1.); h.titt(-6., -4., mjuk((tl - 1.0) / 0.4)); }
        "34" => { h.min("glad", 1.); h.titt(-12., 4., 1.); h.nick(tl - 0.6); }
        "34b" => { h.min("nyfiken", 1.); h.titt(-10., -6., 1.); h.min("jatteglad", mjuk((t - td.pf[1]) / 0.3)); }
        "34c" | "35" | "36" | "37" => { h.min(if id == "34c" { "jatteglad" } else { "glad" }, 1.); h.posen("sitter", if id == "34c" { mjuk((t - td.sitte[0]) / (td.sitte[1] - td.sitte[0])) } else { 1. }, &[]);
            if id == "34c" { h.titt(-8., -8., 1. - mjuk((t - td.sitte[0]) / 0.4)); } if id == "37" { h.titt(10., 4., 1.); } }
        "38" | "39" => { h.posen("sitter", 1., &[]); h.min("jatteglad", 1.); h.vink(t - s("38") - 0.3, if id == "38" { rad.d - 0.4 } else { 0. }, true); }
        _ => {}
    } }
    // den stora glassen i tassen: högra armen fram och upp, varje tugga lyfter den mot munnen
    let k = td.ehall(t);
    if k > 0.001 { let b = td.ebett_k(t); h.p.fram[1] = mix(h.p.fram[1], 1., k); h.p.armar[1] = mix(h.p.armar[1], EARM[0] + EARM[1] * b, k); h.p.klapp = mix(h.p.klapp, EARM[2] + EARM[3] * b, k); }
    if ep.sitt > 0. { h.posen("sitter", ep.sitt, &[]); }
    if let Some(u) = ep.klatt { let s4 = (4. * PI * u).sin(); h.p.armar = [70. + 20. * s4, 70. - 20. * s4]; h.p.ben_y = [-20. * s4.max(0.), -20. * (-s4).max(0.)]; }
    h.reagera(t, &td.er);
    let mv = Tider::mun_vid(&td.trut, t); if mv > 0.01 { h.min("jatteglad", mv); }
    h.gang(ep.g);
    (r.rena_ogon(&h.f, t), h.p)
}

/// kycklingen(t, r, pl)
pub fn kycklingen(r: &Rigg, td: &Tider, t: f64, rad: &Rad, pl: &Plats) -> (Ansikte, Pose) {
    let mut h = H::ny(r, t, 3.0);
    let (id, tl, re) = (rad.id.as_str(), t - rad.s, rad.s + rad.d);
    let (s, ms) = (|i: &str| td.s(i), |i: &str| td.ms(i));
    let haller = t >= td.grab[1] - 0.05 && t < td.gone + 0.3;
    if t < s("04") + 1.1 { h.min("glad", 1.); h.titt(10., 0., 1.); }
    else { match id {
        "04" => { h.min("jatteglad", i_(s("04") + 1.1, re, t)); let hu = i_(ms("04") + 4.7, ms("04") + 6.3, t); h.p.strack -= 0.06 * hu; h.p.bred += 0.03 * hu; h.p.lyft += 18. * hu;   // "liten": hukar (086)
            h.p.armar[1] += bump(s("04") + 1.3, s("04") + 3.6, t, 0.35) * (60. + 14. * (2. * PI * 1.4 * t).sin()); }
        "05" => { h.titt(0., 0., 1.); h.nick(t - forsta_efter(&td.pip, rad.s)); }
        "06" => { h.min("jatteglad", 1.); h.posen("hurra", i_(rad.s, re + 0.2, t), &[]); }
        // 09: vinden från elefantens öron fladdrar i tofsen (Sanna 18/12 2:22 "show wind animation")
        "09" => { h.min("glad", 0.8); h.titt(10., -4., 1.); let k = bump(rad.s + 0.2, re + 0.4, t, 0.3); let v = (2. * PI * 4. * t).sin();
            h.p.oron = [h.p.oron[0] + k * (14. + 10. * v), h.p.oron[1] - k * (14. + 10. * v)]; h.min("jatteglad", 0.5 * k); }
        "10" => { let k = bump(rad.s - 0.2, ms("10") + 0.6, t, 0.3); h.min("skrattar", 0.6 * k); h.posen("neutral", 1., &[]); h.p.armar = h.p.armar.map(|a| mix(a, 40., k));
            h.f.mun[1] *= 0.55 + 0.45 * (2. * PI * 3. * t).sin();   // flämtar
            let svar = andra_efter(&td.pip, rad.s).unwrap_or(forsta_efter(&td.pip, rad.s)); h.nick(t - svar); }
        "11" | "12" => { h.min("nyfiken", 1.); h.titt(-14., 8., 1.); if id == "12" { h.min("jatteglad", mjuk((t - td.glf[1]) / 0.3)); h.posen("ner", bump(td.grab[0] - 0.3, td.grab[1] + 0.1, t, 0.15), &[]); } }
        "13" => { h.min("jatteglad", 1.); h.nick(t - ms("13") - 0.5); }
        "14" => { let smak = bump(rad.s + 0.1, rad.s + 1.1, t, 0.2); h.min("forvanad", mjuk((tl - 0.6) / 0.25)); h.titt(0., 6., 1.); h.p.upp -= 0.3 * smak; }
        "15" => { let k = bump(rad.s, re - 0.3, t, 0.15); h.min("forvanad", 1.); h.p.luta += 3.5 * (2. * PI * 9. * t).sin() * k; h.p.oron = [-25. * k, -25. * k]; h.p.bred -= 0.02 * k; }
        "16" => { h.min("glad", 0.6); h.titt(6., 8., 1.); }
        "17" => { h.min("jatteglad", 1.); h.nick(t - ms("17") - 0.2); }
        "18" | "18b" | "18c" | "18d" => { h.min(if id == "18c" { "jatteglad" } else { "glad" }, 1.); h.titt(10., 2., 1.); }
        "19" => { h.min("mums", i_(rad.s + 0.1, ms("19") + 1.8, t)); h.min("jatteglad", mjuk((t - ms("19") - 1.8) / 0.3)); h.min("mums", td.bett_k(t)); }
        "20" => { h.min("glad", 1.); h.titt(6., 8., 1.); h.min("mums", td.bett_k(t)); h.min("jatteglad", mjuk((t - td.gone - 0.1) / 0.3)); }
        "21" => { h.titt(-14., -6., mjuk(tl / 0.3)); h.min("jatteglad", 1.); h.p.strack += 0.04 * (PI * k01((tl - 0.2) / 0.35)).sin(); }
        "22" => h.min("skrattar", 1.),
        "22b" => { let a = td.aken[0]; h.min(if t > a.ack[0] { "skrattar" } else { "jatteglad" }, 1.); if t > a.ack[0] && t < a.av[0] { h.p.armar = [100., 100.]; } }
        "24b" => { let a = td.aken[1]; h.min("glad", 1.); if t > a.satt[1] && t < a.av[0] { h.p.armar = [30., 30.]; h.titt(-6., 6., 1.); } }
        "23" => { h.min("glad", 0.7); h.titt(0., 6., 1.); }
        "24" => { h.min("jatteglad", 1.); let k = i_(rad.s, re, t); h.p.armar = h.p.armar.map(|a| mix(a, 80., k)); }
        "24d" => { h.min("skrattar", 1.); let vid = bump(HAMTA[0][0] + HAMTA[0][1], HAMTA[1][0], tl, 0.15); h.titt(14., -6., vid); h.p.armar = h.p.armar.map(|a| a + 50. * vid * (2. * PI * 3. * t).sin().abs()); }
        "26" => { h.min("glad", 1.); h.titt(14., 0., 1.); }
        "27" => { h.min("nyfiken", 1.); h.titt(12., -6., 1.); }
        "27b" | "27c" | "27t" | "27d" => { h.min(if id == "27c" { "jatteglad" } else { "glad" }, 1.); h.titt(14., -6., 1.); }
        "27e" => { h.min("glad", 1.); h.titt(14., -4., 1.); }
        // 27f: kycklingen klappar händerna (Sanna 18/12 "and chick clapping hands")
        "27f" => { h.min("jatteglad", 1.); h.titt(14., -4., 1.); let kp = h.r.klappa(tl + 0.6); let k = bump(rad.s, re - 0.2, t, 0.3);
            h.p.fram = [mix(h.p.fram[0], kp.fram[0], k), mix(h.p.fram[1], kp.fram[1], k)]; h.p.hand = mix(h.p.hand, kp.hand, k);
            h.p.armar = [mix(h.p.armar[0], kp.armar[0], k), mix(h.p.armar[1], kp.armar[1], k)]; h.p.klapp = mix(h.p.klapp, kp.klapp, k); h.p.arm_y = mix(h.p.arm_y, kp.arm_y, k); h.p.gnista = kp.gnista * k; }
        "27g" => { let a = td.aken[2]; h.min(if t > a.ack[0] { "skrattar" } else { "jatteglad" }, 1.); if t > a.ack[0] && t < a.av[0] { h.p.armar = [100., 100.]; }
            if t > a.av[1] { h.titt(14., -4., 1.); } }
        "31" => { h.min("jatteglad", 1.); h.posen("hurra", i_(rad.s + 1.7, re, t), &[]); h.titt(14., -4., 1.); }
        "32" => { h.min("glad", 1.); h.f.mun[1] = h.f.mun[1].max(8. * (0.5 + 0.5 * (2. * PI * 3. * t).sin())); }
        "33" => { h.min("nyfiken", 1.); h.titt(-14., -4., 1.); let k = i_(rad.s + 0.1, ms("33") + 2.2, t); h.p.armar[0] = mix(h.p.armar[0], 32., k); h.p.rikt -= 0.3 * k;
            if let Some(svar) = andra_efter(&td.pip, rad.s) { h.nick(t - svar); } }
        "34" => { h.min("jatteglad", 1.); h.nick(tl - 0.4); }
        "34b" => { h.min("nyfiken", 1.); h.titt(6., -10., 1.); }
        "34c" => { h.min("jatteglad", 1.); h.titt(6., -8., 1. - mjuk((t - td.sitte[0]) / 0.4)); }
        "35" | "36" => h.min("glad", 1.),
        "37" => { h.min("jatteglad", 1.); h.p.armar[0] += bump(rad.s + 0.2, re, t, 0.35) * (60. + 14. * (2. * PI * 1.4 * t).sin()); }
        "38" | "39" => { h.min("glad", 1.); h.titt(-10., 0., 1.); }
        _ => {}
    } }
    let sitt = pl.sitt.max(if t >= td.sitte[0] { mjuk((t - td.sitte[0]) / (td.sitte[1] - td.sitte[0])) } else { 0. });
    if sitt > 0. { h.posen("sitter", sitt, &[]); }
    if let Some(u) = pl.klatt { let s4 = (4. * PI * u).sin(); h.p.armar = [70. + 20. * s4, 70. - 20. * s4]; h.p.ben_y = [-20. * s4.max(0.), -20. * (-s4).max(0.)]; }
    if let Some(u) = pl.hopp { if u < 0.9 { let v = 50. + 20. * (2. * PI * 4. * t).sin(); h.p.armar = h.p.armar.map(|a| a.max(v)); } }
    if haller { let k = mjuk((t - td.grab[1] + 0.05) / 0.2) * (1. - mjuk((t - td.gone) / 0.3));
        h.posen("haller", k, &[("rikt", serde_json::json!(0.3)), ("bada", serde_json::json!(0)), ("armar", serde_json::json!([10, -85])), ("fram", serde_json::json!([0, 1])), ("klapp", serde_json::json!(40))]); }
    let b = td.bett_k(t); if b > 0.01 { h.p.upp -= 0.3 * b; }
    h.reagera(t, &td.cr);
    let mv = Tider::mun_vid(&td.pip, t); if mv > 0.01 { h.min("jatteglad", mv); }
    h.gang(pl.g);
    (r.rena_ogon(&h.f, t), h.p)
}
