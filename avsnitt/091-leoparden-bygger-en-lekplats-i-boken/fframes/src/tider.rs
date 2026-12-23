//! 091:s tider och vägar, rad för rad efter scener/boken/boken.js (samma namn): hundens väg (VAG, leo_plats), grävtagen (gravPose),
//! fordonens lägen per rad (fordon), rutschkanan i kroken och dammtussarna. Allt räknas ur t i f64 som i JS. Platserna ur
//! storyboard/uppslaget.js, talen Rust inte räknar själv (kortens y, fordonens fot) ur data/mal.json (facit091.mjs data).
use crate::fordon::{Pose, Rigg};
use kritan::rader::{Rader, bump};
use kritan::rigg::mjuk;
use serde_json::Value;
use std::f64::consts::PI;
use std::ops::Deref;

pub const SIDA: f64 = 0.075;
/// uppslaget.js: sandlådan [x, z, höjd], rutschkanan, rutschkanan på gräset, jordhögen, px i fordonens 2048-filer
pub const SL: [f64; 3] = [-0.5, 0.1, 0.15];
/// rutschkanan är 1,2 × GLB:ns kort (RKS), så att den är högre än hunden (Sanna 2026-12-18 3:07 "need much improvement")
pub const RKS: f64 = 1.2;
pub const RK: [f64; 3] = [0.24, 0.08, 0.31 * RKS];
/// grävskopans storlek (Sanna 2026-12-18 1:13 "make grävskopan larger")
pub const GS: f64 = 1.25;
/// grävskopans z när den gräver: tätt bakom gropen (SL[1]), så att skopan går ner vid gropens bakre kant
const GZ: f64 = 0.072;
pub const RV: [f64; 2] = [0.74, 0.2];
pub const HOGX: f64 = SL[0];
pub const HOGZ: f64 = -0.08;
pub const PX: f64 = 0.345 / 1130.;
/// 075: sidans bredd (BOK 1,3 × 2,26), halva
pub const MWH: f64 = 2.26 * 1.3 / 2.;
pub const GAFFEL_NER: f64 = 154.;
pub const NAMN: [&str; 4] = ["gravskopa", "gaffeltruck", "tippbil", "kran"];
/// STAKETPLATS
pub const STAKET: [[f64; 2]; 4] = [[-1.2, -0.22], [-0.74, -0.25], [-0.04, -0.21], [0.82, -0.2]];
/// hundens plats i sandlådan, jordklumpens höjd på hjälmen
pub const SANDPLATS: [f64; 3] = [-0.5, 0.111, 0.02];   // i sandlådan: mitt i lådan (SL), mellan kortet (z 0,1) och framkanten (video.rs FRAM_DZ) (Sanna 2026-12-18 091-sandlada "should be inside it")
pub const HJALM: f64 = 0.30;
/// där fordonen kikar in vid sidans kant, och var de börjar utanför bilden
pub const KIK: [f64; 4] = [-MWH + 0.04, -MWH + 0.11, MWH - 0.1, MWH + 0.06];
const UTE: [f64; 4] = [-MWH - 0.85, -MWH - 0.8, MWH + 0.85, MWH + 1.0];

/// rutschkanans punkter (RPX): x från kortets mitt, y över sidan, ur v2-bildens px
fn rpx(px: f64, py: f64) -> [f64; 2] { [(px / 1863. - 0.5) * RK[2] * 1863. / 1158., (1. - py / 1158.) * RK[2]] }
pub fn racke() -> [f64; 2] { rpx(1570., 60.) }
pub fn plattform() -> [f64; 2] { rpx(1590., 250.) }
pub fn stege() -> [f64; 2] { rpx(1590., 1158.) }
pub fn kanan() -> Vec<[f64; 2]> { [[1300., 230.], [1100., 320.], [900., 560.], [700., 860.], [450., 1010.], [120., 1040.]].iter().map(|p| rpx(p[0], p[1])).collect() }

pub fn k01(x: f64) -> f64 { x.clamp(0., 1.) }
pub fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
pub fn reser(k: f64) -> f64 { let k = k01(k); let s = 0.9; 1. + (s + 1.) * (k - 1.).powi(3) + s * (k - 1.).powi(2) }
/// nyckel(ks, t): mjuk mellan nycklarna
pub fn nyckel(ks: &[(f64, f64)], t: f64) -> f64 {
    if t <= ks[0].0 { return ks[0].1; }
    for i in 1..ks.len() { if t < ks[i].0 { let (t0, v0) = ks[i - 1]; let (t1, v1) = ks[i]; return lerp(v0, v1, mjuk((t - t0) / (t1 - t0))); } }
    ks[ks.len() - 1].1
}
/// kör: mjuk start, lugn fart, stannar mjukt; backa: mjuk; gung: en liten gungning när fordonet stannar
fn kor(t: f64, a: f64, b: f64) -> f64 { 1. - (1. - k01((t - a) / (b - a)).powf(1.6)).powf(2.2) }
fn backa(t: f64, a: f64, b: f64) -> f64 { mjuk(k01((t - a) / (b - a))) }
/// när fordonet stannar (b): det gungar till (dy) och nickar i färdriktningen och tillbaka (rot, rad)
fn broms(t: f64, b: f64, dir: f64) -> (f64, f64) { let e = t - b; if !(0. ..1.3).contains(&e) { return (0., 0.); }
    (0.006 * (PI * k01(e / 0.35)).sin(), -dir * 0.032 * (-3.6 * e).exp() * (2. * PI * 1.3 * e).sin()) }

/// ett fordon i en bildruta: x, z, pose, dy
#[derive(Clone, Copy, Debug, Default)]
pub struct Fg { pub x: f64, pub z: f64, pub pose: Pose, pub dy: f64, pub rot: f64 }

/// hundens plats i en rad (st.leo): [namn, x, z, y]
#[derive(Clone, Debug)]
pub struct Leo { pub namn: String, pub x: f64, pub z: f64, pub y: f64 }

#[derive(Clone, Copy, Debug, PartialEq)]
pub enum Typ { Ga, Klattra, Aka, Hopp }
/// gången: k (hur mycket han går), dir, fas
#[derive(Clone, Copy, Debug)]
pub struct Gang { pub k: f64, pub dir: f64, pub fas: f64 }

pub struct Tider {
    r: Rader,
    pub st: Vec<Value>,
    pub rm: Value,
    pub figy: f64,
    pub ramw: f64,
    pub ram_y: f64,
    pub rigg: [Rigg; 4],
    vag: Vec<(f64, f64, [f64; 3], [f64; 3], Typ)>,
    pub tagen: Vec<[f64; 3]>,
    pub in_: [f64; 2],
    pub klump: [f64; 4],
    pub tipp: f64,
    pub sand_in: [f64; 2],
    pub sandlada: f64,
    pub land: f64,
    pub ak: [f64; 2],
    /// andra åket, i slutet (rad 43)
    pub ak2: [f64; 2],
    pub gx: f64, tx_in: f64, pub tx: f64, tz: f64, pub ramdx: f64, gfx: f64, gz: f64,
    x27: f64, n27: f64, x29a: f64, x29b: f64, n30: f64,
    pub tussar: Vec<Tuss>,
}
impl Deref for Tider { type Target = Rader; fn deref(&self) -> &Rader { &self.r } }

/// en dammtuss: [t0, x, y, z, storlek, liv, färg, dx]
#[derive(Clone, Copy, Debug)]
pub struct Tuss { pub t0: f64, pub x: f64, pub y: f64, pub z: f64, pub st: f64, pub liv: f64, pub farg: &'static str, pub dx: f64 }

impl Tider {
    pub fn las(rader: &str, mal: &str, rigg: [Rigg; 4]) -> Self {
        let v: Value = serde_json::from_str(rader).unwrap();
        let m: Value = serde_json::from_str(mal).unwrap();
        let st = v["RAD"].as_array().unwrap().iter().map(|r| r["st"].clone()).collect();
        let ff = &m["FF"];
        let mut td = Tider { r: Rader::las(rader), st, rm: v["RM"].clone(), figy: ff["FIGY"].as_f64().unwrap(), ramw: ff["RAM"]["w"].as_f64().unwrap(),
            ram_y: ff["RAM"]["y"].as_f64().unwrap(), rigg, vag: vec![], tagen: vec![], in_: [0.; 2], klump: [0.; 4], tipp: 0., sand_in: [0.; 2], sandlada: 0., land: 0.,
            ak: [0.; 2], ak2: [0.; 2], gx: 0., tx_in: 0., tx: 0., tz: 0., ramdx: 0., gfx: 0., gz: 0., x27: 0., n27: 0., x29a: 0., x29b: 0., n30: 0., tussar: vec![] };
        let (s, mm) = (|id: &str| td.r.s(id), |id: &str| td.r.m(id));
        let grav = td.rmv("GRAV");
        td.tagen = vec![[0, 1, 2].map(|i| mm("13") + grav[i]), [0, 1, 2].map(|i| mm("13b") + grav[i]), [0, 1, 2].map(|i| s("14") + [-0.3, 0.15, 0.5][i])];
        td.in_ = [s("03") + 0.05, s("03") + 1.75];
        td.klump = [s("14") + 0.55, s("14") + 0.9, s("14") + 3.0, s("14") + 3.4];
        td.tipp = mm("20") + 0.05; td.sand_in = [td.tipp + 0.5, td.tipp + 2.3]; td.sandlada = s("21") + 0.3;
        td.land = mm("g5") + td.rmv("NER")[2];
        td.ak = [s("34") + 0.85, mm("34") + td.sanden()]; td.ak2 = [s("43") + 0.7, s("43") + 1.85];
        td.gx = SL[0] - 0.205; td.tx_in = 0.12; td.tx = SL[0] + 0.36; td.tz = -0.02;
        td.ramdx = (1341. - 1024.) * PX + td.ramw / 2. + 0.005; td.gfx = SL[0] - td.ramdx; td.gz = SL[1] + 0.012;
        // kranens x så att kroken hänger över målet, och hur långt kroken går ner till räckets topp
        let kr = &td.rigg[3];
        let kran_x = |mal: f64, bom: f64| mal - kr.krok(0., &Pose { bom, ned: 0., ..Default::default() })[0];
        let ner = |bom: f64| (kr.krok(0., &Pose { bom, ned: 0., ..Default::default() })[1] - SIDA - racke()[1]) / PX;
        td.x27 = kran_x(RV[0] + racke()[0], 95.); td.n27 = ner(95.);
        td.x29a = kran_x(-0.12 + racke()[0], 78.); td.x29b = kran_x(RK[0] + racke()[0], 78.); td.n30 = ner(78.);
        td.vag = td.vagen();
        td.tussar = td.tussa();
        td
    }
    fn rmv(&self, n: &str) -> Vec<f64> { self.rm[n].as_array().unwrap().iter().map(|x| x.as_f64().unwrap()).collect() }
    pub fn tal(&self) -> Vec<f64> { self.rmv("TAL") }
    /// "sandlåda" och "rutschkana" i rad 06, från radens början (svenska om språket inte har egna)
    pub fn drom_ord(&self) -> [f64; 2] { [0, 1].map(|i| 0.8 + self.rm["DROM"][i].as_f64().unwrap_or([1.41, 2.29][i])) }
    pub fn hejda(&self) -> Vec<f64> { self.rmv("HEJDA") }
    pub fn sanden(&self) -> f64 { self.rm["SANDEN"].as_f64().unwrap() }
    pub fn ner_ord(&self) -> Vec<f64> { self.rmv("NER") }
    pub fn slut(&self, id: &str) -> f64 { let r = self.rr(id); r.s + r.d }
    pub fn rad_i(&self, t: f64) -> usize { self.rad.iter().rposition(|r| r.s <= t).unwrap_or(0) }
    pub fn st_av(&self, t: f64) -> &Value { &self.st[self.rad_i(t)] }
    pub fn leo(&self, i: usize) -> Option<Leo> {
        let l = self.st[i]["leo"].as_array()?; let f = |k: usize| l.get(k).and_then(|x| x.as_f64()).unwrap_or(0.);
        Some(Leo { namn: l[0].as_str().unwrap_or("glad").into(), x: f(1), z: f(2), y: f(3) })
    }
    fn plats(&self) -> [f64; 3] { [RK[0] + plattform()[0], RK[1] - 0.012, plattform()[1]] }
    /// storyboardens 'på stegen' (y 0,12) blir plattformen på v2
    fn platsen(&self, l: &Leo) -> [f64; 3] { if l.y > 0.05 { self.plats() } else { [l.x, l.z, l.y] } }

    /// VAG: [start, slut, från [x, z, y], till [x, z, y], typ]
    fn vagen(&self) -> Vec<(f64, f64, [f64; 3], [f64; 3], Typ)> {
        let mut vag = vec![]; let mut fore: Option<[f64; 3]> = None;
        let foten = [RK[0] + stege()[0], 0.13, 0.];
        for (i, r) in self.rad.iter().enumerate() {
            let Some(l) = self.leo(i) else { continue };
            let till = self.platsen(&l);
            if r.id == "03" { vag.push((self.in_[0], self.in_[1], [till[0] + 0.62, till[1], 0.], till, Typ::Ga)); }
            if let Some(f) = fore { if (till[0] - f[0]).hypot(till[1] - f[1]) + (till[2] - f[2]).abs() > 0.02 {
                if r.id == "33" || r.id == "40" { let a = r.s + 0.2; let b = a + 1.1; vag.push((a, b, f, foten, Typ::Ga)); vag.push((b, b + 1.3, foten, till, Typ::Klattra)); }
                else if r.id == "34" || r.id == "43" { let ak = if r.id == "34" { self.ak } else { self.ak2 }; vag.push((ak[0], ak[1], f, till, Typ::Aka)); }
                else { let d = (till[0] - f[0]).hypot(till[1] - f[1]); vag.push((r.s + 0.05, r.s + 0.05 + (0.35 + 2.2 * d).min(1.4), f, till, if f[2] > 0.03 { Typ::Hopp } else { Typ::Ga })); }
            } }
            fore = Some(till);
        }
        vag
    }
    /// leoPlats: [x, y, z] (y med FIG.y) och gången, eller None innan han syns
    pub fn leo_plats(&self, t: f64) -> Option<([f64; 3], Option<Gang>)> {
        let fy = self.figy;
        for &(a, b, f, g, typ) in &self.vag {
            if t < a || t > b { continue; }
            let u = k01((t - a) / (b - a));
            match typ {
                Typ::Ga => { let e = 0.6 * u + 0.4 * mjuk(u); let d = (g[0] - f[0]).hypot(g[1] - f[1]);
                    let dir = (g[0] - f[0]).signum(); let dir = if g[0] == f[0] { 1. } else { dir };
                    return Some(([lerp(f[0], g[0], e), fy + lerp(f[2], g[2], e), lerp(f[1], g[1], e)], Some(Gang { k: bump(a, b, t, 0.18), dir, fas: 2. * (d / 0.22).round().max(1.) * e / 2.4 }))); }
                // klättrar framför stegen i fyra steg. Det sista är ett hopp över räcket: han byter sida om kortet när fötterna är över räckets topp
                // (förut gled han genom kortet på vägen upp)
                Typ::Klattra => { let steg = (u * 4.).floor().min(3.); let w = u * 4. - steg; let sist = steg >= 3.;
                    let y = lerp(f[2], g[2], (steg + mjuk(w)) / 4.) + if sist { 0.12 * (PI * w).sin() } else { 0.012 * (PI * w).sin() };
                    return Some(([lerp(f[0], g[0], mjuk(u)), fy + y, if sist && w >= 0.5 { g[1] } else { f[1] }], None)); }
                Typ::Aka => {
                    let mut kp = vec![[f[0], f[2]]]; kp.extend(kanan().iter().map(|p| [RK[0] + p[0], p[1] - 0.01]));
                    // han står bakom räcket och hoppar ner i rännan: mitt i hoppet, med fötterna över räckets topp, byter han sida om kortet
                    // och åker sedan framför rutschkanan (förut gled han genom kortet mitt i åket)
                    let fram = RK[1] + 0.012;
                    if u < 0.62 { let e = (u / 0.62).powf(1.7); let n = kp.len() - 1; let i = ((e * n as f64).floor() as usize).min(n - 1); let w = e * n as f64 - i as f64;
                        let hopp = if i == 0 { 0.07 * (PI * w).sin() } else { 0. };
                        return Some(([lerp(kp[i][0], kp[i + 1][0], w), fy + lerp(kp[i][1], kp[i + 1][1], w) + hopp, if i == 0 && w < 0.5 { f[1] } else { fram }], None)); }
                    let w = (u - 0.62) / 0.38; let [x0, y0] = kp[kp.len() - 1];
                    return Some(([lerp(x0, g[0], w), fy + lerp(y0, g[2], w) + 0.09 * (PI * w).sin(), lerp(fram, g[1], mjuk(w))], None)); }
                Typ::Hopp => { let e = mjuk(u); return Some(([lerp(f[0], g[0], e), fy + lerp(f[2], g[2], e) + 0.06 * (PI * u).sin(), lerp(f[1], g[1], e)], None)); }
            }
        }
        // mellan sträckorna står han där den förra slutade (förut radens plats, så att han blinkade till på nästa plats innan han gick dit)
        let q = self.vag.iter().rev().find(|s| s.1 < t)?.3; Some(([q[0], fy + q[2], q[1]], None))
    }

    /// grävtagen: armen lyfts (ansats), skopan går ner i gropen, kurar ihop sig och fylls med jord, lyfts full och tippar jorden på högen.
    /// Tagen läggs ihop (vilan är 0), så att ett tag glider över i nästa. Ger också hur grävskopan vickar (rot).
    pub fn grav_pose(&self, t: f64) -> (Pose, f64) {
        let (mut p, mut rot) = (Pose::default(), 0.);
        for (i, &[g0, g1, g2]) in self.tagen.iter().enumerate() {
            let fore = if i < 2 { 0.55 } else { 0.3 };
            if t < g0 - fore || t > g2 + 0.75 { continue; }
            let (d1, d2) = (g1 - g0, g2 - g1);
            p.arm += nyckel(&[(g0 - fore, 0.), (g0 - 0.2, 8.), (g0 + 0.25 * d1, -29.), (g0 + 0.85 * d1, -32.), (g1 + 0.45 * d2, 10.), (g2 - 0.05 * d2, 12.), (g2 + 0.3, 9.), (g2 + 0.75, 0.)], t);
            p.skopa += nyckel(&[(g0 - fore, 0.), (g0 - 0.2, -14.), (g0 + 0.25 * d1, -10.), (g0 + 0.95 * d1, 32.), (g2 - 0.05 * d2, 32.), (g2 + 0.25, -36.), (g2 + 0.45, -30.), (g2 + 0.75, 0.)], t);
            rot += nyckel(&[(g0 - 0.2, 0.), (g0 + 0.25 * d1, -0.02), (g1, -0.012), (g1 + 0.45 * d2, 0.014), (g2, 0.004), (g2 + 0.25, -0.01), (g2 + 0.7, 0.)], t);
            p.jord = p.jord.max(if t < g2 { mjuk((t - g0 - 0.3 * d1) / (0.7 * d1)) } else { 1. - mjuk((t - g2) / 0.3) });
            let smul = k01((t - g2 + 0.05) / 0.7); if smul > 0. && smul < 1. { p.smulor = Some(smul); }
            p.dy += -0.005 * (PI * k01((t - g0 - 0.2 * d1) / 0.4)).sin();
        }
        (p, rot)
    }
    /// gropen: hur många tag som grävt, och hur långt det senaste har kommit (0–1, växer medan skopan drar)
    pub fn grop(&self, t: f64) -> (usize, f64) { let n = self.tagen.iter().filter(|g| t >= g[0] + 0.3 * (g[1] - g[0])).count();
        (n, if n == 0 { 0. } else { let g = self.tagen[n - 1]; mjuk((t - g[0] - 0.3 * (g[1] - g[0])) / (0.9 * (g[1] - g[0])).max(0.3)) }) }
    pub fn hog_n(&self, t: f64) -> (usize, f64) { let n = self.tagen.iter().filter(|g| t >= g[2] + 0.2).count();
        (n, if n == 0 { 0. } else { k01((t - self.tagen[n - 1][2] - 0.2) / 0.5) }) }
    fn gaffel_g5(&self, t: f64) -> f64 { let a = self.m("g5"); let n = self.ner_ord(); nyckel(&[(a + n[0], 70.), (a + n[1], -20.), (a + n[1] + 0.3, -20.), (self.land, -GAFFEL_NER)], t) }

    /// fordon(t, r): fordonens lägen i raden (None = borta)
    pub fn fordon(&self, t: f64) -> [Option<Fg>; 4] {
        let i = self.rad_i(t); let r = &self.rad[i]; let s = &self.st[i]; let id = r.id.as_str(); let tl = t - r.s;
        let rad = |ids: &[&str]| ids.contains(&id);
        let staket = |n: usize| s[NAMN[n]].as_str() == Some("staket");
        let st = |n: usize| Fg { x: STAKET[n][0], z: STAKET[n][1], ..Default::default() };
        let p0 = Pose::default();
        let mut o: [Option<Fg>; 4] = [None; 4];
        // kikar in (raden "Vem har …?"): rullar in från utanför bilden till sidans kant och stannar; delen den visar rör sig sedan (k)
        let kb = r.s + 1.5; let kik = |n: usize| lerp(UTE[n], KIK[n], kor(t, r.s + 0.1, kb)); let vis = bump(kb, r.s + r.d, t, 0.4);
        let fg = |x: f64, z: f64, pose: Pose, (dy, rot): (f64, f64)| Some(Fg { x, z, pose, dy, rot });
        let ingen = (0., 0.);
        // grävskopan
        o[0] = if rad(&["09"]) { fg(kik(0), 0.05, Pose { arm: vis * (-8. + 4. * (t * 3.).sin()), skopa: vis * (10. + 12. * (t * 4.2).sin().max(0.)), ..p0 }, broms(t, kb, 1.)) }
            else if rad(&["10"]) { let u = kor(t, r.s + 0.2, r.s + 2.3); fg(lerp(KIK[0], self.gx, u), lerp(0.05, GZ, u), p0, broms(t, r.s + 2.3, 1.)) }
            else if rad(&["11", "12", "13", "13b", "14"]) { let (p, rot) = if id == "12" { (Pose { skopa: 18. * bump(r.s + 0.2, r.s + 1.4, t, 0.3), ..p0 }, 0.) } else { self.grav_pose(t) }; fg(self.gx, GZ, p, (p.dy, rot)) }
            else if rad(&["15"]) { let u = backa(t, r.s + 0.8, r.s + 3.0); fg(lerp(self.gx, STAKET[0][0], u), lerp(GZ, STAKET[0][1], u), p0, broms(t, r.s + 3.0, -1.)) }
            else if staket(0) { Some(st(0)) } else { None };
        // gaffeltrucken: kikar in med ramen på gafflarna (g2), kör in (g3), sänker ramen runt gropen (g5), backar ut till vänster (g6), står vid staketet
        o[1] = if rad(&["g2"]) { fg(kik(1), self.gz, Pose { gafflar: 70. + 45. * vis * (t * 2.2).sin(), ..p0 }, broms(t, kb, 1.)) }
            else if rad(&["g3"]) { let u = kor(t, r.s + 0.2, r.s + 2.3); fg(lerp(KIK[1], self.gfx, u), self.gz, Pose { gafflar: 70., ..p0 }, broms(t, r.s + 2.3, 1.)) }
            else if rad(&["g4"]) { fg(self.gfx, self.gz, Pose { gafflar: 70., ..p0 }, ingen) }
            else if rad(&["g5"]) { fg(self.gfx, self.gz, Pose { gafflar: self.gaffel_g5(t), ..p0 }, (0.004 * (PI * k01((t - self.land) / 0.3)).sin(), 0.)) }
            else if rad(&["g6"]) { let u = backa(t, r.s + 0.9, r.s + 3.6); fg(lerp(self.gfx, -MWH - 0.8, u), self.gz, Pose { gafflar: lerp(-GAFFEL_NER, 0., mjuk((tl - 1.7) / 0.8)), ..p0 }, ingen) }
            else if staket(1) { Some(st(1)) } else { None };
        // lastbilen (tippbilens rigg): backar in från höger med sand på flaket, backar fram till ramen, tippar, kör till staketet
        let lass = Pose { last: 1., ..p0 };
        o[2] = if rad(&["17"]) { fg(kik(2), 0.05, Pose { flak: vis * (3. + 3. * (t * 3.4).sin()), ..lass }, broms(t, kb, -1.)) }
            else if rad(&["18"]) { let u = kor(t, r.s + 0.2, r.s + 2.3); fg(lerp(KIK[2], self.tx_in, u), lerp(0.05, self.tz, u), lass, broms(t, r.s + 2.3, -1.)) }
            else if rad(&["19"]) { fg(lerp(self.tx_in, self.tx, backa(t, r.s + 0.3, r.s + 2.1)), self.tz, lass, broms(t, r.s + 2.1, -1.)) }
            else if rad(&["20"]) { let tp = self.tipp; fg(self.tx, self.tz, Pose { flak: 42. * mjuk((t - tp) / 0.9) + 1.2 * (t * 31.).sin() * bump(tp, tp + 0.9, t, 0.2),
                sand: bump(self.sand_in[0] - 0.15, self.sand_in[1] + 0.2, t, 0.35), tid: t, last: 1. - mjuk((t - self.sand_in[0] + 0.2) / (self.sand_in[1] - self.sand_in[0])), ..p0 }, ingen) }
            else if rad(&["21"]) { fg(self.tx, self.tz, Pose { flak: 42. * (1. - mjuk((tl - 0.6) / 1.2)), ..p0 }, (0.004 * (PI * k01((tl - 1.8) / 0.3)).sin(), 0.)) }
            else if rad(&["22"]) { let u = kor(t, r.s + 0.8, r.s + 3.0); fg(lerp(self.tx, STAKET[2][0], u), lerp(self.tz, STAKET[2][1], u), p0, broms(t, r.s + 3.0, 1.)) }
            else if staket(2) { Some(st(2)) } else { None };
        // kranen bär in rutschkanan (Sanna 2026-12-18 2:38): kikar in med rutschkanan i kroken strax över gräset (25), kör in med den (26),
        // sänker ner den på gräset och bommen dippar, den är tung (23), håller i den medan Malin frågar (27)
        let bar = self.n27 - 0.07 / PX;
        o[3] = if rad(&["25"]) { fg(kik(3), -0.05, Pose { bom: 95. + 3. * vis * (t * 1.3).sin(), ned: bar + 8. * vis * (t * 2.1).sin(), ..p0 }, broms(t, kb, -1.)) }
            else if rad(&["26"]) { let u = kor(t, r.s + 0.2, r.s + 2.3); fg(lerp(KIK[3], self.x27, u), -0.05, Pose { bom: 95., ned: bar, ..p0 }, broms(t, r.s + 2.3, -1.)) }
            else if rad(&["23"]) { let ner = mjuk((tl - 0.1) / 0.95); fg(self.x27, -0.05, Pose { bom: 95. - 4. * bump(r.s + 0.9, r.s + 2.2, t, 0.3), ned: lerp(bar, self.n27, ner), ..p0 }, ingen) }
            else if rad(&["27"]) { fg(self.x27, -0.05, Pose { bom: 95., ned: self.n27, ..p0 }, ingen) }
            else if rad(&["28"]) { let u = mjuk((tl - 0.4) / 1.8); fg(self.x27, -0.05, Pose { bom: lerp(95., 78., u), ned: lerp(self.n27, 0., u), ..p0 }, ingen) }
            else if rad(&["29"]) { let x = if tl < 1.6 { lerp(self.x27, self.x29a, mjuk((tl - 0.2) / 1.4)) } else { lerp(self.x29a, self.x29b, mjuk((tl - 1.9) / 1.1)) };
                fg(x, -0.05, Pose { bom: 78., ned: 6. * (t * 3.).sin() * bump(r.s + 0.2, r.s + r.d, t, 0.4), ..p0 }, ingen) }
            else if rad(&["30"]) { fg(self.x29b, -0.05, Pose { bom: 78., ned: self.n30 * mjuk((t - self.m("30")) / 0.9), ..p0 }, ingen) }
            else if rad(&["31"]) { let u = kor(t, r.s + 0.9, r.s + 3.0); let up = mjuk((tl - 0.05) / 0.6);
                fg(lerp(self.x29b, STAKET[3][0], u), lerp(-0.05, STAKET[3][1], u), Pose { bom: 78. * (1. - u), ned: self.n30 * (1. - up), ..p0 }, broms(t, r.s + 3.0, 1.)) }
            else if staket(3) { Some(st(3)) } else { None };
        // tutet och hej då vid staketet: fordonet hoppar till på sitt ord och rör sin del
        let ord: Option<Vec<f64>> = if id == "36" { Some(self.tal().iter().map(|x| self.m("36") + x).collect()) } else if id == "41" { Some(self.hejda().iter().map(|x| self.m("41") + x).collect()) } else { None };
        if let Some(ord) = ord { for n in 0..4 { if let Some(g) = o[n].as_mut() {
            let k = bump(ord[n], ord[n] + 0.9, t, 0.2); let h = (PI * k01((t - ord[n]) / 0.3)).sin();
            g.dy += 0.012 * h;
            g.pose = match n { 0 => Pose { skopa: 22. * k, ..p0 }, 1 => Pose { gafflar: 90. * k, ..p0 }, 2 => Pose { flak: 12. * k, ..p0 }, _ => Pose { bom: 12. * k, ..p0 } };
        } } }
        o
    }

    /// rutschkanan (LYFT): i kroken från att kranen kikar in (25) tills den står på ritningen (31); på gräset när kroken är nere (23, 27).
    /// `kp` = krokens underkant om kranen syns
    pub fn rutsch_plats(&self, t: f64, kp: Option<[f64; 2]>) -> Option<[f64; 3]> {
        if t < self.s("25") || t >= self.s("31") { return None; }
        let kp = kp?;
        let z = lerp(RV[1], RK[1], mjuk((t - self.s("29") - 0.2) / 2.6));
        Some([kp[0] - racke()[0], (kp[1] - racke()[1]).max(SIDA), z])
    }

    /// dammtussarna (boken.js TUSSAR): damm vid hjulen när fordonen kör och stannar, jord när skopan gräver och tömmer, sand när flaket tippar
    /// och när hunden landar i sandlådan
    fn tussa(&self) -> Vec<Tuss> {
        let mut ut = vec![];
        let mut tuss = |t0: f64, x: f64, y: f64, z: f64, st: f64, liv: f64, farg: &'static str, dx: f64| ut.push(Tuss { t0, x, y, z, st, liv, farg, dx });
        let korning: [(usize, &str, f64, f64); 15] = [(0, "09", 0.1, 1.5), (1, "g2", 0.1, 1.5), (2, "17", 0.1, 1.5), (3, "25", 0.1, 1.5), (0, "10", 0.2, 2.3), (0, "15", 0.8, 3.0), (1, "g3", 0.2, 2.3), (1, "g6", 0.9, 3.6), (2, "18", 0.2, 2.3), (2, "19", 0.3, 2.1), (2, "22", 0.8, 3.0),
            (3, "26", 0.2, 2.3), (3, "29", 0.2, 1.6), (3, "29", 1.9, 3.0), (3, "31", 0.9, 3.0)];
        for (n, id, a0, b0) in korning {
            let (a, b) = (self.s(id) + a0, self.s(id) + b0);
            let pos = |t: f64| self.fordon(t)[n].unwrap_or_default();
            let rg = &self.rigg[n];
            let hjul = |t: f64, i: isize| { let g = pos(t); let w = if i < 0 { rg.hjul[rg.hjul.len() - 1] } else { rg.hjul[i as usize] }; let p = rg.varld(g.x, [w.cx, w.cy + w.r]); [p[0], p[1], g.z + 0.02] };
            let mut t = a + 0.15;
            while t < b - 0.1 { let (g0, g1) = (pos(t - 0.05), pos(t + 0.05)); let bak = if g1.x > g0.x { 0 } else { -1 }; let [x, _, z] = hjul(t, bak);
                tuss(t, x, SIDA + 0.01, z, 0.035, 0.9, "damm", if g1.x > g0.x { -1. } else { 1. } * 0.03); t += 0.28; }
            for i in [0isize, -1] { let [x, _, z] = hjul(b, i); tuss(b - 0.05, x, SIDA + 0.012, z, 0.05, 1.1, "damm", if i != 0 { 0.03 } else { -0.03 }); }
        }
        for g in &self.tagen { tuss(g[0] + 0.25 * (g[1] - g[0]), SL[0] - 0.02, SIDA + 0.015, SL[1] - 0.01, 0.05, 0.9, "jord", -0.02); tuss(g[0] + 0.25 * (g[1] - g[0]) + 0.12, SL[0] + 0.04, SIDA + 0.012, SL[1] - 0.005, 0.04, 0.8, "jord", 0.02);
            tuss(g[2] + 0.3, HOGX, SIDA + 0.03, HOGZ + 0.01, 0.06, 1.0, "jord", 0.); }
        for d in [0., 0.5, 1.0] { tuss(self.sand_in[0] + d, SL[0] + 0.1 - 0.07 * d, SIDA + 0.13, SL[1] - 0.01, 0.06, 1.1, "sand", -0.02); }
        for dx in [-0.2, 0.2] { tuss(self.land, SL[0] + dx, SIDA + 0.01, SL[1] + 0.02, 0.05, 1.0, "damm", dx * 0.15); }
        // rutschkanan landar på gräset (23)
        let l23 = self.s("23") + 1.05; tuss(l23, RV[0] - 0.12, SIDA + 0.01, RV[1] + 0.02, 0.06, 1.1, "damm", -0.03); tuss(l23, RV[0] + 0.1, SIDA + 0.01, RV[1] + 0.02, 0.06, 1.1, "damm", 0.03);
        let m30 = self.m("30") + 0.9; tuss(m30, RK[0] - 0.1, SIDA + 0.01, RK[1] + 0.02, 0.06, 1.1, "damm", -0.03); tuss(m30, RK[0] + 0.12, SIDA + 0.01, RK[1] + 0.02, 0.06, 1.1, "damm", 0.03);
        for l in [self.ak[1], self.ak2[1]] { for (i, dx) in [(0., -0.1), (1., 0.09), (2., -0.04), (3., 0.04), (4., 0.)] { tuss(l + 0.03 * i, SANDPLATS[0] + dx, SIDA + 0.08, SANDPLATS[1] + 0.004, 0.075, 1.1, "sand", 1.4 * dx); } }
        // leken i sanden (rad 35): varje tag kastar sand upp över kanten bredvid kroppen på tassens sida (bakom framkanten, inte på brädan), i takt med hund.rs (topp 0,7 + 0,4 i)
        for i in 0..5 { let sd = if i % 2 == 0 { -1. } else { 1. }; let a = self.s("35") + 0.62 + 0.4 * i as f64;
            tuss(a, SANDPLATS[0] + 0.14 * sd, SIDA + 0.16, SANDPLATS[1] + 0.006, 0.11, 0.85, "sand", 0.10 * sd);
            tuss(a + 0.08, SANDPLATS[0] + 0.12 * sd, SIDA + 0.15, SANDPLATS[1] + 0.008, 0.075, 0.75, "sand", 0.07 * sd); }
        ut
    }
}
