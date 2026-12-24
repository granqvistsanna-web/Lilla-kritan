//! Kaninen (Kanel, nya stilen 2026-12-23: kanel::rita_ny med bilderna ur premium/cut-krita): går hem med nallen, vinkar, gäspar, gör som månen i refrängen, skuttar upp i sängen och bäddar ner nallen och sig själv.
//! Här räknas ansiktet, posen och var kortet står; video.rs ritar.
use crate::tider::*;
use crate::video::{BX, KX, KZ, MADR, SZ, sovpunkt};
use kritan::kanel::{FOTTER, Ny, TOPP, folj};
use kritan::rigg::{Ansikte, Pose, Rigg, StegTal, mjuk, vink};
use std::f64::consts::PI;

pub const KH: f64 = 0.39;
pub const ENHET: f64 = KH / (FOTTER - TOPP);
pub const SITT: f64 = 0.05;
pub const KBX: f64 = BX - 0.045;
const STEGL: f64 = 0.088;
const SIDA: f64 = crate::video::SIDA;
const UPPAT: [[f64; 3]; 4] = [[12.6, 15.0, 1.], [22.4, 25.2, 1.], [40.4, 43.4, 1.], [54.0, 58.3, 1.]];
/// de långa, sömniga blinkningarna när hon är trött: ner på 0,4 s, slutna, upp på 0,5 s
const TUNGA: [f64; 2] = [35.9, 54.9];
const GASP0: f64 = 28.55;

/// när saker händer henne (tiderna ur sången)
pub struct Kanin {
    pub rigg: Rigg, vag: Vec<f64>, gar: [[f64; 2]; 2], pub skutt: [[f64; 8]; 3], sidan: [[f64; 3]; 6], vinkar: [[f64; 2]; 3],
    pub klar: f64, pub uppe: f64, pub nara: f64, pub badd0: f64, pub sov0: f64, pub klapp: [f64; 2], nallen: f64,
}
pub struct Laget { pub f: Ansikte, pub p: Pose, pub x: f64, pub y: f64, pub z: f64, pub skala: f64, pub luft: f64, pub skugga: bool, pub hand: usize }
/// kaninen blundar, k 0 → 1: ögat trycks mjukt ihop från båda hållen (inget lock uppifrån, det såg surt ut halvvägs), och den tunna linsen blir u-bågen.
/// Mun, öron och hållning glider med hela vägen (förut slog allt om på en bildruta)
fn blund(r: &Rigg, f: &Ansikte, k: f64) -> Ansikte {
    if k <= 0. { return f.clone(); }
    let mut g = r.blanda(f, &r.uttryck("sover"), k); let q = k01(k / 0.85);
    g.sov = mjuk((k - 0.8) / 0.12);   // linsen och bågen ligger på varandra när de byts
    g.lock = f.lock; g.ogon_s = [f.ogon_s[0] * lerp(1., 1.15, q), f.ogon_s[1] * lerp(1., 0.13, q)]; g.titt = [f.titt[0] * (1. - q), lerp(f.titt[1], 3., q)];
    g
}
fn stund(l: &[[f64; 3]], t: f64) -> f64 { l.iter().map(|&[a, b, k]| k * bump(a, b, t, 0.4)).sum() }

impl Kanin {
    pub fn ny(tk: &Takt, klar: f64) -> Self {
        let o = &tk.ord;
        let gar = [[2.6, o.solen - 0.1], [16.9, o.hus - 0.6]];
        let gang = |t: f64| gar.iter().map(|g| bump(g[0], g[1], t, 0.6)).fold(0., f64::max);
        let mut vag = vec![0.];
        let mut t = 0.; while t < 30. { vag.push(vag[vag.len() - 1] + gang(t + 0.025) * (tk.takt(t + 0.05) - tk.takt(t))); t += 0.05; }
        let n0 = tk.slag_nr(tk.narmast(o.kaninen - 0.4)); let hs = |n: usize| tk.sl(n0 + n);
        Kanin { rigg: Rigg::ny(include_str!("../../../../produktion/fframes-bok/figurer/kaninen-kanel.json"), 31), vag, gar,
            skutt: [[hs(0), hs(1), KX, -0.47, KZ, KZ, 0., 0.], [hs(1), hs(2), -0.47, KBX, KZ, KZ, 0., 0.], [hs(2), hs(3), KBX, KBX, KZ, SZ + 0.012, 0., 1.]],
            sidan: [[12.6, 15.0, 0.3], [34.4, 37.2, 0.4], [43.2, 47.4, 0.45], [54.0, 58.3, 0.35], [59.7, 62.4, 0.45], [o.nallen - 0.9, 80.4, 0.4]],
            vinkar: [[o.solen, 1.75], [tk.refr[0].godnatt[0] - 0.05, 2.1], [tk.refr[0].godnatt[1] - 0.05, 2.0]],
            klar, uppe: hs(3), nara: tk.narmast(73.5), badd0: o.tatt - 0.5, sov0: o.tatt + 0.4, klapp: [o.mjuk, o.varm], nallen: o.nallen }
    }
    fn gang(&self, t: f64) -> f64 { self.gar.iter().map(|g| bump(g[0], g[1], t, 0.6)).fold(0., f64::max) }
    /// var hon är på vägen hem: framme vid KX
    pub fn gick(&self, t: f64) -> f64 {
        let n = self.vag.len(); let i = (t / 0.05).clamp(0., n as f64 - 1.001); let j = i.floor() as usize;
        KX - STEGL * (self.vag[n - 1] - lerp(self.vag[j], self.vag[j + 1], i - j as f64))
    }
    pub fn baddad(&self, t: f64) -> f64 { mjuk((t - self.badd0) / 1.35) }   // sovbilden tar över på samma tid och i samma läge som förut, men vägen dit är nästan dubbelt så lång

    /// nya stilens mjuka öron och svans (kanel::folj): spetsarna följer efter hela rörelsen, också kortets egen förflyttning
    pub fn mjuka(&self, tk: &Takt, t: f64) -> Ny { folj(&|u| { let l = self.laget(tk, u); (l.f, l.p, [l.x / ENHET, -l.y / ENHET]) }, t) }

    pub fn laget(&self, tk: &Takt, t: f64) -> Laget {
        let r = &self.rigg; let o = &tk.ord;
        let ut = |f: &Ansikte, n: &str, k: f64| r.blanda(f, &r.uttryck(n), k);
        let ga = self.gang(t); let still = 1. - ga; let x = tk.takt(t);
        let (s, e, ee, ner) = (tyngd(x), tyngd(x - 0.22), tyngd(x - 0.4), (1. + (2. * PI * x).cos()) / 2.);
        let (mut f, mut p) = r.steg(tk.fas(t) / 2.4, ga, ga, 0., &StegTal { luta: 4., boj: true });
        let (upp, sid) = (stund(&UPPAT, t), stund(&self.sidan, t));
        // blickarna i vila tonas in och ut (förut slogs de på och av)
        let vk = (1. - mjuk(ga / 0.2)) * (1. - mjuk((upp + sid) / 0.2));
        if vk > 0. { let (vf, vp) = r.vila(&f, &p, t); f = r.blanda(&f, &vf, vk); p = r.blanda_rak(&p, &vp, vk); }
        let still = still * (1. - 0.5 * bump(36.3, 41.5, t, 1.));   // lugnare i närbilden, där varje grad syns
        // tyngden byter sida på slagen, huvudet och öronen följer efter, så att hon aldrig står stel
        p.luta += still * 2. * s; p.boj += still * 1.4 * s; p.strack += still * (0.008 - 0.02 * ner) + 0.006 * tk.v4(t, 0.); p.bred += still * 0.012 * ner;
        p.rikt += still * 0.06 * e + sid * still; p.upp += upp; p.svans += 7. * ee;
        p.oron = [p.oron[0] - 4. * ee * still - 7. * upp, p.oron[1] + 4. * ee * still - 7. * upp];
        f.titt = [f.titt[0] + 6. * sid * still + 3. * upp, f.titt[1] - 9. * upp];
        // trött: en lång, hel blinkning med vanlig mun. Inget halvt "somnig", det ritade locket såg surt ut (Sanna 2026-12-22: "Soften the eyes")
        let mut slutna = TUNGA.iter().map(|a| lucka(t, a - 0.1, 0.4, a + 0.6, 0.5)).fold(tk.blundar(t).max(mjuk((t - self.badd0 - 0.2) / 0.5)), f64::max);
        let tl = t - GASP0;
        if tl > 0. && tl < 2.8 {   // STUNDER.gaspar(tl, 2,8)
            let g = (PI * k01((tl - 0.5) / 1.8)).sin().powi(2);   // i kvadrat: börjar och slutar mjukt
            let fv = r.uttryck("forvanad"); let mk = mjuk(g / 0.35);
            let mal = [fv.mun[0] * 1.7, fv.mun[1] * 2.3, fv.mun[2], fv.mun[3]];
            slutna = slutna.max(mjuk((g - 0.1) / 0.5));
            f.mun = std::array::from_fn(|i| lerp([0., 0., mal[2], mal[3]][i], mal[i], g)); f.streck = 1. - mk;
            p.strack += 0.04 * g; p.upp += 0.3 * g; for q in &mut p.oron { *q -= 5. * k01(0.9 * g); }
        }
        let glad = bump(self.klar - 0.1, self.klar + 1.4, t, 0.15).max(bump(self.nallen - 0.2, self.nallen + 0.9, t, 0.15));
        if glad > 0. { f = ut(&f, "glad", glad); }
        // nallen i vänster hand; i höger när vi kommer tillbaka från lammet (hon lägger den på högra sidan)
        let hand = (t > 66.) as usize;
        if t < self.nara { (f, p) = r.bara(&f, &p, hand); }
        for &[a, d] in &self.vinkar { if t > a && t < a + d {   // höger arm, bakom kroppen men högt, så att tassen syns
            let (_, q) = vink(&f, &Pose { armar: [0.; 2], luta: 0., ..p.clone() }, t - a, d, false);
            f = ut(&f, "glad", bump(a, a + d, t, 0.3)); p.armar[1] += 0.88 * q.armar[0]; p.luta -= q.luta; } }
        if t > self.nara {   // klappar nallen på "mjuk" och "varm"
            let tryck: f64 = self.klapp.iter().map(|a| bage(t, a - 0.22, 0.55)).sum();
            let k = bump(o.mjuk - 0.65, o.varm + 1.1, t, 0.45);
            (f, p) = r.satt(&f, &p, 1, 16. - 17. * tryck, k); p.luta += 2.5 * k;
            let ner = bump(o.varm + 0.35, o.varm + 3., t, 0.45); if ner > 0. { (f, p) = r.satt(&f, &p, 1, -38., ner); }
        }
        f = blund(r, &f, slutna);
        p.luta += 7. * tk.lutar(t);
        // var kortet står: på väg hem, på marken, i ett skutt, eller i sängen
        let (mut px, mut z, mut y, mut luft) = (self.gick(t), KZ, SIDA, 0.);
        let up = mjuk((t - self.skutt[2][0]) / (self.skutt[2][1] - self.skutt[2][0]));
        for &[a, b, x0, x1, z0, z1, _, u1] in &self.skutt {
            let huk = bump(a - 0.32, a + 0.14, t, 0.22) + bump(b - 0.14, b + 0.32, t, 0.22); p.strack -= 0.05 * huk; p.bred += 0.03 * huk;
            if t >= a { let e = k01((t - a) / (b - a) / 0.86); luft = (PI * e).sin(); px = lerp(x0, x1, mjuk(e)); z = lerp(z0, z1, mjuk((e - 0.35) / 0.5));
                y = lerp(SIDA, MADR - SITT, if u1 > 0. { mjuk(e / 0.8) } else { 0. }) + if u1 > 0. { 0.12 } else { 0.06 } * luft; }
        }
        p.strack += 0.025 * luft; for q in &mut p.oron { *q += 7. * luft; }
        let b = self.baddad(t);   // sjunker mjukt ner medan täcket dras upp (026)
        y -= 0.08 * b; px = lerp(px, sovpunkt(345., 0.).x as f64, b); p.luta -= 7. * b; for q in &mut p.oron { *q += 14. * b; }
        Laget { f, p, x: px, y, z, skala: 1. - 0.24 * b, luft, skugga: up < 0.3, hand }
    }
}

#[cfg(test)]
mod test {
    use super::*;
    /// inget i kaninen, månens eller sovbildens ögon får hoppa mellan två bildrutor (utom där handen byts och nallen släpps, vid klipp)
    #[test]
    fn mjukt() {
        let tk = Takt::las(); let k = Kanin::ny(&tk, tk.narmast(tk.refr[0].igen[1] + 0.35) + 2.95); let mut fel = vec![];
        let tal = |t: f64| { let l = k.laget(&tk, t); let (f, p) = (l.f, l.p); let blund = 1. - f.ogon_s[1] * (1. - f.sov);
            // [namn, värde, högsta ändring per bildruta]
            vec![("blund", blund, 0.36), ("mun", f.mun[1], 6.), ("streck", f.streck, 0.36), ("le", f.le, 0.2), ("strack", f.strack + p.strack, 0.022), ("luta", f.luta + p.luta, 1.6), ("boj", p.boj, 0.8), ("rikt", p.rikt, 0.12),
                ("skak", p.skak[0], 0.1), ("upp", p.upp, 0.2), ("titt", f.titt[0], 6.), ("ora", f.oron[0] + p.oron[0], 4.5), ("arm", f.armar[1] + p.armar[1], 20.), ("x", l.x / ENHET, 60.), ("y", l.y / ENHET, 60.)] };
        for i in 1..(k.sov0 * 30.) as usize { let t = i as f64 / 30.;
            for (a, b) in tal(t - 1. / 30.).iter().zip(tal(t)) { if (a.1 - b.1).abs() > b.2 { fel.push(format!("{t:.2} {} {:.3} -> {:.3}", b.0, a.1, b.1)); } } }
        // halvslutna ögon får inte bli stående
        for (namn, f) in [0.6, 1.7, 2.2, 4.1].map(|s| (s, move |t: f64| blink(t, s))) { let mut n = 0; for i in 0..5190 { let q = f(i as f64 / 30.); n = if (0.1..0.9).contains(&q) { n + 1 } else { 0 }; assert!(n < 9, "blink {namn} {i}"); } }
        assert!(fel.is_empty(), "{}", fel.join("\n"));
    }
}
