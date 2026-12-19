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
use crate::ovan::{Ovan, SakNu};
use kritan::kritan_ritar::Bana;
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
/// scen.js PARA.duk: paraplyets duk i bildens px [vänster överkant, höger underkant] (regnet är torrt under den)
const PARA_DUK: [[f64; 2]; 2] = [[25., 30.], [680., 360.]];
/// 099 tider.rs reser: växer fram och studsar lite över (titelns bokstäver)
fn reser(k: f64) -> f64 { let k = k.clamp(0., 1.); let s = 0.9; 1. + (s + 1.) * (k - 1.).powi(3) + s * (k - 1.).powi(2) }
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
    /// regnet, kritan, regnbågen, siffrorna, glimtarna, ringen (ovan.rs); titeln och dess bokstäver
    ovan: Ovan,
    titel: NodeId,
    bokstaver: Vec<NodeId>,
    rigg: Rigg,
    kort: FigurKort,
    skugga: NodeId,
    para: Sak,
    kontur_d: String,
    kontur: Bana,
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
        let ovan = Ovan::las(rj["RAD"].as_array().unwrap(), &ror.rad);
        let kj: Value = serde_json::from_str(&std::fs::read_to_string(format!("{ROT}/assets/rekvisita/paraply-skog/cut/paraply-skog-kontur.json")).expect("paraply-skog-kontur.json")).unwrap();
        let mut v = Varld::las(&data);
        // himlen ritas under 3D-bilden (ram nedan), så att den kan ha en övergång
        v.scen.background = Background::Transparent;
        let skog = Skog::ny(&v);
        let fnod = [v.hitta("fågeln"), v.hitta("vingen"), v.hitta("vingen bak")];
        let skugga = v.hitta("lammets skugga");
        let titel = v.hitta("titel");
        let bokstaver = v.scen[titel].children().to_vec();
        let kort = FigurKort::ny(&mut v.scen, "lammet", ludde::VB, ludde::FOTTER, ENHET, Rgb::WHITE);
        kort.skugga(&mut v.scen, 1.);
        let para = Sak::bild("paraply-skog.png", PARA.0, PARA.1, PARA.2, PARA.3, PARA.4);
        let ljud = ljud_lista(&rj);
        Self { ljud, scen: v.scen, skog, renderer: bild::renderer(), rader, kam, ror, fnod, ovan, titel, bokstaver, rigg: Rigg::ludde(), kort, skugga, para,
            kontur_d: kj["d"].as_str().unwrap().into(), kontur: Bana::ny(kj["d"].as_str().unwrap()) }
    }

    /// bildrutan: 3D-bilden, det som ligger under den (regnbågen) och det som ligger ovanpå (regnet, kritan, siffrorna, ringen)
    fn bild<'a>(&'a self, t: f64, ctx: &FFramesContext<'a, '_>) -> (fframes::media::ImageData<'static>, Svgr<'a>, Svgr<'a>) {
        let mut s = self.scen.clone();
        let i = self.rader.rad.iter().rposition(|r| r.s <= t).unwrap_or(0);
        let r = &self.rader.rad[i];
        let u = t - r.s;
        self.skog.lev(&mut s, t, &self.ror.vick(i, u));
        // titeln (rad 01): bokstäverna växer fram en i taget och studsar till, borta när kameran lämnat kronorna
        s[self.titel].visible = t < self.rader.rad[1].s + 1.;
        for (j, &o) in self.bokstaver.iter().enumerate() { let e = reser((t - 0.5 - j as f64 * 0.08) / 0.45); s[o].visible = e > 0.01; s[o].scale = Vec3::splat(e.max(0.01) as f32); }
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
        let skarm = |p: Vec3| bild::skarm(&kamera, p);
        let (mut duk, mut spets, mut nos, mut ansikte) = (None, None, None, None);
        let (fid, ks) = (self.kort.fram, self.skugga);
        s[fid].visible = false; s[ks].visible = false;
        if let Some(l) = self.ror.lammet(&self.rigg, i, u, t) {
            let pos = vec3(l.plats.x as f32, (Y0 + 0.004 + l.plats.y) as f32, l.plats.z as f32);
            s[fid].visible = true; s[fid].position = pos; s[fid].rotation = Quat::from_rotation_z(l.plats.rot as f32);
            let (f, mut p) = (l.f, l.p);
            let tillf = match self.ovan.sak(t) {
                SakNu::Kontur(k) => Some(Sak::kontur(&self.kontur_d, PLANG, k, PARA.2, PARA.3, PARA.4)),
                SakNu::Fyll(k) => Some(Sak::fyll("paraply-skog.png", PARA.0, PARA.1, &self.kontur_d, k, PARA.2, PARA.3, PARA.4)),
                _ => None,
            };
            let sak = if tillf.is_some() { tillf.as_ref() } else if matches!(self.ovan.sak(t), SakNu::Para) { Some(&self.para) } else { None };
            if sak.is_some() { p.hall = [0., 1.]; p.armar[1] += 95.; }
            let f = self.rigg.rena_ogon(&f, t);
            // px i bild per riggpixel (figurKort.textur): vita kanten och boilen räknas mot den
            let dir = (v(vy.mal) - v(vy.pos)).normalize();
            let d = (pos + vec3(0., (HOJD / 2.) as f32, 0.) - v(vy.pos)).dot(dir);
            let d = if d.abs() < 1e-3 { 3. } else { d as f64 };
            let px = HEIGHT as f64 / 2. / (d * (vy.fov.to_radians() / 2.).tan()) * ENHET;
            // figurens px → bild: kortet har origo i fötterna (512, FOTTER), ENHET m per px, vridet rot kring z
            let (sn, cs) = l.plats.rot.sin_cos();
            let till_bild = |[x, y]: [f64; 2]| { let (a, b) = ((x - 512.) * ENHET, (ludde::FOTTER - y) * ENHET);
                skarm(pos + vec3((cs * a - sn * b) as f32, (sn * a + cs * b) as f32, 0.)) };
            nos = Some(till_bild([510. + p.x, 428. + p.lyft]));
            ansikte = Some(till_bild([512. + p.x, 330. + p.lyft]));
            if let Some(sk) = sak {
                if let SakNu::Kontur(k) = self.ovan.sak(t) { spets = ludde::sak_punkt(&f, &p, sk, self.kontur.punkt(self.kontur.l * k)).map(till_bild); }
                else if let (Some(a), Some(b)) = (ludde::sak_punkt(&f, &p, sk, PARA_DUK[0]), ludde::sak_punkt(&f, &p, sk, PARA_DUK[1])) { duk = Some([till_bild(a), till_bild(b)]); }
            }
            let svg = ludde::rita(ctx, &f, &p, px, t, &Tillagg { sak });
            self.kort.satt(&mut s, ctx, svg, "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0", 0.);
            // kontaktskuggan under fötterna (figurKort), krymper när lammet hoppar
            let hh = l.plats.y + 0.004; let k = if hh < -0.01 { 0. } else { 1. - kritan::rigg::mjuk((hh - 0.002) / 0.08).clamp(0., 1.) };
            s[ks].visible = k > 0.02; s[ks].position = vec3(l.plats.x as f32, (Y0 + 0.0009) as f32, (l.plats.z + 0.004) as f32); s[ks].scale = Vec3::splat((0.6 + 0.4 * k) as f32);
            if let Some(m) = s[ks].material_mut() { m.opacity = (1.5 * k) as f32; }
        }
        if let Ok(d) = std::env::var("DOLJ") { for n in d.split(',') { if let Some(id) = s.find(n) { s[id].visible = false; } } }
        let under = self.ovan.under(t, &skarm);
        let ovan = self.ovan.ovanpa(ctx, t, &skarm, duk, spets, nos, ansikte);
        (self.renderer.render(&s, &kamera), under, ovan)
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
        let (b, under, ovan) = self.bild(frame.seconds() as f64, ctx);
        ram(&b, under, ovan)
    }
}

/// hela bilden som kritan::bild::ram, men himlen under 3D-bilden: en svag lodrät övergång (skog.js HIMMEL_GRAD, Sanna 19/12
/// "add bit of gradient to sky"), graderad ihop med 3D-bilden så att den möter skogen som förut
fn ram<'a>(bild: &fframes::media::ImageData<'static>, under: Svgr<'a>, ovan: Svgr<'a>) -> Svgr<'a> {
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
            {under}
            <image href={bild.href()} x="0" y="0" width="1920" height="1080" />
        </g>
        <rect width="1920" height="1080" fill="url(#vinjett)" />
        {ovan}
    </svg>)
}

/// Ljudet som i den godkända animatiken (storyboard/bygg.mjs --animatik): Malins repliker på 1,0, radernas effekter jämnade till
/// topp −6 dBFS (jamn) gånger radens volym, klippta och uttonade med { langd, fade }, och mattan (skogen lågt, MATTA) i slinga
/// från 2 s, här med mjuk in- och uttoning. Filer som saknas hoppas över (tysta i animatiken också).
fn ljud_lista(rj: &Value) -> Vec<Ljud> {
    let ef = |f: &str| format!("assets/ljud/effekter/{f}.m4a");
    let mut topp = Nivaer::las();
    let mut ut = vec![];
    let bit = |fil: String, t0: f64, t1: Option<f64>, vol: f64, fin: f64, fut: f64| Ljud {
        namn: fil.replace('/', "_"), fil, t0: t0 as f32, t1: t1.map(|v| v as f32), vol: vol as f32, fin: fin as f32, fut: fut as f32 };
    let finns = |f: &str| { let ok = std::path::Path::new(&format!("{ROT}/{f}")).exists(); if !ok { eprintln!("ljudet saknas, hoppas över: {f}"); } ok };
    let (rost, mapp) = (rj["ROST"].as_array().unwrap(), rj["ROSTMAPP"].as_str().expect("ROSTMAPP i rader.json"));
    for r in rj["RAD"].as_array().unwrap() {
        let s = r["s"].as_f64().unwrap();
        for m in r["malin"].as_array().into_iter().flatten() {
            let (n, o) = (m[0].as_u64().unwrap() as usize, m[1].as_f64().unwrap());
            let f = format!("assets/ljud/roster/{mapp}/{}.m4a", rost[n - 1][0].as_str().unwrap());
            if finns(&f) { ut.push(bit(f, s + o, None, 1.0, 0.01, 0.)); }
        }
        for l in r["ljud"].as_array().into_iter().flatten() {
            let f = ef(l[0].as_str().unwrap());
            if !finns(&f) { continue; }
            let (o, v) = (l[1].as_f64().unwrap(), l.get(2).and_then(|x| x.as_f64()).unwrap_or(0.6));
            let x = l.get(3);
            let langd = x.and_then(|x| x["langd"].as_f64());
            let fade = x.and_then(|x| x["fade"].as_f64()).unwrap_or(0.);
            ut.push(bit(f.clone(), s + o, langd.map(|d| s + o + d), v * topp.jamn(&f), 0.01, fade));
        }
    }
    // mattan: från 2 s, filen om och om igen till slutet
    let (m, mv) = (ef(rj["MATTA"][0].as_str().unwrap()), rj["MATTA"][1].as_f64().unwrap());
    if finns(&m) {
        let (l, _) = ljud::probe(&format!("{ROT}/{m}"));
        let slut = rj["DURATION"].as_f64().unwrap() - 0.2;
        let (g, mut a) = (mv * topp.jamn(&m), 2.);
        while a < slut - 0.5 {
            let b = (a + l).min(slut);
            ut.push(bit(m.clone(), a, Some(b), g, if a == 2. { 1.5 } else { 0.03 }, if b >= slut - 1e-6 { 2.5 } else { 0.03 }));
            a = b - 0.03;
        }
    }
    topp.spara();
    ut
}

/// jamn i bygg.mjs: förstärkningen som ger filen topp −6 dBFS (ffmpeg volumedetect), sparad i data/nivaer.json så att den mäts en gång
struct Nivaer { m: serde_json::Map<String, Value>, ny: bool }
impl Nivaer {
    fn fil() -> String { format!("{}/data/nivaer.json", env!("CARGO_MANIFEST_DIR")) }
    fn las() -> Self { Nivaer { m: std::fs::read_to_string(Self::fil()).ok().and_then(|s| serde_json::from_str(&s).ok()).unwrap_or_default(), ny: false } }
    fn jamn(&mut self, f: &str) -> f64 {
        if let Some(v) = self.m.get(f).and_then(|v| v.as_f64()) { return 10f64.powf((-6. - v) / 20.); }
        let o = std::process::Command::new("ffmpeg").args(["-hide_banner", "-i", &format!("{ROT}/{f}"), "-af", "volumedetect", "-f", "null", "-"]).output().expect("ffmpeg");
        let e = String::from_utf8_lossy(&o.stderr);
        let max: f64 = e.split("max_volume: ").nth(1).and_then(|x| x.split_whitespace().next()).and_then(|x| x.parse().ok()).unwrap_or(-6.);
        self.m.insert(f.to_string(), Value::from(max)); self.ny = true;
        10f64.powf((-6. - max) / 20.)
    }
    fn spara(&self) { if self.ny { let _ = std::fs::write(Self::fil(), serde_json::to_string_pretty(&self.m).unwrap()); } }
}
