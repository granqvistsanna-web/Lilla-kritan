//! 099:s tider och vägar, rad för rad efter scener/boken/boken.js (samma namn) och v2 (manus-v2-forslag.md, bara i fframes): ägget vi bär (burna), äggen i boet (vick, bo_agg),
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
/// v5 (Sanna 0:23, "more anticipation of lila dino showing up … rustle in bushes"): ormbunksbusken bakom stenarna till vänster (dalens växt 11),
/// där lila dinon gömmer sig (GOMD), kikar fram (KIK) och skuttar ut mot ägget i 05
pub const BUSKE: [f64; 2] = [-0.9, -0.5];
pub const GOMD: [f64; 2] = [-0.93, -0.56];
pub const KIK: [f64; 2] = [-0.8, -0.53];
/// skutten ut ur busken: bakom de två stenarna (växt 16 och 17, z −0,36 och −0,31) och fram på deras högra sida, aldrig genom dem
pub const UT: [[f64; 2]; 3] = [[-0.58, -0.5], [-0.26, -0.48], [-0.4, -0.1]];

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
/// v2: lila dinon 15 % större (Sanna 2026-12-18: "make lila dino a bit larger"); hennes mått i tider och video skalas med STOR
pub const STOR: f64 = 1.15;
/// v2: när mammas fot landar i 26g, s in i raden (den saktar in före)
/// v3-fix (Sanna 3:53, "improve entrance"): bilden står först tom med de små som tittar upp, foten börjar FOT_START s in, långt ovanför bild, och landar FOT_LAND s in
pub const FOT_LAND: f64 = 1.7;
pub const FOT_START: f64 = 0.6;
pub const GRIPP: f64 = 0.17 * STOR;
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
/// v2: hur länge en liten kryper in i boet, och huvudets vridning när de vänder bort det från stenen
pub const KRYP: f64 = 0.85;
pub const BORT: f64 = -14.;
/// v2: putten stannar när ägget står mitt på bron (14b), lila dinon står då i XM
pub const XM: f64 = BL.0 - GRIPP;
/// v2: hon står vid ägget och lyssnar (18)
pub const XO: f64 = 0.95;
/// v2: stenen ligger på gräset framför, hon hämtar den och visar den för de små (26b)
pub const STEN: [f64; 2] = [0.8, 0.52];
pub const STEN_V: [f64; 2] = [0.76, 0.44];
pub const VISA: [f64; 2] = [0.76, 0.3];
/// v2: hon provar bron med en fot (13)
pub const XPROV: f64 = -0.09;
pub const BLADM: f64 = 0.46 / BLADH;
/// v3: när rorelser::sats_hopp (10c) och stracka_skutta (26d) börjar, s efter repliken
pub const SATS: f64 = 0.6;
pub const STRACK: f64 = 0.1;

#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Typ { Hopp, Ga, Putt, Bana, Glid }   // Glid: flyttas utan höjd och utan steg, när riggen själv hoppar (rorelser::sats_hopp)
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
    /// v2: putten stannar [från, till] (14b); stenen: plockas upp [från, till], släpps [från, landar]
    pub paus: [f64; 2], pub sten_upp: [f64; 2], pub sten_ner: [f64; 2],
    pub klack: [[f64; 2]; 5], pub vag: Vec<usize>, pub pip: Vec<f64>, pub tal: [f64; 5],
    /// "boet" i rad 30, från radens början
    pub bo30: f64,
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
        let ta = [s("07b") + 0.45, s("07b") + 0.95];   // v2: hon tar upp ägget och kramar det i 07b
        let ned = [s("09") + 2.0, s("09") + 2.5];
        let putt = [s("14") + 0.5, s("15") + 1.0];
        let lyft = [s("15") + 1.25, s("15") + 2.15];
        let paus = [s("14b"), s("14b") + 1.3];
        // v2 maten: stenen (26b), mamma plockar bladet i palmen och lägger det framför de små (26i), de äter (26j)
        let sten_upp = [s("26b") + 0.95, s("26b") + 1.4];
        let sten_ner = [ms("26b") + r.ln("26b") + 0.3, ms("26b") + r.ln("26b") + 0.75];
        let (mi, mj) = (s("26i"), s("26j"));
        let (plock, lagg) = (mi + 1.9, [mi + 4.4, mi + 5.0]);
        let bitar = [0.8, 1.6, 2.4, 3.2].map(|o| mj + o);
        let atit = [mj + 0.3, mj + 4.3];
        // kläckningen: [sprickan, skalet av] per plats. 19: det burna, 20: nummer två, 21b: de andra i en våg från vänster
        let mut klack = [[0.; 2]; 5];
        klack[CS] = [s("18b") + 0.2, s("19") + 0.4];   // v2: sprickan i 18b, hålet och ögat, skalet av i 19
        klack[TVA] = [s("20"), s("20") + 0.4];   // v3-fix (Sanna 1:40): stod i kommentaren ovan, så den gula ungen syntes i boet från början
        let mut vag: Vec<usize> = (0..ANTAL).filter(|&q| q != CS && q != TVA).collect();
        vag.sort_by(|a, b| ibo[*a][0].total_cmp(&ibo[*b][0]));
        for (j, &q) in vag.iter().enumerate() { let h = s("21b") + 0.5 + j as f64 * 0.75; klack[q] = [h, h + 0.2]; }
        let mut pip = vec![s("19") + 0.9, s("20") + 0.6]; pip.extend(vag.iter().map(|&q| klack[q][1] + 0.25));
        let ordtid = &rj["ORDTID"];   // bara på andra språk (rader-v2.mjs --sprak)
        let bo30 = ordtid["bo"].as_f64().map_or(1.3, |b| 0.3 + b);
        let tal = std::array::from_fn(|i| ordtid["tal"][i].as_f64().unwrap_or([0.06, 0.57, 1.17, 1.88, 2.54][i])).map(|o: f64| ms("24a") + o);
        // promenaden: längs raden, runt och tillbaka till DV
        let mut pk = vec![[rad2(ANTAL - 1)[0] + 0.14, rad2(0)[1]]];
        pk.extend((0..ANTAL).rev().map(rad2));
        pk.extend([DV, [0.92, 0.44], [1.35, 0.5], [1.62, 0.43], [1.7, 0.3], [1.55, 0.21], [1.2, 0.205], [DV[0] + 0.03, DV[1] - 0.03], DV]);
        let bana = Kurva::ny(pk);
        let bl_ = bana.langd();
        let bant = [s("25") + 0.2, s("25b") + 0.1];
        let narmast = |[x, z]: [f64; 2], s0: f64, s1: f64| { let (mut best, mut bd, mut q) = (s0, 9., s0);
            while q < s1 { let p = bana.at(k01(q / bl_)); let d = (p[0] - x).hypot(p[1] - z); if d < bd { bd = d; best = q; } q += 0.002; } best };
        let s0 = narmast(DV, 0., bl_ * 0.5);
        let bak_ = [0, 1, 2, 3, 4].map(|i| s0 - narmast(rad2(i), 0., s0));
        // lila dinons segment: [start, slut, från [x, z], till [x, z], typ]
        let dz = DINO.1;
        let (me10c, me26d) = (ms("10c") + r.ln("10c"), ms("26d") + r.ln("26d"));
        use Typ::*;
        // v5: hon kikar fram ur busken i pausen efter "Vem kommer?" (05a) och skuttar ut till ägget i tre skutt (05)
        let (kik, s5) = (ms("05a") + r.ln("05a") + 0.9, s("05"));
        let seg = vec![
            (kik, kik + 0.55, GOMD, KIK, Glid),
            (s5, s5 + 0.42, KIK, UT[0], Hopp), (s5 + 0.48, s5 + 0.9, UT[0], UT[1], Hopp), (s5 + 0.96, s5 + 1.38, UT[1], UT[2], Hopp), (s5 + 1.44, s5 + 1.86, UT[2], [DINO.0, dz], Hopp),
            // 05b: hon hoppar till på stället (rorelser::hoppa_till i lila.rs), ingen väg
            (rull[0] + 0.3, rull[1], [DINO.0, dz], [XL - 0.21, dz], Ga),
            (rull[1] + 0.45, rull[1] + 0.85, [XL - 0.21, dz], [XL - 0.18, dz], Ga),   // v2: hon skyndar fram och fångar ägget vid kanten
            (s("07b") + 0.05, ta[0] - 0.05, [XL - 0.18, dz], [XT, dz], Ga),
            (s("09") + 1.4, ned[0] - 0.05, [XT, dz], [XN, dz], Ga), (ned[1] + 0.2, ned[1] + 1.2, [XN, dz], [XST, dz], Ga),
            // v3 (10c): ett litet skutt bakåt, sats, och ett hopp fram som landar vid kanten igen (inte långt)
            // hoppet fram görs av rorelser::sats_hopp (start me10c + SATS, i luften SATS_T0 till SATS_T0 + 0,75 s in); vägen glider bara i sidled under tiden
            (me10c + 0.15, me10c + 0.5, [XST, dz], [XST - 0.07, dz], Hopp), (me10c + SATS + crate::rorelser::SATS_T0, me10c + SATS + crate::rorelser::SATS_T0 + 0.75, [XST - 0.07, dz], [XST, dz], Glid),
            (s("13"), s("13") + 0.4, [XST, dz], [XST, dz], Hopp), (s("13") + 0.45, s("13") + 0.85, [XST, dz], [XST, dz], Hopp),
            (s("13") + 1.0, s("13") + 1.45, [XST, dz], [XPROV, dz], Ga),   // v2: fram till bron, provar den med foten
            (s("13") + 3.0, s("13") + 3.9, [XPROV, dz], [XN, 0.14], Ga), (s("13") + 3.9, putt[0] - 0.1, [XN, 0.14], [XP0, dz], Ga),   // bakom ägget, aldrig genom det
            (putt[0], paus[0], [XP0, dz], [XM, 0.18], Putt), (paus[1], putt[1], [XM, 0.18], [XP1, 0.], Putt),
            (s("18") + 0.5, s("18") + 1.2, [XP1, 0.], [XO, 0.02], Ga),   // v2: fram till ägget, örat mot det
            (s("19") + 1.0, s("19") + 1.4, [XO, 0.02], [XP1, 0.], Hopp),   // och studsar bakåt när ungen piper
            (s("21b") + 3.0, s("21b") + 3.4, [XP1, 0.], [XP1, 0.], Hopp),   // ett hopp av glädje när alla har kläckts
            (s("21b") + 3.6, s("22") + 0.4, [XP1, 0.], DV, Ga),
            (bant[0], bant[1], DV, DV, Bana),
            (s("26b") + 0.1, s("26b") + 0.9, DV, STEN_V, Ga), (s("26b") + 1.5, s("26b") + 2.2, STEN_V, VISA, Ga),   // hämtar stenen och visar den
            (sten_ner[1] + 0.15, sten_ner[1] + 0.75, VISA, DV, Ga),
            // 26d: skutten mot bladen görs av rorelser::stracka_skutta i lila.rs
            (s("26k") + 1.05, s("26k") + 1.45, DV, DV, Hopp),   // mamma puffar henne
            (s("33") + 0.35, s("33") + 0.8, DV, DV, Hopp),
        ];
        let mut hoppland: Vec<f64> = seg.iter().filter(|q| (q.4 == Hopp || q.4 == Glid) && q.0 != kik).map(|q| q.1).collect();   // kikandet (v5) är tyst
        hoppland.extend([1.0, 1.7].map(|o| me26d + STRACK + o + 0.42));   // stracka_skutta landar
        let aggfyll = [s("04") - 0.65, s("04") - 0.05];
        let brofyll = [s("12") - 0.65, s("12") - 0.05];
        Tider { bro0: BL.0 - brow / 2., bro1: BL.0 + brow / 2., brow, bh, dack, bc, byc, bry, ibo, sovp, rull, ta, ned, putt, lyft, plock, lagg, bitar, atit, paus, sten_upp, sten_ner,
            klack, vag, pip, tal, bo30, bana, bl_, bant, s0, bak_, seg, hoppland, aggfyll, brofyll, vy, r }
    }

    /// v2 (Sanna: "more anticipation on mama dino arriving"): mammas steg [tid, styrka 0–1], från ett tyst steg långt bort i 26e
    /// till foten som landar i 26g. Samma tider som stegljuden i rader-v2.mjs; ringarna, skakningen och växterna följer dem.
    pub fn mammas_steg(&self) -> [(f64, f64); 5] {
        let (e, f, g) = (self.s("26e"), self.s("26f"), self.s("26g"));
        [(f - 0.7, 0.15), (f + 0.3, 0.35), (f + 1.2, 0.55), (self.me("26f") + 1.4, 0.75), (g + FOT_LAND, 1.)].map(|(t, k)| (t.max(e), k))
    }
    /// hur mycket marken darrar vid t (0–1): en kort, mjuk stöt efter varje steg
    pub fn darr(&self, t: f64) -> f64 {
        self.mammas_steg().iter().map(|&(t0, k)| { let u = t - t0; if u < 0. || u > 0.6 { 0. } else { k * (-u * 7.).exp() * (2. * PI * 9. * u).sin() } }).sum()
    }

    /// v5: busken prasslar (05a): två gånger, den andra starkare, precis före och medan hon kikar fram. Vinkel i radianer.
    pub fn prassel(&self, t: f64) -> f64 {
        let e = self.me("05a");
        [(self.s("05a") + 0.15, 0.7, 0.08), (e + 0.35, 0.9, 0.14), (self.s("05") - 0.1, 0.5, 0.09)].iter()
            .map(|&(a, d, amp)| amp * bump(a, a + d, t, 0.15) * (2. * PI * 7.5 * (t - a)).sin()).sum()
    }

    /// radens replik: början, slut
    pub fn ms(&self, id: &str) -> f64 { self.m(id) }
    pub fn me(&self, id: &str) -> f64 { self.m(id) + self.ln(id) }

    // ---- bron ----
    fn dack_px(x: f64) -> f64 { 753. - 415. * (PI * (x - 1.) / 1672.).sin().powf(0.7) }
    /// fötterna på bron: plankornas ovansida, 0,032 under bågens topp i mitten och 0 vid ändarna
    pub fn yta(&self, x: f64) -> f64 { let px = (x - self.bro0) / self.brow * 1673.; if px <= 1. || px >= 1673. { 0. } else { ((753. - Self::dack_px(px)) * self.bh / 751.).max(0.) * (1. - 0.032 / self.dack) } }

    pub fn z_putt(&self, x: f64) -> f64 { if x < XP0 { ZE - 0.01 } else if x < -0.2 { lerp(DINO.1, 0.18, mjuk((x - XP0) / (-0.2 - XP0))) } else if x < 0.7 { 0.18 } else { lerp(0.18, 0., mjuk((x - 0.7) / (XP1 - 0.7))) } }
    /// v2: till mitten av bron, stannar (14b), sedan resten
    pub fn x_putt(&self, t: f64) -> f64 { let (p, q) = (self.putt, self.paus);
        if t < q[0] { lerp(XP0, XM, ease((t - p[0]) / (q[0] - p[0]))) } else if t < q[1] { XM } else { lerp(XM, XP1, ease((t - q[1]) / (p[1] - q[1]))) } }

    pub fn ut(&self, i: usize) -> f64 { self.s("22") + 0.05 + i as f64 * 0.22 }
    pub fn sov(&self, i: usize) -> f64 { self.s("28") + 1.2 + i as f64 * 0.35 }   // v2: efter att mamma lagt sig
    pub fn sovpl(&self, i: usize) -> [f64; 3] { [BO.0 + self.sovp[i][0], self.sovp[i][1], BO.1 + if i < 3 { 0.026 } else { 0.038 } + 0.0008 * i as f64] }
    pub fn bana_p(&self, s: f64) -> [f64; 2] { self.bana.at(k01(s / self.bl_)) }
    pub fn tang(&self, s: f64) -> [f64; 2] { self.bana.tangent_at(k01(s / self.bl_)) }
    pub fn s_l(&self, t: f64) -> f64 { self.s0 + (self.bl_ - self.s0) * ease((t - self.bant[0]) / (self.bant[1] - self.bant[0])) }
    pub fn s_j(&self, j: usize, t: f64) -> f64 { self.s_l(t) - self.bak_[j] }

    // ================= lila dinon =================
    /// [x, y över marken, z, gång]
    pub fn disa_plats(&self, t: f64) -> (f64, f64, f64, Option<Gang>) {
        if t < self.seg[0].0 { return (GOMD[0], 0., GOMD[1], None); }
        let i = self.seg.iter().rposition(|q| q.0 <= t).unwrap();
        let (a, b, f, g, typ) = self.seg[i];
        let u = k01((t - a) / (b - a));
        if t > b { return (g[0], 0., g[1], None); }
        match typ {
            Typ::Hopp => (lerp(f[0], g[0], u), 0.05 * (PI * u).sin(), lerp(f[1], g[1], u), None),
            Typ::Glid => { let e = mjuk(u); (lerp(f[0], g[0], e), 0., lerp(f[1], g[1], e), None) }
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
        if t < ta[0] { let th = -1.5 * PI + w(rull[1], rull[1] + 0.95, 0.15);   // v2: vickar vid kanten tills hon fångar det
            return Some([XL, stod(th), ZE, th, 1.]); }
        let (hx, hy, hz, _) = self.disa_plats(t);
        if t < ta[1] { let u = mjuk((t - ta[0]) / (ta[1] - ta[0])); return Some([lerp(XL, hx, u), lerp(stod(-1.5 * PI), hy + 0.1 * STOR, u), lerp(ZE, hz + 0.012, u), lerp(-1.5 * PI, -2. * PI, u), 1.]); }
        if t < ned[0] { return Some([hx, hy + 0.1 * STOR, hz + 0.012, -2. * PI, 1.]); }
        if t < ned[1] { let u = mjuk((t - ned[0]) / (ned[1] - ned[0])); return Some([XN, lerp(0.1 * STOR, EB, u), lerp(hz + 0.012, ZE, u), 0., 1.]); }
        if t < putt[0] { return Some([XN, EB, ZE, 0., 1.]); }
        if t < putt[1] + 0.2 { let xd = self.x_putt(t.min(putt[1])); let x = xd + GRIPP; let q = self.paus;
            // v2 (14b): mitt på bron vickar ägget och glider mot kanten, hon fångar det. v5 (Sanna 1:54, "the falling down looks odd, remove it"):
            // det glider bara lite och stannar på bron (z under 0,2), förr föll det ner genom bron till marken
            let ut = 0.008 * mjuk((t - q[0] - 0.1) / 0.5) * (1. - mjuk((t - q[0] - 0.85) / 0.3));
            let z = self.z_putt(xd) + 0.01 + ut; let th = -(x - XN) / ((EA + EB) / 2.) + 0.2 * (2. * PI * 2.4 * (t - q[0])).sin() * bump(q[0] + 0.1, q[0] + 1.05, t, 0.15);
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
            let fi = i as f64;
            let (sb, sc, sa, sbb, sf, sg, si) = (self.s("25b"), self.s("25c"), self.s("26a"), self.s("26b"), self.s("26f"), self.s("26g"), self.s("26i"));
            // v2: grundplatsen i raden. De trycker sig mot lila dinon (25b–26a) och skuttar mot mamma (26i)
            let tryck = mjuk((t - sb - 0.5) / 0.5) * (1. - mjuk((t - sa - 0.1) / 0.5));
            let mot = mjuk((t - si - 0.35 - 0.08 * fi) / 0.45);
            let bx = rx - (0.06 + if i == 0 { 0.012 } else { 0. }) * tryck + 0.05 * mot;
            let skutt = |a: f64, h: f64| h * (PI * k01((t - a) / 0.4)).sin();
            // v2 (Sanna: "better animation"): tyngd i skutten, sträcker sig i luften och trycks ihop lite när de landar
            let tyngd = |a: f64| { let u = (t - a) / 0.4; if u > 0. && u < 1. { 0.25 * (PI * u).sin() } else if u >= 1. && u < 1.4 { -0.35 * (PI * (u - 1.) / 0.4).sin() } else { 0. } };
            let mut o = Liten { x: bx, y: 0., z: rz, oga, mun: Mun::Le, ..d };
            o.y = skutt(sb + 0.5 + 0.05 * fi, 0.02) + skutt(si + 0.35 + 0.08 * fi, 0.03);
            o.str += tyngd(sb + 0.5 + 0.05 * fi) + tyngd(si + 0.35 + 0.08 * fi);
            // vila: var och en på sitt sätt, men inte när något händer
            let mut w = mjuk((t - bant[1] - 0.7) / 0.6) * (1. - mjuk((t - sb - 0.2) / 0.3))
                + mjuk((t - sa - 2.6) / 0.6) * (1. - mjuk((t - sf - 0.2) / 0.3))
                + mjuk((t - self.atit[1] - 0.6) / 0.6) * (1. - mjuk((t - sv + 0.45) / 0.3));
            // 25b: de piper "mamma" åt lila dinon
            if i < 3 { let a = sb + 0.7 + 0.25 * fi; if t > a && t < a + 0.3 { o.mun = Mun::O; o.oga = Oga::Glad; } }
            if t > sb + 0.6 && t < sc + 0.1 { o.str = 0.3 * tryck; }
            // 25c: den turkosa blir klappad
            if i == 0 && t > sc + 0.2 && t < sc + 1.7 { o.oga = Oga::Glad; o.hg = 4. * (2. * PI * 1.2 * (t - sc)).sin(); }
            // 26a (v3-fix, Sanna 3:13): hungriga. Magen kurrar: de tittar ner på magen och den darrar; sedan gapar de stort mot lila dinon
            // med huvudet upp och ett litet skutt, tre gånger var, i en våg som fågelungar
            let kurr = bump(sa + 0.15, sa + 0.85, t, 0.15);
            o.ned += 14. * kurr; o.str += 0.05 * kurr * (2. * PI * 9. * (t - sa)).sin();
            for j in 0..3 { let a = sa + 0.9 + 0.48 * j as f64 + 0.09 * fi;
                if t > a && t < a + 0.32 { o.mun = Mun::Gap; o.oga = Oga::Glad; }
                let g = bump(a - 0.05, a + 0.37, t, 0.08); o.hg += -9. * g; o.y += skutt(a - 0.05, 0.012); }
            // 26b: de tre närmaste nosar på stenen och vänder bort huvudet
            if i < 3 { let n0 = sbb + 2.4 + 0.25 * fi; w *= 1. - bump(n0 - 0.3, n0 + 2.0, t, 0.3);
                let nos = bump(n0, n0 + 0.6, t, 0.15); let bort = bump(n0 + 0.6, n0 + 1.9, t, 0.2);
                o.ned += 28. * nos; o.hg += BORT * bort; if bort > 0.5 { o.oga = Oga::Blund; } }
            // 26f: de lyfter huvudet vid första dunsen och piper glatt; 26g: ett glatt skutt när foten landar
            if t > sf + 0.4 && t < sf + 1.9 { o.oga = Oga::Stor; }
            if t > sf + 1.9 && t < sg { o.oga = Oga::Glad; o.hg += -6. * mjuk((t - sf - 1.9) / 0.3); if (t - sf - 2.0 - 0.1 * fi).abs() < 0.15 { o.mun = Mun::O; } }
            o.y += skutt(sf + 2.0 + 0.1 * fi, 0.025) + skutt(sg + FOT_LAND + 0.2 + 0.08 * fi, 0.03);
            o.str += tyngd(sf + 2.0 + 0.1 * fi) + tyngd(sg + FOT_LAND + 0.2 + 0.08 * fi);
            if t > sg + FOT_LAND && t < sg + FOT_LAND + 0.9 { o.oga = Oga::Glad; }
            // v3-fix: medan foten kommer ner tittar de upp med stora ögon
            if t >= sg && t <= sg + FOT_LAND { o.oga = Oga::Stor; o.hg += -8. * mjuk((t - sg) / 0.3); }
            // 26j: de tassar fram till bladet, pickar i det i egen takt och tassar tillbaka efteråt
            let atit = self.atit;
            let fram = mjuk((t - atit[0] + 0.35) / 0.5) * (1. - mjuk((t - atit[1] - 0.05) / 0.5));
            if fram > 0.001 {
                let tx = lerp(bx, BLADP[0] + (bx - BLADP[0]) * 0.92, fram); let tz = lerp(rz, BLADP[1] - 0.035 + 0.3 * (rz - BO.1 - 0.26), fram);
                let gar = (t > atit[0] - 0.35 && t < atit[0] + 0.15) || (t > atit[1] + 0.05 && t < atit[1] + 0.55);
                o.x = tx; o.z = tz; o.gar = gar; o.svans = Some(1.8);
                if t > atit[0] + 0.1 && t < atit[1] { let f = (t - atit[0]) * (1.25 + 0.12 * fi) + fi * 0.29; let ph = f % 1.;
                    let ner = if ph < 0.35 { mjuk(ph / 0.35) } else if ph < 0.5 { 1. } else { 1. - mjuk((ph - 0.5) / 0.3) }; let slut = 1. - mjuk((t - atit[1] + 0.3) / 0.3);
                    o.ned = 62. * ner * slut; o.hg = (if ph < 0.5 { -4. } else { 3. * (2. * PI * 4. * t).sin() }) * slut;
                    o.mun = if ph > 0.3 && ph < 0.45 { Mun::O } else if ph > 0.5 && (2. * PI * 4.5 * t + fi).sin() > 0. { Mun::O } else { Mun::Le };
                    o.oga = if ph > 0.5 { Oga::Glad } else { oga };
                    o.y = if ph > 0.55 && ph < 0.8 { 0.008 * (PI * (ph - 0.55) / 0.25).sin() } else { 0. }; } }
            // 27: de gäspar
            let s27 = self.s("27");
            let gap = t > s27 + 0.1 + 0.2 * fi && t < s27 + 1.0 + 0.2 * fi;
            let mut o = vila(o, i, t, w.min(1.));
            if gap { o.oga = Oga::Blund; o.mun = Mun::Gap; }
            return Some(o);
        }
        // in i boet: kryper (en låg båge över kanten), sedan sovbilden
        let [cx, cy, cz] = self.sovpl(i);
        if t < sv + KRYP { let u = (t - sv) / KRYP; return Some(Liten { x: lerp(rx, cx, mjuk(u)), y: lerp(0., cy, u) + 0.45 * u * (1. - u), z: lerp(rz, cz, mjuk(u / 0.8)), hopp: true, ..d }); }
        if t < sv + KRYP + 0.3 { return Some(Liten { x: cx, y: cy, z: cz, oga: Oga::Blund, ligg: mjuk((t - sv - KRYP) / 0.3), ..d }); }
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
