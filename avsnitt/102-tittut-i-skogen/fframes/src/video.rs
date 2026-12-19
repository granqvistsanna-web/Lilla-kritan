//! 102 Tittut i skogen i fframes: skogen ur data/scen.glb (skog.rs får den att leva), kameran per rad (kamera.rs).
//! Steg 1 av grind 6: skogen och kameran. Lammet (kritan::ludde), fågeln, paraplyet, regnet, regnbågen, kritan, titeln och ljudet kommer sedan.
use crate::kamera::RadKam;
use crate::skog::Skog;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, v};
use kritan::figur::FigurKort;
use kritan::ludde::{self, Tillagg};
use kritan::rigg::{self, Rigg};
use kritan::sak::Sak;
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::rader::Rader;
use kritan::varld::Varld;
use serde_json::Value;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

/// bok-parm.js SIDA: markens höjd
pub const Y0: f64 = 0.075;
/// figurKort { fot: FOTTER, topp: 104, hojd: 0.42 } i scen.js: meter per riggpixel
const HOJD: f64 = 0.42;
const ENHET: f64 = HOJD / (ludde::FOTTER - ludde::TOPP);
/// paraplyet (scen.js PARA): bildens storlek, greppet om skaftet, skala och lutning; konturens längd (getTotalLength, prov/ludde/fall.json)
const PARA: (f64, f64, [f64; 2], f64, f64) = (702., 670., [350., 650.], 1.6, -13.);
const PLANG: f64 = 2480.933;
/// DAGSLJUS (ljuset(scen, DAGSLJUS)) i skogen: passad med passa.py mot storyboardens bilder, tio rader (2026-12-19, fel 6,7–8,2 → 1,6–2,2 av 255)
const GRADERING: &str = "1.2304 0.0326 -0.1154 0 -0.0855  0.0302 1.2533 -0.1453 0 -0.0848  -0.0125 0.0788 1.0665 0 -0.0880  0 0 0 1 0";
const ROT: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../../..");

pub fn ljudmapp(l: &[Ljud]) -> std::path::PathBuf { ljud::ljudmapp(l, ROT, "tittut102") }

pub struct Tittut {
    pub ljud: Vec<Ljud>,
    scen: Scene,
    skog: Skog,
    renderer: Renderer,
    rader: Rader,
    kam: Vec<RadKam>,
    /// fågeln per rad (lage.f: x, y, z, spegel, vrid, flax) och dess noder (fågeln, vingen, vingen bak ur byggFagel i skog.js)
    fagel: Vec<Option<Fagel>>,
    fnod: [NodeId; 3],
    /// lammet per rad (lage.l), paraplyet (lage.para) och konturen (lage.kontur, k 0–1)
    lamm: Vec<Option<Lamm>>,
    sak: Vec<(bool, Option<f64>)>,
    rigg: Rigg,
    kort: FigurKort,
    skugga: NodeId,
    para: Sak,
    kontur_d: String,
}

#[derive(Clone)]
struct Lamm { x: f64, y: f64, z: f64, rot: f64, f: String, pose: Option<String>, p: Value, vink: Option<bool> }

fn lamm_las(l: &Value) -> Option<Lamm> {
    if !l.is_object() { return None; }
    let g = |n: &str| l[n].as_f64().unwrap_or(0.);
    let vink = match &l["vink"] { Value::Null => None, Value::String(v) => Some(v == "stor"), _ => Some(false) };
    Some(Lamm { x: g("x"), y: g("y"), z: g("z"), rot: g("rot"), f: l["f"].as_str().unwrap_or("glad").into(), pose: l["pose"].as_str().map(Into::into), p: l["p"].clone(), vink })
}

#[derive(Clone, Copy)]
struct Fagel { x: f64, y: f64, z: f64, spegel: bool, vrid: f64, flax: f64 }

fn fagel_las(f: &Value) -> Option<Fagel> {
    if !f.is_object() { return None; }
    let g = |n: &str| f[n].as_f64().unwrap_or(0.);
    Some(Fagel { x: g("x"), y: g("y"), z: g("z"), spegel: f["spegel"].as_bool().unwrap_or(false), vrid: g("vrid"), flax: g("flax") })
}

impl Tittut {
    pub fn new() -> Self {
        let data = format!("{}/data", env!("CARGO_MANIFEST_DIR"));
        let json = std::fs::read_to_string(format!("{data}/rader.json")).expect("data/rader.json (node avsnitt/102-tittut-i-skogen/storyboard/bygg.mjs)");
        let rader = Rader::las(&json);
        let rj: Value = serde_json::from_str(&json).unwrap();
        let kam = rj["RAD"].as_array().unwrap().iter().map(RadKam::las).collect();
        let fagel = rj["RAD"].as_array().unwrap().iter().map(|r| fagel_las(&r["lage"]["f"])).collect();
        let lamm = rj["RAD"].as_array().unwrap().iter().map(|r| lamm_las(&r["lage"]["l"])).collect();
        let sak = rj["RAD"].as_array().unwrap().iter().map(|r| (r["lage"]["para"].as_f64().unwrap_or(0.) > 0., r["lage"]["kontur"].as_f64())).collect();
        let kj: Value = serde_json::from_str(&std::fs::read_to_string(format!("{ROT}/assets/rekvisita/paraply-skog/cut/paraply-skog-kontur.json")).expect("paraply-skog-kontur.json")).unwrap();
        let mut v = Varld::las(&data);
        if let Some(b) = v.json["bakgrund"].as_str() { v.scen.background = Background::Color(hex(b)); }
        let skog = Skog::ny(&v);
        let fnod = [v.hitta("fågeln"), v.hitta("vingen"), v.hitta("vingen bak")];
        let skugga = v.hitta("lammets skugga");
        let kort = FigurKort::ny(&mut v.scen, "lammet", ludde::VB, ludde::FOTTER, ENHET, Rgb::WHITE);
        kort.skugga(&mut v.scen, 1.);
        let para = Sak::bild("paraply-skog.png", PARA.0, PARA.1, PARA.2, PARA.3, PARA.4);
        Self { ljud: Vec::new(), scen: v.scen, skog, renderer: bild::renderer(), rader, kam, fagel, fnod, lamm, sak, rigg: Rigg::ludde(), kort, skugga, para,
            kontur_d: kj["d"].as_str().unwrap().into() }
    }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> fframes::media::ImageData<'static> {
        let mut s = self.scen.clone();
        let i = self.rader.rad.iter().rposition(|r| r.s <= t).unwrap_or(0);
        let r = &self.rader.rad[i];
        self.skog.lev(&mut s, t, &[]);
        // scen.js fageln(f): origo i fötterna, spegel vänder x, vrid i grader, flax trycker ihop vingarna (1 − 0,7 · flax)
        if let Some(f) = self.fagel[i] {
            let [g, vi, bak] = self.fnod;
            s[g].visible = true;
            s[g].position = vec3(f.x as f32, (Y0 + f.y) as f32, f.z as f32);
            s[g].scale = vec3(if f.spegel { -1. } else { 1. }, 1., 1.);
            s[g].rotation = Quat::from_rotation_z(f.vrid.to_radians() as f32);
            let k = (1. - 0.7 * f.flax) as f32;
            for n in [vi, bak] { s[n].scale = vec3(1., k, 1.); }
        }
        let vy = self.kam[i].vid(t - r.s, r.d);
        let kamera = Camera::perspective(vy.fov as f32).position(v(vy.pos)).look_at(v(vy.mal)).clip(0.05, 60.);
        // lammet (scen.js lammet()): kortet med origo i fötterna, uttryck och pose ur raden, vinket, paraplyet eller konturen i högra tassen
        let (fid, ks) = (self.kort.fram, self.skugga);
        s[fid].visible = false; s[ks].visible = false;
        if let Some(l) = &self.lamm[i] {
            let u = t - r.s;
            let pos = vec3(l.x as f32, (Y0 + 0.004 + l.y) as f32, l.z as f32);
            s[fid].visible = true; s[fid].position = pos; s[fid].rotation = Quat::from_rotation_z(l.rot as f32);
            let mut f = self.rigg.uttryck(&l.f);
            let mut p = match &l.pose { Some(n) => self.rigg.pa(&self.rigg.pose0(), n), None => self.rigg.pose0() };
            if let Value::Object(o) = &l.p { let mut pv = serde_json::to_value(&p).unwrap(); for (k, x) in o { pv[k] = x.clone(); } p = serde_json::from_value(pv).unwrap_or(p); }
            if let Some(stor) = l.vink { (f, p) = rigg::vink(&f, &p, u, 1.5, stor); }
            let (para, kontur) = self.sak[i];
            let ksak = kontur.map(|k| Sak::kontur(&self.kontur_d, PLANG, k, PARA.2, PARA.3, PARA.4));
            let sak = if ksak.is_some() { ksak.as_ref() } else if para { Some(&self.para) } else { None };
            if sak.is_some() { p.hall = [0., 1.]; p.armar[1] += 95.; }
            let f = self.rigg.rena_ogon(&f, t);
            // px i bild per riggpixel (figurKort.textur): vita kanten och boilen räknas mot den
            let dir = (v(vy.mal) - v(vy.pos)).normalize();
            let d = (pos + vec3(0., (HOJD / 2.) as f32, 0.) - v(vy.pos)).dot(dir);
            let d = if d.abs() < 1e-3 { 3. } else { d as f64 };
            let px = HEIGHT as f64 / 2. / (d * (vy.fov.to_radians() / 2.).tan()) * ENHET;
            let svg = ludde::rita(ctx, &f, &p, px, t, &Tillagg { sak });
            self.kort.satt(&mut s, ctx, svg, "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0", 0.);
            // kontaktskuggan under fötterna (figurKort), krymper när lammet hoppar
            let hh = l.y + 0.004; let k = if hh < -0.01 { 0. } else { 1. - kritan::rigg::mjuk((hh - 0.002) / 0.08).clamp(0., 1.) };
            s[ks].visible = k > 0.02; s[ks].position = vec3(l.x as f32, (Y0 + 0.0009) as f32, (l.z + 0.004) as f32); s[ks].scale = Vec3::splat((0.6 + 0.4 * k) as f32);
            if let Some(m) = s[ks].material_mut() { m.opacity = (1.5 * k) as f32; }
        }
        if let Ok(d) = std::env::var("DOLJ") { for n in d.split(',') { if let Some(id) = s.find(n) { s[id].visible = false; } } }
        self.renderer.render(&s, &kamera)
    }
}

impl Video for Tittut {
    const FPS: usize = FPS;
    const WIDTH: usize = WIDTH;
    const HEIGHT: usize = HEIGHT;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Seconds(self.rader.duration as f32) }
    fn audio(&self) -> AudioMap<'_> { ljud::audio_map(&self.ljud) }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        bild::ram(&self.bild(frame.seconds() as f64, ctx), GRADERING, Svgr::empty())
    }
}
