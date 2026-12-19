//! 102 Tittut i skogen i fframes: skogen ur data/scen.glb (skog.rs får den att leva), kameran per rad (kamera.rs).
//! Steg 1 av grind 6: skogen och kameran. Lammet (kritan::ludde), fågeln, paraplyet, regnet, regnbågen, kritan, titeln och ljudet kommer sedan.
use crate::kamera::RadKam;
use crate::skog::Skog;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, v};
use kritan::ljud::{self, Ljud};
use kritan::ljus::hex;
use kritan::rader::Rader;
use kritan::varld::Varld;
use serde_json::Value;

include_media_dir!(pub struct Bilder, "media");
pub use kritan::bild::{FPS, HEIGHT, WIDTH};

/// bok-parm.js SIDA: markens höjd
pub const Y0: f64 = 0.075;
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
        let mut v = Varld::las(&data);
        if let Some(b) = v.json["bakgrund"].as_str() { v.scen.background = Background::Color(hex(b)); }
        let skog = Skog::ny(&v);
        let fnod = [v.hitta("fågeln"), v.hitta("vingen"), v.hitta("vingen bak")];
        Self { ljud: Vec::new(), scen: v.scen, skog, renderer: bild::renderer(), rader, kam, fagel, fnod }
    }

    fn bild(&self, t: f64) -> fframes::media::ImageData<'static> {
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
    fn render_frame<'a>(&'a self, frame: Frame, _ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        bild::ram(&self.bild(frame.seconds() as f64), GRADERING, Svgr::empty())
    }
}
