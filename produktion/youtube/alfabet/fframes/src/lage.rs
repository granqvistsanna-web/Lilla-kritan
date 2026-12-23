//! Var allt är vid t: klossarna, sakerna, kritan, kompisens uttryck och pose. Bara avläsning, ingen bild.
use crate::film::*;
use crate::lek;
use crate::tid::*;
use abc_frukt::{Ansikte, Pose};
use abc_klossar::{Kam, Kloss, skarm};
use std::f64::consts::PI;

pub type M = [f64; 6];
/// klossen och hur högt över golvet den är
#[derive(Clone, Copy)]
pub struct KlossLage { pub o: Kloss, pub luft: f64 }
/// En sak i bilden: matrisen, svaret (b 0–1), strecken och figurens egen rörelse, och skuggorna [cx, cy, rx, opacitet]
#[derive(Clone)]
pub struct SakLage { pub m: M, pub syns: bool, pub b: f64, pub fyll: f64, pub linje: f64, pub vagga: f64, pub liv: String, pub mark: [[f64; 4]; 2], pub matta: f64, pub op: f64 }
pub struct KritLage { pub syns: bool, pub p: P2, pub v: f64, pub s: f64, pub ritar: Option<&'static str> }
/// Allt i en bildruta
pub struct Ruta { pub t: f64, pub kam: [f64; 3], pub ut: f64, pub kloss: Vec<KlossLage>, pub sak: Vec<SakLage>, pub krita: KritLage }

const BILDHOJD: f64 = 0.6;   // saken på plattan: ca 60 % av klossens sida
const VILA: P2 = [2060., 420.];
const DOLD: KlossLage = KlossLage { o: Kloss { x: 0., y: 0., z: 0., s: 0., rx: 0., ry: 0., rz: 0., sx: 1., sy: 1., sz: 1., syns: false, k: 1., form: 1., tra: 0. }, luft: 0. };

pub fn kam3(k: [f64; 3]) -> Kam { Kam { x: k[0], y: k[1], zoom: k[2] } }
/// bildens px → scenens px
pub fn varld(k: [f64; 3], p: P2) -> P2 { [k[0] + (p[0] - 960.) / k[2], k[1] + (p[1] - 540.) / k[2]] }
/// klossens framsida som matris i scenens px (u åt höger, v nedåt, −0,5 … 0,5)
pub fn framsida(o: &Kloss, kam: [f64; 3]) -> M {
    let p = |u, v| varld(kam, skarm(o, &kam3(kam), u, v)); let (o_, u, v) = (p(0., 0.), p(0.5, 0.), p(0., -0.5));
    [2. * (u[0] - o_[0]), 2. * (u[1] - o_[1]), 2. * (v[0] - o_[0]), 2. * (v[1] - o_[1]), o_[0], o_[1]]
}
/// saken på plattan, `andel` av sidan hög
pub fn pa_platta(o: &Kloss, kam: [f64; 3], platta: [f64; 3], andel: f64) -> M {
    let [a, b, c, d, e, f] = framsida(o, kam); let q = andel / platta[1];
    [a * q, b * q, c * q, d * q, e - c * q * platta[0], f - d * q * platta[0]]
}

impl Film {
    pub fn ruta(&self, t: f64) -> Ruta {
        let kam = self.kam_vid(t);
        let kloss: Vec<KlossLage> = std::iter::once(self.marke(t, kam)).chain((1..=self.s.iter().map(|s| s.ki).max().unwrap_or(0)).map(|ki| self.s.iter().position(|s| s.ki == ki).map_or(DOLD, |s| self.kloss(s, t)))).collect();
        let mut sak: Vec<SakLage> = (0..self.s.len()).map(|i| self.sak(i, t, kam, &kloss)).collect();
        for (i, s) in self.s.iter().enumerate() { if let Some(j) = s.folj { let mut l = sak[j].clone(); l.syns &= l.b >= 1. && self.s[j].pa.is_none_or(|p| t < p[0]); l.mark = [[0.; 4]; 2]; sak[i] = l; } }
        Ruta { t, kam, ut: 1. - del(self.disco.ut, t), krita: self.krita(t, kam[2]), kloss, sak }
    }

    // ---------- klossarna ----------
    fn pop(x: &Spar, t: f64) -> f64 { x.kpop.map_or(1., |p| in_ut(kl((t - p) / 0.35)) + 0.06 * bage((t - p - 0.2) / 0.35)) }
    fn vick(x: &Spar, t: f64) -> f64 { x.vick.iter().map(|a| { let d = t - a; if d > 0. && d < 0.9 { 0.07 * (d * 2. * PI / 0.3).sin() * (1. - d / 0.9) } else { 0. } }).sum() }
    pub fn blick(&self, t: f64) -> P2 { self.a.blick.iter().fold([0., 0.], |[x, y], &[a, b, dx, dy]| { let k = fonster(t, a, b, 0.3, 0.3); [x + k * dx, y + k * dy] }) }

    /// Bokstavsmärket: en träkloss i introt, från hörnet och framåt ett platt märke som ligger fast i skärmen (kameran rör det inte)
    fn marke(&self, t: f64, kam: [f64; 3]) -> KlossLage {
        let (a, x) = (&self.a, &self.a.k);
        if x.kk.is_empty() || t < x.ksyns { return DOLD; }
        let [px, py, z, sd] = x.vid(t);
        let pop = Self::pop(x, t); let lyft = 40. * x.hopp.iter().map(|h| bage((t - h) / 0.45)).sum::<f64>();
        let gung: f64 = x.hopp.iter().map(|h| { let d = t - h; if !(0. ..=1.2).contains(&d) { 0. } else { 0.1 * (d * 2. * PI / 0.45).sin() * (1. - d / 1.2).powi(2) } }).sum();
        let vrid = x.spinn.iter().map(|p| 2. * PI * in_ut(del(*p, t))).sum::<f64>() + 0.08 * (t * 2. * PI / 7.).sin() * (1. - in_ut(del([a.vrid, a.vrid + 1.], t)));
        let las = in_ut(del([a.vrid, a.vrid + 0.5], t)); let [wx, wy] = varld(kam, [px, py - lyft]);
        let snurr = 2. * PI * (1. - (1. - del(SNURR, t)).powi(3)); let tra = 1. - in_ut(del([a.vrid - 0.3, a.vrid + 0.35], t));
        KlossLage { luft: 0., o: Kloss { x: lerp(px, wx, las), y: lerp(py - lyft, wy, las), z, s: sd * pop / lerp(1., kam[2], las), rx: RX * tra, ry: vrid + RY * tra - snurr,
            rz: gung - 0.05 * (1. - tra) - 0.05 * self.blick(t)[0], sx: 1., sy: 1., sz: 1., syns: pop > 0.001, k: del(a.rita, t), form: las, tra } }
    }
    /// En saks kloss: poppar fram, hoppar på golvet men nickar fram mot kameran i muren
    fn kloss(&self, i: usize, t: f64) -> KlossLage {
        let x = &self.s[i].k; let kompis = i == self.kompis.sak;
        if x.kk.is_empty() || t < x.ksyns { return DOLD; }
        let [px, y, z, sd] = x.vid(t); let pop = Self::pop(x, t);
        let mur = t >= self.mur_tid[0] && t < self.mur_tid[1];
        let hopp: f64 = x.hopp.iter().map(|h| bage((t - h) / 0.45)).sum();
        let fram: f64 = x.fram.iter().map(|&[a, b]| fonster(t, a, b, 0.3, 0.3)).sum();
        let tr: f64 = x.landa.iter().map(|l| { let d = t - l; if d > 0. && d < 0.22 { 0.12 * (PI * d / 0.22).sin() } else { 0. } }).sum();
        let topp = x.topp.iter().any(|&[a, b]| t >= a && t < b);
        let lyft = (if !mur { 40. } else if topp { 22. } else { 0. }) * hopp; let s = sd * pop;
        let m = self.mur_tid[1];
        let slut = if x.slut_vrid == 0. { 0. } else { x.slut_av.map_or(1., |p| 1. - in_ut(del(p, t))) * x.slut_vrid * in_ut(del(if kompis { [m + 0.5, m + 1.5] } else { [m, m + 1.] }, t)) };
        let vrid = slut + x.spinn.iter().map(|p| 2. * PI * in_ut(del(*p, t))).sum::<f64>() + x.vand.iter().map(|a| PI * in_ut(del([*a, a + VANDSEK], t))).sum::<f64>();
        let d = if mur { 30. * hopp + 50. * fram } else { 0. };   // rakt ut ur muren längs klossens egen lutning, aldrig upp i den som står ovanpå
        KlossLage { luft: GB - (y + sd / 2.) + lyft, o: Kloss { x: px, y: y + (sd - s) / 2. - lyft + s * tr / 2. + d * RX.sin(), z: z + d * RX.cos(), s,
            rx: RX, ry: RY + x.snett + vrid, rz: Self::vick(x, t), sx: 1. + tr * 0.6, sy: 1. - tr, sz: 1., syns: pop > 0.001, ..Kloss::default() } }
    }

    // ---------- sakerna ----------
    fn sak(&self, i: usize, t: f64, kam: [f64; 3], kloss: &[KlossLage]) -> SakLage {
        let s = &self.s[i];
        let [x, y, sk] = if s.kf.is_empty() { [0., 0., 1.] } else { let (a, b, d) = mellan(&s.kf, |k| k.0, t); std::array::from_fn(|j| lerp(a.1[j], b.1[j], in_ut(d))) };
        let svar = s.svar.unwrap_or(f64::INFINITY);
        let st = sk * if t > svar { 1. + 0.08 * (PI * kl((t - svar) / 0.5)).sin() } else { 1. };
        let hopp = -s.k.hopp.iter().map(|h| 30. / sk * bage((t - h) / 0.45)).sum::<f64>() - s.bagar.iter().map(|&[a, b, px]| px / sk * bage(del([a, b], t))).sum::<f64>();
        let mut m = [st, 0., 0., st, x, y + st * hopp];
        let mut matta = 0.;
        if let Some((j, _)) = s.i_kar.filter(|k| t >= k.1) { let k = &self.s[j]; let [x, y, sk] = k.plats(t); m = vrid(m, [x, y + 250. * sk], skump(&k.liv, t)); }
        if let Some(q) = &s.matta { if t >= q.lagg[0] { m = q.lage(t, x, y, st); if t < q.lyfts[1] { matta = in_ut(del(q.lagg, t)) * (1. - in_ut(del(q.lyfts, t))) + 1e-9; } } }
        let avb = s.av.map_or(0., |v| bage(del([v[0], v[1]], t)) + bage(del([v[2], v[3]], t)));
        let mut w = s.pa.map_or(0., |p| in_ut(del(p, t)));
        if let Some(v) = s.av { w *= 1. - in_ut(del([v[0], v[1]], t)) + in_ut(del([v[2], v[3]], t)); }
        let o = &kloss[s.ki.min(kloss.len() - 1)].o; let mut bak = false;
        if w > 0. && o.syns {
            let p = pa_platta(o, kam, s.platta, BILDHOJD); bak = p[0] * p[3] - p[1] * p[2] < 0.;   // ryggen mot kameran: bilden syns inte
            m = std::array::from_fn(|j| lerp(m[j], p[j], w));
        }
        m[5] -= 220. * avb;
        let op = if t < s.bort[0] { 1. } else { 1. - in_ut(del(s.bort, t)) };
        let syns = t >= s.syns && op > 0. && !(w > 0. && (!o.syns || bak));
        // på svaret fylls bilden i inifrån och strecken tonar bort
        let b = kl((t - svar) / FYLL);
        let vagga = if t >= s.vagga[0] && t <= s.vagga[1] { let (k, l) = (t - s.vagga[0], s.vagga[1] - s.vagga[0]);
            1.3 * (2. * PI * k / (l / (l / 1.7).round())).sin() * kl(k / 0.6) * kl((l - k) / 0.6) } else { 0. };
        let (liv, lyfts) = if b > 0. && i != self.kompis.sak { liv_sak(&s.liv, t) } else if b > 0. { (String::new(), -self.kompis_vid(t).1.lyft * self.kompis.skala) } else { (String::new(), 0.) };
        // markskuggan ligger kvar på golvet när saken lyfter
        let ritad = s.streck.first().map_or(1., |x| in_ut(del(x.t, t)));
        let h = (-st * hopp + st * lyfts + 220. * avb).max(0.); let k = kl(1. - h / 380.);
        let bas = op * if syns && s.skugga > 0. { (0.75 * ritad * (1. - b) + b) * (1. - w) } else { 0. }; let (golv, rx) = (y + st * 250., s.skugga * sk);
        let mark = [(rx * (0.7 + 0.3 * k), bas * (0.55 + 0.45 * k)), (rx * 0.62 * (0.45 + 0.55 * k), bas * k * k)].map(|(r, op)| [x, golv - r * 0.03, r, op]);
        SakLage { m, syns, b, fyll: 560. * in_ut(b).powf(1.2), linje: 1. - kl((t - svar - 0.15) / (FYLL + 0.05)), vagga, liv, mark, matta, op }
    }

    // ---------- kompisen ----------
    /// uttrycket och posen: levande() i index.html för en rigg utan armar
    pub fn kompis_vid(&self, t: f64) -> (Ansikte, Pose) {
        let (k, r) = (&self.kompis, &self.kompis.rigg);
        let (mut f, mut p) = r.vila(&r.uttryck("glad"), &r.pose0(), t);
        let mut gnugga = 0.;
        for l in &self.s[k.sak].liv {
            let (d, t1) = (t - l.t0, l.t1.unwrap_or(f64::INFINITY)); if d < 0. { continue; }
            let inne = |a: f64, b: f64| in_ut(kl(d / a)) * in_ut(kl((t1 + b - t) / b));
            match l.g {
                G::Hoppa if d < 1.68 => (f, p) = r.hoppa(d),
                G::Nicka if d < 2.4 => (f, p) = r.nicka(&r.uttryck("glad"), &p, d),
                G::Skaka if d < 2.6 => (f, p) = r.skaka_huvud(&f, &p, d),
                G::Reagera(a, pose) if t < t1 + 0.35 => { let k = inne(0.3, 0.35); p = r.blanda_pose(&p, &r.pose(pose), k); f = r.blanda(&f, &r.uttryck(a), k); }
                G::Titta(a, rikt, upp) if t < t1 + 0.3 => { let k = inne(0.3, 0.3); let mut q = r.pose0(); (q.rikt, q.upp) = (rikt, upp); p = r.blanda_pose(&p, &q, k); f = r.blanda(&f, &r.uttryck(a), k); }
                G::Vinka if t < t1 + 0.35 => { let k = inne(0.35, 0.35); p = r.blanda_pose(&p, &r.vinka(d), k); f = r.blanda(&f, &r.uttryck("jatteglad"), k); }
                G::Dansa if t < t1 + 0.4 => { let k = inne(0.4, 0.4); let (fd, pd) = self.dansa(t); p = r.blanda_pose(&p, &pd, k); f = r.blanda(&f, &fd, k); }
                G::Gnugga if t < t1 + 0.3 => gnugga += 3. * inne(0.3, 0.3) * (d * 2. * PI * 1.5).sin(),
                _ => {}
            }
        }
        p.luta += gnugga;
        p.sitter = k.sitt.iter().map(|&[a, b]| in_ut(kl((t - a) / 0.35)) * in_ut(kl((b + 0.25 - t) / 0.25))).fold(0., f64::max);
        (r.blinka(&f, t), p)
    }
    /// flytande dans i takt: tyngden på slaget, ett nytt steg per fras (gung, huk, vick, sträck; som jordgubben i J)
    fn dansa(&self, t: f64) -> (Ansikte, Pose) {
        let r = &self.kompis.rigg; let u = t - self.disco.start; let x = (u - 0.1) / lek::SB;
        let sv = (PI / 2. * (PI * x).cos()).sin(); let ner = (1. + (2. * PI * x).cos()) / 2.;
        let (fd, mut bas) = r.dansa(1. + (x / 2. + 0.25).rem_euclid(1.));
        let steg = |p: &Pose, x, luta, lyft, strack, bred| { let mut q = p.clone(); (q.x, q.luta, q.lyft, q.strack, q.bred) = (x, luta, lyft, strack, bred); q };
        bas = steg(&bas, 36. * sv, 4. * sv, -16. * (1. - ner), -0.028 * ner, 0.018 * ner); bas.ben_y = [-30. * sv.max(0.), -30. * (-sv).max(0.)];
        let huk = steg(&bas, 14. * sv, -6. * sv, 14. * ner - 4., -0.07 * ner, 0.04 * ner);
        let mut vick = steg(&bas, 20. * sv, 3. * sv, -10. * (1. - ner), -0.02 * ner, bas.bred); vick.boj = 7. * sv;
        let mut hog = steg(&bas, 18. * sv, 2. * sv, -22. * (1. - ner), 0.05 - 0.05 * ner, 0.02 * ner); hog.upp = 0.4;
        let mut p = bas;
        for (a, q) in [(lek::GUNGA[0], huk), (lek::GUNGA[1], vick), (lek::PAUSEN, hog)] { if u >= a { p = r.blanda_pose(&p, &q, in_ut(kl((u - a) / 0.4))); } }
        (fd, p)
    }

    // ---------- kritan ----------
    fn tid(&self, d: (usize, usize)) -> P2 { self.s[d.0].streck[d.1].t }
    /// var kritan är: ritar, lyfter till nästa streck, väntar i bild, eller vilar utanför
    fn krita(&self, t: f64, zoom: f64) -> KritLage {
        let nu = self.drag.iter().copied().find(|&d| { let [a, b] = self.tid(d); t >= a && t < b });
        let fore = self.drag.iter().copied().rfind(|&d| self.tid(d)[1] <= t); let efter = self.drag.iter().copied().find(|&d| self.tid(d)[0] > t);
        let spets = |d: (usize, usize), k: f64| { let s = &self.s[d.0]; let (a, b, e) = mellan(&s.kf, |k| k.0, t); let l: [f64; 3] = std::array::from_fn(|j| lerp(a.1[j], b.1[j], in_ut(e)));
            let b = &s.streck[d.1].bana; let p = b.punkt(b.l * kl(k)); [l[0] + l[2] * p[0], l[1] + l[2] * p[1]] };
        let (sedan, kvar) = (fore.map_or(9., |d| t - self.tid(d)[1]), efter.map_or(9., |d| self.tid(d)[0] - t));
        let lyfter = fore.is_some() && efter.is_some() && sedan + kvar < 1.;
        // väntar i bild: från besökets början till nästa streck, eller till dess slut
        let (mut mal, mut fram) = (KFRAM, 0.);
        for b in &self.kvisa { let k = if fore.is_none_or(|d| self.tid(d)[1] < b.t0) { in_ut(kl(t - b.t0)) * b.t1.map_or(1., |e| in_ut(kl((e - t) / 0.9))) } else { 0. }; if k > fram { (mal, fram) = (b.plats, k); } }
        let (mut dy, mut dv) = (0., 0.);
        for &(t0, s) in &self.ksvar { let d = t - t0; match s {
            Svar::Ja => dy += 26. * (bage(kl(d / 0.35)) + bage(kl((d - 0.4) / 0.35))),
            Svar::Hopp => { dy -= 35. * bage(kl(d / 0.5)); dv -= 6. * bage(kl(d / 0.5)); }
            Svar::Busig => { dy += 10. * bage(kl(d / 1.2)); dv += 8. * (d * PI * 5.).sin() * bage(kl(d / 1.2)); }
        } }
        let vila = [lerp(VILA[0], mal[0], fram), lerp(VILA[1], mal[1], fram) + (t * 3.7).sin() * 8. + dy];
        let mot = |a: P2, b: P2, k: f64| { let k = in_ut(kl(k)); [lerp(a[0], b[0], k), lerp(a[1], b[1], k)] };
        let p = if let Some(d) = nu { let p = spets(d, in_ut(del(self.tid(d), t))); [p[0], p[1] + (t * 107.).sin() * 1.2] }
            else if lyfter { let k = sedan / (sedan + kvar); let p = mot(spets(fore.unwrap(), 1.), spets(efter.unwrap(), 0.), k); [p[0], p[1] - 50. * (PI * in_ut(k)).sin()] }
            else if efter.is_some() && kvar < 0.9 { mot(vila, spets(efter.unwrap(), 0.), 1. - kvar / 0.9) }
            else if fore.is_some() && sedan < 0.8 { mot(spets(fore.unwrap(), 1.), vila, sedan / 0.8) } else { vila };
        // vinkeln: 125° när den ritar, 140° ± 1,5° när den väntar (KRITAN i verktyg/kritan-ritar.js)
        let v = if nu.is_some() || lyfter { 125. } else { lerp(125., 140. + 1.5 * t.sin(), in_ut(kl(sedan.min(kvar) / 0.8))) } + dv;
        let pa = self.a.rita[1] + 0.6;
        let syns = t > pa && (self.drag.last().is_some_and(|&d| t < self.tid(d)[1] + 1.2) || self.kvisa.iter().any(|b| b.t1.is_some_and(|e| t >= b.t0 && t < e + 1.)));
        KritLage { syns, p, v, s: 0.33 / zoom.sqrt() * kl((t - pa) / 0.4), ritar: nu.map(|d| self.s[d.0].streck[d.1].farg) }
    }
}

impl Matta {
    /// i luften som bilden, på golvet plattare; fladdrar ner i en lugn båge med en liten skevning
    fn lage(&self, t: f64, x: f64, y: f64, sk: f64) -> M {
        let ner = del(self.lagg, t); let (f, w) = (bage(ner), (t - self.lagg[0]) * 2. * PI / 1.5);
        let puff: f64 = self.puff.iter().map(|p| 0.06 * bage((t - p) / 0.45)).sum();
        let platt = lerp(1., PLATT, in_ut(ner) * (1. - in_ut(del(self.lyfts, t)))) * (1. - puff + 0.05 * f * (w * 1.6).sin());
        let (r, skev) = ((3.5 * f * w.sin()).to_radians(), 0.12 * f * (w - 0.8).sin());
        [sk * r.cos(), sk * r.sin(), sk * platt * (skev - r.sin()), sk * platt * r.cos(), x + 70. * f * w.sin(), y]
    }
}

/// hur många grader en sak som skakar om lutar vid t
fn skump(liv: &[Liv], t: f64) -> f64 { liv.iter().filter(|l| matches!(l.g, G::Skumpa) && l.t0 <= t).map(|l| 5.5 * (2. * PI * (t - l.t0)).sin() * fonster(t, l.t0, l.t1.unwrap(), 0.3, 0.3)).sum() }
/// matrisen vriden `v` grader kring p
fn vrid([a, b, c, d, e, f]: M, p: P2, v: f64) -> M { let (s, k) = v.to_radians().sin_cos(); let r = |x: f64, y: f64| [x * k - y * s, x * s + y * k]; let ([a, b], [c, d], [e, f]) = (r(a, b), r(c, d), r(e - p[0], f - p[1])); [a, b, c, d, e + p[0], f + p[1]] }

/// en sak som gör sitt: transformen kring marken (0, 250) och hur högt den lyfter
fn liv_sak(liv: &[Liv], t: f64) -> (String, f64) {
    let Some(l) = liv.iter().rfind(|l| l.t0 <= t) else { return (String::new(), 0.) };
    let d = t - l.t0; let inom = l.t1.map_or(1., |e| in_ut(kl(d / 0.4)) * in_ut(kl((e - t) / 0.4)));
    match l.g {
        G::Hoppa => { let h = 70. * bage(d / 0.5) + 50. * bage((d - 0.55) / 0.45); let tr = 0.1 * bage((d - 0.45) / 0.15) + 0.07 * bage((d - 0.95) / 0.14);
            (format!("translate(0 {}) scale({} {}) translate(0 -250)", 250. - h, 1. + tr * 0.7, 1. - tr), h) }
        G::Svava => { let h = 60. * in_ut(kl(d / 0.9)) * (1. - in_ut(kl((d - 1.1) / 0.9))); (format!("translate(0 {}) rotate({} 0 250)", -h, 4. * (d * 2. * PI / 1.2).sin() * (1. - kl(d / 2.2))), h) }
        G::Vicka => (format!("rotate({} 0 250)", 7. * (d * 2. * PI / 0.6).sin() * (1. - kl(d / 1.8))), 0.),
        G::Gunga => (format!("rotate({} 0 250)", 2.5 * (d * 2. * PI / 1.4).sin() * inom), 0.),
        G::Skumpa => (format!("rotate({} 0 250)", skump(liv, t)), 0.),
        _ => (String::new(), 0.),
    }
}
