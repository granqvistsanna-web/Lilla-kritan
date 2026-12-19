//! 102 Tittut i skogen i fframes: skogen ur data/scen.glb (skog.rs får den att leva), kameran per rad (kamera.rs).
//! Steg 1 av grind 6: skogen och kameran. Lammet (kritan::ludde), fågeln, paraplyet, regnet, regnbågen, kritan, titeln och ljudet kommer sedan.
use crate::kamera::RadKam;
use crate::rorelser::Rorelser;
use crate::skog::Skog;
use fframes::three_d::*;
use fframes::{AudioMap, Color, Duration, FFramesContext, Frame, Svgr, Video, include_media_dir};
use kritan::bild::{self, v};
use kritan::figur::FigurKort;
use kritan::ludde::{self, Tillagg};
use kritan::rigg::Rigg;
use kritan::sak::Sak;
use kritan::ljud::{self, Ljud};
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
    /// lammet och fågeln per rad och rörelserna mellan raderna (rorelser.rs); fågelns noder (fågeln, vingen, vingen bak ur byggFagel i skog.js)
    ror: Rorelser,
    fnod: [NodeId; 3],
    /// paraplyet (lage.para) och konturen (lage.kontur, k 0–1) per rad
    sak: Vec<(bool, Option<f64>)>,
    rigg: Rigg,
    kort: FigurKort,
    skugga: NodeId,
    para: Sak,
    kontur_d: String,
}

impl Tittut {
    pub fn new() -> Self {
        let data = format!("{}/data", env!("CARGO_MANIFEST_DIR"));
        let json = std::fs::read_to_string(format!("{data}/rader.json")).expect("data/rader.json (node avsnitt/102-tittut-i-skogen/storyboard/bygg.mjs)");
        let rader = Rader::las(&json);
        let rj: Value = serde_json::from_str(&json).unwrap();
        let mut kam: Vec<RadKam> = rj["RAD"].as_array().unwrap().iter().map(RadKam::las).collect();
        crate::kamera::knyt_ihop(&mut kam, rader.rad[0].d, 3.5);
        let ror = Rorelser::las(rj["RAD"].as_array().unwrap());
        let sak = rj["RAD"].as_array().unwrap().iter().map(|r| (r["lage"]["para"].as_f64().unwrap_or(0.) > 0., r["lage"]["kontur"].as_f64())).collect();
        let kj: Value = serde_json::from_str(&std::fs::read_to_string(format!("{ROT}/assets/rekvisita/paraply-skog/cut/paraply-skog-kontur.json")).expect("paraply-skog-kontur.json")).unwrap();
        let mut v = Varld::las(&data);
        // himlen ritas under 3D-bilden (ram nedan), så att den kan ha en övergång
        v.scen.background = Background::Transparent;
        let skog = Skog::ny(&v);
        let fnod = [v.hitta("fågeln"), v.hitta("vingen"), v.hitta("vingen bak")];
        let skugga = v.hitta("lammets skugga");
        let kort = FigurKort::ny(&mut v.scen, "lammet", ludde::VB, ludde::FOTTER, ENHET, Rgb::WHITE);
        kort.skugga(&mut v.scen, 1.);
        let para = Sak::bild("paraply-skog.png", PARA.0, PARA.1, PARA.2, PARA.3, PARA.4);
        Self { ljud: Vec::new(), scen: v.scen, skog, renderer: bild::renderer(), rader, kam, ror, fnod, sak, rigg: Rigg::ludde(), kort, skugga, para,
            kontur_d: kj["d"].as_str().unwrap().into() }
    }

    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> fframes::media::ImageData<'static> {
        let mut s = self.scen.clone();
        let i = self.rader.rad.iter().rposition(|r| r.s <= t).unwrap_or(0);
        let r = &self.rader.rad[i];
        let u = t - r.s;
        self.skog.lev(&mut s, t, &self.ror.vick(i, u));
        // scen.js fageln(f): origo i fötterna, spegel vänder x, vrid i grader, vingarna trycks ihop (1 − 0,7 · flax)
        if let Some(f) = self.ror.fageln(i, u) {
            let [g, vi, bak] = self.fnod;
            s[g].visible = true;
            s[g].position = vec3(f.plats.x as f32, (Y0 + f.plats.y) as f32, f.plats.z as f32);
            s[g].scale = vec3(if f.spegel { -1. } else { 1. }, 1., 1.);
            s[g].rotation = Quat::from_rotation_z(f.vrid.to_radians() as f32);
            for n in [vi, bak] { s[n].scale = vec3(1., f.vinge as f32, 1.); }
        }
        let vy = self.kam[i].vid(t - r.s, r.d);
        let kamera = Camera::perspective(vy.fov as f32).position(v(vy.pos)).look_at(v(vy.mal)).clip(0.05, 60.);
        // lammet (scen.js lammet()): kortet med origo i fötterna, uttryck och pose ur raden, vinket, paraplyet eller konturen i högra tassen
        let (fid, ks) = (self.kort.fram, self.skugga);
        s[fid].visible = false; s[ks].visible = false;
        if let Some(l) = self.ror.lammet(&self.rigg, i, u, t) {
            let pos = vec3(l.plats.x as f32, (Y0 + 0.004 + l.plats.y) as f32, l.plats.z as f32);
            s[fid].visible = true; s[fid].position = pos; s[fid].rotation = Quat::from_rotation_z(l.plats.rot as f32);
            let (f, mut p) = (l.f, l.p);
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
            let hh = l.plats.y + 0.004; let k = if hh < -0.01 { 0. } else { 1. - kritan::rigg::mjuk((hh - 0.002) / 0.08).clamp(0., 1.) };
            s[ks].visible = k > 0.02; s[ks].position = vec3(l.plats.x as f32, (Y0 + 0.0009) as f32, (l.plats.z + 0.004) as f32); s[ks].scale = Vec3::splat((0.6 + 0.4 * k) as f32);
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
        ram(&self.bild(frame.seconds() as f64, ctx))
    }
}

/// hela bilden som kritan::bild::ram, men himlen under 3D-bilden: en svag lodrät övergång (skog.js HIMMEL_GRAD, Sanna 19/12
/// "add bit of gradient to sky"), graderad ihop med 3D-bilden så att den möter skogen som förut
fn ram<'a>(bild: &fframes::media::ImageData<'static>) -> Svgr<'a> {
    fframes::svgr!(<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080">
        <defs>
            <linearGradient id="himmel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#B3D8EF" />
                <stop offset="0.55" stop-color="#CDE7F4" />
                <stop offset="1" stop-color="#E2F1F7" />
            </linearGradient>
            <radialGradient id="vinjett" cx="50%" cy="45%" r="70.7%">
                <stop offset="55%" stop-color="#3C2314" stop-opacity="0" />
                <stop offset="100%" stop-color="#3C2314" stop-opacity="0.12" />
            </radialGradient>
            <filter id="gradering" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
                <feColorMatrix type="matrix" values={GRADERING} />
            </filter>
        </defs>
        <g filter="url(#gradering)">
            <rect width="1920" height="1080" fill="url(#himmel)" />
            <image href={bild.href()} x="0" y="0" width="1920" height="1080" />
        </g>
        <rect width="1920" height="1080" fill="url(#vinjett)" />
    </svg>)
}
