//! Steg 5 av grind 6: det som ritas ovanpå och under skogen (scen.js rad()): regnet och droppen på nosen, kritan som ritar
//! paraplyet (konturen, sedan fylls den inifrån) och regnbågen band för band, siffrorna som klistermärken och glimtarna när
//! träden räknas, glimten på regnbågen, kritringen i slutet. Tiderna ur raderna (rader.json) och deras ljud.
use crate::rorelser::{RadInfo, puls};
use crate::video::Y0;
use fframes::three_d::*;
use fframes::{FFramesContext, Svgr};
use kritan::bild;
use kritan::klistermarke::{Marke, klistermarke};
use kritan::kritan_ritar::{self as kr, krita_bild, ritfart};
use kritan::rigg::mjuk;
use serde_json::Value;

/// scen.js BAGE: regnbågens mitt (x, y över marken, z), yttre radie och bandens bredd (m), BAGE_F färgerna, 0,85 täckning
const BAGE: (f64, f64, f64, f64, f64) = (-0.45, -0.1, -3.4, 2.4, 0.14);
/// bågens ändar (andel av π): bara det som når upp över skogen ritas, så att kritan alltid syns när den ritar
const BOJ: (f64, f64) = (0.86, 0.14);
const BAGE_F: [&str; 6] = ["#E5483A", "#F29A3A", "#F7C948", "#8AC63F", "#4FA8D8", "#8C6CC8"];
/// kritan i scenen: KRITAN.SKALA_SCEN · 1,25 (scen.js), 125° när den ritar, 140° när den väntar uppe till höger
const KS: f64 = 0.33 * 1.25;
const VANTA: [f64; 2] = [1600., 300.];
const UTE: [f64; 2] = [2100., 60.];
/// skog.js TRADPOS: [h, x, z] för de räknade träden (6, 8, 9); glimten på 0,8 · h
const TRAD: [(usize, f64, f64, f64); 3] = [(6, 1.55, -0.95, 0.55), (8, 1.1, -0.08, -0.42), (9, 1.45, 1.2, -0.5)];

/// paraplyet i lammets tass i en bildruta
pub enum SakNu { Ingen, Kontur(f64), Fyll(f64), Para }

struct Rad { s: f64, d: f64, id: String, regn: f64, para: bool, kontur: bool, ljud: Vec<(String, f64)> }

pub struct Ovan { rad: Vec<Rad>, /// regnbågen ritas mellan b0 och b1 (krita-ritar i rad 21 → poppet i rad 22)
    b0: f64, b1: f64 }

fn lerp2(a: [f64; 2], b: [f64; 2], k: f64) -> [f64; 2] { [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] }

impl Ovan {
    pub fn las(rader: &[Value], info: &[RadInfo]) -> Self {
        let rad: Vec<Rad> = rader.iter().zip(info).map(|(r, i)| {
            let l = &r["lage"];
            Rad { s: r["s"].as_f64().unwrap_or(0.), d: i.d, id: i.id.clone(), regn: l["regn"].as_f64().unwrap_or(0.),
                para: l["para"].as_f64().unwrap_or(0.) > 0., kontur: l["kontur"].is_number(), ljud: i.ljud.clone() }
        }).collect();
        let r21 = rad.iter().find(|r| r.id == "21").unwrap();
        let b0 = r21.s + r21.ljud.iter().find(|l| l.0.contains("krita-ritar")).map_or(3.5, |l| l.1);
        let b1 = rad.iter().find(|r| r.id == "22").unwrap().s + 0.1;
        Ovan { rad, b0, b1 }
    }
    fn i_vid(&self, t: f64) -> usize { self.rad.iter().rposition(|r| r.s <= t).unwrap_or(0) }
    fn rad(&self, id: &str) -> &Rad { self.rad.iter().find(|r| r.id == id).unwrap() }

    /// regnets täthet 0–1: glider från förra radens på 1 s, i rad 21 glesnar det och slutar under Malins replik
    pub fn regn(&self, t: f64) -> f64 {
        let i = self.i_vid(t); let r = &self.rad[i];
        let fore = if i > 0 { self.rad[i - 1].regn } else { 0. };
        let dur = if r.id == "21" { 3.5 } else { 1.0 };
        fore + (r.regn - fore) * mjuk((t - r.s) / dur)
    }

    /// paraplyet: rad 16 konturen (frågan när den är halvklar, klar en stund före raden slutar), rad 17 fylls den inifrån, sedan i tassen
    pub fn sak(&self, t: f64) -> SakNu {
        let r = &self.rad[self.i_vid(t)]; let u = t - r.s;
        if r.kontur { return SakNu::Kontur(ritfart((u - 0.3) / (r.d - 1.3))); }
        if r.id == "17" && u < 0.6 { return SakNu::Fyll(((u - 0.05) / 0.5).clamp(0., 1.)); }
        if r.para { SakNu::Para } else { SakNu::Ingen }
    }

    /// regnbågens band 0–6 ritade
    fn bage(&self, t: f64) -> f64 { if t < self.b0 { 0. } else { 6. * ritfart((t - self.b0) / (self.b1 - self.b0)) } }

    /// regnbågen i bild: banden som polylinjer genom kameran (under 3D-bilden, så den syns bara i himlen bakom skogen), och var
    /// det sista bandets ände är (kritans spets)
    fn bage_svg<'a>(&self, t: f64, skarm: &dyn Fn(Vec3) -> [f64; 2]) -> (Svgr<'a>, Option<[f64; 2]>) {
        let n = self.bage(t);
        if n <= 0. { return (Svgr::empty(), None); }
        let (bx, by, bz, br, bb) = BAGE;
        let mut spets = None;
        let band: Vec<Svgr<'a>> = (0..6).filter_map(|i| {
            let f = (n - i as f64).clamp(0., 1.);
            if f <= 0. { return None; }
            let r = br - i as f64 * bb;
            let m = (48. * f).ceil().max(2.) as usize;
            let pts: Vec<[f64; 2]> = (0..=m).map(|j| { let a = std::f64::consts::PI * (BOJ.0 - (BOJ.0 - BOJ.1) * f * j as f64 / m as f64);
                skarm(vec3((bx + r * a.cos()) as f32, (Y0 + by + r * a.sin()) as f32, bz as f32)) }).collect();
            let c = skarm(vec3(bx as f32, (Y0 + by) as f32, bz as f32));
            let w = bb * ((pts[0][0] - c[0]).hypot(pts[0][1] - c[1]) / r);
            if f < 1. || i == 5 { spets = Some(pts[m]); }
            let d = pts.iter().enumerate().map(|(j, p)| format!("{}{:.1} {:.1}", if j == 0 { "M" } else { "L" }, p[0], p[1])).collect::<String>();
            Some(fframes::svgr!(<path d={d} fill="none" stroke={BAGE_F[i]} stroke-opacity="0.85" stroke-width={w} stroke-linecap="round" />))
        }).collect();
        (fframes::svgr!(<g>{band}</g>), spets)
    }

    /// det som ligger under 3D-bilden (graderat med den): regnbågen
    pub fn under<'a>(&self, t: f64, skarm: &dyn Fn(Vec3) -> [f64; 2]) -> Svgr<'a> { self.bage_svg(t, skarm).0 }

    /// det som ligger ovanpå. `duk` = paraplyets duk i bild [vänster överkant, höger underkant] när det är i tassen,
    /// `spets` = konturens ände i bild (rad 16), `nos` och `ansikte` = lammets nos och ansiktets mitt i bild
    #[allow(clippy::too_many_arguments)]
    pub fn ovanpa<'a>(&self, ctx: &FFramesContext<'a, '_>, t: f64, skarm: &dyn Fn(Vec3) -> [f64; 2], duk: Option<[[f64; 2]; 2]>,
                      spets: Option<[f64; 2]>, nos: Option<[f64; 2]>, ansikte: Option<[f64; 2]>) -> Svgr<'a> {
        let i = self.i_vid(t); let r = &self.rad[i]; let u = t - r.s;
        let mut ut: Vec<Svgr<'a>> = vec![];
        ut.push(regnet(self.regn(t), t, duk));
        // droppen som landar på nosen (rad 14): faller 0,4–1,2 s, sitter kvar tills lammet skakar ullen (3,0 s)
        if r.id == "14" { if let Some([x, y]) = nos {
            let k = ((u - 0.4) / 0.8).clamp(0., 1.);
            if u > 0.4 && u < 3.0 { ut.push(droppe(x, y - (1. - k * k) * (y + 60.), 1.4, 0.95)); }
        } }
        // räknesiffrorna (rad 09): ett klistermärke per pop, glimten på trädet som räknas
        if r.id == "09" {
            let pops: Vec<f64> = r.ljud.iter().filter(|l| l.0.contains("pop")).map(|l| r.s + l.1).collect();
            for (j, &tp) in pops.iter().enumerate() {
                let t1 = pops.get(j + 1).copied().unwrap_or(r.s + r.d);
                ut.push(klistermarke(t, &Marke { x: 200., y: 190., d: 230., t0: tp, t1: t1 + 0.15, siffra: j as u8 + 1, tilt: -5., rit_fran: 0.05 }));
                let (_, h, x, z) = TRAD[j];
                ut.push(kr::glimt(t, tp, skarm(vec3(x as f32, (Y0 + 0.8 * h) as f32, (z + 0.05) as f32)), 70., 6, 30.));
            }
        }
        // kritan som ritar paraplyet (rad 16) och regnbågen (rad 21–22); glimtarna på paraplyet och regnbågen
        let topp = { let (bx, by, bz, br, _) = BAGE; skarm(vec3(bx as f32, (Y0 + by + br) as f32, (bz + 0.1) as f32)) };
        if let Some(k) = self.krita(t, spets, skarm) { ut.push(krita_bild(ctx, k.0[0], k.0[1], k.1, KS)); }
        let r22 = self.rad("22").s; let r28 = self.rad("28").s;
        ut.push(kr::glimt(t, r22 + 0.1, topp, 160., 8, 40.));
        ut.push(kr::glimt(t, r28 + 0.1, topp, 160., 8, 40.));
        if let (Some([a, b]), true) = (duk, r.id == "17") { ut.push(kr::glimt(t, r.s + 0.55, [(a[0] + b[0]) / 2., (a[1] + b[1]) / 2.], 90., 6, 30.)); }
        // kritringen runt lammets ansikte (rad 31)
        let r31 = self.rad("31").s;
        if let (Some(c), true) = (ansikte, t >= r31) { if let Some(ring) = bild::kritiris(t, r31, c) { ut.push(ring); } }
        fframes::svgr!(<g>{ut}</g>)
    }

    /// kritans spets och vinkel: kommer in uppifrån höger, ritar (spetsen i linjens ände, 125°), väntar uppe till höger (140°), flyger ut
    fn krita(&self, t: f64, spets: Option<[f64; 2]>, skarm: &dyn Fn(Vec3) -> [f64; 2]) -> Option<([f64; 2], f64)> {
        let r = &self.rad[self.i_vid(t)]; let u = t - r.s;
        let vid = |a: [f64; 2], b: [f64; 2], va: f64, vb: f64, k: f64| { let e = mjuk(k); (lerp2(a, b, e), va + (vb - va) * e) };
        match r.id.as_str() {
            "16" => {
                let sp = spets?;
                let klar = r.d - 1.0;
                if u < 0.3 { return Some(vid(UTE, sp, 125., 125., u / 0.3)); }
                if u < klar { return Some((sp, 125.)); }
                Some(vid(sp, VANTA, 125., 140., (u - klar) / 0.4))
            }
            "17" if u < 0.5 => Some(vid(VANTA, UTE, 140., 140., u / 0.5)),
            "21" | "22" => {
                if t < self.b0 - 0.4 { return None; }
                let sp = self.bage_svg(t.max(self.b0 + 0.01), skarm).1?;
                if t < self.b0 { return Some(vid(UTE, sp, 125., 125., (t - self.b0 + 0.4) / 0.4)); }
                if t < self.b1 + 0.15 { return Some((sp, 125.)); }
                if t < self.b1 + 0.75 { return Some(vid(sp, UTE, 125., 140., (t - self.b1 - 0.15) / 0.6)); }
                None
            }
            _ => None,
        }
    }
}

/// scen.js droppe(x, y, s, o): en ljusblå droppe med vit kant
fn droppe<'a>(x: f64, y: f64, s: f64, o: f64) -> Svgr<'a> {
    let d = format!("M{x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1} C{:.1} {:.1} {:.1} {:.1} {x:.1} {:.1}Z",
        y - 22. * s, x + 9. * s, y - 6. * s, x + 11. * s, y + 4. * s, y + 9. * s, x - 11. * s, y + 4. * s, x - 9. * s, y - 6. * s, y - 22. * s);
    fframes::svgr!(<path d={d} fill="#9FD3EA" stroke="#fff" stroke-width={3. * s} opacity={o} />)
}

/// regnet: glesa, långsamma droppar (scen.js regnet, 46 vid täthet 1) som faller över bilden; under paraplyets duk är det torrt
/// och två droppar rinner av dukens kanter
fn regnet<'a>(tat: f64, t: f64, duk: Option<[[f64; 2]; 2]>) -> Svgr<'a> {
    if tat <= 0.001 { return Svgr::empty(); }
    let mut r = 11.;
    let mut slump = || { r = (r * 9301. + 49297.) % 233280.; r / 233280. };
    let mut ut: Vec<Svgr<'a>> = vec![];
    for i in 0..46 {
        let (x, y0, s, v) = (slump() * 1920., slump() * 1160., 0.8 + 0.5 * slump(), 210. + 120. * slump());
        let o = (46. * tat - i as f64).clamp(0., 1.) * 0.75;
        if o <= 0. { continue; }
        let y = (y0 + v * t).rem_euclid(1160.) - 40.;
        if let Some([a, b]) = duk { if x > a[0] && x < b[0] && y > a[1] { continue; } }
        ut.push(droppe(x, y, s, o));
    }
    if let Some([a, b]) = duk {
        for (j, x) in [a[0] + 10., b[0] - 10.].into_iter().enumerate() {
            let q = (t * 0.9 + 0.45 * j as f64).rem_euclid(1.);
            ut.push(droppe(x, b[1] + 20. + 260. * q * q, 1.1, 0.9 * tat.min(1.) * puls(0., 1., q, 0.15)));
        }
    }
    fframes::svgr!(<g>{ut}</g>)
}
