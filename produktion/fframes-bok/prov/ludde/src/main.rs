//! Luddeprovet, Rust-sidan: bildruta n är fall n i fall.json (facit.mjs), ritat med kritan::ludde (och kritan::sak).
//!   cargo run --release -- frame 0,1,2,…  -o rust
#[cfg(all(not(test), feature = "dynamic-linking", any(target_os = "macos", target_os = "linux"), not(target_feature = "crt-static")))]
use fframes_dylib as _;
use fframes::{Color, Duration, AudioMap, FFramesContext, Frame, RenderOptions, Svgr, Video, cli, include_media_dir};
use fframes_skia_renderer::{SkiaFFramesRenderer, SkiaPipelineConfig, metal::SkiaMetalCtx};
use kritan::{ludde, rigg::{self, Ansikte, Pose, Rigg}, sak::Sak};
use std::process::ExitCode;

include_media_dir!(pub struct LuddeMedia, "media");

/// 102:s PARA (scen.js): greppet om skaftet, skalan 1,6 och lutningen −13° (bilden är 702 × 670)
const GREPP: [f64; 2] = [350., 650.];

struct Prov { fall: Vec<(Ansikte, Pose, Option<Sak>)>, s: f64 }
impl std::fmt::Debug for Prov { fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result { f.write_str("Prov") } }

impl Video for Prov {
    const FPS: usize = 30;
    const WIDTH: usize = 1864;
    const HEIGHT: usize = 1860;
    const BACKGROUND_COLOR: Color = Color::WHITE;
    fn duration(&self) -> Duration<'_> { Duration::Frames(self.fall.len()) }
    fn audio(&self) -> AudioMap<'_> { AudioMap::none() }
    fn render_frame<'a>(&'a self, frame: Frame, ctx: &FFramesContext<'a, '_>) -> Svgr<'a> {
        let Some((f, p, sak)) = self.fall.get(frame.index) else { return Svgr::empty() };
        ludde::rita(ctx, f, p, self.s, 0., &ludde::Tillagg { sak: sak.as_ref() })
    }
}

/// största skillnaden i de tal Rust har (nycklarna i a) mot JS-talen b
fn skill(a: &serde_json::Value, b: &serde_json::Value) -> f64 {
    use serde_json::Value::*;
    match (a, b) {
        (Number(x), Number(y)) => (x.as_f64().unwrap() - y.as_f64().unwrap()).abs(),
        (Array(x), Array(y)) => x.iter().zip(y).map(|(p, q)| skill(p, q)).fold(0., f64::max),
        (Object(x), Object(y)) => x.iter().filter_map(|(k, v)| y.get(k).map(|w| skill(v, w))).fold(0., f64::max),
        _ => 0.,
    }
}

/// kontrollen: vink, renaOgon, nicka och skakaHuvud räknade i Rust mot det JS gav (gen i fall.json)
fn kontroll(j: &serde_json::Value) {
    let r = Rigg::ludde();
    for c in j["fall"].as_array().unwrap() {
        let g = &c["gen"];
        let Some(namn) = g[0].as_str() else { continue };
        let (f, p) = match namn {
            "vink" => rigg::vink(&r.uttryck(g[1].as_str().unwrap()), &r.pose0(), g[2].as_f64().unwrap(), g[3].as_f64().unwrap(), g[4].as_bool().unwrap()),
            "rena" => (r.rena_ogon(&r.uttryck(g[1].as_str().unwrap()), g[2].as_f64().unwrap()), r.pose0()),
            "nick" => r.nicka(&r.uttryck(g[1].as_str().unwrap()), &r.pose0(), g[2].as_f64().unwrap(), 1.6, 2.),
            "skak" => r.skaka_huvud(&r.uttryck(g[1].as_str().unwrap()), &r.pose0(), g[2].as_f64().unwrap(), 2.6, 2.5),
            _ => continue,
        };
        let (df, dp) = (skill(&serde_json::to_value(&f).unwrap(), &c["f"]), skill(&serde_json::to_value(&p).unwrap(), &c["p"]));
        eprintln!("kontroll {} {:?}: största tal-skillnad f {:.2e} p {:.2e}", c["n"], g, df, dp);
    }
}

fn main() -> ExitCode {
    let j: serde_json::Value = serde_json::from_str(&std::fs::read_to_string("fall.json").expect("fall.json")).expect("json");
    if std::env::var_os("KONTROLL").is_some() { kontroll(&j); return ExitCode::SUCCESS; }
    let (d, langd) = (j["kontur"]["d"].as_str().expect("kontur"), j["kontur"]["langd"].as_f64().expect("langd"));
    let fall = j["fall"].as_array().expect("fall").iter().map(|c| {
        // fall.json: sak = "para" | ["kontur", k] | null
        let sak = match (&c["sak"], c["sak"][0].as_str()) {
            (s, _) if s.as_str() == Some("para") => Some(Sak::bild("paraply-skog.png", 702., 670., GREPP, 1.6, -13.)),
            (_, Some("kontur")) => Some(Sak::kontur(d, langd, c["sak"][1].as_f64().unwrap(), GREPP, 1.6, -13.)),
            _ => None,
        };
        (serde_json::from_value(c["f"].clone()).expect("f"), serde_json::from_value(c["p"].clone()).expect("p"), sak)
    }).collect();
    let video = Prov { fall, s: j["s"].as_f64().unwrap_or(0.5) };
    let media = LuddeMedia::new().expect("media");
    let gpu = SkiaMetalCtx::new(Prov::WIDTH, Prov::HEIGHT).expect("GPU");
    cli::new(&video, RenderOptions { media: Some(&media), ..Default::default() })
        .backend(SkiaFFramesRenderer::new_metal(&gpu, SkiaPipelineConfig::default()).expect("skia"))
        .run()
}
