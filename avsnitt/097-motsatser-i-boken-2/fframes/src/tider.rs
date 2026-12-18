//! 097:s tider och platser, räknade ur raderna som i boken.js (GRAB, BETT, F2, EGRAB, åken, vägarna …).
use kritan::rader::{Rader, bump};
use kritan::rigg::{kl, mix, mjuk};
use std::f64::consts::PI;

pub const SIDA: f64 = 0.075;
pub const EH: f64 = 0.36;
pub const CH: f64 = 0.12;
pub const KRONA: f64 = 176.;
pub const SNABEL: [f64; 2] = [612., 628.];
pub const EZ: f64 = 0.22;
pub const CZ: f64 = 0.25;
pub const E0: f64 = 0.48;
pub const C0: f64 = 0.23;
pub const GX: f64 = 0.11;
pub const GZ: f64 = 0.26;
pub const EBR: f64 = E0 - 0.06;
pub const EVR: f64 = -0.07;
pub const CVR: f64 = -0.30;
pub const CHO: f64 = EVR + 0.18;
/// platserna under parasollet (v3: elefanten till höger, kycklingen till vänster, så att ingen går genom den andra)
pub const SKE: [f64; 2] = [0.30, 0.12];
pub const SKC: [f64; 2] = [0.09, 0.16];
/// parasollet [x, z, höjd] (rader-v3.py), kycklingens väg runt framför elefanten på rad 32
pub const PARASOLL: [f64; 3] = [0.20, 0.03, 0.62];
pub const FRAMFOR: [f64; 2] = [0.28, 0.34];
pub const SANDP: [f64; 2] = [-0.505, 0.18];
/// den lilla rutschkanan i 3/4 storlek (Sanna 18/12 "make the default rutchkana smaller"), runt foten
pub const LITEN: f64 = 0.75;
/// rad 24c (feedback 18/12 0:46): kycklingens rusningar (start i raden, 0,7 s var) till RUSA och tillbaka, elefantens fyra kliv E0 → EMID
pub const DASH: [f64; 4] = [0.9, 1.7, 2.5, 3.3];
pub const RUSA: [f64; 2] = [0.16, 0.30];
pub const EKLIV: [f64; 2] = [0.5, 7.7];
pub const EMID: f64 = 0.36;
pub const EHX: f64 = EBR + 0.05;
pub const EGS: f64 = 0.155;
pub const GH0: f64 = 0.075;
pub const GBH: f64 = 0.17;
pub const GAT: [f64; 2] = [760., 560.];
pub const GS: f64 = 0.9;
pub const BNIV: [f64; 3] = [130., 260., 440.];
pub const EARM: [f64; 4] = [32., 35., 20., 40.];
/// rutschkanan [x, z, höjd] och skuggträdet [x, z] (storyboard/uppslaget.js)
pub const RK: [f64; 3] = [-0.37, 0.08, 0.26];
/// rutschkanans x när rännan räknades ut (mal.json, facit097.mjs); v6 flyttar den till RK[0] (Sanna 18/12 "have rutchkanor more in center")
pub const RK0_DATA: f64 = -0.12;
pub const SKUGGTRAD: [f64; 2] = [0.2, -0.12];
/// v5 (Sanna 18/12 "A: big slide"): den stora rutschkanan [x, z, skala mot den lilla] (rader-v5.py STOR), elefantens z på den,
/// där elefanten landar, och var de står på rad 31 (två kompisar)
pub const STOR: [f64; 3] = [0.30, -0.05, 1.6];
pub const ERZ: f64 = STOR[1] + 0.025 * STOR[2];
pub const ELAND: [f64; 2] = [-0.03, ERZ];
/// elefanten sjunker ner i rännan när den sitter (annars svävar den över den)
pub const ESANK: f64 = 0.035;
pub const EKOMP: [f64; 2] = [0.12, EZ];
pub const CKOMP: [f64; 2] = [-0.10, CZ];
/// 24d: kycklingen hämtar elefanten, rusar fram till den och tillbaka (start i raden, längd)
pub const HAMTA: [[f64; 2]; 2] = [[0.3, 1.0], [3.3, 1.2]];
pub const CHAMT: [f64; 2] = [E0 - 0.17, CZ];
/// sandlådan, bollen och spaden flyttas till vänster (Sanna 18/12 "move sandlåda more to the left")
pub const SAND_DX: f64 = -0.25;

pub fn ease(u: f64) -> f64 { let u = kl(0., 1., u); 0.6 * u + 0.4 * mjuk(u) }
pub fn k01(x: f64) -> f64 { kl(0., 1., x) }
pub fn i_(a: f64, b: f64, t: f64) -> f64 { bump(a, b, t, 0.25) }
fn studs(t: f64, t0: f64) -> f64 { 1. + 0.14 * (PI * k01((t - t0) / 0.4)).sin() }
fn rx(u: f64) -> f64 { RK[0] + (u - 931.5) * RK[2] * LITEN / 1158. }
fn ry(v: f64) -> f64 { (1158. - v) * RK[2] * LITEN / 1158. }
fn sx(u: f64) -> f64 { STOR[0] + (u - 931.5) * RK[2] * STOR[2] / 1158. }
fn sy(v: f64) -> f64 { (1158. - v) * RK[2] * STOR[2] / 1158. }

/// elefantens åk på den stora rutschkanan (27e ensam, 27g tillsammans): klättra, sätta sig, åka långsamt, landa
#[derive(Clone, Copy)]
pub struct EAk { pub klatt: [f64; 2], pub satt: [f64; 2], pub ack: [f64; 2], pub av: [f64; 2] }
/// elefantens plats: världen, gången, sitta, lutning längs rännan, klättra
#[derive(Clone, Copy, Default)]
pub struct EPlats { pub p: [f64; 3], pub g: Option<Gang>, pub sitt: f64, pub rot: f64, pub klatt: Option<f64> }

#[derive(Clone, Copy)]
pub struct Ak { pub klatt: [f64; 2], pub satt: [f64; 2], pub ack: [f64; 2], pub av: [f64; 2], pub ryck: Option<[f64; 3]> }
fn aket(a: f64) -> Ak { Ak { klatt: [a, a + 0.55], satt: [a + 0.55, a + 0.8], ack: [a + 0.8, a + 1.9], av: [a + 1.9, a + 2.2], ryck: None } }

#[derive(Clone, Copy, PartialEq)]
pub enum Typ { Ga, Kliv, Tripp, Rusa }
#[derive(Clone, Copy)]
pub struct Seg { pub a: f64, pub b: f64, pub f: [f64; 2], pub g: [f64; 2], pub typ: Typ }
#[derive(Clone, Copy)]
pub struct Gang { pub k: f64, pub rikt: f64, pub fas: f64, pub amp: f64, pub typ: Typ }

/// kycklingens plats (kycklingPlats)
#[derive(Clone, Copy, Default)]
pub struct Plats { pub x: f64, pub y: f64, pub z: f64, pub g: Option<Gang>, pub sitt: f64, pub rot: f64, pub klatt: Option<f64>, pub hopp: Option<f64> }

pub struct Tider {
    pub r: Rader,
    pub oppna: f64, pub stang: f64,
    pub grab: [f64; 2], pub bett: [f64; 3], pub gone: f64,
    pub f2: [f64; 2], pub ebett: [f64; 3], pub gone2: f64,
    pub studs_stor: [f64; 2], pub studs_liten: [f64; 2],
    pub glf: [f64; 2], pub pf: [f64; 2], pub egrab: [f64; 2],
    pub aken: [Ak; 3], pub eaken: [EAk; 2],
    pub stege: [f64; 2], pub topp: [f64; 2], pub rz: f64,
    pub estege: [f64; 2], pub etopp: [f64; 2],
    /// den stora rutschkanan: fylls i (sf), studsar (stor_studs), den lilla vickar (liten_vick); solen studsar på hej då
    pub sf: [f64; 2], pub stor_studs: Vec<f64>, pub liten_vick: Vec<f64>, pub sol_studs: f64,
    pub sitte: [f64; 2],
    pub eseg: Vec<Seg>, pub cseg: Vec<Seg>,
    pub trut: Vec<f64>, pub pip: Vec<f64>,
    /// rännans ovansida, båglängd: [x, y, tx, ty] (facit097.mjs ur THREE.CatmullRomCurve3)
    pub ranna: Vec<[f64; 4]>,
    pub kyc_e: f64,
    pub er: Vec<(f64, &'static str, f64)>, pub cr: Vec<(f64, &'static str, f64)>,
}

impl Tider {
    pub fn ny(rjson: &str, mal: &serde_json::Value) -> Self {
        let mut r = Rader::las(rjson);
        // sista raden 3,05 s, som scener/render.mjs (storyboardens 7,75 s hade en lång stillbild efter kritirisen)
        let sist = r.rad.len() - 1; r.rad[sist].d = 3.05; r.duration = r.rad[sist].s + 3.05;
        let s = |id: &str| r.s(id);
        let ms = |id: &str| r.m(id);
        let me = |id: &str| r.m(id) + r.ln(id);
        let kyc_e = mal["kyc"]["E"].as_f64().unwrap();
        let grab = [s("12") + 3.45, s("12") + 3.9];
        let bett = [s("19") + 0.3, s("19") + 3.0, me("20") + 0.15];
        let f2 = [ms("18c") - 1.05, ms("18c") - 0.45];
        let ebett = [s("19") + 1.0, s("19") + 2.2, me("20") + 0.15];
        let glf = [ms("12") - 1.05, ms("12") - 0.45];
        let pf = [ms("34c") - 1.05, ms("34c") - 0.45];
        let egrab = [me("18c") - 1.15, me("18c") - 0.65];
        let ryck = [2.21, 3.32, 4.77].map(|o| ms("24b") + o);
        let ak2 = s("24b") + 1.3;
        // 27g: kycklingen åker snabbt på "Kycklingen åker snabbt" (Malin + 2,3 s), elefanten långsamt på "Elefanten åker långsamt" (+ 3,8 s)
        let (g, mg) = (s("27g"), ms("27g"));
        let ak3 = Ak { klatt: [g + 1.7, g + 2.25], satt: [g + 2.25, g + 2.5], ack: [mg + 2.5, mg + 3.6], av: [mg + 3.6, mg + 3.9], ryck: None };
        let aken = [aket(s("22b")), Ak { klatt: [ak2, ak2 + 0.55], satt: [ak2 + 0.55, ak2 + 0.8], ack: [ryck[0], ryck[2] + 1.0], av: [ryck[2] + 1.0, ryck[2] + 1.3], ryck: Some(ryck) }, ak3];
        let e1 = s("27e");
        let eaken = [EAk { klatt: [e1 + 2.1, e1 + 3.1], satt: [e1 + 3.1, e1 + 3.5], ack: [e1 + 3.7, e1 + 7.2], av: [e1 + 7.2, e1 + 7.7] },
                     EAk { klatt: [g + 1.7, g + 2.7], satt: [g + 2.7, g + 3.1], ack: [mg + 3.9, mg + 7.4], av: [mg + 7.4, mg + 7.9] }];
        let stege = [rx(1580.), ry(250.)];
        let topp = [rx(1320.), ry(150.)];
        let rz = RK[1] + 0.025;
        let (estege, etopp) = ([sx(1580.), sy(250.)], [sx(1320.), sy(150.)]);
        let sf = [ms("27c") - 1.05, ms("27c") - 0.45];
        let sitte = [s("34c") + 2.65, s("34c") + 3.05];
        let sg = |a: f64, b: f64, f: [f64; 2], g: [f64; 2], typ: Typ| Seg { a, b, f, g, typ };
        let eseg = vec![
            sg(s("03") - 0.3, s("03") + 1.0, [1.1, EZ], [E0, EZ], Typ::Ga),
            sg(s("25") + 0.1, s("25") + 6.5, [E0, EZ], [EVR, EZ], Typ::Kliv),
            sg(e1 + 0.2, e1 + 2.0, [EVR, EZ], estege, Typ::Ga),
            sg(g + 0.1, g + 1.6, ELAND, estege, Typ::Ga),
            sg(s("31") + 0.2, s("31") + 1.4, ELAND, EKOMP, Typ::Ga),
            sg(s("32") + 0.5, s("32") + 3.0, EKOMP, [E0, EZ], Typ::Ga),
            sg(s("18") + 0.1, s("18") + 0.9, [E0, EZ], [EBR, EZ], Typ::Ga),
            sg(egrab[0] - 1.0, egrab[0] - 0.1, [EBR, EZ], [EHX, EZ], Typ::Ga),
            sg(s("34c") + 1.4, sitte[0], [EHX, EZ], SKE, Typ::Ga),
        ];
        let gx = GX - (GAT[0] - 512.) * kyc_e;
        let cseg = vec![
            sg(s("04") - 0.2, s("04") + 1.1, [-0.25, CZ], [C0, CZ], Typ::Tripp),
            sg(s("21") + 2.3, s("22b") - 0.05, [C0, CZ], [stege[0], rz + 0.01], Typ::Tripp),
            sg(s("24b") + 0.25, aken[1].klatt[0] - 0.05, SANDP, [stege[0], rz + 0.01], Typ::Tripp),
            sg(s("24d") + HAMTA[0][0], s("24d") + HAMTA[0][0] + HAMTA[0][1], SANDP, CHAMT, Typ::Rusa),
            sg(s("24d") + HAMTA[1][0], s("24d") + HAMTA[1][0] + HAMTA[1][1], CHAMT, SANDP, Typ::Rusa),
            sg(s("27") + 0.3, s("27") + 1.6, SANDP, [CVR, CZ], Typ::Tripp),
            sg(g + 0.2, ak3.klatt[0] - 0.05, [CVR, CZ], [stege[0], rz + 0.01], Typ::Tripp),
            // efter det gemensamma åket: fram till elefanten (31), tillbaka till mitten (32), glassen, in under parasollet
            sg(s("31") + 0.4, s("31") + 1.5, SANDP, CKOMP, Typ::Tripp),
            sg(s("32") + 0.4, s("32") + 2.6, CKOMP, [C0, CZ], Typ::Tripp),
            sg(s("12") + 2.45, grab[0] - 0.05, [C0, CZ], [gx, 0.225], Typ::Tripp),
            sg(s("13") + 1.3, s("13") + 2.3, [gx, 0.225], [C0, CZ], Typ::Tripp),
            sg(s("34c") + 1.5, sitte[0] - 0.1, [C0, CZ], SKC, Typ::Tripp),
        ];
        // munnen öppnas på varje trut och pip (radernas ljud)
        let rj: serde_json::Value = serde_json::from_str(rjson).unwrap();
        let ljudt = |n: &str| -> Vec<f64> {
            let mut v = vec![];
            for rad in rj["RAD"].as_array().unwrap() {
                let rs = rad["s"].as_f64().unwrap();
                for l in rad["ljud"].as_array().into_iter().flatten() { if l[0].as_str().unwrap().starts_with(n) { v.push(rs + l[1].as_f64().unwrap()); } }
            }
            v
        };
        let (trut, pip) = (ljudt("elefant-trut"), ljudt("fagelunge-pip"));
        let ranna = mal["ranna"].as_array().unwrap().iter().map(|p| [0, 1, 2, 3].map(|i| p[i].as_f64().unwrap())).collect();
        let gone = bett[2] + 0.15;
        let gone2 = ebett[2] + 0.15;
        let (m27d, m36) = (ms("27d"), ms("36"));
        let fniss = ljudt("elefant-fniss");
        let mut er = vec![(s("04") + 1.3, "oron", 1.), (ms("05") + 0.1, "tilt", -1.), (ms("10") + 1.0, "tilt", -1.),
            (glf[1] + 0.05, "studs", 1.), (ms("13") + 0.2, "nick", 1.), (ms("14") + 0.05, "oj", 1.), (ms("17") + 0.1, "studs", 1.), (ms("18b") + 1.9, "tilt", 1.),
            (f2[1] + 0.05, "studs", 1.), (gone2 + 0.3, "oron", 1.), (aken[0].ack[0] + 0.4, "skratt", 1.), (ms("23") + 0.3, "tilt", -1.), (ms("24") + 0.1, "studs", 1.), (ryck[1] - 0.2, "tilt", -1.),
            (me("33") + 0.3, "nick", 1.), (pf[1] + 0.05, "studs", 1.), (ms("35") + 0.1, "tilt", -1.),
            (sf[1] + 0.05, "studs", 1.), (ms("27c") + 0.1, "studs", 1.), (m27d + 0.1, "studs", 1.), (ms("27b") + 0.3, "tilt", 1.)];
        // fnisset: elefanten skrattar och skakar på varje elefant-fniss
        er.extend(fniss.iter().map(|&a| (a, "skratt", 1.)));
        let cr = vec![(ms("05") + 0.2, "tilt", 1.), (glf[1] + 0.1, "hopp", 1.), (ms("16") + 0.4, "tilt", 1.), (me("16") + 1.3, "rys", 1.),
            (f2[1] + 0.1, "hopp", 1.), (ms("18") + 1.6, "tilt", 1.), (gone + 0.3, "hopp", 1.), (ms("23") + 0.3, "tilt", 1.), (me("23") + 1.4, "studs", 1.), (ms("26") + 0.9, "tilt", 1.),
            (ms("27") + 0.05, "oj", 1.), (sf[1] + 0.1, "hopp", 1.), (me("27f") + 0.9, "hopp", 1.), (ak3.av[1] + 0.1, "studs", 1.), (pf[1] + 0.1, "hopp", 1.), (ms("35") + 0.1, "tilt", 1.), (ms("38") + 0.3, "studs", 1.)];
        Tider {
            oppna: s("02"), stang: s("39"), grab, bett, gone, f2, ebett, gone2,
            studs_stor: [ms("18d") + 0.13, ms("20") + 1.88], studs_liten: [ms("18d") + 1.1, ms("20") + 1.88],
            glf, pf, egrab, aken, eaken, stege, topp, rz, estege, etopp, sf, stor_studs: vec![m27d + 0.15, m36 + 2.22], liten_vick: vec![m27d + 1.59, m36 + 4.48], sol_studs: m36 + 0.96,
            sitte, eseg, cseg, trut, pip, ranna, kyc_e, er, cr, r,
        }
    }
    pub fn s(&self, id: &str) -> f64 { self.r.s(id) }
    pub fn ms(&self, id: &str) -> f64 { self.r.m(id) }
    pub fn me(&self, id: &str) -> f64 { self.r.m(id) + self.r.ln(id) }
    /// ST, LT: studsen på "stor"/"liten" och "kall"
    pub fn st(&self, t: f64) -> f64 { self.studs_stor.iter().fold(1., |a, &b| a * studs(t, b)) }
    pub fn lt(&self, t: f64) -> f64 { self.studs_liten.iter().fold(1., |a, &b| a * studs(t, b)) }
    pub fn ebett_k(&self, t: f64) -> f64 { self.ebett.iter().fold(0., |m: f64, &b| m.max(bump(b - 0.3, b + 0.35, t, 0.2))) }
    pub fn bett_k(&self, t: f64) -> f64 { self.bett.iter().fold(0., |m: f64, &b| m.max(bump(b - 0.25, b + 0.3, t, 0.2))) }
    pub fn ehall(&self, t: f64) -> f64 { mjuk((t - self.egrab[0] + 0.25) / 0.5) * (1. - mjuk((t - self.gone2 - 0.1) / 0.4)) }
    pub fn mun_vid(lista: &[f64], t: f64) -> f64 { lista.iter().fold(0., |m: f64, &a| m.max(bump(a - 0.05, a + 0.45, t, 0.1))) }
    /// tuggornas nivå (glassens överkant i 427-skalan)
    pub fn niva(b: &[f64; 3], t: f64) -> f64 { let mut y = -20.; for (i, &bb) in b.iter().enumerate() { y = mix(y, BNIV[i], mjuk((t - bb) / 0.12)); } y }

    /// rännans punkt och tangent vid båglängden u (getPointAt, getTangentAt)
    pub fn ranna(&self, u: f64) -> [f64; 4] {
        let n = self.ranna.len() - 1;
        let q = k01(u) * n as f64;
        let i = (q.floor() as usize).min(n - 1);
        let k = q - i as f64;
        let (a, b) = (self.ranna[i], self.ranna[i + 1]);
        [0, 1, 2, 3].map(|j| mix(a[j], b[j], k))
    }

    /// vag(SEG, t, start): plats och gång
    pub fn vag(seg: &[Seg], t: f64, start: [f64; 2]) -> ([f64; 3], Option<Gang>) {
        if t < seg[0].a { return ([start[0], 0., start[1]], None); }
        let s = seg.iter().rev().find(|s| s.a <= t).unwrap();
        if t > s.b { return ([s.g[0], 0., s.g[1]], None); }
        let u = (t - s.a) / (s.b - s.a);
        let d = (s.g[0] - s.f[0]).hypot(s.g[1] - s.f[1]);
        let rikt = if (s.g[0] - s.f[0]).abs() > 0.02 { (s.g[0] - s.f[0]).signum() } else { 0. };
        if s.typ == Typ::Kliv {
            let n = 4.; let q = u * n; let j = (n - 1.).min(q.floor()); let w = mjuk(q - j); let e = (j + w) / n;
            return ([mix(s.f[0], s.g[0], e), 0.006 * (PI * w).sin(), mix(s.f[1], s.g[1], e)], Some(Gang { k: bump(s.a, s.b, t, 0.3), rikt, fas: (j + w) * 0.4167, amp: 1.2, typ: s.typ }));
        }
        let stegl = match s.typ { Typ::Ga => 0.17 * EH / 0.26, Typ::Rusa => 0.11, _ => 0.075 };
        let e = ease(u);
        ([mix(s.f[0], s.g[0], e), 0., mix(s.f[1], s.g[1], e)], Some(Gang { k: bump(s.a, s.b, t, 0.2), rikt, fas: d * e / stegl * 0.4167 * 2., amp: 1., typ: s.typ }))
    }

    /// den stora rännan vid båglängden u: den lilla rännan skalad och flyttad
    /// den lilla rännan (LITEN, runt foten)
    pub fn lranna(&self, u: f64) -> [f64; 4] { let q = self.ranna(u); [RK[0] + (q[0] - RK0_DATA) * LITEN, q[1] * LITEN, q[2], q[3]] }
    pub fn eranna(&self, u: f64) -> [f64; 4] { let q = self.ranna(u); [STOR[0] + (q[0] - RK0_DATA) * STOR[2], q[1] * STOR[2], q[2], q[3]] }

    /// elefantens plats: åken på den stora rutschkanan, annars vägen
    pub fn elefant_plats(&self, t: f64) -> EPlats {
        for a in &self.eaken {
            if t >= a.klatt[0] && t < a.av[1] {
                let p = |x: f64, y: f64| [x, y, ERZ];
                if t < a.klatt[1] { let u = (t - a.klatt[0]) / (a.klatt[1] - a.klatt[0]);
                    return EPlats { p: p(self.estege[0], self.estege[1] * mjuk(u) + 0.012 * (4. * PI * u).sin().abs()), klatt: Some(u), ..Default::default() }; }
                if t < a.satt[1] { let u = mjuk((t - a.satt[0]) / (a.satt[1] - a.satt[0]));
                    return EPlats { p: p(mix(self.estege[0], self.etopp[0], u), mix(self.estege[1], self.etopp[1], u) + 0.015 * (PI * u).sin() - ESANK * u), sitt: u, ..Default::default() }; }
                if t < a.ack[1] {
                    // långsamt: jämn fart, mjuk start och landning
                    let u = k01((t - a.ack[0]) / (a.ack[1] - a.ack[0]));
                    let q = self.eranna(0.75 * u + 0.25 * mjuk(u));
                    let rot = 0.6 * q[3].atan2(-q[2]) * (1. - mjuk((u - 0.85) / 0.15));
                    return EPlats { p: p(q[0], q[1] - ESANK), sitt: 1., rot, ..Default::default() };
                }
                let u = (t - a.av[0]) / (a.av[1] - a.av[0]);
                let q = self.eranna(1.);
                return EPlats { p: [mix(q[0], ELAND[0], mjuk(u)), mix(q[1] - ESANK, 0., u) + 0.02 * (PI * u).sin(), ERZ], sitt: 1., ..Default::default() };
            }
        }
        // efter landningen: sitter kvar en stund och reser sig
        // (v5 hade bara fram till upp: sedan hoppade elefanten till stegen ur bild, Sanna 18/12 "broken here 1.42")
        for (a, upp, slut) in [(self.eaken[0], self.s("27f") + 0.9, self.s("27g") + 0.1), (self.eaken[1], self.s("31") + 0.2, self.s("31") + 0.2)] {
            if t >= a.av[1] && t < slut { return EPlats { p: [ELAND[0], 0., ELAND[1]], sitt: 1. - mjuk((t - upp + 0.5) / 0.5), ..Default::default() }; }
        }
        let (q, g) = Self::vag(&self.eseg, t, [1.1, EZ]);
        EPlats { p: q, g, ..Default::default() }
    }

    /// kycklingPlats(t)
    pub fn kyckling_plats(&self, t: f64) -> Plats {
        let p = |x: f64, y: f64, z: f64| Plats { x, y, z, ..Default::default() };
        for a in &self.aken {
            if t >= a.klatt[0] && t < a.av[1] {
                if t < a.klatt[1] { let u = (t - a.klatt[0]) / (a.klatt[1] - a.klatt[0]);
                    return Plats { klatt: Some(u), ..p(self.stege[0], self.stege[1] * mjuk(u) + 0.008 * (4. * PI * u).sin().abs(), self.rz + 0.01) }; }
                if t < a.satt[1] { let u = mjuk((t - a.satt[0]) / (a.satt[1] - a.satt[0]));
                    return Plats { sitt: u, ..p(mix(self.stege[0], self.topp[0], u), mix(self.stege[1], self.topp[1], u) + 0.01 * (PI * u).sin(), self.rz) }; }
                if t < a.ack[1] {
                    let u = match a.ryck { Some(r) => r.iter().map(|&x| mjuk((t - x) / 0.9) / 3.).sum(), None => (t - a.ack[0]) / (a.ack[1] - a.ack[0]) };
                    let q = self.lranna(if a.ryck.is_some() { u } else { u * u * (1.6 - 0.6 * u) });
                    let tg = self.lranna(u);
                    return Plats { sitt: 1., rot: 0.6 * tg[3].atan2(-tg[2]) * (1. - mjuk((u - 0.85) / 0.15)), ..p(q[0], q[1], self.rz) };
                }
                let u = (t - a.av[0]) / (a.av[1] - a.av[0]);
                let q = self.lranna(1.);
                return Plats { sitt: 1., ..p(mix(q[0], SANDP[0], mjuk(u)), mix(q[1], 0., u) + 0.03 * (PI * u).sin(), mix(self.rz, SANDP[1], mjuk(u))) };
            }
        }
        let (a0, a1, a2) = (self.aken[0], self.aken[1], self.aken[2]);
        if t >= a0.av[1] && t < self.s("24b") + 0.25 { return Plats { sitt: 1. - mjuk((t - self.s("24b")) / 0.25), ..p(SANDP[0], 0., SANDP[1]) }; }
        if t >= a1.av[1] && t < self.s("24d") + 0.3 { return Plats { sitt: 1. - mjuk((t - self.s("24d")) / 0.3), ..p(SANDP[0], 0., SANDP[1]) }; }
        if t >= a2.av[1] && t < self.s("31") + 0.4 { return Plats { sitt: 1. - mjuk((t - self.s("31") - 0.1) / 0.3), ..p(SANDP[0], 0., SANDP[1]) }; }
        let (seg, start): (&[Seg], [f64; 2]) = if t >= a2.av[1] { (&self.cseg[7..], SANDP) } else if t >= a1.av[1] { (&self.cseg[3..7], SANDP) } else if t >= a0.av[1] { (&self.cseg[2..3], SANDP) } else { (&self.cseg[0..2], [-0.25, CZ]) };
        let (q, g) = Self::vag(seg, t, start);
        Plats { g, ..p(q[0], q[1], q[2]) }
    }
}
