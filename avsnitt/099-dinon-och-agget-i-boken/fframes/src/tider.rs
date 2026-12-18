//! 099:s tider och vägar, rad för rad efter scener/boken/boken.js (samma namn): ägget vi bär (burna), äggen i boet (vick, bo_agg),
//! lila dinons väg (SEG, disa_plats), de små (lilla) och promenaden (BANA, THREE.CatmullRomCurve3 porterad). Allt räknas ur t i f64,
//! som i JS. Mätta tal som Rust inte räknar själv (bildernas mått efter trim) står i data/mal.json (facit099.mjs data).
use kritan::rader::{Rader, bump};
use kritan::rigg::mjuk;
use serde_json::Value;
use std::f64::consts::PI;
use std::ops::Deref;

pub const Y0: f64 = 0.075;   // SIDA
// storyboardens LAGE
pub const BL: (f64, f64, f64) = (0.3, 0.15, 0.7);   // BRO: x, z, w
pub const BO: (f64, f64) = (1.14, -0.06);
pub const DINO: (f64, f64) = (-0.42, 0.24);

pub fn k01(x: f64) -> f64 { x.clamp(0., 1.) }
pub fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
/// jämn fart med mjuka ändar (gång, puttandet)
pub fn ease(u: f64) -> f64 { let u = k01(u); 0.6 * u + 0.4 * mjuk(u) }
/// uppslag.js reser: fälls upp med en liten efterstudsning
pub fn reser(k: f64) -> f64 { let k = k01(k); let s = 0.9; 1. + (s + 1.) * (k - 1.).powi(3) + s * (k - 1.).powi(2) }

pub const ANTAL: usize = 5;
pub const SH: f64 = 0.135;
pub const SMHOJD: f64 = SH;
pub const CS: usize = 4;
pub const TVA: usize = 1;
pub const FARG: [&str; 5] = ["#2FB5A8", "#F2CB4E", "#F28DB2", "#F29A4A", "#4F8FE0"];
pub const FARGI: [usize; 5] = [2, 1, 3, 4, 0];
pub fn slot_av(i: usize) -> usize { FARGI.iter().position(|&f| f == i).unwrap() }
pub const AH: f64 = 0.12;
pub const BAH: f64 = 0.108;
pub const AK: f64 = BAH / AH;
pub const EA: f64 = AH / 2. * 620. / 834.;
pub const EB: f64 = AH / 2.;
/// ellipsens mitt över marken när den ligger vriden th
pub fn stod(th: f64) -> f64 { (EA * th.sin()).hypot(EB * th.cos()) }
pub fn zs(s: usize) -> f64 { BO.1 + 0.004 + 0.0022 * s as f64 }

pub const XE0: f64 = DINO.0 + 0.2;
pub const ZE: f64 = DINO.1 + 0.01;
pub const RULLS: f64 = 0.205;
pub const RULLR: f64 = RULLS / (1.5 * PI);
pub const XL: f64 = XE0 + RULLS;
pub const XT: f64 = XL - 0.015;
pub const XN: f64 = -0.32;
pub const XST: f64 = -0.14;
pub const XP0: f64 = XN - 0.17;
pub const XP1: f64 = 0.74;
pub const GRIPP: f64 = 0.17;
pub const DV: [f64; 2] = [BO.0 - 0.42, BO.1 + 0.32];
pub const FERN: [f64; 2] = [0.8, 0.07];
pub const HALL: [f64; 2] = [0.74, 0.3];
pub const FRAM: [f64; 2] = [0.9, 0.47];
pub const BLADP: [f64; 2] = [1.22, 0.27];
pub const RADX: [f64; 5] = [0.0, 0.012, -0.008, 0.014, 0.0];
pub const RADZ: [f64; 5] = [0.03, -0.035, 0.012, -0.02, 0.035];
pub const RADAV: f64 = 0.142;
pub const LUCKA: f64 = RADAV;
pub fn rad2(i: usize) -> [f64; 2] { [BO.0 + 0.08 + (i as f64 - 2.) * RADAV + RADX[i], BO.1 + 0.26 + RADZ[i]] }
pub const BLADH: f64 = 0.16;
pub const BLADM: f64 = 0.46 / BLADH;

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Typ { Hopp, Ga, Putt, Bana }
/// lila dinons gång { k, rikt, fas }
#[derive(Clone, Copy, Debug)]
pub struct Gang { pub k: f64, pub rikt: f64, pub fas: f64 }

/// THREE.CatmullRomCurve3 (centripetal, öppen) i xz-planet, med getPointAt/getTangentAt (200 delar)
pub struct Kurva { p: Vec<[f64; 2]>, langder: Vec<f64> }
impl Kurva {
    pub fn ny(p: Vec<[f64; 2]>) -> Self {
        let mut k = Kurva { p, langder: vec![0.] };
        let (mut sist, mut sum) = (k.punkt(0.), 0.);
        for i in 1..=200 { let q = k.punkt(i as f64 / 200.); sum += (q[0] - sist[0]).hypot(q[1] - sist[1]); k.langder.push(sum); sist = q; }
        k
    }
    pub fn langd(&self) -> f64 { *self.langder.last().unwrap() }
    fn punkt(&self, t: f64) -> [f64; 2] {
        let (p, l) = (&self.p, self.p.len());
        let pp = (l - 1) as f64 * t;
        let mut ip = pp.floor() as usize; let mut w = pp - ip as f64;
        if w == 0. && ip == l - 1 { ip = l - 2; w = 1.; }
        let sub = |a: [f64; 2], b: [f64; 2]| [a[0] - b[0], a[1] - b[1]];
        let p0 = if ip > 0 { p[ip - 1] } else { let d = sub(p[0], p[1]); [d[0] + p[0][0], d[1] + p[0][1]] };
        let (p1, p2) = (p[ip], p[ip + 1]);
        let p3 = if ip + 2 < l { p[ip + 2] } else { let d = sub(p[l - 1], p[l - 2]); [d[0] + p[l - 1][0], d[1] + p[l - 1][1]] };
        let d2 = |a: [f64; 2], b: [f64; 2]| ((a[0] - b[0]).powi(2) + (a[1] - b[1]).powi(2)).powf(0.25);
        let (mut dt0, mut dt1, mut dt2) = (d2(p0, p1), d2(p1, p2), d2(p2, p3));
        if dt1 < 1e-4 { dt1 = 1.; } if dt0 < 1e-4 { dt0 = dt1; } if dt2 < 1e-4 { dt2 = dt1; }
        let k = |x0: f64, x1: f64, x2: f64, x3: f64| {
            let t1 = ((x1 - x0) / dt0 - (x2 - x0) / (dt0 + dt1) + (x2 - x1) / dt1) * dt1;
            let t2 = ((x2 - x1) / dt1 - (x3 - x1) / (dt1 + dt2) + (x3 - x2) / dt2) * dt1;
            let (c0, c1, c2, c3) = (x1, t1, -3. * x1 + 3. * x2 - 2. * t1 - t2, 2. * x1 - 2. * x2 + t1 + t2);
            c0 + c1 * w + c2 * w * w + c3 * w * w * w
        };
        [k(p0[0], p1[0], p2[0], p3[0]), k(p0[1], p1[1], p2[1], p3[1])]
    }
    fn u_till_t(&self, u: f64) -> f64 {
        let a = &self.langder; let il = a.len(); let mal = u * a[il - 1];
        let (mut lo, mut hi) = (0i64, il as i64 - 1);
        while lo <= hi { let i = lo + (hi - lo) / 2; let c = a[i as usize] - mal; if c < 0. { lo = i + 1; } else if c > 0. { hi = i - 1; } else { hi = i; break; } }
        let i = hi as usize;
        if a[i] == mal { return i as f64 / (il - 1) as f64; }
        (i as f64 + (mal - a[i]) / (a[i + 1] - a[i])) / (il - 1) as f64
    }
    pub fn at(&self, u: f64) -> [f64; 2] { self.punkt(self.u_till_t(u)) }
    pub fn tangent_at(&self, u: f64) -> [f64; 2] {
        let t = self.u_till_t(u); let (a, b) = (self.punkt((t - 0.0001).max(0.)), self.punkt((t + 0.0001).min(1.)));
        let (dx, dz) = (b[0] - a[0], b[1] - a[1]); let l = dx.hypot(dz); [dx / l, dz / l]
    }
}

/// ögat och munnen på de små (smadjur.js)
#[derive(Clone, Copy, PartialEq, Debug, Default)]
pub enum Oga { #[default] Oppen, Stor, Glad, Blund }
#[derive(Clone, Copy, PartialEq, Debug, Default)]
pub enum Mun { #[default] Le, O, Gap }
/// den lilla dinon vid t (lilla(): P() med standardvärdena)
#[derive(Clone, Copy, Debug, Default)]
pub struct Liten { pub x: f64, pub y: f64, pub z: f64, pub oga: Oga, pub mun: Mun, pub str: f64, pub gar: bool, pub ligg: f64, pub hopp: bool,
    pub inne: bool, pub sover: bool, pub hoger: bool, pub ned: f64, pub hg: f64, pub svans: Option<f64> }
/// boAgg: den lilla dinons plats i ägget
#[derive(Clone, Copy, Debug)]
pub struct Inne { pub x: f64, pub y: f64, pub z: f64, pub stracka: f64 }
/// ett kort i boet: syns, plats, vinkel z, skala
#[derive(Clone, Copy, Debug, Default)]
pub struct Del { pub syns: bool, pub p: [f64; 3], pub rz: f64, pub k: f64 }
/// boAgg(s, t): ägget (och om det är sprucket), skalets botten och topp, och den lilla inuti
#[derive(Clone, Copy, Debug)]
pub struct BoAgg { pub egg: Del, pub sprucket: bool, pub botten: Del, pub topp: Del, pub inne: Option<Inne> }

pub struct Tider {
    pub r: Rader,
    // mätta (data/mal.json)
    pub brow: f64, pub bh: f64, pub dack: f64, pub bc: f64, pub byc: f64, pub bry: f64,
    pub bro0: f64, pub bro1: f64,
    pub ibo: [[f64; 2]; 5],
    pub sovp: [[f64; 2]; 5],
    pub rull: [f64; 2], pub ta: [f64; 2], pub ned: [f64; 2], pub putt: [f64; 2], pub lyft: [f64; 2],
    pub plock: f64, pub lagg: [f64; 2], pub bitar: [f64; 4], pub atit: [f64; 2],
    pub klack: [[f64; 2]; 5], pub vag: Vec<usize>, pub pip: Vec<f64>, pub tal: [f64; 5],
    pub bana: Kurva, pub bl_: f64, pub bant: [f64; 2], pub s0: f64, pub bak_: [f64; 5],
    pub seg: Vec<(f64, f64, [f64; 2], [f64; 2], Typ)>,
    pub hoppland: Vec<f64>,
    pub aggfyll: [f64; 2], pub brofyll: [f64; 2],
    /// radernas vy (storyboardens st.vy, rader.json)
    pub vy: std::collections::HashMap<String, String>,
}
impl Deref for Tider { type Target = Rader; fn deref(&self) -> &Rader { &self.r } }

impl Tider {
    pub fn las(rader: &str, mal: &str) -> Self {
        let r = Rader::las(rader);
        let rj: Value = serde_json::from_str(rader).unwrap();
        let vy = rj["RAD"].as_array().unwrap().iter().filter_map(|x| Some((x["id"].as_str()?.to_string(), x["vy"].as_str()?.to_string()))).collect();
        let m: Value = serde_json::from_str(mal).expect("data/mal.json");
        let ff = &m["FF"]; let g = |k: &str| ff[k].as_f64().unwrap_or_else(|| panic!("mal.json FF.{k}"));
        let (brow, bh, dack, bc, byc, bry) = (g("BROW"), g("BH"), g("DACK"), g("BC"), g("BYC"), g("BRY"));
        let s = |id: &str| r.s(id);
        let ms = |id: &str| r.m(id);
        // platserna i boet [dx, äggets botten]: fem i boet, tre bak, två fram
        let ibo = [[bc - 0.123, byc - 0.5 * bry], [bc - 0.041, byc - 0.38 * bry], [bc + 0.041, byc - 0.38 * bry], [bc + 0.123, byc - 0.5 * bry], [bc, byc - 1.27 * bry]];
        let sovp = [[bc - 0.095, byc - 0.42 * bry], [bc + 0.004, byc - 0.34 * bry], [bc + 0.102, byc - 0.42 * bry], [bc - 0.052, byc - 1.08 * bry], [bc + 0.059, byc - 1.08 * bry]];
        let rull = [s("07") + 0.6, s("07") + 1.75];
        let ta = [s("08") + 1.0, s("08") + 1.5];
        let ned = [s("09") + 2.0, s("09") + 2.5];
        let putt = [s("14") + 0.5, s("15") + 1.0];
        let lyft = [s("15") + 1.25, s("15") + 2.15];
        let (mb, mc) = (s("26b"), s("26c"));
        let (plock, lagg) = (mb + 1.35, [mc + 0.95, mc + 1.6]);
        let bitar = [2.0, 2.8, 3.6, 4.4].map(|o| mc + o);
        let atit = [mc + 1.8, mc + 5.1];
        // kläckningen: [sprickan, skalet av] per plats. 19: det burna, 20: nummer två, 21b: de andra i en våg från vänster
        let mut klack = [[0.; 2]; 5];
        klack[CS] = [s("19"), s("19") + 0.6]; klack[TVA] = [s("20"), s("20") + 0.4];
        let mut vag: Vec<usize> = (0..ANTAL).filter(|&q| q != CS && q != TVA).collect();
        vag.sort_by(|a, b| ibo[*a][0].total_cmp(&ibo[*b][0]));
        for (j, &q) in vag.iter().enumerate() { let h = s("21b") + 0.5 + j as f64 * 0.75; klack[q] = [h, h + 0.2]; }
        let mut pip = vec![s("19") + 0.9, s("20") + 0.6]; pip.extend(vag.iter().map(|&q| klack[q][1] + 0.25));
        let tal = [0.06, 0.57, 1.17, 1.88, 2.54].map(|o| ms("24a") + o);
        // promenaden: längs raden, runt och tillbaka till DV
        let mut pk = vec![[rad2(ANTAL - 1)[0] + 0.14, rad2(0)[1]]];
        pk.extend((0..ANTAL).rev().map(rad2));
        pk.extend([DV, [0.92, 0.44], [1.35, 0.5], [1.62, 0.43], [1.7, 0.3], [1.55, 0.21], [1.2, 0.205], [DV[0] + 0.03, DV[1] - 0.03], DV]);
        let bana = Kurva::ny(pk);
        let bl_ = bana.langd();
        let bant = [s("25") + 0.2, s("26") + 3.0];
        let narmast = |[x, z]: [f64; 2], s0: f64, s1: f64| { let (mut best, mut bd, mut q) = (s0, 9., s0);
            while q < s1 { let p = bana.at(k01(q / bl_)); let d = (p[0] - x).hypot(p[1] - z); if d < bd { bd = d; best = q; } q += 0.002; } best };
        let s0 = narmast(DV, 0., bl_ * 0.5);
        let bak_ = [0, 1, 2, 3, 4].map(|i| s0 - narmast(rad2(i), 0., s0));
        // lila dinons segment: [start, slut, från [x, z], till [x, z], typ]
        let dz = DINO.1;
        use Typ::*;
        let seg = vec![
            (s("05") - 0.3, s("05") + 0.12, [-0.86, dz], [-0.64, dz], Hopp), (s("05") + 0.2, s("05") + 0.62, [-0.64, dz], [DINO.0, dz], Hopp),
            (rull[0] + 0.3, rull[1], [DINO.0, dz], [XL - 0.21, dz], Ga),
            (rull[1] + 1.1, rull[1] + 1.6, [XL - 0.21, dz], [XL - 0.18, dz], Ga),   // ett litet steg fram mot ägget
            (s("08") + 0.15, ta[0] - 0.05, [XL - 0.18, dz], [XT, dz], Ga),
            (s("09") + 1.4, ned[0] - 0.05, [XT, dz], [XN, dz], Ga), (ned[1] + 0.2, ned[1] + 1.2, [XN, dz], [XST, dz], Ga),
            (s("13"), s("13") + 0.4, [XST, dz], [XST, dz], Hopp), (s("13") + 0.45, s("13") + 0.85, [XST, dz], [XST, dz], Hopp),
            (s("13") + 1.15, s("13") + 2.2, [XST, dz], [XN, 0.14], Ga), (s("13") + 2.2, putt[0] - 0.1, [XN, 0.14], [XP0, dz], Ga),   // bakom ägget, aldrig genom det
            (putt[0], putt[1], [XP0, dz], [XP1, 0.], Putt),
            (s("21b") + 3.0, s("21b") + 3.4, [XP1, 0.], [XP1, 0.], Hopp),   // ett hopp av glädje när alla har kläckts
            (s("21b") + 3.6, s("22") + 0.4, [XP1, 0.], DV, Ga),
            (bant[0], bant[1], DV, DV, Bana),
            (mb + 0.1, mb + 1.0, DV, FERN, Ga), (mb + 1.75, mb + 2.6, FERN, HALL, Ga),   // till ormbunken och tillbaka med bladet
            (mc, mc + 0.9, HALL, FRAM, Ga), (mc + 1.75, mc + 2.7, FRAM, DV, Ga),     // fram framför raden, lägger bladet, tillbaka
            (s("26d") + 0.9, s("26d") + 1.3, DV, DV, Hopp),
            (s("33") + 0.35, s("33") + 0.8, DV, DV, Hopp),
        ];
        let hoppland = seg.iter().filter(|q| q.4 == Hopp).map(|q| q.1).collect();
        let aggfyll = [s("04") - 0.65, s("04") - 0.05];
        let brofyll = [s("12") - 0.65, s("12") - 0.05];
        Tider { bro0: BL.0 - brow / 2., bro1: BL.0 + brow / 2., brow, bh, dack, bc, byc, bry, ibo, sovp, rull, ta, ned, putt, lyft, plock, lagg, bitar, atit,
            klack, vag, pip, tal, bana, bl_, bant, s0, bak_, seg, hoppland, aggfyll, brofyll, vy, r }
    }

    /// radens replik: början, slut
    pub fn ms(&self, id: &str) -> f64 { self.m(id) }
    pub fn me(&self, id: &str) -> f64 { self.m(id) + self.ln(id) }

    // ---- bron ----
    fn dack_px(x: f64) -> f64 { 753. - 415. * (PI * (x - 1.) / 1672.).sin().powf(0.7) }
    /// fötterna på bron: plankornas ovansida, 0,032 under bågens topp i mitten och 0 vid ändarna
    pub fn yta(&self, x: f64) -> f64 { let px = (x - self.bro0) / self.brow * 1673.; if px <= 1. || px >= 1673. { 0. } else { ((753. - Self::dack_px(px)) * self.bh / 751.).max(0.) * (1. - 0.032 / self.dack) } }

    pub fn z_putt(&self, x: f64) -> f64 { if x < XP0 { ZE - 0.01 } else if x < -0.2 { lerp(DINO.1, 0.18, mjuk((x - XP0) / (-0.2 - XP0))) } else if x < 0.7 { 0.18 } else { lerp(0.18, 0., mjuk((x - 0.7) / (XP1 - 0.7))) } }
    pub fn x_putt(&self, t: f64) -> f64 { lerp(XP0, XP1, ease((t - self.putt[0]) / (self.putt[1] - self.putt[0]))) }

    pub fn ut(&self, i: usize) -> f64 { self.s("22") + 0.05 + i as f64 * 0.22 }
    pub fn sov(&self, i: usize) -> f64 { self.s("28") + 0.05 + i as f64 * 0.3 }
    pub fn sovpl(&self, i: usize) -> [f64; 3] { [BO.0 + self.sovp[i][0], self.sovp[i][1], BO.1 + if i < 3 { 0.026 } else { 0.038 } + 0.0008 * i as f64] }
    pub fn bana_p(&self, s: f64) -> [f64; 2] { self.bana.at(k01(s / self.bl_)) }
    pub fn tang(&self, s: f64) -> [f64; 2] { self.bana.tangent_at(k01(s / self.bl_)) }
    pub fn s_l(&self, t: f64) -> f64 { self.s0 + (self.bl_ - self.s0) * ease((t - self.bant[0]) / (self.bant[1] - self.bant[0])) }
    pub fn s_j(&self, j: usize, t: f64) -> f64 { self.s_l(t) - self.bak_[j] }

    // ================= lila dinon =================
    /// [x, y över marken, z, gång]
    pub fn disa_plats(&self, t: f64) -> (f64, f64, f64, Option<Gang>) {
        if t < self.seg[0].0 { return (-0.86, 0., DINO.1, None); }
        let i = self.seg.iter().rposition(|q| q.0 <= t).unwrap();
        let (a, b, f, g, typ) = self.seg[i];
        let u = k01((t - a) / (b - a));
        if t > b { return (g[0], 0., g[1], None); }
        match typ {
            Typ::Hopp => (lerp(f[0], g[0], u), 0.05 * (PI * u).sin(), lerp(f[1], g[1], u), None),
            Typ::Putt => { let x = self.x_putt(t); (x, 0., self.z_putt(x), Some(Gang { k: bump(a, b, t, 0.3), rikt: 1., fas: (x - XP0) / 0.15 })) }
            Typ::Bana => { let s = self.s_l(t); let (p, q) = (self.bana_p(s), self.bana_p(s + 0.01)); let d = (q[0] - p[0]).hypot(q[1] - p[1]); let d = if d == 0. { 1. } else { d };
                (p[0], 0., p[1], Some(Gang { k: bump(a, b, t, 0.35), rikt: (q[0] - p[0]) / d, fas: s / 0.17 })) }
            Typ::Ga => { let e = ease(u); let d = (g[0] - f[0]).hypot(g[1] - f[1]);
                (lerp(f[0], g[0], e), 0., lerp(f[1], g[1], e), Some(Gang { k: bump(a, b, t, 0.18), rikt: if (g[0] - f[0]).abs() > 0.02 { (g[0] - f[0]).signum() } else { 0. }, fas: d * e / 0.17 })) }
        }
    }

    // ================= ägget vi bär =================
    /// [x, mitten över marken, z, vinkel, skala]
    pub fn burna(&self, t: f64) -> Option<[f64; 5]> {
        let w = |a: f64, b: f64, amp: f64| amp * (2. * PI * 2.2 * (t - a)).sin() * bump(a, b, t, 0.15);
        let s = |id: &str| self.s(id);
        let (rull, ta, ned, putt, lyft) = (self.rull, self.ta, self.ned, self.putt, self.lyft);
        if t < rull[0] { let th = w(s("07"), s("07") + 0.6, 0.17); return Some([XE0 - EB * th.sin(), EB * th.cos(), ZE, th, 1.]); }   // gungar runt botten
        if t < rull[1] { let ss = RULLS * mjuk((t - rull[0]) / (rull[1] - rull[0])); let th = -ss / RULLR; return Some([XE0 + ss, stod(th) + 0.005, ZE, th, 1.]); }   // + 5 mm: äggbilden är inte en exakt ellips
        if t < ta[0] { return Some([XL, stod(-1.5 * PI), ZE, -1.5 * PI, 1.]); }
        let (hx, hy, hz, _) = self.disa_plats(t);
        if t < ta[1] { let u = mjuk((t - ta[0]) / (ta[1] - ta[0])); return Some([lerp(XL, hx, u), lerp(stod(-1.5 * PI), hy + 0.1, u), lerp(ZE, hz + 0.012, u), lerp(-1.5 * PI, -2. * PI, u), 1.]); }
        if t < ned[0] { return Some([hx, hy + 0.1, hz + 0.012, -2. * PI, 1.]); }
        if t < ned[1] { let u = mjuk((t - ned[0]) / (ned[1] - ned[0])); return Some([XN, lerp(0.1, EB, u), lerp(hz + 0.012, ZE, u), 0., 1.]); }
        if t < putt[0] { return Some([XN, EB, ZE, 0., 1.]); }
        if t < putt[1] + 0.2 { let xd = self.x_putt(t.min(putt[1])); let x = xd + GRIPP; let z = self.z_putt(xd) + 0.01; let th = -(x - XN) / ((EA + EB) / 2.);
            return Some([x, if z < 0.2 { self.yta(x) } else { 0. } + stod(th) + 0.005, z, th, 1.]); }
        let x1 = XP1 + GRIPP; let th1 = -(x1 - XN) / ((EA + EB) / 2.); let th2 = (th1 / (2. * PI) + 0.5).floor() * 2. * PI;   // Math.round
        let [sx, sy] = self.ibo[CS]; let mal = [BO.0 + sx, sy + BAH / 2., zs(CS)];
        if t < lyft[0] { return Some([x1, stod(th1), 0.01, th1, 1.]); }
        if t < lyft[1] { let u = (t - lyft[0]) / (lyft[1] - lyft[0]); let e = mjuk(u);
            return Some([lerp(x1, mal[0], e), lerp(stod(th1), mal[1], e) + 0.1 * (PI * (u * 1.15).min(1.)).sin(), lerp(0.01, mal[2], mjuk((u - 0.3) / 0.35)), lerp(th1, th2, mjuk(u * 1.6)), lerp(1., AK, e)]); }
        None   // i boet: som de andra äggen
    }

    // ================= äggen i boet, kläckningen och de små =================
    /// äggets vinkel runt sin botten i boet: det burna vickar (17), knacket (18), alla vickar (21)
    pub fn vick(&self, s: usize, t: f64) -> f64 {
        let w = |a: f64, b: f64, amp: f64, hz: f64| amp * (2. * PI * hz * (t - a)).sin() * bump(a, b, t, 0.15);
        let k = self.klack;
        if s == CS { let (s17, s18) = (self.s("17"), self.s("18"));
            return w(s17 + 0.1, s17 + 0.8, 0.16, 2.2) + w(s17 + 1.35, s17 + 2.0, 0.14, 2.2) + w(s18 + 0.2, s18 + 0.55, 0.08, 3.) + w(k[CS][0], k[CS][0] + 0.4, 0.06, 3.); }
        let s21 = self.s("21");
        w(s21 + 0.1, s21 + 2.9, if s % 2 == 1 { 0.1 } else { -0.1 }, 1.8) + w(k[s][0], k[s][0] + 0.25, 0.05, 3.)
    }
    pub fn bo_agg(&self, s: usize, t: f64) -> BoAgg {
        let [dx, dy] = self.ibo[s]; let (x, z, [k0, k1]) = (BO.0 + dx, zs(s), self.klack[s]);
        let mut ut = BoAgg { egg: Del::default(), sprucket: t >= k0, botten: Del::default(), topp: Del::default(), inne: None };
        ut.egg.syns = t < k1 && (s != CS || t >= self.lyft[1]); ut.botten.syns = t >= k1; ut.topp.syns = t >= k1;
        if ut.egg.syns { let th = self.vick(s, t); ut.egg = Del { syns: true, p: [x - AK * EB * th.sin(), Y0 + dy + AK * EB * th.cos(), z], rz: th, k: AK }; }
        if t < k1 { return ut; }
        // skalen sjunker ner i halmen när den lilla har hoppat ur, bakom boets främre kant
        let sjunk = (0.13f64).min(dy - 0.012) * mjuk((t - self.ut(FARGI[s]) - 0.4) / 0.8);   // aldrig under marken
        ut.botten = Del { syns: true, p: [x, Y0 + dy + AK * EB - sjunk, z + 0.0008], rz: 0., k: AK };
        let (u, rest) = ((t - k1) / 0.3, mjuk((t - k1) / 0.3));
        // skalets överdel: upp och snett, sedan ner bakom
        let (utk, ner) = (k01(u), mjuk((t - k1 - 0.3) / 0.35));
        let sg = if s % 2 == 1 { 1. } else { -1. };
        ut.topp = Del { syns: true, p: [x + 0.02 * sg * utk, Y0 + dy + AK * EB + 0.045 * (PI / 2. * utk).sin() - 0.06 * ner - sjunk, z - 0.0014], rz: -sg * (0.5 * utk + 0.7 * ner), k: AK };
        ut.inne = Some(Inne { x, y: dy + 0.028 - 0.05 * (1. - rest), z: z - 0.0007, stracka: bump(k1 + 0.1, k1 + 0.7, t, 0.2) });
        ut
    }

    // ================= de små =================
    /// den lilla dinon i vid t, eller None
    pub fn lilla(&self, i: usize, t: f64, inne: Option<Inne>) -> Option<Liten> {
        let s = slot_av(i); let [rx, rz] = rad2(i); let oga = if blinkar(i, t) { Oga::Blund } else { Oga::Oppen }; let ut = self.ut(i);
                let d = Liten::default();
        if t < ut { return inne.map(|n| Liten { x: n.x, y: n.y, z: n.z, oga, str: n.stracka, inne: true, ..d }); }
        // ut ur boet: upp, över kanten och fram till sin plats i raden
        if t < ut + 0.6 { let u = (t - ut) / 0.6; let y0 = self.ibo[s][1] + 0.028;
            return Some(Liten { x: lerp(BO.0 + self.ibo[s][0], rx, mjuk(u)), y: lerp(y0, 0., u) + 0.6 * u * (1. - u), z: lerp(zs(s), rz, mjuk((u - 0.2) / 0.8)), hopp: true, ..d }); }
        // räkningen: ett litet skutt på sitt ord
        let ord = self.tal[i];
        let hopp = 0.035 * (PI * (t - ord + 0.12) / 0.42).sin().max(0.) * if t > ord - 0.12 && t < ord + 0.3 { 1. } else { 0. };
        let j = i;
        let bant = self.bant;
        if t < bant[0] { let w = mjuk((t - ut - 1.2) / 0.6) * (1. - mjuk((t - bant[0] + 0.7) / 0.45)) * (1. - bump(ord - 0.5, ord + 0.45, t, 0.25));   // reser sig på sitt ord och före ledet
            return Some(vila(Liten { x: rx, y: hopp, z: rz, oga: if hopp > 0.005 { Oga::Glad } else { oga }, hopp: hopp > 0.004, ..d }, i, t, w)); }
        // i ledet: små lugna hopp, ett per LUCKA; vänder sig i svängarna
        if t < bant[1] { let sn = self.s_j(j, t); let q = self.bana_p(sn);
            return Some(Liten { x: q[0], y: 0.02 * (PI * (sn - self.s0 + self.bak_[j]) / LUCKA).sin().abs(), z: q[1], oga, gar: true, hoger: self.tang(sn)[0] > 0., ..d }); }
        // tillbaka på sin plats i raden, gäspar i rad 27
        let sv = self.sov(i); let p1 = self.bana_p(self.s_j(j, bant[1]));
        if t < bant[1] + 0.4 { let u = (t - bant[1]) / 0.4; return Some(Liten { x: lerp(p1[0], rx, mjuk(u)), y: 0.03 * (PI * u).sin(), z: lerp(p1[1], rz, mjuk(u)), hopp: true, ..d }); }
        if t < sv {
            let s27 = self.s("27"); let jf = j as f64; let fi = i as f64;
            let gap = t > s27 + 0.1 + 0.2 * jf && t < s27 + 1.0 + 0.2 * jf;
            let (a, dd) = (self.s("26a") + 0.15 + 0.25 * fi, self.s("26d") + 0.1 + 0.12 * fi);
            let w = mjuk((t - bant[1] - 0.7) / 0.6) * (1. - mjuk((t - self.s("26a") + 0.2) / 0.35)) + mjuk((t - self.s("26d") - 1.0) / 0.6) * (1. - mjuk((t - sv + 0.45) / 0.3));
            let mut o = Liten { x: rx, y: 0., z: rz, oga, mun: Mun::Le, ..d };
            if t > a && t < a + 0.6 { o.mun = Mun::O; o.oga = Oga::Stor; }   // piper och gapar: hungriga (rad 26a)
            // de tassar fram till bladet, pickar i det i egen takt, svansen viftar, och tassar tillbaka efteråt
            let atit = self.atit;
            let fram = mjuk((t - atit[0] + 0.35) / 0.5) * (1. - mjuk((t - atit[1] - 0.05) / 0.5));
            if fram > 0.001 {
                let tx = lerp(rx, BLADP[0] + (rx - BLADP[0]) * 0.92, fram); let tz = lerp(rz, BLADP[1] - 0.035 + 0.3 * (rz - BO.1 - 0.26), fram);
                let gar = (t > atit[0] - 0.35 && t < atit[0] + 0.15) || (t > atit[1] + 0.05 && t < atit[1] + 0.55);
                o.x = tx; o.z = tz; o.gar = gar; o.svans = Some(1.8);
                if t > atit[0] + 0.1 && t < atit[1] { let f = (t - atit[0]) * (1.25 + 0.12 * fi) + fi * 0.29; let ph = f % 1.;   // ett napp per varv, var och en i sin takt
                    let ner = if ph < 0.35 { mjuk(ph / 0.35) } else if ph < 0.5 { 1. } else { 1. - mjuk((ph - 0.5) / 0.3) }; let slut = 1. - mjuk((t - atit[1] + 0.3) / 0.3);
                    o.ned = 62. * ner * slut; o.hg = (if ph < 0.5 { -4. } else { 3. * (2. * PI * 4. * t).sin() }) * slut;
                    o.mun = if ph > 0.3 && ph < 0.45 { Mun::O } else if ph > 0.5 && (2. * PI * 4.5 * t + fi).sin() > 0. { Mun::O } else { Mun::Le };
                    o.oga = if ph > 0.5 { Oga::Glad } else { oga };
                    o.y = if ph > 0.55 && ph < 0.8 { 0.008 * (PI * (ph - 0.55) / 0.25).sin() } else { 0. }; } }
            if t > dd && t < dd + 0.4 { let y = 0.035 * (PI * (t - dd) / 0.4).sin(); o.y = y; o.oga = Oga::Glad; o.hopp = y > 0.004; }   // mätta: ett skutt
            let mut o = vila(o, i, t, w);
            if gap { o.oga = Oga::Blund; o.mun = Mun::Gap; }
            return Some(o);
        }
        // in i boet: en hög båge över kanten, sedan sovbilden
        let [cx, cy, cz] = self.sovpl(i);
        if t < sv + 0.6 { let u = (t - sv) / 0.6; return Some(Liten { x: lerp(rx, cx, mjuk(u)), y: lerp(0., cy, u) + 0.45 * u * (1. - u), z: lerp(rz, cz, mjuk(u / 0.8)), hopp: true, ..d }); }
        if t < sv + 0.8 { return Some(Liten { x: cx, y: cy, z: cz, oga: Oga::Blund, ligg: mjuk((t - sv - 0.6) / 0.2), ..d }); }
        Some(Liten { x: cx, y: cy, z: cz, sover: true, ..d })
    }
}

/// När de står i raden har var och en sitt sätt: turkos nosar i marken, gul sitter och tittar runt, rosa ligger, orange nosar och tittar upp, blå sitter
fn vila_i(i: usize, t: f64) -> (f64, f64, f64) {   // ligg, ned, hg
    match i % 5 {
        0 => (0., 42. * (0.5 - 0.5 * (2. * PI * 0.32 * t).cos()), 3. * (2. * PI * 0.9 * t).sin()),
        1 => (0.45, 0., 9. * (2. * PI * 0.22 * t).sin()),
        2 => (1., 6. + 6. * (2. * PI * 0.25 * t).sin(), 2. * (2. * PI * 0.3 * t).sin()),
        3 => (0., 38. * (2. * PI * 0.27 * t + 1.5).sin().max(0.), -8. * (-(2. * PI * 0.27 * t + 1.5).sin()).max(0.)),
        _ => (0.4, 0., -6. + 5. * (2. * PI * 0.18 * t + 2.).sin()),
    }
}
fn vila(o: Liten, i: usize, t: f64, w: f64) -> Liten {
    if w < 0.001 { return o; }
    let (l, n, h) = vila_i(i, t);
    Liten { ligg: o.ligg.max(w * l), ned: o.ned + w * n, hg: o.hg + w * h, ..o }
}
pub fn blinkar(i: usize, t: f64) -> bool { (t * 0.37 + i as f64 * 0.61) % 3.1 < 0.13 }
