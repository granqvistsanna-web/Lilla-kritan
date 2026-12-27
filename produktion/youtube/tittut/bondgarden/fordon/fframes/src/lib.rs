//! 121 Tittut med fordonen i sandlådan, i fframes (2026-12-18). Sandlådan byggs i three.js (../sandladan/sandladan.js) och exporteras
//! till data/ med produktion/fframes-bok/exportera-scen.mjs. Utseendet sedan 2026-12-25 (Sanna valde prov C: "place the items closer and
//! sand pile a bit closer to viewer for some dimension", "no edges left and right", "white bg"): enfärgad ljus bakgrund (färgerna står i sandladan.js F), sakerna tätt i en triangel
//! i djupled (tornet bak till vänster, högen främst, hinken bak till höger), kameran uppifrån och solen snett bakifrån.
//! Leken (Sanna 2026-12-18: "show one fordon and then it will hide. but we wont see where it drives so its more suprising"):
//! ett fordon i taget kör in och tutar, kör ut ur bild ("Borta!"), sedan står alla tre gömställena i bild och barnet letar:
//! traktorn bakom klosstornet, grävskopan bakom sandhögen (en kik i hinken först), lastbilen i hinken. Finalen "Så nära!", namnen, hej då.
//! Kameran ser uppifrån: det som gömmer sig måste rymmas bakom saken även så (prova med sandladan/index.html?vy=hel&stall=…).
//! Fordonen är riggar i 3D (varje del ett urklipp, hjulen vrids, armen och flaket har sina vridpunkter) som Rust flyttar efter namn.
//! Repliker: ../rost.txt (assets/ljud/roster/tittut/fordon-sand). Inget går genom något: vägarna går runt klossarna, högen och hinken.
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, svgr};
use kritan::bild::{self, v};
use kritan::kamera::{Kam, Kamera, V3, VyVal};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::varld::Varld;
use serde_json::{Value, json};
use std::collections::HashMap;
use std::f64::consts::PI;

pub const WIDTH: usize = 1920;
pub const HEIGHT: usize = 1080;
const FPS: usize = 30;

const RM: &str = "assets/ljud/roster/tittut/fordon-sand";
/// sandlådans mark (bok-parm.js SIDA) och gömställena (sandladan.js GOM), vägen där fordonen kör (z)
const Y0: f64 = 0.075;
const TORN: [f64; 2] = [-0.52, -0.3];
const HOG: [f64; 2] = [0.06, 0.14];
const HINK: [f64; 2] = [0.62, -0.26];
/// bakom sandhögen (högen når z −0,15): grävskopans gömställe, och traktorns när den retas
const BAKOM: f64 = -0.26;
/// traktorns gömställe bakom tornet (fyrkantens baksida z −0,44) och lastbilens i hinken
const TORN_Z: f64 = TORN[1] - 0.24;
const I_HINK: f64 = HINK[0] + 0.02;
/// vägen framför högen (högen når z 0,43)
const VAG: f64 = 0.62;
/// canvasens filter i index.html (saturate(1.14) contrast(1.06)) som en färgmatris
const GRADERING: &str = "1.1768 -0.1061 -0.0107 0 -0.03  -0.0316 1.1023 -0.0107 0 -0.03  -0.0316 -0.1061 1.1977 0 -0.03  0 0 0 1 0";

// ---------- hjälpare ----------
fn clamp(k: f64) -> f64 { k.clamp(0., 1.) }
fn lerp(a: f64, b: f64, k: f64) -> f64 { a + (b - a) * k }
fn mjuk(k: f64) -> f64 { let k = clamp(k); k * k * (3. - 2. * k) }
fn del(a: f64, b: f64, t: f64) -> f64 { clamp((t - a) / (b - a)) }
/// poppar upp med en liten översväng (0 → 1,1 → 1)
fn studs(k: f64) -> f64 { if k <= 0. { 0. } else if k >= 1. { 1. } else { let k = k - 1.; 1. + 2.7 * k * k * k + 1.7 * k * k } }
/// vinkel till (−π, π]
fn varv(a: f64) -> f64 { (a + PI).rem_euclid(2. * PI) - PI }
/// titeln börjar poppa (s)
const TITEL_T: f64 = 0.3;
/// nyckelbilder [(t, v)]: mjukt mellan två, stilla före första och efter sista
fn spar(k: &[(f64, f64)], t: f64) -> f64 {
    if k.is_empty() { return 0.; }
    if t <= k[0].0 { return k[0].1; }
    // korta steg (kurvornas täta punkter) rakt, längre mjukt in och ut
    for i in 1..k.len() { if t < k[i].0 { let u = del(k[i - 1].0, k[i].0, t); return lerp(k[i - 1].1, k[i].1, if k[i].0 - k[i - 1].0 < 0.15 { u } else { mjuk(u) }); } }
    k[k.len() - 1].1
}
/// en dämpad svängning som börjar vid t0
fn svang(t: f64, t0: f64, f: f64, d: f64) -> f64 { if t < t0 { 0. } else { (2. * PI * f * (t - t0)).sin() * (-d * (t - t0)).exp() } }
fn v3(x: f64, y: f64, z: f64) -> Vec3 { vec3(x as f32, y as f32, z as f32) }


// ---------- fordonen: riggarna i scen.glb (sandladan.js RIGG). Spåren är nyckelbilder i meter och grader ----------
struct Fordon {
    g: NodeId, sk: NodeId, hjul: Vec<(NodeId, f64)>, arm: Option<NodeId>, skopa: Option<NodeId>,
    x: Vec<(f64, f64)>, z: Vec<(f64, f64)>, y: Vec<(f64, f64)>, armv: Vec<(f64, f64)>, vand: Vec<(f64, bool)>,
    gung: Vec<f64>, tut: Vec<f64>,
    /// när den backar (fronten pekar bort från färdriktningen)
    backa: Vec<(f64, f64)>,
    /// räknat i forbered(): riktning (rad runt y) och körd sträcka per bildruta
    rikt: Vec<f64>, odo: Vec<f64>,
    sk_rot: Quat,
    /// riktningen låst (en knuff i sidled bakom tornet: fordonet vrider sig inte)
    las: Vec<(f64, f64)>,
}
impl Fordon {
    /// r: hjulens radie i px (riggen) och meter per px (höjden / (mark − topp))
    fn new(v: &Varld, namn: &str, hjul_r: &[f64], e: f64) -> Self {
        let n = |d: &str| v.finns(&format!("{namn} {d}"));
        Fordon {
            g: v.hitta(namn), sk: v.hitta(&format!("{namn} skugga")),
            hjul: hjul_r.iter().enumerate().map(|(i, r)| (v.hitta(&format!("{namn} hjul {i}")), r * e)).collect(),
            arm: n("arm"), skopa: n("skopa"),
            x: vec![(0., -3.)], z: vec![(0., VAG)], y: vec![(0., 0.)], armv: vec![(0., 0.)], vand: vec![(0., false)], gung: vec![], tut: vec![],
            backa: vec![], rikt: vec![], odo: vec![], las: vec![], sk_rot: v.scen[v.hitta(&format!("{namn} skugga"))].rotation,
        }
    }
    fn pos(&self, t: f64) -> (f64, f64) { (spar(&self.x, t), spar(&self.z, t)) }
    /// flyttar fordonet direkt (utom bild): x, z, lyft och vändning
    fn hopp(&mut self, t: f64, x: f64, z: f64, y: f64, vand: bool) {
        let (a, b) = self.pos(t - 0.001); let c = spar(&self.y, t - 0.001);
        self.x.extend([(t - 0.001, a), (t, x)]); self.z.extend([(t - 0.001, b), (t, z)]); self.y.extend([(t - 0.001, c), (t, y)]); self.vand.push((t, vand));
    }
    /// kör till (x1, z1) med farten v (m/s); ger tiden då den är framme
    fn kor(&mut self, t0: f64, x1: f64, z1: f64, v: f64) -> f64 {
        let (x0, z0) = self.pos(t0);
        let t1 = t0 + (0.5f64).max((x1 - x0).hypot(z1 - z0) / v);
        self.x.extend([(t0, x0), (t1, x1)]); self.z.extend([(t0, z0), (t1, z1)]);
        t1
    }
    /// kör en mjuk kurva (Catmull-Rom) genom punkterna med farten v, långsamt i början och slutet; ger tiden då den är framme
    fn kurva(&mut self, t0: f64, pts: &[(f64, f64)], v: f64) -> f64 {
        let mut p = vec![self.pos(t0)]; p.extend_from_slice(pts);
        let mut q = vec![p[0]];
        for i in 0..p.len() - 1 {
            let (a, b, c, d) = (p[i.saturating_sub(1)], p[i], p[i + 1], p[(i + 2).min(p.len() - 1)]);
            for k in 1..=24 { let u = k as f64 / 24.;
                let cr = |a: f64, b: f64, c: f64, d: f64| 0.5 * (2. * b + (c - a) * u + (2. * a - 5. * b + 4. * c - d) * u * u + (3. * b - a - 3. * c + d) * u * u * u);
                q.push((cr(a.0, b.0, c.0, d.0), cr(a.1, b.1, c.1, d.1))); }
        }
        let mut l = vec![0.]; for w in q.windows(2) { l.push(l.last().unwrap() + (w[1].0 - w[0].0).hypot(w[1].1 - w[0].1)); }
        let (tot, dur) = (*l.last().unwrap(), (*l.last().unwrap() / v).max(0.5));
        for (pt, li) in q.iter().zip(&l) { let tt = t0 + 0.002 + dur * (1. - 2. * li / tot).clamp(-1., 1.).acos() / PI; self.x.push((tt, pt.0)); self.z.push((tt, pt.1)); }
        t0 + dur
    }
    /// tar bort fordonet ur världen vid t (spåret efter t stryks)
    fn bort(&mut self, t: f64) {
        let (x, z) = self.pos(t);
        self.x.retain(|k| k.0 < t); self.z.retain(|k| k.0 < t);
        self.x.extend([(t, x), (t + 0.001, -3.)]); self.z.extend([(t, z), (t + 0.001, VAG)]);
    }
    /// första tiden mellan t0 och t1 då fordonet är ute ur bilden: |x − cx| > w (cx: bildens mitt)
    fn nar_ut(&self, t0: f64, t1: f64, cx: f64, w: f64) -> f64 { let mut t = t0; while t < t1 { if (self.pos(t).0 - cx).abs() > w { return t; } t += 0.02; } t1 }
    /// riktningen följer färdriktningen (vänder i kurvorna, backar baklänges) och sträckan driver hjulen
    fn forbered(&mut self, langd: f64) {
        let dt = 1. / FPS as f64;
        let mut vand = self.vand.clone(); vand.sort_by(|a, b| a.0.total_cmp(&b.0));
        let (mut h, mut s, mut vi) = (0., 0., 0);
        for i in 0..=((langd * FPS as f64) as usize + 2) {
            let t = i as f64 * dt;
            while vi < vand.len() && vand[vi].0 <= t { h = if vand[vi].1 { PI } else { 0. }; vi += 1; }
            let ((x0, z0), (x1, z1)) = (self.pos(t - dt / 2.), self.pos(t + dt / 2.));
            let d = (x1 - x0).hypot(z1 - z0);
            if d / dt > 0.03 && d / dt < 4. && !self.las.iter().any(|&(a, b)| t >= a && t <= b) {
                // en bildruta till godo i var ände: backningens sista ruta hamnade annars utanför spannet och vred fordonet 54° på stället (kontroll.py)
                let back = self.backa.iter().any(|&(a, b)| t >= a - dt && t <= b + dt);
                let m = (-(z1 - z0)).atan2(x1 - x0) + if back { PI } else { 0. };
                // svänger med sträckan (som förr i full fart, 0,3 per bildruta), inte med tiden: annars vred sig fordonet på stället när det startade åt ett nytt håll
                h += varv(m - h) * (d / 0.05).min(0.3);
                s += if back { -d } else { d };
            }
            self.rikt.push(h); self.odo.push(s);
        }
    }
    fn lyft(&mut self, t0: f64, t1: f64, y: f64) { let a = spar(&self.y, t0); self.y.extend([(t0, a), (t1, y)]); }
    fn arm(&mut self, t0: f64, t1: f64, grader: f64) { let a = spar(&self.armv, t0); self.armv.extend([(t0, a), (t1, grader)]); }

    fn satt(&self, s: &mut Scene, t: f64) {
        let (x, z) = self.pos(t);
        let syns = x > -2.5 && x < 2.5;
        s[self.g].visible = syns; s[self.sk].visible = false;
        if !syns { return; }
        let y = spar(&self.y, t);
        let i = ((t * FPS as f64).round() as usize).min(self.rikt.len() - 1);
        let (h, od) = (self.rikt[i], self.odo[i]);
        let fart = ((self.pos(t + 0.02).0 - self.pos(t - 0.02).0).hypot(self.pos(t + 0.02).1 - self.pos(t - 0.02).1) / 0.04 / 0.3).min(1.);
        let mut dy = fart * 0.0012 * (t * 38.).sin();
        let mut rot = 0.;
        for &t0 in &self.gung { if t >= t0 && t < t0 + 1.4 { rot += 2.6 * (-3. * (t - t0)).exp() * ((t - t0) * 9.).sin(); } }
        for &t0 in &self.tut { if t >= t0 && t < t0 + 0.5 { dy += 0.01 * (PI * (t - t0) / 0.5).sin(); } }
        s[self.g].position = v3(x, Y0 + y + dy, z);
        // riktningen runt y (3D-leksakerna svänger och vänder), lite gung runt sin egen längdaxel
        s[self.g].rotation = Quat::from_rotation_y(h as f32) * Quat::from_rotation_z((rot.to_radians() * 0.4) as f32);
        for &(id, r) in &self.hjul { s[id].rotation = Quat::from_rotation_z((-od / r) as f32); }
        if let Some(a) = self.arm { s[a].rotation = Quat::from_rotation_z(spar(&self.armv, t).to_radians() as f32); }
        // skuggan på marken: tonar bort när fordonet är under sanden
        s[self.sk].visible = y > -0.04;
        s[self.sk].position = v3(x, Y0 + 0.0009, z + 0.006);
        s[self.sk].rotation = Quat::from_rotation_y(h as f32) * self.sk_rot;
        let k = clamp(1. + y / 0.04) as f32; s[self.sk].scale = vec3(k, 1., k);
    }
}


/// tidslinjen medan den byggs: ljuden (window.LJUD-formen) och replikernas längder
struct Bygg { ljud: Vec<Value>, langd: HashMap<String, f64>, tur: HashMap<String, u32> }
impl Bygg {
    fn sag(&mut self, t: f64, n: &str) -> f64 { self.ljud.push(json!({ "t": t, "fil": format!("{RM}/{n}.m4a"), "vol": 2.5 })); t + self.langd[n] }
    fn fx(&mut self, t: f64, n: &str, vol: f64, extra: Value) {
        let antal = match n { "tuta-tut" => 5, "brum" => 7, "hopp-mjuk" => 6, "tuff-tuff" | "sand" | "studs" | "pop" | "glitter" | "swoosh" | "skrrrrt-lang" | "duns" => 4, "skrammel" | "glimt" | "rull" | "traktor-leksak" | "gravskopa-leksak" | "lastbil-leksak" | "traktor-kik" | "gravskopa-arm" | "lastbil-kik" => 2, _ => 1 };
        let k = self.tur.entry(n.into()).or_insert(0);
        *k = *k % antal + 1;
        let mut c = json!({ "t": t, "fil": format!("assets/ljud/effekter/{n}/{n}-{k}.m4a"), "vol": vol });
        if let Value::Object(m) = extra { for (a, b) in m { c[a.as_str()] = b; } }
        self.ljud.push(c);
    }
    /// leksakstutan, en ton per fordon (Sanna 2026-12-18: den förra lät som en fågel)
    fn tut(&mut self, t: f64, nr: usize, vol: f64) { self.ljud.push(json!({ "t": t, "fil": format!("assets/ljud/effekter/leksakstut/leksakstut-{}.m4a", nr + 1), "vol": vol })); }
    fn motor(&mut self, t0: f64, t1: f64, n: &str, vol: f64) { self.fx(t0, n, vol, json!({ "loop": true, "langd": t1 - t0, "fade": 0.4 })); }
}

const ANDAS: f64 = 0.45;
/// grävskopan gömd bakom sandhögen, vänd åt vänster: hytten bakom högens topp
const GRAV_X: f64 = HOG[0] + 0.045;
/// när "ut" börjar i tittut-tagningarna (energin, 2026-12-18)
const UT: [f64; 4] = [0.2, 0.22, 0.22, 0.24];

pub struct Tittut {
    rot: String,
    ljud: Vec<Ljud>,
    duration: f64,
    scen: Scene,
    renderer: Renderer,
    kam: Vec<Kam>,
    f: [Fordon; 3],
    hog: NodeId, hink: NodeId, cirkel: NodeId, klump: NodeId, skopa: NodeId,
    hink_rot: Quat, cirkel_rot: Quat, hog_skala: Vec3,
    /// traktorn knuffar fyrkanten bakom tornet och den gula cirkeln rullar ner och iväg (Sanna 2026-12-18: "maybe a fordon drive on a kloss and the yellow circle roll away")
    fyrkant: NodeId, fyrkant_rot: Quat, cirkel_pos: Vec3, knuff: f64, trill: f64,
    bukt: Vec<f64>, vicka: Vec<f64>, rulla: Vec<f64>,
    klump_t: [f64; 2], skaka: [f64; 2],
    korn: Vec<Korn>, korn_farg: Vec<Rgb>, korn_nod: NodeId,
    /// titeln i himlen: bokstävernas noder och höjd
    bokstaver: Vec<(NodeId, f32)>,
    /// när kritringen börjar
    iris: f64,
}
impl std::fmt::Debug for Tittut { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Tittut") } }

/// en vy runt målet (x, y, z): avstånd d, vinkel v grader, kameran dy över målet (085:s V())
fn vy(x: f64, y: f64, d: f64, v: f64, dy: f64, z: f64) -> impl Fn(Option<V3>) -> ([f64; 3], [f64; 3], f64) { vyf(x, y, d, v, dy, z, 30.) }
fn vyf(x: f64, y: f64, d: f64, v: f64, dy: f64, z: f64, fov: f64) -> impl Fn(Option<V3>) -> ([f64; 3], [f64; 3], f64) {
    move |_| { let a = v.to_radians(); ([x + d * a.sin(), y + dy, z + d * a.cos()], [x, y, z], fov) }
}

/// cirkelklossen (radie 0,1, tjocklek 0,14, i tornets koordinater; fyrkanten är ±0,18 bred och 0,36 hög): när den trillar
const CIRKEL_R: f64 = 0.1;
const KLOSS_TJ: f32 = 0.14;
/// rullar till kanten 0,35 s, över hörnet 0,25 s, faller 0,25 s (landar), ett litet studs, rullar iväg mot kameran och står still vid TRILL_SLUT
const TRILL_LAND: f64 = 0.85;
const TRILL_SLUT: f64 = 2.9;
/// cirkelns mitt (tornets koordinater), vridning runt y och rullvinkel, u sekunder efter att den börjat trilla.
/// Mitten ligger alltid utanför fyrkanten (över toppen, på bågen runt hörnet, sedan utanför sidan) och landar på sanden till vänster om sandhögen
fn trilla(p0: Vec3, u: f64) -> (Vec3, f64, f64) {
    let (x0, y0, z0) = (p0.x as f64, p0.y as f64, p0.z as f64 - KLOSS_TJ as f64 / 2.);
    let (hx, hy, r) = (0.18, 0.36, CIRKEL_R);
    let phi0 = 0.2;
    let c = |x: f64, y: f64, z: f64| vec3(x as f32, y as f32, z as f32);
    // vägen på sanden: en u-sväng från landningen fram mot kameran och tillbaka åt vänster, där den stannar med framsidan mot oss framför fyrkanten
    // (världen x −0,22 → −0,42, z −0,39 → −0,11). Bakkanten håller sig framför fyrkantens framsida (z −0,30), till vänster om sandhögen (som börjar vid x −0,35)
    // Den landar rullande åt höger, som på fyrkanten, och svänger sedan på sanden (förr vreds den 90° i luften, QA 26/12)
    let p = [(0.30, z0), (0.45, z0), (0.45, z0 + 0.28), (0.10, z0 + 0.28)];
    let bez = |v: f64| { let w = 1. - v; let f = |a: f64, b: f64, c: f64, d: f64| w * w * w * a + 3. * w * w * v * b + 3. * w * v * v * c + v * v * v * d; (f(p[0].0, p[1].0, p[2].0, p[3].0), f(p[0].1, p[1].1, p[2].1, p[3].1)) };
    let psi_e = |v: f64| { let e = 1e-4; let (a, b) = (bez((v - e).max(0.)), bez((v + e).min(1.))); (-(b.1 - a.1)).atan2(b.0 - a.0) };   // rullar framåt längs bågen
    let rull_a = (hx - x0) / r;
    if u < 0.35 { let k = u / 0.35; let k = k * k; return (c(lerp(x0, hx, k), y0, z0), 0., phi0 - rull_a * k); }
    if u < 0.6 { let k = (u - 0.35) / 0.25; let k = k * k; let th = PI / 2. * (1. - k);
        return (c(hx + r * th.cos(), (hy + r * th.sin()).max(y0.min(hy + r)), z0), 0., phi0 - rull_a - PI / 2. * k); }
    let phi1 = phi0 - rull_a - PI / 2.;
    if u < TRILL_LAND { let k = (u - 0.6) / (TRILL_LAND - 0.6);
        return (c(lerp(hx + r, p[0].0, k), hy - (hy - r) * k * k, z0), 0., phi1 - 1.2 * k); }
    let phi2 = phi1 - 1.2;
    // längs bågen: sträckan avtar mjukt (rullar ut), rullvinkeln följer sträckan
    let n = 80; let mut l = vec![0.]; for i in 1..=n { let (a, b) = (bez((i - 1) as f64 / n as f64), bez(i as f64 / n as f64)); l.push(l[i - 1] + (b.0 - a.0).hypot(b.1 - a.1)); }
    let tot = l[n]; let k = clamp((u - TRILL_LAND) / (TRILL_SLUT - TRILL_LAND)); let sd = tot * (1. - (1. - k).powf(1.6));
    let i = l.iter().position(|&x| x >= sd).unwrap_or(n).max(1); let v = ((i - 1) as f64 + clamp((sd - l[i - 1]) / (l[i] - l[i - 1]).max(1e-9))) / n as f64;
    let (x, z) = bez(v);
    let hopp = if u < TRILL_LAND + 0.25 { 0.012 * (PI * (u - TRILL_LAND) / 0.25).sin() } else { 0. };
    (c(x, r + hopp, z), psi_e(v), phi2 - sd / r)
}

/// sanden på skopan (Sanna 2026-12-22 0:36: "make sand fall a bit more natural"): en liten hög av korn som rinner nerför skopans framsida,
/// faller från läppen i en stråle och blir en låg hög på marken. Högen ligger mellan hjulen (smalare än hjulens insidor ±0,03), så grävskopan kör rakt fram över den utan att gå igenom
struct Korn { p: Vec3, r: f64, ordn: f64, mal: Vec3 }
const KORN: usize = 2000;
/// så länge korn släpper från högen (s), glider nerför skopan, och tyngdkraften (m/s², leksaksskala: långsammare än på riktigt så att barnet hinner se)
const RINN: f64 = 0.95;
const GLID: f64 = 0.38;
const TYNGD: f64 = 1.9;
/// skopans extra lutning framåt när den tömmer (grader)
const TIPPA: f64 = -24.;
fn kornen() -> (Vec<Korn>, Vec<Rgb>) {
    let mut fr = 7u32; let mut sl = || { fr = (fr * 9301 + 49297) % 233280; fr as f64 / 233280. };
    let ton = ["#D9B077", "#E3BF89", "#CDA068", "#C4965C", "#E8CA98"].map(hex);
    (0..KORN).map(|_| {
        let (a, d) = (sl() * 2. * PI, sl().sqrt()); let (x, z) = (d * a.cos(), d * a.sin());
        let p = v3(0.028 * x, 0.019 * (1. - d * d).sqrt() * (0.85 + 0.15 * sl()), 0.0255 * z);
        // de främsta (mot läppen) först, lite huller om buller
        let ordn = 0.55 * sl() + 0.45 * (1. - x) / 2.;
        let (b, e) = (sl() * 2. * PI, sl().powf(0.6)); let ut = if sl() < 0.12 { 1.5 } else { 1. };   // några rullar längre ut, bara i x-led
        let mal = v3(0.055 * ut * e * b.cos(), 0.015 * (1. - e * e) * (0.25 + 0.75 * ordn), 0.024 * e * b.sin());
        (Korn { p, r: 0.0014 + 0.0012 * sl() * sl(), ordn, mal }, ton[(sl() * 4.999) as usize])
    }).unzip()
}

impl Tittut {
    pub fn new() -> Self {
        let dir = env!("CARGO_MANIFEST_DIR");
        let rot = std::fs::canonicalize(format!("{dir}/../../../../../..")).unwrap().to_string_lossy().into_owned();
        let data = format!("{dir}/data");
        let mut b = Bygg { ljud: vec![], langd: HashMap::new(), tur: HashMap::new() };
        for l in std::fs::read_to_string(format!("{dir}/../rost.txt")).unwrap().lines().filter(|l| !l.starts_with('#') && !l.trim().is_empty()) {
            let n = l.split_whitespace().next().unwrap();
            b.langd.insert(n.into(), ljud::probe(&format!("{rot}/{RM}/{n}.m4a")).0);
        }

        // världen: sandlådan och riggarna
        let mut vl = Varld::las(&data);
        if let Some(bg) = vl.json["bakgrund"].as_str() { vl.scen.background = Background::Color(hex(bg)); }
        // den vita väggen står mellan solen (snett bakifrån) och sandlådan: den får inte skugga allt
        let vagg = vl.hitta("papperet"); if let Some(m) = vl.scen[vagg].mesh_mut() { m.cast_shadow = false; }
        let traktor = Fordon::new(&vl, "traktor", &[0.068, 0.068, 0.046, 0.046], 1.);   // trä-leksakerna (produktion/sculta/fordon-tra/rigg.json), radie i m
        let mut grav = Fordon::new(&vl, "gravskopa", &[0.05; 4], 1.);
        let tipp = Fordon::new(&vl, "lastbil", &[0.045; 6], 1.);
        grav.armv = vec![(0., 0.)];
        let (hog, hink, cirkel, klump) = (vl.hitta("sandhögen"), vl.hitta("hinken"), vl.hitta("cirkel"), vl.hitta("sandklump"));
        let fyrkant = vl.hitta("fyrkant");
        let (fyrkant_rot, cirkel_pos) = (vl.scen[fyrkant].rotation, vl.scen[cirkel].position);
        let (mut knuff, mut trill) = (f64::MAX, f64::MAX);
        let skopa = grav.skopa.unwrap();
        let (korn, korn_farg) = kornen();
        let korn_nod = vl.scen.add(Node::instanced(Geometry::sphere(1., 8, 6), Material::standard(Rgb::linear(1., 1., 1.)).roughness(1.), Instances::default()).named("sandkorn"));
        let (hink_rot, cirkel_rot, hog_skala) = (vl.scen[hink].rotation, vl.scen[cirkel].rotation, vl.scen[hog].scale);
        let mut f = [traktor, grav, tipp];

        // kameran: vyerna (meter, samma tal som sandladan.js KAM), klipp och glid. Uppifrån, som en spelplan; närbilderna lite lägre
        let mut k = Kamera::ny(|_| 0., |_, _| 0., false);
        k.lagg("himmel", vy(0.0, 1.22, 1.5, 0., 0., -0.55));   // titeln (sandladan.js TITEL)
        k.lagg("hel", vyf(0.05, 0.19, 2.45, -8., 0.85, 0., 24.));   // blicken 5 cm högre än KAM i sandladan.js, kameran på samma plats (det gömda är lika gömt): luft över den gula cirkeln (QA 26/12)
        k.lagg("vag", vy(0.0, 0.14, 1.3, 6., 0.4, VAG));
        k.lagg("torn", vy(TORN[0] - 0.12, 0.24, 1.6, 6., 0.42, TORN[1] + 0.1));
        k.lagg("hog", vy(HOG[0] - 0.22, 0.28, 1.6, 5., 0.34, HOG[1] - 0.06));   // (blicken 11 cm högre än KAM, som i "hel") högen och luckan till vänster där grävskopan kommer fram
        k.lagg("hink", vy(HINK[0] + 0.12, 0.19, 1.45, -6., 0.42, HINK[1] + 0.1));
        k.lagg("retas", vy(0.3, 0.16, 2.0, 6., 0.28, -0.1));   // sandhögen och hinken, lågt och snett från höger: luckan mellan dem syns, och traktorn ryms bakom dem
        k.lagg("nara", vy(-0.1, 0.12, 0.9, 8., 0.2, VAG));
        k.lagg("rad", vy(0.0, 0.16, 1.6, 3., 0.45, VAG));
        let klipp = |k: &mut Kamera, t: f64, n: &str| k.vy(t, n, None, VyVal::default());

        // introt som i Kritans musik (Sanna 2026-12-18: tittut-kortet arkiverat): titeln i himlen bokstav för bokstav, sedan åker kameran ner i sandlådan
        let bokstaver: Vec<(NodeId, f32)> = (0..40).map_while(|i| vl.finns(&format!("bokstav {i}"))).map(|id| (id, vl.scen[id].position.y)).collect();
        for j in 0..bokstaver.len() { if j % 2 == 0 { b.fx(TITEL_T + 0.06 * j as f64 + 0.05, "pop", 0.14, json!({})); } }
        klipp(&mut k, 0., "himmel");
        k.glid(2.7, 2.4, "hel", None); b.fx(2.75, "swoosh", 0.45, json!({}));
        let mut t = b.sag(5.3, "hej-1") + 0.7;

        let (mut bukt, mut vicka, mut rulla): (Vec<f64>, Vec<f64>, Vec<f64>) = (vec![], vec![], vec![]);
        let (mut klump_t, mut skaka) = ([f64::MAX, f64::MAX], [0., 0.]);
        // egna leksaksljud per fordon (Sanna 2026-12-18 1:16: "give fordon unique their own sounds"), ElevenLabs, ljud-original/effekter/fordon/prompter-sfx-tittut.py
        let ljud_sort = ["traktor-leksak", "gravskopa-leksak", "lastbil-leksak"];
        let kik_ljud = ["traktor-kik", "gravskopa-arm", "lastbil-kik"];
        let plats = ["torn", "hog", "hink"];
        // gömställenas bildmitt (x) i närbilderna: rundan slutar när fordonet är ute ur den bilden
        let mitt = [TORN[0] - 0.12, HOG[0] - 0.22, HINK[0] + 0.12];
        // när förra rundans fordon är borta (lastbilen kör ut genom helbilden)
        let mut fri = 0.;
        // ordningen (Sanna 2026-12-18: "first they are behind sandhög and then hink suddenly and then coming in by the edge"):
        // grävskopan bakom sandhögen, lastbilen plötsligt ur hinken, traktorn smyger från klossarna och kommer in från bildkanten
        let ordning = [1usize, 2, 0];
        for (r, &nr) in ordning.iter().enumerate() {
            let (n, rn) = (nr + 1, r + 1);   // n: fordonets repliker (dar, var, fraga, dar-ar-du), rn: rundans (borta, tittut)
            let ls = ljud_sort[nr];
            // 1. fordonet kör in på vägen och stannar mitt i bild, tutar. "Där är traktorn!" Mellan rundorna glider kameran (ett klipp mellan två lika bilder blinkade, Sanna 0:33)
            let a = if nr == 0 {
                // traktorn retas först (Sanna 2026-12-19 1:13: "more teasing hinting by one item then another then reveal"): gömd bakom sandhögen
                // sticker den fram nosen i luckan mellan högen och hinken (högen buktar), sedan, när den smitit bakom hinken, vickar hinken och
                // nosen sticker fram till höger. Sist kör den fram runt hinken och ut på vägen. Malin säger inget förrän den syns, barnet gissar
                k.glid(t, 1.1, "retas", None);
                let tb = (t + 1.7).max(fri + 0.4);
                let (h0, h1) = (HOG[0] + 0.07, 0.29);   // hytten bakom högens topp; nosen når 0,415, hinkens botten börjar vid 0,42
                f[0].hopp(tb - 1.0, h0, BAKOM, 0., false);
                f[0].x.extend([(tb, h0), (tb + 0.5, h1), (tb + 1.1, h1), (tb + 1.5, h0)]); f[0].backa.push((tb + 1.1, tb + 1.5));
                bukt.push(tb - 0.15); b.fx(tb - 0.1, "sand", 0.3, json!({})); b.fx(tb, kik_ljud[0], 0.5, json!({}));
                let t2 = tb + 3.0;
                let (bz, b0, b1) = (HINK[1] - 0.31, HINK[0] + 0.02, HINK[0] + 0.27);   // bakom hinken (kanten vid öppningen når z −0,47), nosen åt höger
                f[0].hopp(t2 - 0.8, b0, bz, 0., false);
                f[0].x.extend([(t2, b0), (t2 + 0.45, b1), (t2 + 1.0, b1), (t2 + 1.4, b0 + 0.07)]); f[0].backa.push((t2 + 1.0, t2 + 1.4));
                rulla.push(t2 - 0.15); b.fx(t2 - 0.1, "studs", 0.25, json!({})); b.fx(t2, kik_ljud[0], 0.5, json!({}));
                let t3 = t2 + 2.4;
                let a = f[0].kurva(t3, &[(HINK[0] + 0.38, bz + 0.02), (HINK[0] + 0.46, HINK[1] + 0.1), (HINK[0] + 0.36, VAG - 0.24), (0.5, VAG + 0.02), (0.15, VAG)], 0.6);
                k.glid(a - 1.5, 1.3, "vag", None);
                b.sag(t3 + 0.6, "tittut-1");   // "ut" när hytten syns bakom hinken (Sanna 2026-12-27 1:18: "add tittut line here")
                b.motor(t3, a, ls, 0.4); f[0].gung.push(a);
                a
            } else {
                if r == 0 { klipp(&mut k, t, "vag"); } else { k.glid(t, 1.1, "vag", None); }
                f[nr].hopp(t - 0.05, -1.4, VAG - 0.08, 0., false);
                let a = f[nr].kurva(t + 0.3, &[(-0.6, VAG + 0.12), (-0.15, VAG + 0.02), (0.0, VAG)], 0.5); b.motor(t + 0.3, a, ls, 0.4); f[nr].gung.push(a);
                a
            };
            f[nr].tut.push(a + 0.35); b.tut(a + 0.35, nr, 0.8);
            let e = b.sag(a + 1.0, &format!("dar-{n}")) + 0.35;
            // 2. den svänger och kör ut ur bild, kameran står kvar, vi ser inte vart. "Borta!" först när den är ute (runda 2: "Oj! Nu gömmer sig lastbilen!", sedan "Kan du se var lastbilen tog vägen?", Sanna 0:46)
            let ut: &[(f64, f64)] = match nr {
                0 => &[(-0.45, VAG + 0.1), (-1.0, VAG - 0.03), (-1.6, VAG - 0.15)],   // traktorn kom runt hinken med nosen åt vänster: den kör vidare åt vänster (ingen vändning på stället)
                1 => &[(0.4, VAG + 0.05), (0.8, VAG + 0.05), (1.22, VAG)],   // rakt fram åt höger (u-svängen åt vänster vred den 100° på en tredjedels sekund, QA 26/12)
                _ => &[(0.45, VAG + 0.1), (1.0, VAG - 0.03), (1.6, VAG - 0.15)] };
            let d1 = f[nr].kurva(e, ut, if nr == 1 { 0.273 } else { 0.55 }); b.motor(e, d1 + 0.3, ls, 0.36);
            let be = b.sag(f[nr].nar_ut(e, d1, 0., 0.95) + 0.3, &format!("borta-{rn}"));
            let hel = be + 0.6;
            // 3. helbild: alla tre gömställena, fordonet står redan gömt. "Var är …?" och barnet får titta en stund
            klipp(&mut k, hel, "hel");
            match nr {
                0 => f[0].hopp(hel - 0.02, TORN[0], TORN_Z, 0., false),            // bakom tornet
                1 => f[1].hopp(hel - 0.02, GRAV_X, BAKOM, 0., true),                // bakom sandhögen, armen åt vänster
                _ => f[2].hopp(hel - 0.02, I_HINK, HINK[1] - 0.03, 0.03, true),    // i hinken, backat in
            }
            let mut q = b.sag(hel + 0.8, &format!("var-{n}")) + 0.4;
            // retningen: en liten kik och fordonets eget ljud. Malin säger inget, barnet gissar (Sanna 0:26: "let child guess first")
            let retas = |f: &mut [Fordon; 3], b: &mut Bygg, vicka: &mut Vec<f64>, rulla: &mut Vec<f64>, kt: &mut (f64, f64), l0: f64, gang: u8| match nr {
                // andra kiken: traktorn knuffar fyrkanten bakifrån (i sidled, gömd, sidan når fyrkantens baksida), cirkeln vickar, trillar ner till höger och rullar iväg
                0 if gang == 1 => { f[0].z.extend([(l0, TORN_Z), (l0 + 0.16, TORN_Z + 0.026), (l0 + 0.5, TORN_Z)]); f[0].las.push((l0 - 0.05, l0 + 0.6));
                       *kt = (l0 + 0.16, l0 + 0.4); vicka.push(l0 + 0.17);
                       b.fx(l0 + 0.14, "duns", 0.55, json!({})); b.fx(l0 + 0.16, "knack", 0.35, json!({}));
                       b.fx(l0 + 0.4 + TRILL_LAND, "klonk", 0.55, json!({})); b.fx(l0 + 0.4 + TRILL_LAND + 0.15, "rull", 0.4, json!({})); }
                // första kiken i helbilden (Sanna 2026-12-21 1:25: "more peeking and maybe first behind onething and then another and then from side"):
                // nosen till höger om fyrkanten, sedan bakdelen till vänster bakom trekanten, sist en snabb kik från sidan med ett litet tut
                0 if gang == 0 => { let x0 = TORN[0];
                       // nosen och hela fronten (framhjulet, motorhuven, hytten) till höger om fyrkanten
                       f[0].x.extend([(l0, x0), (l0 + 0.45, x0 + 0.32), (l0 + 1.15, x0 + 0.32), (l0 + 1.6, x0)]); f[0].backa.push((l0 + 1.15, l0 + 1.6));
                       b.fx(l0, kik_ljud[0], 0.5, json!({}));
                       // vänder sig gömd och kikar fram åt vänster, nosen förbi trekanten men inne i bilden (0,43 sköt ut den, QA 26/12)
                       let l1 = l0 + 2.3;
                       f[0].hopp(l1 - 0.3, x0, TORN_Z, 0., true);
                       f[0].x.extend([(l1, x0), (l1 + 0.5, x0 - 0.3), (l1 + 1.2, x0 - 0.3), (l1 + 1.7, x0)]); f[0].backa.push((l1 + 1.2, l1 + 1.7)); vicka.push(l1 + 0.3);
                       b.fx(l1, kik_ljud[0], 0.5, json!({}));
                       // vänder tillbaka och kikar snabbt från sidan med ett litet tut
                       let l2 = l1 + 2.4;
                       f[0].hopp(l2 - 0.3, x0, TORN_Z, 0., false);
                       f[0].x.extend([(l2, x0), (l2 + 0.3, x0 + 0.34), (l2 + 0.95, x0 + 0.34), (l2 + 1.3, x0)]); f[0].backa.push((l2 + 0.95, l2 + 1.3));
                       f[0].tut.push(l2 + 0.4); b.tut(l2 + 0.4, 0, 0.5); }
                0 => {}
                // grävskopan: först glider den en bit åt vänster och lyfter armen, så att armen och skopan sticker fram bredvid högen; andra gången lite längre
                // och med armen högt över högens axel, så att det blågröna syns (rakt upp bakom toppen syntes bara skopan, QA 26/12)
                1 if gang == 0 => { f[1].x.extend([(l0, GRAV_X), (l0 + 0.45, GRAV_X - 0.145), (l0 + 1.0, GRAV_X - 0.145), (l0 + 1.4, GRAV_X)]); f[1].backa.push((l0 + 1.0, l0 + 1.4));
                       f[1].arm(l0, l0 + 0.45, 40.); f[1].arm(l0 + 1.0, l0 + 1.4, 0.); b.fx(l0, kik_ljud[1], 0.55, json!({})); }
                1 => { f[1].x.extend([(l0, GRAV_X), (l0 + 0.5, GRAV_X - 0.2), (l0 + 1.1, GRAV_X - 0.2), (l0 + 1.6, GRAV_X)]); f[1].backa.push((l0 + 1.1, l0 + 1.6));
                       f[1].arm(l0, l0 + 0.5, 70.); f[1].arm(l0 + 1.1, l0 + 1.6, 0.); b.fx(l0, kik_ljud[1], 0.55, json!({})); b.fx(l0 + 1.1, "sand", 0.4, json!({})); }
                _ => { if gang == 0 { f[2].x.extend([(l0, I_HINK), (l0 + 0.45, I_HINK + 0.13), (l0 + 0.95, I_HINK + 0.13), (l0 + 1.35, I_HINK)]); f[2].backa.push((l0, l0 + 0.45)); }
                       rulla.push(l0 + 0.15); b.fx(l0 + 0.1, kik_ljud[2], 0.55, json!({})); }
            };
            let mut kt = (knuff, trill);
            retas(&mut f, &mut b, &mut vicka, &mut rulla, &mut kt, q, 0);
            q += if nr == 0 { 6.6 } else { 2.2 };
            // runda 3: Malin letar på två fel ställen först (Sanna 1:26: "är den i hinken? nej är den bakom sand? nej bakom klossar ja").
            // "Är den i hinken?" Hinken vickar, tom. "Nej, inte där!" "Är den bakom sandhögen?" Lite sand rasar, inget där. "Nej!"
            if nr == 0 {
                k.glid(q, 1.3, "hink", None);
                rulla.push(q + 1.4);
                let fe = b.sag(q + 1.4, "fraga-2a"); b.fx(q + 1.5, "studs", 0.3, json!({}));
                q = b.sag(fe + 1.0, "nej-1") + 0.3;
                k.glid(q, 1.3, "hog", None);
                let fe = b.sag(q + 1.4, "fraga-hog"); b.fx(q + 1.5, "sand", 0.35, json!({}));
                q = b.sag(fe + 1.0, "nej-2") + 0.3;
            }
            // 4. kameran glider till gömstället. En kik till, en lång paus där barnet gissar, sedan frågan
            k.glid(q, 1.3, plats[nr], None);
            retas(&mut f, &mut b, &mut vicka, &mut rulla, &mut kt, q + 1.5, 1);
            (knuff, trill) = kt;
            // Malin frågar när cirkeln har rullat färdigt (rörelsen först)
            let fe = b.sag(q + 1.5 + if nr == 0 { 0.4 + TRILL_SLUT + 0.5 } else { 2.6 }, &format!("fraga-{n}"));
            // 5. "Tittut!": fordonet kommer fram på "ut"
            let tittut = format!("tittut-{rn}");
            let fram;
            let t_ut;
            match nr {
                // traktorn kör fram bakom klossarna, till vänster om fyrkanten bakom trekanten (Sanna 2026-12-19 1:51: "make tractor be bakom klossarna nu kom den fram till vänster").
                // Nosen först (den vänder sig gömd, som i andra kiken), så att den sedan kör vidare ut åt vänster utan att vända på stället
                0 => { t_ut = fe + 1.1;
                       f[0].hopp(t_ut - 0.7, TORN[0], TORN_Z, 0., true);
                       f[0].x.extend([(t_ut - 0.3, TORN[0]), (t_ut + 0.35, TORN[0] - 0.55)]);
                       b.fx(t_ut - 0.3, kik_ljud[0], 0.6, json!({})); f[0].gung.push(t_ut + 0.35); fram = t_ut + 0.4; }
                // kör fram bakom högen åt vänster och mot oss, genom luckan mellan tornet och högen, med armen uppe och sand på skopan; stannar framför tornet
                1 => { t_ut = fe + 1.1;
                       fram = f[1].kurva(t_ut - 0.4, &[(-0.2, -0.2), (-0.42, -0.02), (-0.55, 0.16)], 0.8); f[1].arm(t_ut - 0.4, t_ut, 35.); klump_t = [t_ut - 0.4, f64::MAX];
                       b.fx(t_ut - 0.25, "sand", 0.8, json!({})); b.fx(t_ut - 0.2, kik_ljud[1], 0.6, json!({})); f[1].gung.push(fram); }
                // plötsligt: skjuter ut ur hinken, flaket först, och klossarna på flaket skramlar
                _ => { t_ut = fe + 0.7;
                       f[2].x.extend([(t_ut - 0.15, I_HINK), (t_ut + 0.27, I_HINK + 0.55)]); f[2].lyft(t_ut - 0.05, t_ut + 0.2, 0.); f[2].backa.push((t_ut - 0.15, t_ut + 0.27)); f[2].gung.push(t_ut + 0.27);
                       b.fx(t_ut - 0.15, kik_ljud[2], 0.7, json!({})); b.fx(t_ut, "pop", 0.3, json!({})); rulla.push(t_ut - 0.1); fram = t_ut + 0.3; }
            }
            let f0 = t_ut - UT[r];
            b.sag(f0, &tittut);
            let mut s = b.sag(fram.max(f0 + b.langd[&tittut]) + 0.25, &format!("dar-ar-du-{n}"));
            f[nr].tut.push(s + 0.2); b.tut(s + 0.2, nr, 0.8);
            s += 0.8;
            if nr == 1 {   // "Sand på skopan!": skopan skakar och tippar, sanden rinner av, armen ner
                s = b.sag(s, "busig-1") + 0.2;
                skaka = [s, s + 1.4]; klump_t[1] = s + 0.3; b.fx(s + 0.35, "sand", 0.7, json!({})); b.fx(s + 1.0, "sand", 0.4, json!({}));
                f[1].arm(s + 1.8, s + 2.4, 0.);
                s += 2.5;
            }
            // 6. den kör ut ur bild, kameran står kvar; rundan slutar när den är ute (inte medan den syns)
            let ut1 = match nr {
                0 => f[0].kurva(s, &[(-1.3, -0.47), (-1.5, -0.22), (-1.75, 0.15), (-2.1, 0.3)], 0.65),   // rakt fram åt vänster, i en båge mot oss förbi den lilla högen (−1,6, −0,5), och ut
                1 => f[1].kurva(s, &[(-0.8, 0.5), (-1.2, 0.62), (-1.9, 0.66)], 0.6),   // rakt fram över sin lilla sandhög (den ligger mellan hjulen) och ut åt vänster
                _ => f[2].kurva(s, &[(1.08, -0.24), (0.9, -0.03), (0.66, 0.26), (0.4, 0.5), (0.05, 0.6), (-0.8, VAG - 0.02), (-1.9, VAG - 0.08)], 0.825),   // snett fram mellan hinken och högen i en lång båge och ut åt vänster på vägen
            };
            b.motor(s, ut1, ls, 0.34);
            // rundan slutar när fordonet lämnat närbilden; lastbilen syns sedan i helbilden tills den kört ut även ur den
            t = f[nr].nar_ut(s + 0.8, ut1, mitt[nr], 0.8).max(s + 1.0) + 0.3;
            fri = if nr == 2 { f[2].nar_ut(s + 0.8, ut1, 0.05, 1.05) + 0.05 } else { t };
            f[nr].bort(fri);
        }

        // finalen: på vägen kör traktorn ända fram till kameran ("Så nära!"), backar ut, och på "ut" tittar nosen in igen
        k.glid(t, 1.1, "nara", None);
        f[0].hopp(t - 0.05, -1.7, VAG, 0., false);
        let a2 = f[0].kurva(t + 0.2, &[(-0.6, VAG), (-0.3, VAG + 0.1), (-0.1, VAG + 0.32)], 0.45); b.motor(t + 0.2, a2, "traktor-leksak", 0.4);   // svänger fram mot kameran
        let nf = b.sag(a2 + 0.3, "nara-1") + 0.2;
        let bak = f[0].kurva(nf, &[(-0.3, VAG + 0.1), (-0.6, VAG), (-1.2, VAG)], 0.55); f[0].backa.push((nf, bak)); b.motor(nf, bak, "traktor-leksak", 0.35);   // inget pip när den backar: det var ett kycklingpip (Sanna 26/12, 2:06: "remove bird sound")
        let t_ut4 = bak + 1.0;
        b.sag(t_ut4 - UT[3], "tittut-4");
        // hela fronten och hytten in, sedan ut ur bild igen innan den flyttas till raden (förr hoppade den bort ur bilden, QA 26/12)
        f[0].x.extend([(t_ut4 - 0.3, -1.2), (t_ut4 + 0.3, -0.34), (t_ut4 + 1.25, -0.34), (t_ut4 + 1.8, -1.0)]); f[0].backa.push((t_ut4 + 1.25, t_ut4 + 1.8)); f[0].gung.push(t_ut4 + 0.3); b.fx(t_ut4 - 0.3, "traktor-kik", 0.5, json!({}));
        f[0].tut.push(t_ut4 + 0.4); b.tut(t_ut4 + 0.4, 0, 0.8);
        t = t_ut4 + 1.6;

        // tutet: alla tre kör in i en rad på vägen och tutar ett i taget medan Malin säger namnen
        k.glid(t, 1.0, "rad", None);
        let rad = [-0.46, 0.0, 0.47];   // skopan når 0,23 framför grävskopan, lastbilens flak 0,18 bakom den
        for (i, ff) in f.iter_mut().enumerate() { ff.hopp(if i == 0 { t + 0.25 } else { t - 0.05 }, -1.4 - (2 - i) as f64 * 0.45, VAG, 0., false); ff.arm(t - 0.05, t - 0.04, -8.); }
        let framme = (0..3).map(|i| { let s0 = t + 0.2 + (2 - i) as f64 * 0.35; let x = f[i].kor(s0, rad[i], VAG, 0.75); b.motor(s0, x + 0.2, ljud_sort[i], 0.25); f[i].gung.push(x); x }).fold(0., f64::max);
        t = framme + 0.5;
        for (i, n) in ["namn-1", "namn-2", "namn-3"].iter().enumerate() { f[i].tut.push(t); b.tut(t, i, 0.8); b.fx(t + 0.1, kik_ljud[i], 0.35, json!({})); t = b.sag(t + 0.45, n) + 0.35; }
        t = b.sag(t + 0.2, "slut-1") + ANDAS;
        t = b.sag(t, "hej-da-1") + 0.2;
        // slutet (Sanna 2026-12-18: "on outro they can drive out"): alla tutar, sedan kör de ut ur bild åt höger, den främsta först, och kritringen sluter sig över den tomma vägen
        for i in 0..3 { let ti = t + 0.2 + i as f64 * 0.35; f[i].tut.push(ti); f[i].gung.push(ti); b.tut(ti, i, 0.6); }
        let mut sist: f64 = 0.;
        for i in (0..3).rev() { let s0 = t + 1.5 + (2 - i) as f64 * 0.45; let x = f[i].kor(s0, 2.3, VAG, 0.85); b.motor(s0, x, ljud_sort[i], 0.3); sist = sist.max(f[i].nar_ut(s0, x, 0., 1.15)); }
        let iris = sist + 0.4;
        let duration = iris + 3.35;
        b.ljud.insert(0, json!({ "t": 0, "fil": "assets/ljud/effekter/fagelkvitter/fagelkvitter-1-stark.m4a", "vol": 0.05, "loop": true, "langd": duration, "fade": 1.5 }));
        b.ljud.insert(0, json!({ "t": 0, "fil": "assets/ljud/musik/abc-bad-lang-langsam.m4a", "vol": 0.18, "loop": true, "langd": duration, "fade": 2.5, "fadeIn": 1.2 }));   // introt är aldrig tyst

        k.plan(duration);
        let n = (duration * FPS as f64) as usize;
        let kam: Vec<Kam> = (0..=n).map(|i| k.vid(i as f64 / FPS as f64)).collect();
        for ff in f.iter_mut() { ff.forbered(duration); }
        // SPAR=fil: var fordonen står varje bildruta (x, z, y, riktning), till kontroll.py som räknar att inget går genom något
        if let Some(fil) = std::env::var_os("SPAR") {
            let spar_ut: Vec<Value> = f.iter().map(|ff| json!((0..=n).map(|i| { let t = i as f64 / FPS as f64; let (x, z) = ff.pos(t); [x, z, spar(&ff.y, t), ff.rikt[i]] }).collect::<Vec<_>>())).collect();
            std::fs::write(fil, json!({ "fps": FPS, "trill": trill, "fordon": spar_ut }).to_string()).expect("SPAR");
        }
        let ljud = ljud::las(&Value::Array(b.ljud).to_string(), &rot);
        Tittut {
            rot, ljud, duration, scen: vl.scen, renderer: bild::renderer(), kam, f, hog, hink, cirkel, klump, skopa, hink_rot, cirkel_rot, hog_skala,
            fyrkant, fyrkant_rot, cirkel_pos, knuff, trill,
            bukt, vicka, rulla, klump_t, skaka, bokstaver, iris, korn, korn_farg, korn_nod,
        }
    }

    /// en platt mapp med länkar till ljuden (MediaDirectory läser bara en mapp)
    pub fn mediamapp(&self) -> std::path::PathBuf { ljud::ljudmapp(&self.ljud, &self.rot, "tittut-fordon") }

    /// 3D-bilden vid t
    fn bild3d(&self, t: f64) -> fframes::media::ImageData<'static> {
        let mut s = self.scen.clone();
        for f in &self.f { f.satt(&mut s, t); }
        // sandhögen buktar, hinken vickar och rullar lite, cirkeln på tornet vickar
        let bk: f64 = self.bukt.iter().map(|&t0| if t >= t0 && t < t0 + 1.3 { let u = (t - t0) / 1.3; (u * PI * 3.).sin() * (1. - u) } else { 0. }).sum();
        let hs = self.hog_skala; s[self.hog].scale = vec3(hs.x * (1. - 0.03 * bk) as f32, hs.y * (1. + 0.09 * bk) as f32, hs.z * (1. - 0.03 * bk) as f32);
        let vk: f64 = self.vicka.iter().map(|&t0| 0.12 * svang(t, t0, 2.2, 3.)).sum();
        s[self.cirkel].rotation = self.cirkel_rot * Quat::from_rotation_z(vk as f32);
        s[self.fyrkant].rotation = self.fyrkant_rot * Quat::from_rotation_x((0.025 * svang(t, self.knuff, 3., 6.)) as f32);
        if t >= self.trill { let (c, psi, phi) = trilla(self.cirkel_pos, t - self.trill);
            let q = Quat::from_rotation_y(psi as f32) * Quat::from_rotation_z(phi as f32);
            s[self.cirkel].rotation = q; s[self.cirkel].position = c + q * vec3(0., 0., KLOSS_TJ / 2.); }
        let rl: f64 = self.rulla.iter().map(|&t0| 0.06 * svang(t, t0, 2.4, 3.5)).sum();
        s[self.hink].rotation = self.hink_rot * Quat::from_rotation_x(rl as f32);
        s[self.skopa].rotation = Quat::from_rotation_z(self.skopvinkel(t) as f32);
        self.sanden(&mut s, t);
        // titeln: bokstäverna poppar upp en i taget och gungar lite
        for (j, &(id, y0)) in self.bokstaver.iter().enumerate() {
            let e = studs((t - TITEL_T - 0.06 * j as f64) / 0.35);
            s[id].visible = e > 0.01 && t < 6.;
            s[id].scale = Vec3::splat(e.max(0.01) as f32);
            s[id].position.y = y0 + (0.006 * (2. * t - 0.4 * j as f64).sin()) as f32;
            s[id].rotation = Quat::from_rotation_z((0.03 * (1.6 * t - 0.5 * j as f64).sin()) as f32);
        }
        self.renderer.render(&s, &self.kamera(t))
    }

    /// skopans vinkel (rad): skakar lite och tippar framåt medan sanden rinner av
    fn skopvinkel(&self, t: f64) -> f64 {
        let [a, b] = self.skaka;
        let sk = if t > a && t < b { 0.06 * ((t - a) * 26.).sin() * (1. - del(a, b, t)) } else { 0. };
        sk + TIPPA.to_radians() * (mjuk(del(a, a + 0.45, t)) - mjuk(del(b + 0.4, b + 1.0, t)))
    }

    /// sanden på skopan vid t: ligger i en hög, glider nerför framsidan, faller från läppen och landar i en låg hög på marken
    fn sanden(&self, s: &mut Scene, t: f64) {
        let [a0, a1] = self.klump_t;
        // högen krymper när kornen släpper
        let kvar = |t: f64| (1. - clamp((t - a1) / RINN)).powf(0.45);
        let k = kvar(t);
        s[self.klump].visible = t >= a0 && k > 0.02;
        s[self.klump].scale *= (0.93 * k).max(0.01) as f32;
        s[self.korn_nod].visible = t >= a0;
        if t < a0 { return; }
        let bas = s[self.klump].position;
        let nu = s.world_matrix(self.skopa);
        // skopans läge när ett korn lämnar läppen (grävskopan står still då)
        let f = &self.f[1];
        let rikt = |t: f64| Quat::from_rotation_y(f.rikt[((t * FPS as f64).round() as usize).min(f.rikt.len() - 1)] as f32);
        let da = |t: f64| { let (x, z) = f.pos(t);
            Mat4::from_translation(v3(x, Y0 + spar(&f.y, t) + 0.12, z)) * Mat4::from_quat(rikt(t)) * Mat4::from_rotation_z(spar(&f.armv, t).to_radians() as f32)
                * Mat4::from_translation(vec3(0.175, 0., 0.)) * Mat4::from_rotation_z(self.skopvinkel(t) as f32) };
        // mitten på högen på marken: rakt under läppen när skopan är tippad
        let hall = rikt(a1 + 0.6);   // högen ligger längs grävskopan, lite framför läppen
        let mitt = { let l = da(a1 + 0.6).transform_point3(vec3(0.066, -0.056, 0.)) + hall * vec3(0.03, 0., 0.); vec3(l.x, Y0 as f32 + 0.002, l.z) };
        let tr = self.korn.iter().map(|g| {
            let t1 = a1 + RINN * g.ordn;   // släpper
            let t2 = t1 + GLID;            // vid läppen
            let start = bas + g.p * kvar(t.min(t1)) as f32;
            let pos = if t < t2 {
                let u = clamp((t - t1) / GLID).powf(1.6) as f32; let w = 1. - u;
                // över hörnet och nerför framsidan, utanpå skopan
                let (h, l) = (vec3(0.05, 0.014, start.z), vec3(0.066, -0.056, start.z));
                nu.transform_point3(start * w * w + h * 2. * u * w + l * u * u)
            } else {
                let l = da(t2).transform_point3(vec3(0.066, -0.056, start.z)); let m = mitt + hall * g.mal;
                let (v0, h) = (0.2, (l.y - m.y) as f64);
                let tid = (-v0 + (v0 * v0 + 2. * TYNGD * h).sqrt()) / TYNGD; let u = t - t2;
                if u < tid { let q = (u / tid) as f32; vec3(lerp(l.x as f64, m.x as f64, q as f64) as f32, l.y - (v0 * u + TYNGD * u * u / 2.) as f32, l.z + (m.z - l.z) * q) }
                else { m + vec3(0., (0.007 * g.ordn * (PI * clamp((u - tid) / 0.14)).sin()) as f32, 0.) }   // ett litet studs
            };
            Mat4::from_scale_rotation_translation(Vec3::splat(g.r as f32), Quat::IDENTITY, pos)
        });
        let inst = Instances::new(tr).colors(self.korn_farg.iter().copied());
        if let Some(m) = s[self.korn_nod].mesh_mut() { m.instances = Some(inst.into()); }
    }

    fn kamera(&self, t: f64) -> Camera {
        let c = self.kam[((t * FPS as f64).round() as usize).min(self.kam.len() - 1)];
        // OVAN=1: hela sandlådan rakt uppifrån, för att se att ingen väg går genom en sak (strip/onion, se README)
        if std::env::var_os("OVAN").is_some() { return Camera::perspective(22.).position(vec3(0., 6., 0.4)).look_at(vec3(0., 0., 0.05)).clip(0.05, 60.); }
        Camera::perspective(c.fov as f32).position(v(c.pos)).look_at(v(c.mal)).clip(0.05, 60.)
    }

}

impl Default for Tittut { fn default() -> Self { Self::new() } }

impl Video for Tittut {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;

    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }

    fn render_frame<'a>(&'a self, frame: Frame, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let t = frame.seconds() as f64;
        let b = self.bild3d(t);
        // kritringen sluter sig över vägens mitt när fordonen kört ut (Kritans musik-receptet: kritring till svart)
        let ov: Vec<Svgr<'a>> = bild::kritiris(t, self.iris, bild::skarm(&self.kamera(t), v3(0., Y0 + 0.08, VAG))).into_iter().collect();
        // som bild::ram men utan vinjetten: den gjorde den vita bakgrunden grå i hörnen
        svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
            <defs><filter id="gradering" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values={GRADERING} /></filter></defs>
            <image href={b.href()} x="0" y="0" width="1920" height="1080" filter="url(#gradering)" />
            {ov}
        </svg>)
    }
}
