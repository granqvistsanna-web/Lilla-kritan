//! 072:s tider och vägar, porterade ur scener/boken/boken.js: raderna (s, m, ln, sv), ellipsen i isen, glidturerna,
//! kaninens väg (kaninPos), skridskorna, i drivan (nere), glidInfo, jippi och fågelns läge (ankLage, med three.js
//! CatmullRomCurve3.getPointAt). Allt i f64 som i JS; kontrolleras mot facit/facit.json med `cargo run --release --bin kontroll`.
use kritan::kamera::{V3, lerp3};
use kritan::rigg::{kl, mix, mjuk};
use serde_json::Value;
use std::collections::HashMap;
use std::f64::consts::PI;

pub const SIDA: f64 = 0.075;
pub const FH: f64 = 0.34;
pub const FOT: f64 = 947.;
pub const E: f64 = FH / (FOT - 31.);
pub const LYFT: f64 = 37. * E;
pub const IS_Y: f64 = SIDA + 0.001;
pub const BH: f64 = 0.125;
pub const BE: f64 = BH / 689.;
pub const ALYFT: f64 = 59. * BE;

pub fn e5(u: f64) -> f64 { let u = kl(0., 1., u); u * u * u * (u * (u * 6. - 15.) + 10.) }
pub fn e(t: f64, a: f64, b: f64) -> f64 { e5((t - a) / (b - a)) }
pub fn bump(a: f64, b: f64, t: f64, r: f64) -> f64 { mjuk((t - a) / r) * mjuk((b - t) / r) }
pub fn gate(t: f64, a: f64, b: f64) -> f64 { bump(a, b, t, 0.28) }
pub fn gatek(t: f64, a: f64, b: f64, k: f64) -> f64 { bump(a, b, t, k) }
pub fn k01(u: f64) -> f64 { kl(0., 1., u) }

// ---- ringen: spåren i isen ligger på en ellips ----
pub const RC: [f64; 2] = [-0.05, 0.12];
pub const RA: f64 = 0.70;
pub const RB: f64 = 0.30;
pub fn pa(th: f64) -> [f64; 2] { let a = th * PI / 180.; [RC[0] + RA * a.cos(), RC[1] + RB * a.sin()] }

pub struct Rad { pub id: String, pub s: f64, pub d: f64, pub malin: Vec<(usize, f64)> }

/// en glidtur: start, stopp, vinklarna på ellipsen, skären och farttabellen
pub struct Glid { pub a: f64, pub b: f64, pub t0: f64, pub t1: f64, pub drivan: bool, pub fr: f64, pub lut: Option<(f64, f64)>, pub push: Vec<f64>, pub tab: Vec<f64> }
/// fågelns glidtur
pub struct AGlid { pub a: f64, pub b: f64, pub t0: f64, pub t1: f64, pub inn: bool }

/// three.js CatmullRomCurve3 (centripetal, öppen) med getPointAt över 200 bågdelar
pub struct Kurva { p: Vec<V3>, langder: Vec<f64> }
impl Kurva {
    pub fn ny(p: Vec<V3>) -> Self {
        let mut k = Kurva { p, langder: vec![] };
        let mut last = k.punkt(0.);
        let mut sum = 0.;
        k.langder.push(0.);
        for i in 1..=200 { let c = k.punkt(i as f64 / 200.); sum += dist(c, last); k.langder.push(sum); last = c; }
        k
    }
    fn punkt(&self, t: f64) -> V3 {
        let (pts, l) = (&self.p, self.p.len());
        let p = (l - 1) as f64 * t;
        let (mut ip, mut w) = (p.floor() as usize, p - p.floor());
        if w == 0. && ip == l - 1 { ip = l - 2; w = 1.; }
        let p0 = if ip > 0 { pts[ip - 1] } else { sub3(add3(pts[0], pts[0]), pts[1]) };
        let (p1, p2) = (pts[ip], pts[ip + 1]);
        let p3 = if ip + 2 < l { pts[ip + 2] } else { sub3(add3(pts[l - 1], pts[l - 1]), pts[l - 2]) };
        let mut dt0 = d2(p0, p1).powf(0.25);
        let mut dt1 = d2(p1, p2).powf(0.25);
        let mut dt2 = d2(p2, p3).powf(0.25);
        if dt1 < 1e-4 { dt1 = 1.; }
        if dt0 < 1e-4 { dt0 = dt1; }
        if dt2 < 1e-4 { dt2 = dt1; }
        let mut ut = [0.; 3];
        for j in 0..3 {
            let (x0, x1, x2, x3) = (p0[j], p1[j], p2[j], p3[j]);
            let t1 = ((x1 - x0) / dt0 - (x2 - x0) / (dt0 + dt1) + (x2 - x1) / dt1) * dt1;
            let t2 = ((x2 - x1) / dt1 - (x3 - x1) / (dt1 + dt2) + (x3 - x2) / dt2) * dt1;
            let (c0, c1, c2, c3) = (x1, t1, -3. * x1 + 3. * x2 - 2. * t1 - t2, 2. * x1 - 2. * x2 + t1 + t2);
            ut[j] = c0 + c1 * w + c2 * w * w + c3 * w * w * w;
        }
        ut
    }
    pub fn vid(&self, u: f64) -> V3 {
        let al = &self.langder;
        let il = al.len();
        let mal = u.clamp(0., 1.) * al[il - 1];   // u strax över 1 läste förbi tabellen
        let (mut lo, mut hi) = (0i64, il as i64 - 1);
        while lo <= hi {
            let i = lo + (hi - lo) / 2;
            let c = al[i as usize] - mal;
            if c < 0. { lo = i + 1 } else if c > 0. { hi = i - 1 } else { hi = i; break; }
        }
        let i = hi.max(0) as usize;
        if al[i] == mal { return self.punkt(i as f64 / (il - 1) as f64); }
        let t = (i as f64 + (mal - al[i]) / (al[i + 1] - al[i])) / (il - 1) as f64;
        self.punkt(t)
    }
}
fn add3(a: V3, b: V3) -> V3 { [a[0] + b[0], a[1] + b[1], a[2] + b[2]] }
fn sub3(a: V3, b: V3) -> V3 { [a[0] - b[0], a[1] - b[1], a[2] - b[2]] }
fn d2(a: V3, b: V3) -> f64 { let d = sub3(a, b); d[0] * d[0] + d[1] * d[1] + d[2] * d[2] }
fn dist(a: V3, b: V3) -> f64 { d2(a, b).sqrt() }

/// fågelns läge och form (ankLage)
#[derive(Clone, Copy, Debug, Default)]
pub struct Fagel { pub t: f64, pub flax: f64, pub oppen: f64, pub blink: f64, pub ben: f64, pub skr: usize, pub pick: f64 }
#[derive(Clone, Copy, Debug)]
pub struct AnkLage { pub x: f64, pub y: f64, pub z: f64, pub rot: f64, pub sx: f64, pub sy: f64, pub p: Fagel, pub syns: bool, pub mark: bool }

pub struct Tider {
    pub rad: Vec<Rad>,
    rr: HashMap<String, usize>,
    rost: Vec<f64>,
    pub ord: HashMap<String, f64>,
    pub duration: f64,
    pub hopp4: [f64; 3],
    pub res_gl: f64,
    pub res_duns: f64,
    pub upp: f64,
    pub gl: Vec<Glid>,
    pub stopp: Vec<f64>,
    pub drivtid: [f64; 2],
    pub ur: [f64; 2],
    pub ut: [f64; 2],
    pub steg24: [f64; 2],
    pub vingel: f64,
    pub h34: f64,
    pub land34: f64,
    pub duns34: f64,
    pub upp34: [f64; 2],
    pub fkom: [f64; 2],
    pub oraupp: f64,
    pub duck: f64,
    pub pa_l: f64,
    pub pa_r: f64,
    pub apa: [f64; 2],
    // fågeln
    pub agl: Vec<AGlid>,
    pub perch: V3,
    pub inflyg: [f64; 2],
    pub utflyg: [f64; 2],
    pub land: f64,
    bana_in: Kurva,
    bana_ut: Kurva,
    pub aupp: [f64; 2],
    pub pick: [f64; 4],
}

pub const P0: [f64; 2] = [-1.32, 0.44];
pub const KANT: [f64; 2] = [-1.02, 0.38];
pub const DRIVA: [f64; 2] = [1.00, 0.12];
pub const DRIVAN: [f64; 2] = [DRIVA[0] - 0.01, DRIVA[1] + 0.03];
pub const FRAMD: [f64; 2] = [0.88, 0.32];
pub const STEGW: [f64; 2] = [0.60, 0.30];
pub const AIS: [f64; 2] = [0.62, 0.17];
pub const ALAND: [f64; 2] = [0.69, 0.16];
pub const AHEM: [f64; 2] = [-0.36, 0.06];
pub const PICKNER: [f64; 2] = [0.34, 0.70];
const PICKV: [[f64; 2]; 11] = [[0., 0.], [0.16, -9.], [0.34, 68.], [0.40, 66.], [0.54, 34.], [0.60, 34.], [0.70, 68.], [0.76, 66.], [1.06, -13.], [1.50, -10.], [1.75, 0.]];
/// trädets gren: 064:s sittplats(1, 1) = (588,32, 427,879) i trädkortet, 0,74/1000 per px
pub const PERCH: V3 = [1.30 + (588.32 - 400.) * 0.74 / 1000., SIDA + (1000. - 427.8785308557999) * 0.74 / 1000., -0.26 + 0.006];

fn pick_vinkel(u: f64) -> f64 {
    let i = match PICKV.iter().position(|&[b, _]| u < b) { Some(i) if i >= 1 => i, _ => return 0. };
    let ([a, va], [b, vb]) = (PICKV[i - 1], PICKV[i]);
    let k = (u - a) / (b - a);
    mix(va, vb, if vb > 60. && va < 60. { k * k } else { mjuk(k) })
}

impl Tider {
    pub fn las(json: &str) -> Self {
        let v: Value = serde_json::from_str(json).expect("rader.json");
        let rad: Vec<Rad> = v["RAD"].as_array().unwrap().iter().map(|r| Rad {
            id: r["id"].as_str().unwrap().into(),
            s: r["s"].as_f64().unwrap(),
            d: r["d"].as_f64().unwrap(),
            malin: r["malin"].as_array().unwrap().iter().map(|m| (m[0].as_u64().unwrap() as usize, m[1].as_f64().unwrap())).collect(),
        }).collect();
        let rr = rad.iter().enumerate().map(|(i, r)| (r.id.clone(), i)).collect();
        let rost = v["ROST"].as_array().unwrap().iter().map(|r| r[1].as_f64().unwrap()).collect();
        let ord = v["ORD"].as_object().unwrap().iter().map(|(k, x)| (k.clone(), x.as_f64().unwrap())).collect();
        let mut t = Tider {
            rad, rr, rost, ord, duration: v["DURATION"].as_f64().unwrap(),
            hopp4: [0.; 3], res_gl: 0., res_duns: 0., upp: 0., gl: vec![], stopp: vec![], drivtid: [0.; 2], ur: [0.; 2], ut: [0.; 2],
            steg24: [0.; 2], vingel: 0., h34: 0., land34: 0., duns34: 0., upp34: [0.; 2], fkom: [0.; 2], oraupp: 0., duck: 0., pa_l: 0., pa_r: 0., apa: [0.; 2],
            agl: vec![], perch: PERCH, inflyg: [0.; 2], utflyg: [0.; 2], land: 0., bana_in: Kurva::ny(vec![[0.; 3], [1.; 3]]), bana_ut: Kurva::ny(vec![[0.; 3], [1.; 3]]),
            aupp: [0.; 2], pick: [0.; 4],
        };
        let (s, m, ln, sv, o) = (|id| t.s(id), |id| t.m(id), |id| t.ln(id), |id| t.sv(id), |k: &str| t.ord[k]);
        let hopp4 = [0., 1., 2.].map(|i| s("04") + 0.1 + 0.45 * i);
        let (res_gl, res_duns, upp) = (s("06") + 0.35, s("06") + 1.05, s("09") + 0.1);
        let ny = |a, b, t0, t1, drivan, fr, lut, push: Option<Vec<f64>>| {
            let push: Vec<f64> = push.unwrap_or(vec![0., 0.55]).iter().map(|x| a + x).collect();
            Glid { a, b, t0, t1, drivan, fr, lut, push, tab: vec![] }
        };
        let mut gl = vec![
            ny(s("16") + 1.3, s("18") + 0.25, 180., 345., true, 0.05, Some((s("17"), 1.4)), Some(vec![0., 0.85, 1.65, 2.35, 3.0])),
            ny(s("25") + 1.2, m("25") + o("stopp25"), 15., 60., false, 1.1, None, None),
            ny(s("30") + 0.2, m("30") + o("stopp30"), 60., 150., false, 0.6, None, None),
            ny(s("32") + 0.2, m("32") + o("stopp32"), 150., 205., false, 0.6, None, None),
        ];
        for g in gl.iter_mut() { g.tab = fart_tabell(g); }
        let stopp = gl[1..].iter().map(|g| g.b).collect();
        let drivtid = [gl[0].b, s("18") + 0.45];
        let (ur, ut) = ([s("19") + 0.25, s("19") + 0.75], [s("19") + 0.8, s("19") + 1.6]);
        let (steg24, vingel) = ([s("24b") + 0.1, s("24b") + 0.95], s("24b") + 1.05);
        let h34 = s("34") + 0.35;
        let (land34, duns34, upp34, fkom) = (h34 + 0.45, s("34") + 1.4, [s("34") + 5.0, s("34") + 5.9], [s("34") + 2.4, s("34") + 3.9]);
        let (oraupp, duck) = (s("18") + 1.15, m("18") + ln("18") + 0.15);
        let (pa_l, pa_r) = (m("15b") + o("en15b") - 0.05, m("15b") + o("tva15b") - 0.05);
        let apa = [m("29e") + o("en29e") - 0.05, m("29e") + o("tva29e") - 0.05];
        let agl = vec![AGlid { a: s("31") + 0.15, b: s("31") + 3.2, t0: 30., t1: 110., inn: true }];
        let inflyg = [s("02") + 1.6, s("02") + 4.7];   // 0,6 s tidigare än boken.js: fågeln flyger in utanför bild i stället för att dyka upp i kanten (Sanna 2026-12-18)
        let utflyg = [s("26") + 4.7, s("27") + 0.7];
        let c3 = |p: &[[f64; 3]]| Kurva::ny(p.iter().map(|&[x, y, z]| [x, SIDA + y, z]).collect());
        let pr = [PERCH[0], PERCH[1] - SIDA, PERCH[2]];
        let bana_in = c3(&[[-3.10, 0.95, -0.44], [-1.75, 0.80, -0.40], [-0.60, 0.74, -0.36], [0.55, 0.66, -0.32], pr]);
        let bana_ut = c3(&[pr, [1.08, 0.50, -0.14], [0.90, 0.30, 0.04], [0.76, 0.10, 0.13], [ALAND[0], 0., ALAND[1]]]);
        let aupp = [s("29") + 0.3, s("29") + 1.4];
        let pick = [s("35") + 1.35, s("36") + 2.5, s("38") + 0.15, s("41") + 0.45];
        let _ = sv;
        t.hopp4 = hopp4; t.res_gl = res_gl; t.res_duns = res_duns; t.upp = upp; t.gl = gl; t.stopp = stopp; t.drivtid = drivtid; t.ur = ur; t.ut = ut;
        t.steg24 = steg24; t.vingel = vingel; t.h34 = h34; t.land34 = land34; t.duns34 = duns34; t.upp34 = upp34; t.fkom = fkom; t.oraupp = oraupp; t.duck = duck;
        t.pa_l = pa_l; t.pa_r = pa_r; t.apa = apa; t.agl = agl; t.inflyg = inflyg; t.utflyg = utflyg; t.land = utflyg[1]; t.bana_in = bana_in; t.bana_ut = bana_ut;
        t.aupp = aupp; t.pick = pick;
        t
    }

    pub fn rr(&self, id: &str) -> &Rad { &self.rad[*self.rr.get(id).unwrap_or_else(|| panic!("okänd rad {id}"))] }
    pub fn s(&self, id: &str) -> f64 { if id == "slut" { self.rr("slut").s } else { self.rr(id).s } }
    /// när Malin börjar (tysta rader: 0,25 s in)
    pub fn m(&self, id: &str) -> f64 { let r = self.rr(id); r.s + r.malin.first().map_or(0.25, |m| m.1) }
    pub fn ln(&self, id: &str) -> f64 { self.rr(id).malin.first().map_or(0., |m| self.rost[m.0 - 1]) }
    /// svaret: 0,2 s efter repliken
    pub fn sv(&self, id: &str) -> f64 { self.m(id) + self.ln(id) + 0.2 }
    pub fn rad_vid(&self, t: f64) -> &Rad { &self.rad[self.rad.iter().rposition(|r| r.s <= t).unwrap_or(0)] }

    pub fn glid_u(g: &Glid, t: f64) -> f64 {
        let tb = &g.tab;
        let u = k01((t - g.a) / (g.b - g.a)) * (tb.len() - 1) as f64;
        let i = u.floor() as usize;
        if i >= tb.len() - 1 { 1. } else { mix(tb[i], tb[i + 1], u - i as f64) }
    }
    pub fn skr(&self, t: f64) -> (bool, bool) { (t >= self.pa_l, t >= self.pa_r) }
    pub fn sitt34(&self, t: f64) -> f64 { e(t, self.duns34 - 0.15, self.duns34) * (1. - e(t, self.upp34[0], self.upp34[0] + 0.7)) }
    /// i drivan: andel av höjden under snön
    pub fn nere(&self, t: f64) -> f64 {
        if t < self.drivtid[1] - 0.05 || t > self.ur[1] + 0.3 { return 0.; }
        let studs = |a: f64, d: f64| { let u = (t - a) / d; if u <= 0. { 0. } else { 1. + 0.10 * (PI * k01((u - 0.6) / 1.2)).sin() - if u < 1. { 1. - e5(u) } else { 0. } } };
        let mut n = 0.80 * e(t, self.drivtid[1] - 0.05, self.drivtid[1] + 0.15);
        n -= 0.21 * studs(self.oraupp, 0.28);
        n += 0.10 * gatek(t, self.duck, self.duck + 0.55, 0.2);
        n * (1. - e(t, self.ur[0], self.ur[1]))
    }
    pub fn kanin_pos(&self, t: f64) -> V3 {
        let (mut x, mut z, mut y) = (P0[0], P0[1], 0.);
        let hopp = |y: &mut f64, a: f64, d: f64, h: f64| { let u = (t - a) / d; if u > 0. && u < 1. { *y += h * (PI * u).sin(); } };
        let h4 = self.hopp4;
        if t >= h4[0] {
            let i = (((t - h4[0]) / 0.45).floor() as usize).min(2);
            let w = k01((t - h4[i]) / 0.4);
            let u = (i as f64 + e5(w)) / 3.;
            x = mix(P0[0], KANT[0], u); z = mix(P0[1], KANT[1], u); hopp(&mut y, h4[i], 0.4, 0.05);
        }
        let isv = pa(180.);
        if t >= self.res_gl - 0.15 { let u = e(t, self.res_gl - 0.15, self.res_duns); x = mix(KANT[0], isv[0], u); z = mix(KANT[1], isv[1], u); hopp(&mut y, self.res_gl - 0.15, 0.3, 0.018); }
        let glid = |g: &Glid, x: &mut f64, z: &mut f64| if t >= g.a { let [px, pz] = pa(mix(g.t0, g.t1, Self::glid_u(g, t))); *x = px; *z = pz; };
        glid(&self.gl[0], &mut x, &mut z);
        let (dt, ut, st24) = (self.drivtid, self.ut, self.steg24);
        if t >= dt[0] && t < ut[1] + 0.01 {
            let st = pa(self.gl[0].t1); let u = k01((t - dt[0]) / (dt[1] - dt[0]));
            x = mix(st[0], DRIVAN[0], u); z = mix(st[1], DRIVAN[1], k01(u * 1.8)); hopp(&mut y, dt[0] + 0.05, 0.15, 0.012); hopp(&mut y, dt[1] - 0.24, 0.3, 0.03);
        }
        if t >= ut[0] && t < st24[1] + 0.01 {
            let u = e(t, ut[0], ut[1]);
            x = mix(DRIVAN[0], FRAMD[0], u); z = mix(DRIVAN[1], FRAMD[1], e(t, ut[0] + 0.2, ut[1] - 0.08)); hopp(&mut y, ut[0], ut[1] - ut[0], 0.115);
        }
        let in24 = pa(15.);
        if t >= st24[0] && t < self.gl[1].a {
            let (u1, u2) = (e(t, st24[0], st24[0] + 0.4), e(t, st24[0] + 0.45, st24[1]));
            x = mix(mix(FRAMD[0], STEGW[0], u1), in24[0], u2); z = mix(mix(FRAMD[1], STEGW[1], u1), in24[1], u2); hopp(&mut y, st24[0], 0.4, 0.014); hopp(&mut y, st24[0] + 0.45, 0.4, 0.014);
        }
        for g in &self.gl[1..] { glid(g, &mut x, &mut z); }
        hopp(&mut y, self.h34, 0.45, 0.06);
        if t >= self.land34 { x += 0.05 * e(t, self.land34, self.duns34 + 0.2); }
        y -= FH * self.nere(t);
        let (l, r) = self.skr(t);
        [x, IS_Y + y + LYFT * if l || r { 1. - self.sitt34(t) } else { 0. }, z]
    }
    /// glidningens riktning i x och fart, och vilken glidtur
    pub fn glid_info(&self, t: f64) -> Option<(f64, f64, usize)> {
        for (i, g) in self.gl.iter().enumerate() {
            if t > g.a - 0.05 && t < (if g.drivan { self.drivtid[1] } else { g.b }) + 0.05 {
                let (p0, p1) = (self.kanin_pos(t - 0.05), self.kanin_pos(t + 0.05));
                let dx = p1[0] - p0[0];
                let fart = dx.hypot(p1[2] - p0[2]) / 0.1;
                return Some(((dx / 0.1 / fart.max(0.05) * 1.4).clamp(-1., 1.), fart, i));
            }
        }
        None
    }
    pub fn jippi(&self, t: f64, id: &str) -> f64 {
        let u = (t - self.sv(id) - 0.1) / 0.46;
        if u <= 0. || u >= 2. { 0. } else { (PI * (u % 1.)).sin() * if u < 1. { 1. } else { 0.7 } }
    }
    /// kaninens plats i bild, med jippi-hoppen (bildruta: kp.y += 0,026·jippi)
    pub fn kanin(&self, t: f64) -> V3 { let mut k = self.kanin_pos(t); for id in ["13", "32"] { k[1] += 0.026 * self.jippi(t, id); } k }

    pub fn ag_u(g: &AGlid, t: f64) -> f64 { 1. - (1. - k01((t - g.a) / (g.b - g.a))).powf(2.2) }

    pub fn ank_lage(&self, t: f64) -> AnkLage {
        let (s, m, sv, ln) = (|id| self.s(id), |id| self.m(id), |id| self.sv(id), |id| self.ln(id));
        let tt = 2. * PI;
        let skr = if t >= self.apa[1] { 2 } else if t >= self.apa[0] { 1 } else { 0 };
        let mut p = Fagel { t, blink: if (t + 0.7) % 3.1 < 0.12 { 1. } else { 0. }, skr, ..Default::default() };
        let pip = |p: &mut Fagel, a: f64| p.oppen = p.oppen.max(bump(a, a + 0.3, t, 0.08));
        let pip2 = |p: &mut Fagel, a: f64| p.oppen = p.oppen.max(0.5 * bump(a, a + 0.16, t, 0.07));
        let fl = |p: &mut Fagel, a: f64, d: f64, k: f64| p.flax = p.flax.max(k * bump(a, a + d, t, 0.12));
        let (mut x, mut y, mut z, mut rot, mut sx, mut sy, mut mark) = (0., 0., 0., 0., 1., 1., false);
        let flyg = |c: &Kurva, [a, b]: [f64; 2], p: &mut Fagel| {
            let u = e5((t - a) / (b - a));
            let q = c.vid(u);
            let dx = c.vid((u + 0.005).min(1.))[0] - c.vid((u - 0.005).max(0.))[0];
            p.flax = 1. - 0.6 * e(t, b - 0.35, b); p.ben = 1. - e(t, b - 0.4, b - 0.05);
            (q[0], q[1] + 0.008 * (t * 8.).sin() * (PI * u).sin(), q[2], -6. * (PI * u).sin(), (dx * 220.).tanh())
        };
        let (inf, utf, land) = (self.inflyg, self.utflyg, self.land);
        if t < inf[0] { return AnkLage { x: 0., y: SIDA, z: 0., rot: 0., sx: 1., sy: 1., p, syns: false, mark }; }
        if t < inf[1] { (x, y, z, rot, sx) = flyg(&self.bana_in, inf, &mut p); }
        else if t < utf[0] {
            [x, y, z] = self.perch; fl(&mut p, inf[1] - 0.05, 0.4, 0.5);
            for a in [inf[1] + 0.1, s("26") + 0.2, s("26") + 0.55, s("26") + 3.45, s("26") + 4.0] { pip(&mut p, a); }
            for a in [s("26") + 0.2, s("26") + 0.55, s("26") + 3.45, s("26") + 4.0] { let u = (t - a) / 0.3; if u > 0. && u < 1. { y += 0.014 * (PI * u).sin(); sy += 0.06 * (PI * u).sin(); } }
            fl(&mut p, utf[0] - 0.3, 0.4, 0.6);
            let v = inf[1] + 0.9; let u = k01((t - v + 0.2) / 0.4);
            y += 0.02 * (PI * u).sin(); sy += 0.05 * (PI * u).sin(); sx = if t >= v { -1. } else { 1. };
        } else if t < land { (x, y, z, rot, _) = flyg(&self.bana_ut, utf, &mut p); sx = -1.; }
        else {
            mark = true;
            let u = e(t, land, land + 0.45); x = mix(ALAND[0], AIS[0], u); z = mix(ALAND[1], AIS[1], u); y = SIDA;
            let au = self.aupp;
            let sitt = e(t, land + 0.25, land + 0.45) * (1. - e(t, au[1] - 0.3, au[1]));
            rot += 24. * sitt; y -= 0.004 * sitt; fl(&mut p, land - 0.05, 0.65, 0.8);
            { let g = gatek(t, au[0], au[1], 0.2); let f = tt * 2.6 * (t - au[0]); if g > 0. { rot += 9. * g * (f * 1.3).sin(); x += 0.008 * g * f.sin(); p.flax = p.flax.max(0.7 * g); } }
            { let a = sv("28") + 0.8; let g = gatek(t, a, a + 0.6, 0.12); rot += 7. * g * ((t - a) * 30.).sin(); }
            for h in self.apa { let u = (t - h) / 0.3; if u > 0. && u < 1. { y += 0.012 * (PI * u).sin(); } }
            { let a = s("29d") + 0.2; for h in [a, a + 0.55] { let u = (t - h) / 0.42; if u > 0. && u < 1. { y += 0.025 * (PI * u).sin(); sy += 0.06 * (PI * u).sin(); } } fl(&mut p, a - 0.05, 1.2, 0.8); }
            for g in &self.agl { if t >= g.a {
                let v = Self::ag_u(g, t); let st = if g.inn { AIS } else { pa(g.t0) }; let q = pa(mix(g.t0, g.t1, v)); let w = if g.inn { e(t, g.a, g.a + 1.0) } else { 1. };
                x = mix(st[0], q[0], w); z = mix(st[1], q[1], w);
            } }
            let fk = self.fkom;
            if t >= fk[0] { let q = pa(self.agl[0].t1); let u = e(t, fk[0], fk[1]); x = mix(q[0], AHEM[0], u); z = mix(q[1], AHEM[1], u); }
            for [a, b] in self.agl.iter().map(|g| [g.a, g.b]).chain([fk]) {
                let k = gatek(t, a, b + 0.2, 0.25);
                if k > 0. { rot -= 6. * k; p.flax = p.flax.max(0.3 * k); y += 0.004 * k * (tt * 1.6 * (t - a)).sin().abs(); }
            }
            for (a, d) in [(sv("31"), 1.0), (sv("39"), 1.2), (self.apa[1] + 0.3, 1.0), (fk[1] + 0.05, 0.9)] {
                fl(&mut p, a, d, 0.9); let u = (t - a - 0.1) / 0.4; if u > 0. && u < 1. { y += 0.02 * (PI * u).sin(); }
            }
            { let a = m("42") + 0.5; fl(&mut p, a, ln("42") + 0.9, 1.0); }
            for a in [land - 0.3, sv("28") + 0.8, sv("29"), sv("29c") + 1.1, sv("31"), fk[1] + 0.1, sv("39")] { pip(&mut p, a); }
            if t > s("29b") && t < s("29d") { rot -= 5. * gate(t, s("29b"), s("29d")); }
            for a in self.pick {
                let u = t - a; if u < 0. || u > 1.75 { continue; }
                p.pick = pick_vinkel(u); pip2(&mut p, a + 1.22); pip2(&mut p, a + 1.42);
                if u > 0.30 && u < 0.36 || u > 0.66 && u < 0.72 { p.blink = 1.; }
            }
            { let a = s("36") + 0.3; let g = gatek(t, a, a + 0.9, 0.15); sy += 0.06 * g; sx = -1. - 0.05 * g; rot += 2.5 * g * ((t - a) * 42.).sin(); p.flax = p.flax.max(0.25 * g); }
            for a in [s("31b") + 0.4, s("35") + 2.7, s("37") + 1.8, s("42") - 0.1] { fl(&mut p, a, 0.45, 0.4); }
            for (a, d, v) in [(s("32") + 0.3, 1.6, 9.), (s("33") + 0.4, 1.8, -8.), (s("38") + 1.0, 1.0, 8.)] { rot += v * gatek(t, a, a + d, 0.3); }
            if sx > -1. { sx = -1.; }
            if p.skr > 0 { y += ALYFT; }
        }
        if t >= inf[1] && !(t >= utf[0] && t < land) { sy += 0.022 * (2. * PI * 0.75 * t).sin(); rot += 1.5 * (2. * PI * 0.21 * t + 1.).sin(); }
        if mark && p.skr > 0 && rot < 0. { let r = rot * PI / 180.; let fram = 236. * r.sin() - 59. * r.cos(); y += (-59. - fram).max(0.) * BE * sy; }
        let sg = if sx == 0. { 1. } else { sx.signum() };
        AnkLage { x, y, z, rot: rot * sg, sx, sy, p, syns: true, mark }
    }
    /// fågelns fotpunkt på sidan (fpos)
    pub fn fpos(&self, t: f64) -> V3 { let a = self.ank_lage(t); [a.x, SIDA, a.z] }
    /// kaninens fotpunkt på sidan (fot)
    pub fn fot(&self, t: f64) -> V3 { let q = self.kanin_pos(t); [q[0], SIDA, q[2]] }
    pub fn mitt(a: V3, b: V3, k: f64) -> V3 { let m = lerp3(a, b, k); [m[0], SIDA, m[2]] }
}

/// farten ur skären: varje skär knuffar på, isen bromsar, glidningen stannar mjukt (drivan: går för fort in i drivan)
fn fart_tabell(g: &Glid) -> Vec<f64> {
    let n = 300;
    let dt = (g.b - g.a) / n as f64;
    let mut ut = vec![0.];
    let (mut v, mut s) = (0., 0.);
    for i in 1..=n {
        let t = g.a + i as f64 * dt;
        for &tp in &g.push { let u = (t - tp) / 0.32; if u > 0. && u < 1. { v += 2.6 * (PI * u).sin() * dt; } }
        v -= v * g.fr * dt;
        if let Some((a, k)) = g.lut { if t > a { v += k * dt; } }
        s += v * (if g.drivan { 1. } else { 1. - e5((t - (g.b - 0.6)) / 0.6) }) * dt;
        ut.push(s);
    }
    ut.iter().map(|x| x / s).collect()
}
